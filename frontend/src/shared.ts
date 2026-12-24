export type Entry = {
  id: number;
  name: string;
  ar: string;
  fr: string;
  image: string;
  published: number;
};
export type Category = Entry & { slug: string; priority: number };
export type Place = Entry & {
  slug: string;
  summary: string;
  summary_fr: string;
  summary_ar: string;
  tags: number[];
  gallery: string[];
  lat: number;
  lon: number;
};
export type Ride = Entry & {
  destination_id: number;
  departure: string;
  arrival: string;
  phone: string;
  whatsapp: string;
  price: string;
  seats: number;
  demo: number;
};
export type Data = {
  places: Place[];
  categories: Category[];
  transport: Ride[];
};
export const lang =
  localStorage.lang === "ar" ? "ar" : localStorage.lang === "fr" ? "fr" : "en";
export const t = (en: string, fr: string, ar: string) =>
  lang === "en" ? en : lang === "fr" ? fr : ar;
export const esc = (v: unknown) =>
  String(v ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
export const title = (p: Entry) => esc(t(p.name, p.fr, p.ar) || p.name);
export const pic = (name: string) =>
  name?.startsWith("/uploads/")
    ? esc(name)
    : "/images/" + encodeURIComponent(name || "Taghazout4") + ".webp";
export const $ = <T extends HTMLElement = HTMLElement>(s: string, root: ParentNode = document) =>
  root.querySelector<T>(s)!;
export const icon = (s: string) => '<i data-lucide="' + s + '"></i>';
export const main = $("main");
export class ApiError extends Error {
  constructor(readonly status: number, readonly code: string) {
    super(String(status));
  }
}
export async function api(path: string, body?: unknown) {
  const upload = body instanceof FormData;
  const r = await fetch(
    "/api/" + path,
    body
      ? {
          method: "POST",
          headers: {
            "X-Souss": "1",
            ...(!upload ? { "Content-Type": "application/json" } : {}),
          },
          body: upload ? body : JSON.stringify(body),
        }
      : {},
  );
  if (!r.ok) {
    const data = await r.json().catch(() => null);
    throw new ApiError(r.status, data?.error ?? "");
  }
  return r.json();
}
