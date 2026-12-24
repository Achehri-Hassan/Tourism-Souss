import { createIcons, Wifi, Waves, Car, Utensils, AirVent, Tv, Coffee, Bath, Dumbbell, Plane, Sunset, Trees, BedDouble, MapPin, Phone, CalendarDays, Users } from "lucide";
import { $, ApiError, api, esc, icon, lang, pic, t } from "./shared";
import "./lodging.css";

type Translations = { name_fr?: string; name_ar?: string; description_fr?: string | null; description_ar?: string | null };
export type Amenity = Translations & { id: number; name: string; description: string; category: string; icon: string; image: string | null };
type Photos = Translations & { name: string; description: string; price_per_night: string; gallery: string[]; amenity_ids: number[] };
export type Hotel = Photos & {
  id: number; destination_id: number; provider_id: number; category: string; stars: number;
  address: string; phone: string; whatsapp: string; email: string; latitude: string | null; longitude: string | null;
  check_in_time: string; check_out_time: string; cancellation_policy: string; published: number;
  cancellation_policy_fr: string | null; cancellation_policy_ar: string | null;
  cover_image: string | null; commission_rate: string | null;
};
export type HotelCard = Omit<Pick<Hotel, keyof Photos | "id" | "destination_id" | "category" | "stars" | "cover_image">, "price_per_night"> & {
  destination_name: string; destination_fr: string; destination_ar: string; destination_slug: string; price_per_night: string | null;
};
export type HotelDetail = HotelCard & Omit<Hotel, keyof HotelCard | "provider_id" | "commission_rate" | "published">;
export type Room = Photos & { id: number; hotel_id: number; type: string; capacity: number; quantity: number; availability_status: string };
export type Provider = { id: number; name: string; commission_rate: string };

export const labels = {
  hotels: t("Accommodation", "Hébergements", "الإقامات"),
  rooms: t("Rooms", "Chambres", "الغرف"),
  amenities: t("Amenities", "Équipements", "التجهيزات"),
  providers: t("Providers", "Prestataires", "مقدمو الخدمات"),
  bookings: t("Bookings", "Réservations", "الحجوزات"),
  commissions: t("Commissions", "Commissions", "العمولات"),
  name: t("Name", "Nom", "الاسم"),
  description: t("Description", "Description", "الوصف"),
  destination: t("Destination", "Destination", "الوجهة"),
  price_per_night: t("Price per night (MAD)", "Prix par nuit (MAD)", "ثمن الليلة (درهم)"),
  category: t("Category", "Catégorie", "الفئة"),
  check_in_date: t("Arrival", "Arrivée", "الوصول"),
  check_out_date: t("Departure", "Départ", "المغادرة"),
  check_in_time: t("Check-in", "Arrivée à partir de", "وقت الدخول"),
  check_out_time: t("Check-out", "Départ avant", "وقت الخروج"),
  cancellation_policy: t("Cancellation policy", "Conditions d’annulation", "شروط الإلغاء"),
  phone: t("Phone", "Téléphone", "الهاتف"),
  reference: t("Reference", "Référence", "المرجع"),
  customer_name: t("Full name", "Nom complet", "الاسم الكامل"),
  number_of_guests: t("Guests", "Personnes", "عدد الأشخاص"),
  number_of_nights: t("Nights", "Nuits", "الليالي"),
  total_price: t("Total", "Total", "المجموع"),
  special_requests: t("Special requests", "Demandes particulières", "طلبات خاصة"),
  status: t("Status", "Statut", "الحالة"),
  empty: t("No results", "Aucun résultat", "لا توجد نتائج"),
  loading: t("Loading…", "Chargement…", "جار التحميل…"),
  retry: t("Try again", "Réessayer", "إعادة المحاولة"),
  save: t("Save", "Enregistrer", "حفظ"),
  add: t("Add", "Ajouter", "إضافة"),
  edit: t("Edit", "Modifier", "تعديل"),
  details: t("Details", "Détails", "التفاصيل"),
  back: t("Back", "Retour", "رجوع"),
  close: t("Close", "Fermer", "إغلاق"),
};
export const categories: Record<string, string> = {
  hotel: t("Hotel", "Hôtel", "فندق"),
  riad: t("Riad", "Riad", "رياض"),
  guesthouse: t("Guesthouse", "Maison d’hôtes", "دار الضيافة"),
  hostel: t("Hostel", "Auberge", "نزل"),
  resort: t("Resort", "Resort", "منتجع"),
  ecolodge: t("Ecolodge", "Écolodge", "نزل بيئي"),
  "surf-house": t("Surf house", "Surf House", "دار ركوب الأمواج"),
  apartment: t("Tourist apartment", "Appartement touristique", "شقة سياحية"),
  villa: t("Villa", "Villa", "فيلا"),
  camping: t("Campsite", "Camping", "مخيم"),
};
export const availability: Record<string, string> = {
  available: t("Available", "Disponible", "متوفرة"),
  maintenance: t("Under maintenance", "En maintenance", "قيد الصيانة"),
  unavailable: t("Unavailable", "Indisponible", "غير متوفرة"),
};
export const bookingStatuses: Record<string, string> = {
  pending: t("Pending", "En attente", "قيد الانتظار"),
  confirmed: t("Confirmed", "Confirmée", "مؤكدة"),
  cancelled: t("Cancelled", "Annulée", "ملغاة"),
  completed: t("Completed", "Terminée", "مكتملة"),
};
export const paymentStatuses: Record<string, string> = {
  unpaid: t("Unpaid", "À payer", "غير مؤداة"),
  paid: t("Paid", "Payée", "مؤداة"),
};
export const amenityIcons = ["wifi", "waves", "car", "utensils", "air-vent", "tv", "coffee", "bath", "dumbbell", "plane", "sunset", "trees", "bed-double", "map-pin", "phone", "calendar-days", "users"];
export const drawLodgingIcons = () => createIcons({
  icons: { Wifi, Waves, Car, Utensils, AirVent, Tv, Coffee, Bath, Dumbbell, Plane, Sunset, Trees, BedDouble, MapPin, Phone, CalendarDays, Users },
});
export const money = (value: string | number) => new Intl.NumberFormat(lang, { style: "currency", currency: "MAD" }).format(Number(value));
export const localized = (en: string, fr?: string | null, ar?: string | null) => t(en, fr || en, ar || en);
export const lodgingName = (entry: Translations & { name: string }) => localized(entry.name, entry.name_fr, entry.name_ar);
export const lodgingDescription = (entry: Translations & { description: string }) => localized(entry.description, entry.description_fr, entry.description_ar);
export const fromPrice = (value: string | null) => value === null
  ? t("No active rooms", "Aucune chambre active", "ما كايناش غرف مفعلة")
  : `${t("From", "À partir de", "ابتداءً من")} ${money(value)} · ${t("per night", "par nuit", "لليلة")}`;
