/**
 * Datos de marca y contacto.
 * El dominio público de esta web es adrianmartinjimenez.es
 */
export const site = {
  name: "Adrián Martín Jiménez",
  shortName: "Adrián Martín",
  legalName: "Adrián Martín Jiménez",
  brand: "Adrián Martín Jiménez",
  tagline: "Webs, mantenimiento y desarrollo",
  phoneDisplay: "+34 665 949 443",
  phoneTel: "+34665949443",
  whatsapp: "34665949443",
  email: "adrian.martin.jimenez@gmail.com",
  github: "https://github.com/AdrianMartinJimenez",
  githubLabel: "AdrianMartinJimenez",
  linkedin: "https://www.linkedin.com/in/adrian-mj/",
  linkedinLabel: "adrian-mj",
  web: "https://adrianmartinjimenez.es",
  city: "Madrid",
  area: "Madrid y zona sur",
  nif: "",
  address: "Madrid, España",
} as const;

export const prices = {
  landingFrom: 390,
  corporateFrom: 790,
  shopFrom: 1490,
  customFrom: 2200,
  maintenanceBasic: 39,
  maintenancePlus: 69,
} as const;

export const newProjectDiscount = 0.5;

export function discountedPrice(value: number) {
  return Math.round(value * (1 - newProjectDiscount));
}

export function mailLink(subject?: string, body?: string) {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString();
  return query ? `mailto:${site.email}?${query}` : `mailto:${site.email}`;
}

export function formatEuro(value: number) {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function yearsInInsurance() {
  const start = new Date(2018, 5, 15);
  const now = new Date();
  let years = now.getFullYear() - start.getFullYear();
  const beforeAnniversary =
    now.getMonth() < start.getMonth() ||
    (now.getMonth() === start.getMonth() && now.getDate() < start.getDate());
  if (beforeAnniversary) years -= 1;
  return Math.max(0, years);
}
