import { lookup } from "node:dns/promises";
import { connect as tlsConnect } from "node:tls";
import { isIP } from "node:net";
import { isBlockedHostname, isPrivateIp, normalizeTarget, stripHostBrackets } from "./url-guard";

export type Finding = {
  id: string;
  ok: boolean;
  title: string;
  detail: string;
  fix: string;
  weight: number;
};

export type Analysis = {
  input: string;
  finalUrl: string;
  hostname: string;
  score: number;
  grade: "A" | "B" | "C" | "D" | "F";
  summary: string;
  https: boolean;
  status: number | null;
  responseMs: number | null;
  sslDaysLeft: number | null;
  sslExpires: string | null;
  title: string | null;
  description: string | null;
  findings: Finding[];
};

const MAX_REDIRECTS = 5;
const TIMEOUT_MS = 9000;
const MAX_BYTES = 1_500_000;

function gradeFromScore(score: number): Analysis["grade"] {
  if (score >= 90) return "A";
  if (score >= 75) return "B";
  if (score >= 60) return "C";
  if (score >= 40) return "D";
  return "F";
}

function summaryFromScore(score: number) {
  if (score >= 90) return "La web está en buen estado. Conviene mantenerla al día.";
  if (score >= 75) return "La base es correcta, pero hay mejoras que se notan en el móvil y en Google.";
  if (score >= 60) return "Hay varios puntos que restan confianza o visitas. Merece una revisión.";
  if (score >= 40) return "La web tiene fallos claros. Un arreglo o un rediseño ahorraría clientes perdidos.";
  return "La web necesita atención urgente: disponibilidad, seguridad o lo básico para que te encuentren.";
}

async function assertPublicHost(hostname: string) {
  const host = stripHostBrackets(hostname);
  if (isBlockedHostname(host) || isBlockedHostname(hostname)) {
    throw new Error("Esa dirección no se puede analizar.");
  }
  if (isIP(host) && isPrivateIp(host)) {
    throw new Error("Esa dirección no se puede analizar.");
  }

  const records = await lookup(host, { all: true });
  if (!records.length) {
    throw new Error("No se ha podido resolver el dominio.");
  }
  for (const record of records) {
    if (isPrivateIp(record.address)) {
      throw new Error("Esa dirección no se puede analizar.");
    }
  }
}

function sslInfo(hostname: string): Promise<{ daysLeft: number; expires: string } | null> {
  return new Promise((resolve) => {
    const socket = tlsConnect(
      {
        host: hostname,
        port: 443,
        servername: hostname,
        timeout: 6000,
      },
      () => {
        const cert = socket.getPeerCertificate();
        socket.end();
        if (!cert || !cert.valid_to) {
          resolve(null);
          return;
        }
        const expires = new Date(cert.valid_to);
        const daysLeft = Math.floor((expires.getTime() - Date.now()) / 86_400_000);
        resolve({ daysLeft, expires: expires.toISOString() });
      },
    );
    socket.on("error", () => resolve(null));
    socket.on("timeout", () => {
      socket.destroy();
      resolve(null);
    });
  });
}

async function fetchPublic(start: URL) {
  let current = start;
  const started = Date.now();

  for (let hop = 0; hop <= MAX_REDIRECTS; hop += 1) {
    await assertPublicHost(current.hostname);

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    let response: Response;
    try {
      response = await fetch(current, {
        method: "GET",
        redirect: "manual",
        signal: controller.signal,
        headers: {
          "user-agent": "AdrianMartinWebCheck/1.0 (+analisis publico de la web indicada)",
          accept: "text/html,application/xhtml+xml;q=0.9,*/*;q=0.8",
        },
      });
    } catch {
      clearTimeout(timer);
      throw new Error("La web no ha respondido a tiempo. Puede estar caída o bloquear el análisis.");
    }
    clearTimeout(timer);

    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get("location");
      if (!location) {
        return { response, finalUrl: current, responseMs: Date.now() - started, html: "" };
      }
      current = new URL(location, current);
      if (current.protocol !== "http:" && current.protocol !== "https:") {
        throw new Error("La web redirige a una dirección no permitida.");
      }
      continue;
    }

    const contentType = response.headers.get("content-type") || "";
    const buffer = Buffer.from(await response.arrayBuffer());
    if (buffer.byteLength > MAX_BYTES) {
      throw new Error("La página es demasiado pesada para analizarla aquí.");
    }
    const html = contentType.includes("html") || contentType.includes("text")
      ? buffer.toString("utf8")
      : "";

    return {
      response,
      finalUrl: current,
      responseMs: Date.now() - started,
      html,
    };
  }

  throw new Error("La web redirige demasiadas veces.");
}

function metaContent(html: string, name: string) {
  const named = html.match(
    new RegExp(`<meta[^>]+name=["']${name}["'][^>]+content=["']([^"']*)["']`, "i"),
  );
  if (named?.[1]) return named[1].trim();
  const reversed = html.match(
    new RegExp(`<meta[^>]+content=["']([^"']*)["'][^>]+name=["']${name}["']`, "i"),
  );
  return reversed?.[1]?.trim() || null;
}

function firstTag(html: string, tag: string) {
  const match = html.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, "i"));
  return match?.[1]?.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim() || null;
}

export function scoreFindings(findings: Finding[]) {
  const lost = findings.filter((item) => !item.ok).reduce((sum, item) => sum + item.weight, 0);
  return Math.max(0, Math.min(100, 100 - lost));
}

