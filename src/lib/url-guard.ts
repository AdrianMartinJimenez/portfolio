import { isIP } from "node:net";

const BLOCKED_HOSTS = new Set([
  "localhost",
  "localhost.localdomain",
  "metadata.google.internal",
  "metadata.google.com",
]);

export function normalizeTarget(input: string): URL {
  const trimmed = input.trim();
  if (!trimmed) {
    throw new Error("Escribe la dirección de una web.");
  }
  if (trimmed.length > 300) {
    throw new Error("La dirección es demasiado larga.");
  }

  if (/^[a-z][a-z0-9+.-]*:/i.test(trimmed) && !/^https?:\/\//i.test(trimmed)) {
    throw new Error("Solo se pueden analizar direcciones http o https.");
  }

  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  let url: URL;
  try {
    url = new URL(withProtocol);
  } catch {
    throw new Error("Esa dirección no parece una web válida.");
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error("Solo se pueden analizar direcciones http o https.");
  }
  if (url.username || url.password) {
    throw new Error("La dirección no puede incluir usuario ni contraseña.");
  }
  if (!url.hostname) {
    throw new Error("Falta el dominio de la web.");
  }

  url.hash = "";
  return url;
}

export function isBlockedHostname(hostname: string) {
  const host = hostname.replace(/\.$/, "").toLowerCase();
  if (BLOCKED_HOSTS.has(host)) return true;
  if (host.endsWith(".localhost") || host.endsWith(".local") || host.endsWith(".internal")) {
    return true;
  }
  if (host === "0.0.0.0" || host === "::" || host === "[::]") return true;
  return false;
}

export function isPrivateIp(ip: string) {
  const version = isIP(ip);
  if (version === 4) {
    const parts = ip.split(".").map(Number);
    const [a, b] = parts;
    if (a === 10 || a === 127 || a === 0) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
    if (a === 192 && b === 0) return true;
    if (a >= 224) return true;
    return false;
  }

  if (version === 6) {
    const normalized = ip.toLowerCase();
    if (normalized === "::1" || normalized === "::") return true;
    if (normalized.startsWith("fc") || normalized.startsWith("fd")) return true;
    if (normalized.startsWith("fe80")) return true;
    if (normalized.startsWith("::ffff:")) {
      return isPrivateIp(normalized.slice(7));
    }
    return false;
  }

  return false;
}

export function stripHostBrackets(hostname: string) {
  return hostname.replace(/^\[|\]$/g, "");
}