export const loading = `<p class="lodging-message" role="status">${labels.loading}</p>`;
export const empty = `<p class="lodging-message">${labels.empty}</p>`;
export const badge = (status: string, values: Record<string, string>) => `<span class="lodging-badge" data-status="${esc(status)}">${esc(values[status])}</span>`;
export const today = () => {
  const parts = new Intl.DateTimeFormat("en", { timeZone: "Africa/Casablanca", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date());
  const date = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${date.year}-${date.month}-${date.day}`;
};
export const telephonePattern = "[+0-9 \\(\\).\\-]{8,35}";
export const lodgingApi = (path: string, data?: unknown) => api("lodging/" + path, data);
export function errorMessage(error: unknown): string {
  const errors: Record<string, string> = {
    check_in: t("Enter a valid arrival date.", "La date d’arrivée est invalide.", "تاريخ الوصول غير صالح."),
    check_out: t("Departure must be after arrival.", "La date de départ doit être postérieure à la date d’arrivée.", "تاريخ المغادرة خاصو يكون من بعد الوصول."),
    guests: t("Enter at least one guest.", "Indiquez au moins une personne.", "دخل شخص واحد على الأقل."),
    capacity: t("The room capacity has been exceeded.", "La capacité maximale de cette chambre est dépassée.", "عدد الأشخاص فات سعة الغرفة."),
    unavailable: t("This room is no longer available.", "Cette chambre n’est plus disponible.", "هاد الغرفة ما بقاتش متوفرة."),
    customer_name: t("Enter your full name.", "Veuillez saisir votre nom complet.", "دخل الاسم الكامل."),
    phone: t("Enter a valid phone number.", "Veuillez saisir un numéro de téléphone valide.", "دخل رقم هاتف صالح."),
    email: t("Enter a valid email address.", "Veuillez saisir une adresse e-mail valide.", "دخل بريد إلكتروني صالح."),
    image: t("Choose valid photos (1 to 15 for a gallery).", "Choisissez des photos valides (1 à 15 par galerie).", "اختار صور صالحة (من 1 حتى 15 فالمعرض)."),
    invalid_data: t("Check the form fields.", "Vérifiez les champs du formulaire.", "راجع الخانات ديال الاستمارة."),
    not_found: t("This item was not found.", "Cet élément est introuvable.", "هاد العنصر ما بقاش موجود."),
    invalid_transition: t("This status change is not allowed.", "Ce changement de statut est impossible.", "هاد التغيير فالحالة ما مسموحش."),
    existing_bookings: t("Existing bookings require the current capacity.", "Des réservations existantes nécessitent cette capacité.", "كاين حجوزات مؤكدة محتاجة السعة الحالية."),
    amenity_in_use: t("Remove this amenity from hotels and rooms first.", "Retirez d’abord cet équipement des hébergements et chambres.", "حيد هاد التجهيز من الفنادق والغرف أولاً."),
    stay_not_finished: t("The stay has not ended yet.", "Le séjour n’est pas encore terminé.", "الإقامة مازال ما سالاتش."),
  };
  if (error instanceof ApiError && errors[error.code]) return errors[error.code];
  if (error instanceof ApiError && error.status === 401)
    return t("Please sign in again.", "Veuillez vous reconnecter.", "دخل للحساب من جديد.");
  return t("An error occurred. Please try again.", "Une erreur est survenue. Réessayez.", "وقع خطأ. حاول من جديد.");
}

export function photoGallery(photos: string[], name: string, featured = false): HTMLElement {
  const gallery = document.createElement("div");
  gallery.className = "gallery lodging-gallery";
  if (!photos.length) return gallery;
  const thumbnails = photos.map((photo, index) =>
    `<button type="button" data-photo="${index}"><img src="${pic(photo)}" alt="${esc(name)} · ${index + 1}" loading="${index ? "lazy" : "eager"}"></button>`,
  ).join("");
  gallery.innerHTML = featured
    ? `<div class="lodging-featured"><button type="button" class="lodging-full-photo" aria-label="${t("Open full-screen preview", "Ouvrir l’aperçu plein écran", "عرض الصورة بملء الشاشة")}"><img src="${pic(photos[0])}" alt="${esc(name)} · 1"></button>
        ${photos.length > 1 ? `<div class="lodging-photo-controls"><button type="button" data-gallery-step="-1" aria-label="${t("Previous photo", "Photo précédente", "الصورة السابقة")}">‹</button><button type="button" data-gallery-step="1" aria-label="${t("Next photo", "Photo suivante", "الصورة التالية")}">›</button></div>` : ""}
      </div>${photos.length > 1 ? `<div class="lodging-thumbnails">${thumbnails}</div>` : ""}`
    : thumbnails;
  const dialog = $<HTMLDialogElement>("dialog");
  function show(index: number) {
    dialog.innerHTML = `<button class="close" aria-label="${labels.close}">×</button>
      <img src="${pic(photos[index])}" alt="${esc(name)} · ${index + 1}">
      ${photos.length > 1 ? `<div class="slide"><button data-step="-1" aria-label="${t("Previous photo", "Photo précédente", "الصورة السابقة")}">‹</button>${index + 1} / ${photos.length}<button data-step="1" aria-label="${t("Next photo", "Photo suivante", "الصورة التالية")}">›</button></div>` : ""}`;
    dialog.querySelector<HTMLButtonElement>(".close")!.onclick = () => dialog.close();
    dialog.querySelectorAll<HTMLButtonElement>("[data-step]").forEach((button) => {
      button.onclick = () => {
        const step = Number(button.dataset.step);
        show((index + step + photos.length) % photos.length);
        dialog.querySelector<HTMLButtonElement>(`[data-step="${step}"]`)?.focus();
      };
    });
    if (!dialog.open) dialog.showModal();
  }
  const photoButtons = [...gallery.querySelectorAll<HTMLButtonElement>("[data-photo]")];
  if (featured) {
    const full = gallery.querySelector<HTMLButtonElement>(".lodging-full-photo")!;
    const image = full.querySelector("img")!;
    let selected = 0;
    function select(index: number) {
      selected = (index + photos.length) % photos.length;
      image.src = pic(photos[selected]);
      image.alt = `${name} · ${selected + 1}`;
      photoButtons.forEach((button, index) => button.setAttribute("aria-pressed", String(index === selected)));
    }
    full.onclick = () => show(selected);
    photoButtons.forEach((button) => { button.onclick = () => select(Number(button.dataset.photo)); });
    gallery.querySelectorAll<HTMLButtonElement>("[data-gallery-step]").forEach((button) => {
      button.onclick = () => select(selected + Number(button.dataset.galleryStep));
    });
    select(0);
  } else {
    photoButtons.forEach((button) => { button.onclick = () => show(Number(button.dataset.photo)); });
  }
  return gallery;
}

export function amenitiesList(amenities: Amenity[], ids: number[]): string {
  const list = amenities.filter(({ id }) => ids.includes(id));
  return list.length ? `<ul class="lodging-amenities">${list.map((amenity) =>
    `<li>${icon(amenityIcons.includes(amenity.icon) ? amenity.icon : "wifi")}<div><strong>${esc(lodgingName(amenity))}</strong>${amenity.category ? `<small>${esc(amenity.category)}</small>` : ""}${lodgingDescription(amenity) ? `<p>${esc(lodgingDescription(amenity))}</p>` : ""}</div>${amenity.image ? `<img loading="lazy" src="${pic(amenity.image)}" alt="${esc(lodgingName(amenity))}">` : ""}</li>`,
  ).join("")}</ul>` : empty;
}