export async function analyzeWebsite(raw: string): Promise<Analysis> {
  const start = normalizeTarget(raw);
  const fetched = await fetchPublic(start);
  const html = fetched.html;
  const headers = fetched.response.headers;
  const https = fetched.finalUrl.protocol === "https:";
  const ssl = https ? await sslInfo(fetched.finalUrl.hostname) : null;
  const title = html ? firstTag(html, "title") : null;
  const description = html ? metaContent(html, "description") : null;
  const h1 = html ? firstTag(html, "h1") : null;
  const viewport = html ? Boolean(metaContent(html, "viewport") || /name=["']viewport["']/i.test(html)) : false;
  const lang = html ? html.match(/<html[^>]+lang=["']([^"']+)["']/i)?.[1] ?? null : null;
  const noindex = html
    ? /<meta[^>]+name=["']robots["'][^>]+content=["'][^"']*noindex/i.test(html)
    : false;
  const hsts = Boolean(headers.get("strict-transport-security"));

  const findings: Finding[] = [
    {
      id: "status",
      ok: fetched.response.status >= 200 && fetched.response.status < 400,
      title: "La web responde",
      detail:
        fetched.response.status >= 200 && fetched.response.status < 400
          ? `Código ${fetched.response.status}. La página carga.`
          : `Código ${fetched.response.status}. El servidor responde, pero la página no está bien.`,
      fix: "Hay que revisar hosting, dominio o la página de error.",
      weight: 25,
    },
    {
      id: "https",
      ok: https,
      title: "Conexión segura (HTTPS)",
      detail: https
        ? "La web usa HTTPS. El navegador puede mostrar el candado."
        : "La web se sirve sin HTTPS. Chrome la marca como no segura.",
      fix: "Activar certificado SSL y redirigir http a https.",
      weight: 20,
    },
    {
      id: "ssl",
      ok: !https || Boolean(ssl && ssl.daysLeft > 21),
      title: "Certificado SSL",
      detail: !https
        ? "Sin HTTPS no hay certificado que revisar."
        : !ssl
          ? "No se ha podido leer el certificado."
          : ssl.daysLeft < 0
            ? "El certificado está caducado."
            : `Caduca en ${ssl.daysLeft} días.`,
      fix: "Renovar el certificado y comprobar que la renovación automática funciona.",
      weight: https ? 12 : 0,
    },
    {
      id: "speed",
      ok: fetched.responseMs < 1800,
      title: "Tiempo de respuesta",
      detail: `El servidor ha tardado ${fetched.responseMs} ms en entregar la página.`,
      fix: "Revisar hosting, caché e imágenes pesadas.",
      weight: fetched.responseMs >= 3500 ? 14 : 8,
    },
    {
      id: "title",
      ok: Boolean(title && title.length >= 10 && title.length <= 65),
      title: "Título de la página",
      detail: title
        ? `Título: “${title}”.`
        : "La página no tiene título. Google y la pestaña del navegador se quedan sin nombre.",
      fix: "Poner un título claro con el servicio y la zona.",
      weight: 8,
    },
    {
      id: "description",
      ok: Boolean(description && description.length >= 50),
      title: "Descripción para Google",
      detail: description
        ? "Hay meta descripción."
        : "Falta la descripción que suele verse bajo el título en Google.",
      fix: "Escribir una descripción de 1 o 2 frases con lo que ofreces.",
      weight: 7,
    },
    {
      id: "viewport",
      ok: viewport,
      title: "Adaptada al móvil",
      detail: viewport
        ? "La página declara viewport. Puede adaptarse al móvil."
        : "No hay viewport. En el móvil se verá como una web de escritorio encogida.",
      fix: "Añadir la etiqueta viewport y revisar el diseño en el teléfono.",
      weight: 10,
    },
    {
      id: "h1",
      ok: Boolean(h1),
      title: "Encabezado principal",
      detail: h1 ? `Encabezado: “${h1}”.` : "No hay un encabezado H1 visible en el HTML.",
      fix: "Poner un titular claro con lo que hace el negocio.",
      weight: 5,
    },
    {
      id: "lang",
      ok: Boolean(lang),
      title: "Idioma declarado",
      detail: lang ? `Idioma: ${lang}.` : "El HTML no indica el idioma.",
      fix: "Añadir lang=\"es\" en la etiqueta html.",
      weight: 3,
    },
    {
      id: "index",
      ok: !noindex,
      title: "Visible para Google",
      detail: noindex
        ? "La página pide a Google que no la indexe."
        : "No hay una orden de no indexar en la portada.",
      fix: "Quitar noindex si la web debe aparecer en búsquedas.",
      weight: 12,
    },
    {
      id: "hsts",
      ok: !https || hsts,
      title: "Cabecera de seguridad HTTPS",
      detail: hsts
        ? "El servidor envía HSTS."
        : https
          ? "Falta la cabecera HSTS. Es una mejora de seguridad habitual en mantenimiento."
          : "Sin HTTPS no aplica.",
      fix: "Activar Strict-Transport-Security en el servidor o en la CDN.",
      weight: https ? 4 : 0,
    },
  ];

  const score = scoreFindings(findings);

  return {
    input: raw.trim(),
    finalUrl: fetched.finalUrl.toString(),
    hostname: fetched.finalUrl.hostname,
    score,
    grade: gradeFromScore(score),
    summary: summaryFromScore(score),
    https,
    status: fetched.response.status,
    responseMs: fetched.responseMs,
    sslDaysLeft: ssl?.daysLeft ?? null,
    sslExpires: ssl?.expires ?? null,
    title,
    description,
    findings,
  };
}
