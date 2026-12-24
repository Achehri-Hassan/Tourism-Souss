import {
  createIcons, Accessibility, AirVent, ArrowLeft, ArrowRight, ArrowUpRight, Bath, BedDouble,
  Banknote, BarChart3, Bell, Binoculars, BookOpen, Building2, Bus, CalendarDays, Car, Check,
  CheckCheck, ChevronDown, ChevronLeft, ChevronRight, Clock, Cloud, CloudLightning, CloudRain,
  CloudSun, Coffee, Compass, Copy, CupSoda, DoorOpen,
  Droplets, Dumbbell, Eye, EyeOff, Footprints, Globe, House, Image as ImageIcon, KeyRound,
  Landmark, LayoutGrid, Lock, Mail, Map as MapIcon, MapPin, Menu, MessageCircle, Mountain, MountainSnow, Pencil, Phone,
  Plus, RotateCcw, Sailboat, Search, Settings2, ShieldCheck, SlidersHorizontal, Snowflake, Sparkles, Star,
  Sun, Sunset, Trash2, Trees, Tv, User, Users, Utensils, Wallet, Waves, Wind, X,
} from "lucide";
import { $, esc, lang, t } from "../shared";
import { AMENITIES, DESTINATIONS, HOTEL_TYPES } from "./data";
import {
  availability, createBooking, getState, listBookings, listCommissions, listHotels, listRooms,
  nightsBetween, payCommission, phoneValid, removeAmenity, removeHotel, removeRoom, resetDemo,
  saveAmenity, saveHotel, saveRoom, setHotelPublished, subscribe, toggleAssociation, transitionBooking,
  type BookingInput, type Filters,
} from "./service";
import type { Amenity, Booking, Commission, DemoState, Hotel, Localized, Room } from "./types";
import "./demo.css";

export const tr = (en: string, fr: string, ar: string) => lang === "fr" ? fr : lang === "ar" ? ar : en;
export const L = (v: Localized | string | undefined | null) =>
  esc(typeof v === "string" ? v : (v?.[lang] || v?.en || ""));
export const D = {
  name: tr("Name", "Nom", "الاسم"),
  demo: tr("DEMO DATA", "DONNÉES DE DÉMO", "بيانات تجريبية"),
  demoNote: tr(
    "Demonstration catalogue — simulated data stored locally in your browser, not connected to a live hotel or payment service.",
    "Catalogue de démonstration — données simulées enregistrées localement dans votre navigateur, non reliées à un hôtel ou à un service de paiement réel.",
    "كتالوج تجريبي — بيانات محاكاة محفوظة محلياً في متصفحك، غير مرتبطة بفندق حقيقي أو خدمة دفع."
  ),
  overview: tr("Overview", "Aperçu", "نظرة عامة"),
  hotels: tr("Hotels", "Hôtels", "الفنادق"),
  restaurants: tr("Restaurants", "Restaurants", "المطاعم"),
  activities: tr("Activities", "Activités", "الأنشطة"),
  culture: tr("Culture", "Culture", "الثقافة"),
  transport: tr("Transport", "Transport", "النقل"),
  viewDetails: tr("View details", "Voir les détails", "عرض التفاصيل"),
  book: tr("Book", "Réserver", "احجز"),
  choose: tr("Choose", "Choisir", "اختيار"),
  perNight: tr("per night", "par nuit", "لليلة"),
  from: tr("From", "À partir de", "ابتداءً من"),
  real: tr("Verified property", "Établissement vérifié", "مؤسسة موثّقة"),
  fictive: tr("Fictional demo", "Fictif (démo)", "خيالي (تجريبي)"),
  search: tr("Search", "Rechercher", "بحث"),
  type: tr("Property type", "Type d’établissement", "نوع المؤسسة"),
  maxPrice: tr("Max price / night", "Prix max / nuit", "الحد الأقصى / ليلة"),
  amenities: tr("Amenities", "Équipements", "التجهيزات"),
  sort: tr("Sort", "Trier", "الترتيب"),
  priceAsc: tr("Price: low to high", "Prix croissant", "السعر: تصاعدي"),
  priceDesc: tr("Price: high to low", "Prix décroissant", "السعر: تنازلي"),
  nameSort: tr("Name", "Nom", "الاسم"),
  all: tr("All", "Tous", "الكل"),
  clear: tr("Clear filters", "Effacer les filtres", "مسح الفلاتر"),
  empty: tr("No results", "Aucun résultat", "لا توجد نتائج"),
  loading: tr("Loading…", "Chargement…", "جار التحميل…"),
  description: tr("Description", "Description", "الوصف"),
  rooms: tr("Rooms", "Chambres", "الغرف"),
  reviews: tr("Reviews", "Avis", "التقييمات"),
  location: tr("Location", "Localisation", "الموقع"),
  gallery: tr("Gallery", "Galerie", "المعرض"),
  map: tr("View on map", "Voir sur la carte", "عرض على الخريطة"),
  directions: tr("Directions", "Itinéraire", "الاتجاهات"),
  checkIn: tr("Arrival", "Arrivée", "الوصول"),
  checkOut: tr("Departure", "Départ", "المغادرة"),
  guests: tr("Guests", "Voyageurs", "المسافرون"),
  guestRooms: tr("Rooms", "Chambres", "الغرف"),
  fullName: tr("Full name", "Nom complet", "الاسم الكامل"),
  phone: tr("Phone", "Téléphone", "الهاتف"),
  emailOpt: tr("Email (optional)", "E-mail (facultatif)", "البريد الإلكتروني (اختياري)"),
  requests: tr("Special requests", "Demandes particulières", "طلبات خاصة"),
  bookingRequest: tr("Booking request", "Demande de réservation", "طلب حجز"),
  sendRequest: tr("Send request", "Envoyer la demande", "إرسال الطلب"),
  nights: tr("Nights", "Nuits", "الليالي"),
  total: tr("Estimated total", "Total estimé", "المجموع التقديري"),
  available: tr("Available", "Disponible", "متوفر"),
  soldOut: tr("Unavailable for these dates", "Indisponible pour ces dates", "غير متوفر لهذه التواريخ"),
  pending: tr("Pending", "En attente", "قيد الانتظار"),
  confirmed: tr("Confirmed", "Confirmée", "مؤكدة"),
  completed: tr("Completed", "Terminée", "مكتملة"),
  cancelled: tr("Cancelled", "Annulée", "ملغاة"),
  paid: tr("Paid", "Payée", "مؤداة"),
  unpaid: tr("Unpaid", "Non payée", "غير مؤداة"),
  reference: tr("Reference", "Référence", "المرجع"),
  copySummary: tr("Copy summary", "Copier le récapitulatif", "نسخ الملخص"),
  copied: tr("Summary copied", "Récapitulatif copié", "تم نسخ الملخص"),
  admin: tr("Administration", "Administration", "الإدارة"),
  hotelsAdmin: tr("Manage hotels", "Gestion des hôtels", "تدبير الفنادق"),
  roomsAdmin: tr("Manage rooms", "Gestion des chambres", "تدبير الغرف"),
  amenitiesAdmin: tr("Manage amenities", "Gestion des équipements", "تدبير التجهيزات"),
  bookingsAdmin: tr("Manage bookings", "Gestion des réservations", "تدبير الحجوزات"),
  commissionsAdmin: tr("Manage commissions", "Gestion des commissions", "تدبير العمولات"),
  add: tr("Add", "Ajouter", "إضافة"),
  edit: tr("Edit", "Modifier", "تعديل"),
  delete: tr("Delete", "Supprimer", "حذف"),
  save: tr("Save", "Enregistrer", "حفظ"),
  cancel: tr("Cancel", "Annuler", "إلغاء"),
  publish: tr("Publish", "Publier", "نشر"),
  hide: tr("Hide", "Masquer", "إخفاء"),
  published: tr("Published", "Publié", "منشور"),
  hidden: tr("Hidden", "Masqué", "مخفي"),
  close: tr("Close", "Fermer", "إغلاق"),
  confirm: tr("Confirm", "Confirmer", "تأكيد"),
  complete: tr("Mark as completed", "Marquer comme terminée", "إنهاء الحجز"),
  markPaid: tr("Mark as paid", "Marquer comme payée", "تسجيل الأداء"),
  reset: tr("Reset demo data", "Réinitialiser les données de démo", "إعادة ضبط البيانات التجريبية"),
  totalCount: tr("Total", "Total", "المجموع"),
  amount: tr("Amount", "Montant", "المبلغ"),
  price: tr("Price", "Prix", "الثمن"),
  status: tr("Status", "Statut", "الحالة"),
  rate: tr("Commission rate", "Taux de commission", "نسبة العمولة"),
  hotel: tr("Hotel", "Hôtel", "الفندق"),
  destination: tr("Destination", "Destination", "الوجهة"),
  client: tr("Client", "Client", "الزبون"),
  actions: tr("Actions", "Actions", "الإجراءات"),
  date: tr("Date", "Date", "التاريخ"),
  month: tr("Month", "Mois", "الشهر"),
  monthlyChart: tr("Monthly commissions", "Commissions mensuelles", "العمولات الشهرية"),
  demoDisclaimerEmpty: tr("Fictional reviews are not generated; only verified sources are shown.",
    "Aucun avis fictif n’est généré ; seules les sources vérifiées sont indiquées.",
    "لا يتم إنشاء تقييمات خيالية؛ تظهر المصادر الموثّقة فقط."),
};

const ICONS = {
  Accessibility, AirVent, ArrowLeft, ArrowRight, ArrowUpRight, Bath, BedDouble, Banknote,
  BarChart3, Bell, Binoculars, BookOpen, Building2, Bus, CalendarDays, Car, Check, CheckCheck,
  ChevronDown, ChevronLeft, ChevronRight, Clock, Cloud, CloudLightning, CloudRain, CloudSun,
  Coffee, Compass, Copy, CupSoda, DoorOpen, Droplets, Dumbbell, Eye, EyeOff, Footprints,
  Globe, House, Image: ImageIcon, KeyRound, Landmark, LayoutGrid, Lock, Mail, Map: MapIcon, MapPin,
  Menu, MessageCircle, Mountain, MountainSnow, Pencil, Phone, Plus, RotateCcw, Sailboat,
  Search, Settings2, ShieldCheck, SlidersHorizontal, Snowflake, Sparkles, Star, Sun, Sunset,
  Trash2, Trees, Tv, User, Users, Utensils, Wallet, Waves, Wind, X,
};

export const ic = (name: string, cls = "") =>
  `<i data-lucide="${esc(name)}"${cls ? ` class="${esc(cls)}"` : ""} aria-hidden="true"></i>`;
export function drawDemoIcons() {
  createIcons({ icons: ICONS, attrs: { "aria-hidden": "true" } });
}
export const money = (v: number | string) => `${new Intl.NumberFormat(lang).format(Number(v) || 0)} DH`;
export const pct = (v: number | string) => `${new Intl.NumberFormat(lang).format(Number(v) || 0)}%`;
const opt = (value: string | number, label: string, selected?: unknown) =>
  `<option value="${esc(value)}"${String(value) === String(selected ?? "") ? " selected" : ""}>${esc(label)}</option>`;
const field = (label: string, inner: string, hint = "") =>
  `<label class="demo-field"><span>${label}</span>${inner}${hint ? `<small>${hint}</small>` : ""}</label>`;
export const badge = (text: string, kind: string) => `<span class="demo-badge demo-badge--${esc(kind)}">${esc(text)}</span>`;
const statusKind = (s: string) => ({ pending: "warn", confirmed: "ok", completed: "info", cancelled: "danger", paid: "ok", unpaid: "warn", published: "ok", hidden: "muted", maintenance: "warn", unavailable: "danger", available: "ok" }[s] || "muted");
const statusLabel = (s: string) => ({ pending: D.pending, confirmed: D.confirmed, completed: D.completed, cancelled: D.cancelled, paid: D.paid, unpaid: D.unpaid, published: D.published, hidden: D.hidden, available: D.available, unavailable: D.soldOut, maintenance: tr("Maintenance", "Maintenance", "الصيانة") }[s] || s);

let toastTimer = 0;
export function notify(message: string, error = false) {
  let box = document.querySelector<HTMLElement>("#demo-toast");
  if (!box) {
    box = document.createElement("div");
    box.id = "demo-toast";
    box.setAttribute("role", "status");
    box.setAttribute("aria-live", "polite");
    document.body.append(box);
  }
  box.className = `demo-toast${error ? " demo-toast--error" : ""}`;
  box.innerHTML = `${ic(error ? "x" : "check")}<span>${esc(message)}</span>`;
  box.hidden = false;
  drawDemoIcons();
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => { box!.hidden = true; }, 4500);
}
const errText = (e: unknown) => {
  const code = e instanceof Error ? e.message : String(e);
  const map: Record<string, string> = {
    check_in: tr("Arrival date must be today or later.", "La date d’arrivée ne peut pas être antérieure à aujourd’hui.", "تاريخ الوصول لا يمكن أن يكون قبل اليوم."),
    check_out: tr("Departure must be after arrival.", "La date de départ doit être postérieure à l’arrivée.", "المغادرة يجب أن تكون بعد الوصول."),
    guests: tr("Enter at least one guest.", "Indiquez au moins un voyageur.", "أدخل مسافراً واحداً على الأقل."),
    rooms: tr("Enter at least one room.", "Indiquez au moins une chambre.", "أدخل غرفة واحدة على الأقل."),
    capacity: tr("Guest count exceeds room capacity.", "Le nombre de voyageurs dépasse la capacité des chambres.", "عدد المسافرين يتجاوز سعة الغرف."),
    unavailable: tr("Not enough rooms available for these dates.", "Pas assez de chambres disponibles pour ces dates.", "لا توجد غرف كافية لهذه التواريخ."),
    customer_name: tr("Enter your full name.", "Veuillez saisir votre nom complet.", "أدخل الاسم الكامل."),
    phone: tr("Enter a valid phone number (+212…).", "Saisissez un numéro de téléphone valide (+212…).", "أدخل رقم هاتف صالح (+212…)."),
    email: tr("Enter a valid email address.", "Saisissez une adresse e-mail valide.", "أدخل بريداً إلكترونياً صالحاً."),
    stay_not_finished: tr("The stay has not ended yet.", "Le séjour n’est pas encore terminé.", "الإقامة مازال ما سالاتش."),
    invalid_transition: tr("This status change is not allowed.", "Ce changement de statut est impossible.", "هاد التغيير فالحالة ما مسموحش."),
    amenity_in_use: tr("Remove this amenity from all hotels and rooms first.", "Retirez cet équipement des hôtels et des chambres avant de le supprimer.", "أزل هاد التجهيز من جميع الفنادق والغرف أولاً."),
    existing_bookings: tr("Cannot delete a room with active bookings.", "Impossible de supprimer une chambre ayant des réservations actives.", "لا يمكن حذف غرفة بها حجوزات نشطة."),
    invalid_data: tr("Please check the form fields.", "Vérifiez les champs du formulaire.", "راجع الخانات ديال الاستمارة."),
    not_found: tr("Item not found.", "Élément introuvable.", "العنصر غير موجود."),
  };
  return map[code] || tr("An error occurred.", "Une erreur est survenue.", "وقع خطأ.");
};

const destName = (id: number) => L(DESTINATIONS.find((d) => d.id === id)?.name);
const hotelName = (id: number, s: DemoState = getState()) => L(s.hotels.find((h) => h.id === id)?.name);
const roomName = (id: number, s: DemoState = getState()) => L(s.rooms.find((r) => r.id === id)?.name);
const typeLabel = (t: string) => L(HOTEL_TYPES[t]) || t;
const coverOf = (h: Hotel) => h.images.find((i) => i.kind === "cover")?.path || h.images[0]?.path || "";
const galleryOf = (h: Hotel) => h.images.map((i) => i.path);
const amenityById = (id: number, s: DemoState = getState()) => s.amenities.find((a) => a.id === id);
const iconFor = (code: string) => ({
  wifi: "wifi", pool: "waves", parking: "car", "air-conditioning": "wind", restaurant: "utensils",
  breakfast: "coffee", spa: "sparkles", hammam: "droplets", gym: "dumbbell", terrace: "sunset",
  garden: "trees", "ocean-view": "binoculars", "mountain-view": "mountain", "private-bathroom": "bath",
  tv: "tv", minibar: "cup-soda", safe: "lock", balcony: "door-open", "room-service": "bell",
  shuttle: "bus", surf: "sailboat", hiking: "footprints", accessible: "accessibility", "family-rooms": "users",
}[code] || "check");

/* ============================================================
   DESTINATION SECONDARY NAVBAR
   ============================================================ */
export type DestinationTab = "overview" | "hotels" | "restaurants" | "activities" | "culture" | "transport";
const SECONDARY_TABS: { key: DestinationTab; icon: string; label: string; ours: boolean }[] = [
  { key: "overview", icon: "compass", label: D.overview, ours: false },
  { key: "hotels", icon: "building-2", label: D.hotels, ours: true },
  { key: "restaurants", icon: "utensils", label: D.restaurants, ours: false },
  { key: "activities", icon: "footprints", label: D.activities, ours: false },
  { key: "culture", icon: "landmark", label: D.culture, ours: false },
  { key: "transport", icon: "bus", label: D.transport, ours: false },
];
export function secondaryNav(active: DestinationTab, slug: string): string {
  return `<nav class="demo-subnav" aria-label="${tr("Destination sections", "Sections de la destination", "أقسام الوجهة")}">
    <div class="demo-subnav-track">${SECONDARY_TABS.map((tab) =>
      `<a class="demo-subnav-link${tab.key === active ? " is-active" : ""}" ${tab.key === active ? 'aria-current="page"' : ""}
        href="/destinations/${encodeURIComponent(slug)}${tab.key === "overview" ? "" : "/" + tab.key}">
        ${ic(tab.icon)}<span>${esc(tab.label)}</span>${tab.ours ? "" : `<small>${ic("arrow-up-right")}</small>`}
      </a>`).join("")}</div></nav>`;
}

/* ============================================================
   DESTINATION HOTELS GRID
   ============================================================ */
export function renderDestinationHotels(destinationSlug: string, target: HTMLElement) {
  // Demo IDs are private to its localStorage catalogue. Join via the stable city slug,
  // never via a coincidentally equal database ID.
  const destination = DESTINATIONS.find((d) => d.slug === destinationSlug);
  if (!destination) {
    target.innerHTML = `<div class="demo-empty">${D.empty}</div>`;
    return;
  }
  const destinationId = destination.id;
  const render = () => {
    const state = getState();
    const amenities = state.amenities;
    const hotels = listHotels({ destinationId });
    const allTypes = [...new Set(hotels.map((h) => h.type))];
    const current = new URLSearchParams(location.search);
    const filters: Filters = {
      q: current.get("q") || "", type: current.get("type") || "",
      maxPrice: current.get("maxPrice") ? Number(current.get("maxPrice")) : undefined,
      amenityIds: current.getAll("amenity").map(Number),
      sort: (current.get("sort") as Filters["sort"]) || "price-asc",
    };
    const filtered = hotels.filter((h) =>
      (!filters.type || h.type === filters.type)
      && (!filters.maxPrice || h.priceFrom <= filters.maxPrice)
      && (!filters.amenityIds?.length || filters.amenityIds.every((id) => h.amenityIds.includes(id)))
      && (!filters.q || `${h.name.en} ${h.name.fr} ${h.name.ar} ${h.zone.en} ${h.zone.fr}`.toLowerCase().includes(filters.q.toLowerCase()))
    ).sort((a, b) => filters.sort === "price-desc" ? b.priceFrom - a.priceFrom
      : filters.sort === "name" ? a.name.en.localeCompare(b.name.en) : a.priceFrom - b.priceFrom);

    target.innerHTML = `<div class="demo-notice">${ic("shield-check")}<span><strong>${D.demo}:</strong> ${D.demoNote}</span></div>
      <form class="demo-filters" id="demo-hotel-filters">
        ${field(`${ic("search")} ${D.search}`, `<input type="search" name="q" value="${esc(filters.q || "")}" placeholder="${esc(D.search)}">`)}
        ${field(`${ic("layout-grid")} ${D.type}`, `<select name="type">${opt("", D.all, filters.type)}${allTypes.map((v) => opt(v, typeLabel(v), filters.type)).join("")}</select>`)}
        ${field(`${ic("sliders-horizontal")} ${D.maxPrice}`, `<select name="maxPrice">${opt("", D.all, filters.maxPrice)}${[400, 600, 850, 1200, 1600].map((v) => opt(v, money(v), filters.maxPrice)).join("")}</select>`)}
        ${field(`${ic("sliders-horizontal")} ${D.sort}`, `<select name="sort">${opt("price-asc", D.priceAsc, filters.sort)}${opt("price-desc", D.priceDesc, filters.sort)}${opt("name", D.nameSort, filters.sort)}</select>`)}
        <fieldset class="demo-amenity-filter"><legend>${ic("sparkles")} ${D.amenities}</legend>
          ${amenities.slice(0, 12).map((a) => `<label><input type="checkbox" name="amenity" value="${a.id}" ${filters.amenityIds?.includes(a.id) ? "checked" : ""}>${ic(iconFor(a.code))} ${L(a.label)}</label>`).join("")}
        </fieldset>
        <button type="submit" class="demo-btn demo-btn--primary">${ic("search")} ${D.search}</button>
        <button type="button" class="demo-btn" id="demo-clear">${ic("x")} ${D.clear}</button>
      </form>
      <p class="demo-count">${filtered.length} / ${hotels.length} ${D.hotels}</p>
      ${filtered.length ? `<div class="demo-hotel-grid">${filtered.map((h) => hotelCard(h, amenities)).join("")}</div>`
        : `<div class="demo-empty">${ic("search")}<p>${D.empty}</p><button type="button" class="demo-btn" id="demo-empty-clear">${D.clear}</button></div>`}`;
    const form = $<HTMLFormElement>("#demo-hotel-filters", target);
    form.onsubmit = (e) => {
      e.preventDefault();
      const f = new FormData(form);
      const next = new URLSearchParams();
      for (const [k, v] of f) if (v) next.append(k, String(v));
      history.replaceState({}, "", `${location.pathname}${next.size ? "?" + next : ""}`);
      render();
    };
    const clear = () => { history.replaceState({}, "", location.pathname); render(); };
    $("#demo-clear", target).onclick = clear;
    $("#demo-empty-clear", target)?.addEventListener("click", clear);
    drawDemoIcons();
  };
  target.innerHTML = `<p class="demo-loading">${D.loading}</p>`;
  render();
  return subscribe(render);
}

function hotelCard(h: Hotel, amenities: Amenity[]): string {
  const top = h.amenityIds.slice(0, 4).map((id) => amenities.find((a) => a.id === id)).filter(Boolean) as Amenity[];
  const href = `/demo/hotels/${h.id}-${encodeURIComponent(h.slug)}`;
  return `<article class="demo-hotel-card">
    <a class="demo-hotel-card__media" href="${href}" aria-label="${L(h.name)}">
      <img src="${esc(coverOf(h))}" alt="${L(h.name)} — ${esc(D.hotels)}" loading="lazy" width="800" height="450">
      <span class="demo-hotel-card__tag">${badge(h.real ? D.real : D.fictive, h.real ? "info" : "muted")}</span>
    </a>
    <div class="demo-hotel-card__body">
      <small>${ic("map-pin")} ${L(h.zone)} · ${typeLabel(h.type)}</small>
      <h3><a href="${href}">${L(h.name)}</a></h3>
      <div class="demo-stars" aria-label="${h.stars} / 5">${"★".repeat(h.stars)}<span>${"★".repeat(5 - h.stars)}</span></div>
      <p>${L(h.shortDescription)}</p>
      <ul class="demo-chip-list">${top.map((a) => `<li>${ic(iconFor(a.code))} ${L(a.label)}</li>`).join("")}</ul>
      <div class="demo-hotel-card__foot">
        <strong>${D.from} ${money(h.priceFrom)} <small>/ ${D.perNight}</small></strong>
        <div><a class="demo-btn" href="${href}">${ic("eye")} ${D.viewDetails}</a><a class="demo-btn demo-btn--primary" href="${href}#booking">${ic("calendar-days")} ${D.book}</a></div>
      </div>
    </div>
  </article>`;
}

/* ============================================================
   HOTEL DETAIL PAGE
   ============================================================ */
export function renderHotelDetail(hotelId: number, target: HTMLElement) {
  const render = () => {
    const state = getState();
    const hotel = state.hotels.find((h) => h.id === hotelId);
    if (!hotel || !hotel.published) {
      target.innerHTML = `<div class="wrap demo-empty">${ic("building-2")}<h2>${D.empty}</h2><a class="demo-btn" href="/#destinations">${tr("Back to destinations", "Retour aux destinations", "العودة للوجهات")}</a></div>`;
      drawDemoIcons(); return;
    }
    const rooms = listRooms(hotel.id);
    const dest = DESTINATIONS.find((d) => d.id === hotel.destinationId);
    const gallery = galleryOf(hotel);
    const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${hotel.lat},${hotel.lon}`)}`;
    document.title = `${hotel.name[lang] || hotel.name.en} · Explore Souss`;
    target.innerHTML = `<div class="wrap demo-detail">
      <nav class="demo-breadcrumb" aria-label="${tr("Breadcrumbs", "Fil d’Ariane", "مسار التنقل")}">
        <a href="/">${ic("house")} ${tr("Home", "Accueil", "الرئيسية")}</a><span>›</span>
        <a href="/destinations/${esc(dest?.slug || "")}">${destName(hotel.destinationId)}</a><span>›</span>
        <a href="/destinations/${esc(dest?.slug || "")}/hotels">${D.hotels}</a><span>›</span>
        <span aria-current="page">${L(hotel.name)}</span>
      </nav>
      <div class="demo-notice">${ic("shield-check")}<span><strong>${D.demo}:</strong> ${D.demoNote}${hotel.photoNote ? ` ${esc(hotel.photoNote)}` : ""}</span></div>
      <section class="demo-hero">
        <img class="demo-hero__img" src="${esc(coverOf(hotel))}" alt="${L(hotel.name)} — ${D.gallery}" width="1600" height="900">
        <div class="demo-hero__content">
          ${badge(hotel.real ? D.real : D.fictive, hotel.real ? "info" : "muted")}
          <h1>${ic("building-2")} ${L(hotel.name)}</h1>
          <p>${ic("map-pin")} ${L(hotel.zone)} · ${L(hotel.shortDescription)}</p>
          <div class="demo-hero__meta"><span class="demo-stars" aria-label="${hotel.stars}/5">${"★".repeat(hotel.stars)}<span>${"★".repeat(5 - hotel.stars)}</span></span>
            <span>${ic("bed-double")} ${D.from} ${money(hotel.priceFrom)} / ${D.perNight}</span></div>
          <div class="demo-hero__actions"><a class="demo-btn demo-btn--primary" href="#booking">${ic("calendar-days")} ${D.book}</a>
            <a class="demo-btn" href="${esc(maps)}" target="_blank" rel="noopener">${ic("map")} ${D.map} ${ic("arrow-up-right")}</a></div>
        </div>
      </section>
      <nav class="demo-anchors" aria-label="${tr("Page sections", "Sections de la page", "أقسام الصفحة")}">
        ${[["description", "book-open", D.description], ["rooms", "bed-double", D.rooms],
           ["amenities", "sparkles", D.amenities], ["reviews", "star", D.reviews], ["location", "map-pin", D.location]]
          .map(([id, icon, label]) => `<a href="#${id}">${ic(icon)} ${esc(label)}</a>`).join("")}
      </nav>
      <div class="demo-detail-grid">
        <div class="demo-detail-main">
          <section id="gallery" class="demo-gallery" aria-label="${D.gallery}">
            <div class="demo-gallery__frame"><img id="demo-main-photo" src="${esc(gallery[0] || "")}" alt="${L(hotel.name)} — 1" width="1200" height="800">
              <button type="button" class="demo-gallery__zoom" id="demo-zoom" aria-label="${tr("Enlarge", "Agrandir", "تكبير")}">${ic("search")}</button>
              ${gallery.length > 1 ? `<button type="button" class="demo-gallery__nav demo-gallery__nav--prev" data-step="-1" aria-label="${tr("Previous photo", "Photo précédente", "الصورة السابقة")}">${ic("chevron-left")}</button>
                <button type="button" class="demo-gallery__nav demo-gallery__nav--next" data-step="1" aria-label="${tr("Next photo", "Photo suivante", "الصورة التالية")}">${ic("chevron-right")}</button>
                <span class="demo-gallery__counter" id="demo-counter">1 / ${gallery.length}</span>` : ""}
            </div>
            <div class="demo-gallery__thumbs">${gallery.map((p, i) =>
              `<button type="button" data-photo="${i}" aria-label="${tr("Photo", "Photo", "صورة")} ${i + 1}" aria-pressed="${i === 0}"><img src="${esc(p)}" alt="" loading="lazy" width="120" height="80"></button>`).join("")}</div>
          </section>
          <section id="description" class="demo-section"><h2>${ic("book-open")} ${D.description}</h2><p>${L(hotel.longDescription)}</p>
            <dl class="demo-facts">
              <div><dt>${ic("building-2")} ${typeLabel(hotel.type)}</dt><dd>${L(hotel.zone)}</dd></div>
              <div><dt>${ic("calendar-days")} ${tr("Check-in / Check-out", "Arrivée / Départ", "الدخول / الخروج")}</dt><dd>${esc(hotel.checkIn)} / ${esc(hotel.checkOut)}</dd></div>
              <div><dt>${ic("phone")} ${D.phone}</dt><dd><bdi>${esc(hotel.phone)}</bdi></dd></div>
              <div><dt>${ic("mail")} Email</dt><dd><bdi>${esc(hotel.email)}</bdi></dd></div>
            </dl></section>
          <section id="rooms" class="demo-section"><h2>${ic("bed-double")} ${D.rooms}</h2>
            <div class="demo-room-list">${rooms.map((r) => roomCard(r, state)).join("")}</div></section>
          <section id="amenities" class="demo-section"><h2>${ic("sparkles")} ${D.amenities}</h2>
            <ul class="demo-amenity-grid">${hotel.amenityIds.map((id) => amenityById(id, state)).filter(Boolean)
              .map((a) => `<li>${ic(iconFor(a!.code))}<div><strong>${L(a!.label)}</strong><small>${esc(a!.category)}</small><p>${L(a!.description)}</p></div></li>`).join("")}</ul></section>
          <section id="reviews" class="demo-section"><h2>${ic("star")} ${D.reviews}</h2>
            <p class="demo-muted">${D.demoDisclaimerEmpty}${hotel.real
              ? ` ${tr("Verified third-party ratings (e.g. Hyatt / Google Maps) are available on the provider’s official page:", "Les évaluations vérifiées (Hyatt / Google Maps) sont disponibles sur la page officielle du prestataire :", "التقييمات الموثّقة متوفرة في الصفحة الرسمية للمؤسسة:")} <a href="${esc(hotel.website || "#")}" target="_blank" rel="noopener">${esc(hotel.website || "")}</a>`
              : ""}</p></section>
          <section id="location" class="demo-section"><h2>${ic("map-pin")} ${D.location}</h2>
            <p>${ic("map-pin")} ${esc(hotel.address)}</p>
            <p class="demo-coords">${ic("compass")} ${esc(hotel.lat)}, ${esc(hotel.lon)}</p>
            ${!hotel.real ? `<p class="demo-muted">${tr("Approximate demo location in a plausible area — this fictional property does not exist on Google Maps.", "Localisation approximative de démonstration dans une zone plausible — cet établissement fictif n’existe pas sur Google Maps.", "موقع تجريبي تقريبي في منطقة معقولة — هاد المؤسسة الخيالية ما كاينةش فخرائط غوغل.")}</p>` : ""}
            <div class="demo-location-actions"><a class="demo-btn demo-btn--primary" href="${esc(maps)}" target="_blank" rel="noopener">${ic("map")} ${D.map}</a>
              <a class="demo-btn" href="https://www.google.com/maps/dir/?api=1&destination=${esc(hotel.lat)},${esc(hotel.lon)}" target="_blank" rel="noopener">${ic("arrow-up-right")} ${D.directions}</a></div>
          </section>
        </div>
        <aside id="booking" class="demo-booking-panel">${bookingPanel(hotel, rooms)}</aside>
      </div>
    </div>`;
    setupGallery(gallery, L(hotel.name));
    const form = $<HTMLFormElement>("#demo-booking-form", target);
    if (form) setupBookingForm(form, hotel, rooms);
    drawDemoIcons();
  };
  render();
  return subscribe(render);
}

function roomCard(r: Room, state: DemoState): string {
  const ams = r.amenityIds.map((id) => amenityById(id, state)).filter(Boolean) as Amenity[];
  return `<article class="demo-room-card">
    <img src="${esc(r.image)}" alt="${L(r.name)}" loading="lazy" width="600" height="400">
    <div><h3>${ic("bed-double")} ${L(r.name)}</h3>
      <p>${L(r.description)}</p>
      <ul class="demo-room-meta"><li>${ic("users")} ${r.capacity} ${D.guests}</li><li>${ic("bed-double")} ${L(r.bedType)}</li><li>${ic("layout-grid")} ${r.area} m²</li></ul>
      <ul class="demo-chip-list">${ams.slice(0, 5).map((a) => `<li>${ic(iconFor(a.code))} ${L(a.label)}</li>`).join("")}</ul>
      <div class="demo-room-card__foot"><strong>${money(r.pricePerNight)} <small>/ ${D.perNight}</small></strong>
        ${r.status === "available"
          ? `<button type="button" class="demo-btn demo-btn--primary" data-choose-room="${r.id}">${ic("calendar-days")} ${D.choose}</button>`
          : badge(statusLabel(r.status), statusKind(r.status))}</div>
    </div></article>`;
}

function bookingPanel(hotel: Hotel, rooms: Room[]): string {
  const bookable = rooms.filter((r) => r.status === "available");
  if (!bookable.length) return `<h2>${ic("calendar-days")} ${D.bookingRequest}</h2><p>${D.empty}</p>`;
  return `<div class="demo-booking-sticky"><h2>${ic("calendar-days")} ${D.bookingRequest}</h2>
    <p class="demo-muted">${tr("No account required · initial status: Pending", "Sans compte · statut initial : En attente", "بلا حساب · الحالة الأولية: قيد الانتظار")}</p>
    <form id="demo-booking-form" class="demo-form" novalidate>
      ${field(`${ic("bed-double")} ${tr("Room type", "Type de chambre", "نوع الغرفة")}`,
        `<select name="roomId" required>${bookable.map((r) => `<option value="${r.id}">${L(r.name)} — ${money(r.pricePerNight)}</option>`).join("")}</select>`)}
      <div class="demo-form-grid">
        ${field(`${ic("calendar-days")} ${D.checkIn}`, `<input type="date" name="checkIn" required>`)}
        ${field(`${ic("calendar-days")} ${D.checkOut}`, `<input type="date" name="checkOut" required>`)}
      </div>
      <div class="demo-form-grid">
        ${field(`${ic("users")} ${D.guests}`, `<input type="number" name="guests" min="1" value="2" required>`)}
        ${field(`${ic("key-round")} ${D.guestRooms}`, `<input type="number" name="rooms" min="1" max="5" value="1" required>`)}
      </div>
      ${field(`${ic("user")} ${D.fullName}`, `<input type="text" name="customerName" autocomplete="name" required maxlength="120">`)}
      ${field(`${ic("phone")} ${D.phone}`, `<input type="tel" name="customerPhone" autocomplete="tel" placeholder="+212 6…" required maxlength="35">`)}
      ${field(`${ic("mail")} ${D.emailOpt}`, `<input type="email" name="customerEmail" autocomplete="email" maxlength="254">`)}
      ${field(`${ic("message-circle")} ${D.requests}`, `<textarea name="specialRequests" maxlength="2000" rows="3"></textarea>`)}
      <p id="demo-availability" class="demo-availability" aria-live="polite"></p>
      <output id="demo-estimate" class="demo-estimate" aria-live="polite"></output>
      <p id="demo-form-error" class="demo-error" role="alert"></p>
      <button class="demo-btn demo-btn--primary demo-btn--full" type="submit">${ic("calendar-days")} ${D.sendRequest}</button>
      <small>${tr("Frontend estimate only, subject to backend validation.", "Estimation Frontend uniquement, sous réserve de validation Backend.", "تقدير أمامي فقط رهن التحقق من الخلفية.")}</small>
    </form></div>`;
}

function setupBookingForm(form: HTMLFormElement, hotel: Hotel, rooms: Room[]) {
  const $f = <T extends HTMLElement = HTMLElement>(s: string) => form.querySelector<T>(s)!;
  const roomSel = $f<HTMLSelectElement>('[name="roomId"]');
  const checkIn = $f<HTMLInputElement>('[name="checkIn"]');
  const checkOut = $f<HTMLInputElement>('[name="checkOut"]');
  const guests = $f<HTMLInputElement>('[name="guests"]');
  const qty = $f<HTMLInputElement>('[name="rooms"]');
  const est = $f("#demo-estimate"), avail = $f("#demo-availability"), err = $f("#demo-form-error");
  const submit = $f<HTMLButtonElement>('[type="submit"]');
  const min = new Date();
  checkIn.min = checkOut.min = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Casablanca" }).format(min);
  const room = () => rooms.find((r) => r.id === Number(roomSel.value))!;
  const update = () => {
    err.textContent = "";
    const r = room();
    const nights = checkIn.value && checkOut.value ? nightsBetween(checkIn.value, checkOut.value) : 0;
    const q = Math.max(1, Number(qty.value) || 1);
    guests.max = String(r.capacity * q);
    if (nights >= 1) {
      const a = availability(r.id, checkIn.value, checkOut.value);
      avail.innerHTML = q <= a.remaining
        ? `${ic("check")} ${a.remaining} ${D.available.toLowerCase()}`
        : `${ic("x")} ${D.soldOut} (${a.remaining})`;
      const total = r.pricePerNight * nights * q;
      est.innerHTML = `<span>${money(r.pricePerNight)} × ${nights} ${D.nights} × ${q} ${D.guestRooms}</span><strong>${money(total)}</strong>`;
    } else {
      avail.textContent = "";
      est.innerHTML = `<strong>${money(r.pricePerNight)} / ${D.perNight}</strong>`;
    }
    drawDemoIcons();
  };
  form.oninput = update;
  form.onchange = update;
  document.querySelectorAll<HTMLButtonElement>("[data-choose-room]").forEach((b) => {
    b.onclick = () => {
      roomSel.value = b.dataset.chooseRoom!;
      update();
      $("#booking").scrollIntoView({ behavior: "smooth", block: "start" });
      checkIn.focus({ preventScroll: true });
    };
  });
  update();
  form.onsubmit = (e) => {
    e.preventDefault();
    err.textContent = "";
    submit.disabled = true;
    submit.innerHTML = `${ic("rotate-ccw")} ${D.loading}`;
    drawDemoIcons();
    try {
      const f = new FormData(form);
      const input: BookingInput = {
        hotelId: hotel.id, roomId: Number(f.get("roomId")),
        checkIn: String(f.get("checkIn") || ""), checkOut: String(f.get("checkOut") || ""),
        guests: Number(f.get("guests")), rooms: Number(f.get("rooms")),
        customerName: String(f.get("customerName") || ""),
        customerPhone: String(f.get("customerPhone") || ""),
        customerEmail: String(f.get("customerEmail") || ""),
        specialRequests: String(f.get("specialRequests") || ""),
      };
      const b = createBooking(input);
      const summary = [
        `${tr("Hello, I would like to request a reservation.", "Bonjour, je souhaite demander une réservation.", "مرحباً، أود طلب حجز.")}`,
        `${D.hotel}: ${hotel.name[lang] || hotel.name.en}`,
        `${D.rooms}: ${roomName(b.roomId)}`,
        `${D.checkIn}: ${b.checkIn}`,
        `${D.checkOut}: ${b.checkOut}`,
        `${D.nights}: ${b.nights}`,
        `${D.guests}: ${b.guests}`,
        `${D.guestRooms}: ${b.rooms}`,
        `${D.total}: ${money(b.total)} DH`,
        `${D.fullName}: ${b.customerName}`,
        `${D.reference}: ${b.reference}`,
      ].join("\n");
      const whatsapp = hotel.real && phoneValid(hotel.whatsapp)
        ? `<a class="demo-btn demo-btn--primary" href="https://wa.me/${esc(hotel.whatsapp.replace(/[^\d]/g, ""))}?text=${encodeURIComponent(summary)}" target="_blank" rel="noopener">${ic("message-circle")} WhatsApp</a>` : "";
      $("#booking").innerHTML = `<div class="demo-booking-sticky demo-success" role="status" tabindex="-1">
        ${ic("check")}<h2>${tr("Request saved", "Demande enregistrée", "تم تسجيل الطلب")}</h2>
        <p>${tr("Demo booking created (not sent to any real hotel). Status:", "Réservation de démonstration créée (non transmise à un hôtel réel). Statut :", "حجز تجريبي (لم يُرسل لأي فندق حقيقي). الحالة:")} ${badge(D.pending, "warn")}</p>
        <p>${D.reference}: <strong><bdi>${esc(b.reference)}</bdi></strong></p>
        <p>${D.total}: <strong>${money(b.total)}</strong></p>
        <pre class="demo-summary">${esc(summary)}</pre>
        <div class="demo-hero__actions"><button type="button" class="demo-btn" id="demo-copy">${ic("copy")} ${D.copySummary}</button>${whatsapp}</div>
      </div>`;
      $<HTMLButtonElement>("#demo-copy").onclick = () => {
        void navigator.clipboard?.writeText(summary).then(() => notify(D.copied));
      };
      drawDemoIcons();
    } catch (error) {
      err.textContent = errText(error);
    } finally {
      submit.disabled = false;
    }
  };
}

function setupGallery(photos: string[], alt: string) {
  const frame = document.querySelector<HTMLElement>(".demo-gallery__frame")!;
  const main = $<HTMLImageElement>("#demo-main-photo");
  const counter = document.querySelector<HTMLElement>("#demo-counter");
  let index = 0;
  const select = (i: number) => {
    index = (i + photos.length) % photos.length;
    main.src = photos[index];
    main.alt = `${alt} · ${index + 1}`;
    if (counter) counter.textContent = `${index + 1} / ${photos.length}`;
    document.querySelectorAll<HTMLButtonElement>(".demo-gallery__thumbs [data-photo]")
      .forEach((b, n) => b.setAttribute("aria-pressed", String(n === index)));
  };
  document.querySelectorAll<HTMLButtonElement>(".demo-gallery__thumbs [data-photo]")
    .forEach((b) => b.onclick = () => select(Number(b.dataset.photo)));
  frame.querySelectorAll<HTMLButtonElement>("[data-step]")
    .forEach((b) => b.onclick = () => select(index + Number(b.dataset.step)));
  const dlg = $<HTMLDialogElement>("dialog");
  const showLightbox = () => {
    dlg.innerHTML = `<button class="close" aria-label="${D.close}">×</button><img src="${esc(photos[index])}" alt="${esc(alt)} · ${index + 1}">
      ${photos.length > 1 ? `<div class="slide"><button data-lb="-1" aria-label="${tr("Previous photo", "Photo précédente", "الصورة السابقة")}">‹</button>${index + 1} / ${photos.length}<button data-lb="1" aria-label="${tr("Next photo", "Photo suivante", "الصورة التالية")}">›</button></div>` : ""}`;
    dlg.querySelector<HTMLButtonElement>(".close")!.onclick = () => dlg.close();
    dlg.querySelectorAll<HTMLButtonElement>("[data-lb]").forEach((b) => b.onclick = () => {
      select(index + Number(b.dataset.lb));
      showLightbox();
    });
    if (!dlg.open) dlg.showModal();
  };
  $<HTMLButtonElement>("#demo-zoom").onclick = showLightbox;
  document.onkeydown = (e) => {
    if (!dlg.open) return;
    if (e.key === "Escape") dlg.close();
    if (e.key === "ArrowRight") select(index + (document.documentElement.dir === "rtl" ? -1 : 1));
    if (e.key === "ArrowLeft") select(index + (document.documentElement.dir === "rtl" ? 1 : -1));
    if (dlg.open) showLightbox();
  };
}

/* ============================================================
   DEMO ADMIN CONSOLE
   ============================================================ */
type AdminTab = "hotels" | "rooms" | "amenities" | "bookings" | "commissions";
const ADMIN_TABS: { key: AdminTab; icon: string; label: string }[] = [
  { key: "hotels", icon: "building-2", label: D.hotelsAdmin },
  { key: "rooms", icon: "bed-double", label: D.roomsAdmin },
  { key: "amenities", icon: "sparkles", label: D.amenitiesAdmin },
  { key: "bookings", icon: "calendar-days", label: D.bookingsAdmin },
  { key: "commissions", icon: "wallet", label: D.commissionsAdmin },
];

export function renderDemoAdmin(target: HTMLElement) {
  let tab: AdminTab = (location.hash.slice(1) as AdminTab) || "hotels";
  if (!ADMIN_TABS.some((x) => x.key === tab)) tab = "hotels";
  let roomDest = "", roomHotel = "";
  const bFilters: Filters = {}, cFilters: Filters = {};
  target.innerHTML = `<div class="demo-admin">
    <div class="demo-admin__top"><div><h1>${ic("settings-2")} ${tr("Explore Souss — Demo admin", "Explore Souss — Admin démo", "إدارة العرض التجريبي")}</h1>
      <p class="demo-notice demo-notice--inline">${ic("shield-check")} ${D.demoNote}</p></div>
      <button type="button" class="demo-btn demo-btn--danger" id="demo-reset">${ic("rotate-ccw")} ${D.reset}</button></div>
    <nav class="demo-admin-tabs">${ADMIN_TABS.map((x) =>
      `<button type="button" data-demo-tab="${x.key}" aria-current="${tab === x.key}">${ic(x.icon)} ${esc(x.label)}</button>`).join("")}</nav>
    <section id="demo-admin-panel"></section></div>`;
  const panel = $<HTMLElement>("#demo-admin-panel");
  const draw = () => {
    target.querySelectorAll<HTMLButtonElement>("[data-demo-tab]").forEach((b) =>
      b.setAttribute("aria-current", String(b.dataset.demoTab === tab)));
    if (tab === "hotels") renderAdminHotels(panel);
    if (tab === "rooms") renderAdminRooms(panel, roomDest, roomHotel, (d, h) => { roomDest = d; roomHotel = h; draw(); });
    if (tab === "amenities") renderAdminAmenities(panel);
    if (tab === "bookings") renderAdminBookings(panel, bFilters, () => draw());
    if (tab === "commissions") renderAdminCommissions(panel, cFilters, () => draw());
    drawDemoIcons();
  };
  target.querySelectorAll<HTMLButtonElement>("[data-demo-tab]").forEach((b) => b.onclick = () => {
    tab = b.dataset.demoTab as AdminTab;
    history.replaceState({}, "", `#${tab}`);
    draw();
  });
  $<HTMLButtonElement>("#demo-reset").onclick = () => {
    if (confirm(tr("Reset all local demo modifications?", "Réinitialiser toutes les modifications locales de démo ?", "واش تعاود ضبط جميع التعديلات التجريبية؟"))) {
      resetDemo(); notify(tr("Demo data reset", "Données de démo réinitialisées", "تمت إعادة ضبط البيانات التجريبية"));
      draw();
    }
  };
  window.addEventListener("hashchange", () => {
    const next = location.hash.slice(1) as AdminTab;
    if (ADMIN_TABS.some((x) => x.key === next) && next !== tab) { tab = next; draw(); }
  });
  draw();
  return subscribe(draw);
}

const statsCards = (items: { label: string; value: string | number; icon: string }[]) =>
  `<div class="demo-stats">${items.map((i) => `<div class="demo-stat"><span>${ic(i.icon)} ${esc(i.label)}</span><strong>${esc(i.value)}</strong></div>`).join("")}</div>`;
const dataTable = (headers: string[], rows: (string | number)[][]) =>
  rows.length ? `<div class="demo-table-wrap" tabindex="0"><table class="demo-table"><thead><tr>${headers.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead>
    <tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`
    : `<div class="demo-empty">${ic("search")}<p>${D.empty}</p></div>`;
const action = (kind: string, id: number, iconName: string, label: string, extra = "") =>
  `<button type="button" class="demo-btn demo-btn--sm ${extra}" data-act="${kind}" data-id="${id}" title="${esc(label)}" aria-label="${esc(label)}">${ic(iconName)}<span>${esc(label)}</span></button>`;

function renderAdminHotels(panel: HTMLElement) {
  const s = getState();
  const q = panel.querySelector<HTMLInputElement>('[data-filter="q"]')?.value || "";
  const dest = panel.querySelector<HTMLSelectElement>('[data-filter="dest"]')?.value || "";
  const pub = panel.querySelector<HTMLSelectElement>('[data-filter="pub"]')?.value || "";
  const list = s.hotels.filter((h) => (!dest || h.destinationId === Number(dest))
    && (!pub || (h.published ? "1" : "0") === pub)
    && (!q || `${h.name.en} ${h.name.fr} ${h.name.ar}`.toLowerCase().includes(q.toLowerCase())));
  panel.innerHTML = `<h2>${ic("building-2")} ${D.hotelsAdmin}</h2>
    ${statsCards([{ label: D.totalCount, value: s.hotels.length, icon: "building-2" },
      { label: D.published, value: s.hotels.filter((h) => h.published).length, icon: "eye" },
      { label: D.hidden, value: s.hotels.filter((h) => !h.published).length, icon: "eye-off" }])}
    <form class="demo-filters demo-filters--admin" id="demo-admin-hotel-filters">
      ${field(ic("search") + " " + D.search, `<input data-filter="q" type="search" value="${esc(q)}">`)}
      ${field(ic("map-pin") + " " + D.destination, `<select data-filter="dest">${opt("", D.all, dest)}${DESTINATIONS.map((d) => opt(d.id, L(d.name), dest)).join("")}</select>`)}
      ${field(ic("eye") + " " + D.status, `<select data-filter="pub">${opt("", D.all, pub)}${opt("1", D.published, pub)}${opt("0", D.hidden, pub)}</select>`)}
      <button type="submit" class="demo-btn demo-btn--primary">${ic("search")} ${D.search}</button>
      <button type="button" class="demo-btn demo-btn--primary" id="demo-add-hotel">${ic("plus")} ${D.add}</button>
    </form>
    ${dataTable([D.hotel, D.destination, tr("Type", "Type", "النوع"), tr("Price", "Prix", "الثمن"), D.rate, tr("Origin", "Origine", "المصدر"), D.status, D.actions],
      list.map((h) => [
        `<div class="demo-cell-hotel"><img src="${esc(coverOf(h))}" alt="" loading="lazy" width="56" height="42"><div><strong>${L(h.name)}</strong><small>${L(h.zone)}</small></div></div>`,
        destName(h.destinationId), typeLabel(h.type), money(h.priceFrom), pct(h.commissionRate),
        badge(h.real ? D.real : D.fictive, h.real ? "info" : "muted"),
        badge(h.published ? D.published : D.hidden, h.published ? "ok" : "muted"),
        `<div class="demo-row-actions">${action("hotel-details", h.id, "eye", D.viewDetails)}
          ${action("hotel-edit", h.id, "pencil", D.edit)}
          ${action("hotel-publish", h.id, h.published ? "eye-off" : "eye", h.published ? D.hide : D.publish)}
          ${action("hotel-remove", h.id, "trash-2", D.delete, "demo-btn--danger")}</div>`
      ]))}`;
  $<HTMLFormElement>("#demo-admin-hotel-filters").onsubmit = (e) => { e.preventDefault(); renderAdminHotels(panel); };
  $<HTMLButtonElement>("#demo-add-hotel").onclick = () => hotelEditor(panel);
  panel.querySelectorAll<HTMLButtonElement>("[data-act]").forEach((b) => b.onclick = () => {
    const id = Number(b.dataset.id);
    const h = s.hotels.find((x) => x.id === id)!;
    try {
      if (b.dataset.act === "hotel-details") return hotelDetails(panel, h);
      if (b.dataset.act === "hotel-edit") return hotelEditor(panel, h);
      if (b.dataset.act === "hotel-publish") { setHotelPublished(id, !h.published); notify(h.published ? D.hidden : D.published); }
      if (b.dataset.act === "hotel-remove" && confirm(tr("Delete this hotel?", "Supprimer cet hôtel ?", "واش تمسح هاد الفندق؟"))) {
        removeHotel(id); notify(tr("Hotel deleted", "Hôtel supprimé", "تم حذف الفندق"));
      }
      renderAdminHotels(panel);
    } catch (e) { notify(errText(e), true); }
  });
  drawDemoIcons();
}

function hotelDetails(panel: HTMLElement, h: Hotel) {
  const s = getState();
  const rooms = listRooms(h.id);
  panel.innerHTML = `<button type="button" class="demo-btn" id="demo-back">${ic("arrow-left")} ${tr("Back", "Retour", "رجوع")}</button>
    <h2>${L(h.name)}</h2><div class="demo-notice">${ic("shield-check")} ${esc(h.dataSource)}${h.photoNote ? " · " + esc(h.photoNote) : ""}</div>
    <div class="demo-gallery__thumbs">${h.images.map((i) => `<button type="button" data-photo="${esc(i.path)}"><img src="${esc(i.path)}" alt="${L(i.alt)}" loading="lazy" width="120" height="80"></button>`).join("")}</div>
    ${statsCards([{ label: D.rooms, value: rooms.length, icon: "bed-double" },
      { label: D.amenities, value: h.amenityIds.length, icon: "sparkles" },
      { label: D.rate, value: pct(h.commissionRate), icon: "wallet" }])}
    <p>${L(h.longDescription)}</p>
    <dl class="demo-facts">
      <div><dt>${ic("map-pin")} ${tr("Address", "Adresse", "العنوان")}</dt><dd>${esc(h.address)} (${esc(h.lat)}, ${esc(h.lon)})</dd></div>
      <div><dt>${ic("phone")} ${D.phone}</dt><dd><bdi>${esc(h.phone)}</bdi></dd></div>
      <div><dt>${ic("mail")} Email</dt><dd><bdi>${esc(h.email)}</bdi></dd></div>
      <div><dt>${ic("calendar-days")} ${tr("Check-in / Check-out", "Arrivée / Départ", "الدخول / الخروج")}</dt><dd>${esc(h.checkIn)} / ${esc(h.checkOut)}</dd></div>
    </dl>
    <h3>${ic("sparkles")} ${D.amenities}</h3><ul class="demo-chip-list">${h.amenityIds.map((id) => amenityById(id, s))
      .filter(Boolean).map((a) => `<li>${ic(iconFor(a!.code))} ${L(a!.label)}</li>`).join("")}</ul>
    <h3>${ic("bed-double")} ${D.rooms}</h3>${rooms.map((r) => `<p>${L(r.name)} — ${money(r.pricePerNight)} · ${r.capacity} ${D.guests} · ${r.quantity} ${D.guestRooms}</p>`).join("")}`;
  $<HTMLButtonElement>("#demo-back").onclick = () => renderAdminHotels(panel);
  panel.querySelectorAll<HTMLButtonElement>("[data-photo]").forEach((b) => b.onclick = () => {
    const dlg = $<HTMLDialogElement>("dialog");
    dlg.innerHTML = `<button class="close" aria-label="${D.close}">×</button><img src="${esc(b.dataset.photo!)}" alt="">`;
    dlg.querySelector<HTMLButtonElement>(".close")!.onclick = () => dlg.close();
    dlg.showModal();
  });
  drawDemoIcons();
}

function hotelEditor(panel: HTMLElement, entry?: Hotel) {
  const s = getState();
  const lib = entry?.images.map((i) => i.path) || [];
  panel.innerHTML = `<button type="button" class="demo-btn" id="demo-back">${ic("arrow-left")} ${tr("Back", "Retour", "رجوع")}</button>
    <h2>${entry ? D.edit : D.add} · ${D.hotelsAdmin}</h2>
    <form id="demo-hotel-editor" class="demo-form demo-form--wide" novalidate>
      <div class="demo-form-grid demo-form-grid--3">
        ${field(`${ic("building-2")} ${D.name}`, `<input name="nameEn" required maxlength="120" value="${esc(entry?.name.en || "")}">`)}
        ${field("Nom (FR)", `<input name="nameFr" maxlength="120" value="${esc(entry?.name.fr || "")}">`)}
        ${field("الاسم (AR)", `<input name="nameAr" dir="rtl" maxlength="120" value="${esc(entry?.name.ar || "")}">`)}
      </div>
      <div class="demo-form-grid demo-form-grid--3">
        ${field(ic("map-pin") + " " + D.destination, `<select name="destinationId">${DESTINATIONS.map((d) => opt(d.id, L(d.name), entry?.destinationId || DESTINATIONS[0].id)).join("")}</select>`)}
        ${field(ic("layout-grid") + " " + D.type, `<select name="type">${Object.keys(HOTEL_TYPES).map((v) => opt(v, typeLabel(v), entry?.type || "hotel")).join("")}</select>`)}
        ${field(ic("star") + " " + tr("Stars", "Étoiles", "النجوم"), `<input name="stars" type="number" min="0" max="5" value="${entry?.stars ?? 3}">`)}
      </div>
      <div class="demo-form-grid">
        ${field(tr("Short description (EN)", "Description courte (EN)", "وصف مختصر (EN)"), `<textarea name="shortEn" required rows="2">${esc(entry?.shortDescription.en || "")}</textarea>`)}
        ${field("Description courte (FR)", `<textarea name="shortFr" rows="2">${esc(entry?.shortDescription.fr || "")}</textarea>`)}
        ${field("وصف مختصر (AR)", `<textarea name="shortAr" dir="rtl" rows="2">${esc(entry?.shortDescription.ar || "")}</textarea>`)}
      </div>
      <div class="demo-form-grid">
        ${field(tr("Full description (EN)", "Description complète (EN)", "وصف كامل (EN)"), `<textarea name="longEn" rows="3">${esc(entry?.longDescription.en || "")}</textarea>`)}
        ${field("Description complète (FR)", `<textarea name="longFr" rows="3">${esc(entry?.longDescription.fr || "")}</textarea>`)}
        ${field("الوصف الكامل (AR)", `<textarea name="longAr" dir="rtl" rows="3">${esc(entry?.longDescription.ar || "")}</textarea>`)}
      </div>
      <div class="demo-form-grid demo-form-grid--3">
        ${field(ic("map-pin") + " " + tr("Address", "Adresse", "العنوان"), `<input name="address" required maxlength="250" value="${esc(entry?.address || "")}">`)}
        ${field(tr("Latitude", "Latitude", "خط العرض"), `<input name="lat" type="number" step="any" value="${entry?.lat ?? 30.4278}">`)}
        ${field(tr("Longitude", "Longitude", "خط الطول"), `<input name="lon" type="number" step="any" value="${entry?.lon ?? -9.5981}">`)}
      </div>
      <div class="demo-form-grid demo-form-grid--3">
        ${field(ic("phone") + " " + D.phone, `<input name="phone" type="tel" required value="${esc(entry?.phone || "")}">`)}
        ${field("WhatsApp", `<input name="whatsapp" type="tel" value="${esc(entry?.whatsapp || "")}">`)}
        ${field(ic("mail") + " Email", `<input name="email" type="email" value="${esc(entry?.email || "")}">`)}
      </div>
      <div class="demo-form-grid demo-form-grid--3">
        ${field(ic("calendar-days") + " " + tr("Check-in", "Arrivée à partir de", "وقت الدخول"), `<input name="checkIn" type="time" value="${esc(entry?.checkIn || "14:00")}">`)}
        ${field(ic("calendar-days") + " " + tr("Check-out", "Départ avant", "وقت الخروج"), `<input name="checkOut" type="time" value="${esc(entry?.checkOut || "12:00")}">`)}
        ${field(ic("wallet") + " " + D.rate + " (%)", `<input name="commissionRate" type="number" min="0" max="100" step="0.01" required value="${entry?.commissionRate ?? 10}">`)}
      </div>
      <div class="demo-form-grid demo-form-grid--3">
        ${field(ic("banknote") + " " + tr("Indicative price / night", "Prix indicatif / nuit", "الثمن التقديري / ليلة"), `<input name="priceFrom" type="number" min="1" required value="${entry?.priceFrom ?? 600}">`)}
        ${field(ic("globe") + " " + tr("Website", "Site web", "الموقع"), `<input name="website" type="url" value="${esc(entry?.website || "")}">`)}
        ${field(ic("shield-check") + " " + tr("Origin", "Origine", "المصدر"), `<input name="dataSource" value="${esc(entry?.dataSource || "Fictional demonstration data")}">`)}
      </div>
      ${field(tr("Cancellation policy (EN)", "Conditions d’annulation (EN)", "سياسة الإلغاء (EN)"), `<textarea name="policyEn" rows="2">${esc(entry?.cancellationPolicy.en || "")}</textarea>`)}
      <fieldset><legend>${ic("sparkles")} ${D.amenities}</legend><div class="demo-check-grid">
        ${s.amenities.map((a) => `<label><input type="checkbox" name="amenityIds" value="${a.id}" ${entry?.amenityIds.includes(a.id) ? "checked" : ""}>${ic(iconFor(a.code))} ${L(a.label)}</label>`).join("")}</div></fieldset>
      <fieldset><legend>${ic("image")} ${tr("Images (path or library)", "Images (chemin ou bibliothèque)", "الصور (مسار أو مكتبة)")}</legend>
        <div class="demo-image-picker" id="demo-image-picker">
          <label>${ic("plus")} ${tr("Add image path", "Ajouter un chemin d’image", "إضافة مسار صورة")}<input type="text" id="demo-img-path" placeholder="/images/hotels/agadir/palais-argan/cover.webp"></label>
          <button type="button" class="demo-btn" id="demo-img-add">${ic("plus")} ${tr("Add", "Ajouter", "إضافة")}</button>
          <div class="demo-image-list">${lib.map((p) => `<div class="demo-image-item"><img src="${esc(p)}" alt="" loading="lazy" width="90" height="60"><input type="hidden" name="images" value="${esc(p)}"><button type="button" data-del-img="${esc(p)}">${ic("x")}</button></div>`).join("")}</div>
        </div></fieldset>
      <label class="demo-check"><input type="checkbox" name="published" ${entry?.published !== false ? "checked" : ""}>${D.published}</label>
      <p id="demo-editor-error" class="demo-error" role="alert"></p>
      <div class="demo-row-actions"><button class="demo-btn demo-btn--primary" type="submit">${ic("check")} ${D.save}</button>
        <button type="button" class="demo-btn" id="demo-cancel">${D.cancel}</button></div>
    </form>`;
  $<HTMLButtonElement>("#demo-back").onclick = $<HTMLButtonElement>("#demo-cancel").onclick = () => renderAdminHotels(panel);
  const picker = $<HTMLElement>("#demo-image-picker");
  const addImage = (path: string) => {
    if (!path) return;
    const div = document.createElement("div");
    div.className = "demo-image-item";
    div.innerHTML = `<img src="${esc(path)}" alt="" loading="lazy" width="90" height="60"><input type="hidden" name="images" value="${esc(path)}"><button type="button" data-del-img="${esc(path)}">${ic("x")}</button>`;
    picker.querySelector(".demo-image-list")!.append(div);
    drawDemoIcons();
  };
  $<HTMLButtonElement>("#demo-img-add").onclick = () => {
    addImage($<HTMLInputElement>("#demo-img-path").value.trim());
    $<HTMLInputElement>("#demo-img-path").value = "";
  };
  picker.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>("[data-del-img]");
    if (b) b.closest(".demo-image-item")?.remove();
  };
  $<HTMLFormElement>("#demo-hotel-editor").onsubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget as HTMLFormElement);
    const err = $<HTMLElement>("#demo-editor-error");
    err.textContent = "";
    try {
      const images = f.getAll("images").map(String);
      const rate = Number(f.get("commissionRate"));
      saveHotel({
        id: entry?.id, destinationId: Number(f.get("destinationId")), type: String(f.get("type")),
        name: { en: String(f.get("nameEn")), fr: String(f.get("nameFr")), ar: String(f.get("nameAr")) },
        zone: entry?.zone || { en: String(f.get("address")), fr: String(f.get("address")), ar: String(f.get("address")) },
        shortDescription: { en: String(f.get("shortEn")), fr: String(f.get("shortFr")), ar: String(f.get("shortAr")) },
        longDescription: { en: String(f.get("longEn") || f.get("shortEn")), fr: String(f.get("longFr") || f.get("shortFr")), ar: String(f.get("longAr") || f.get("shortAr")) },
        address: String(f.get("address")), lat: Number(f.get("lat")), lon: Number(f.get("lon")),
        phone: String(f.get("phone")), whatsapp: String(f.get("whatsapp") || f.get("phone")),
        email: String(f.get("email")), website: String(f.get("website")) || undefined,
        checkIn: String(f.get("checkIn")), checkOut: String(f.get("checkOut")),
        commissionRate: rate, priceFrom: Number(f.get("priceFrom")),
        stars: Number(f.get("stars")), dataSource: String(f.get("dataSource")),
        published: f.has("published"), amenityIds: f.getAll("amenityIds").map(Number),
        images: images.length ? images.map((p, i) => ({ path: p, kind: i === 0 ? "cover" as const : "terrace" as const, alt: { en: p, fr: p, ar: p } })) : entry?.images,
        cancellationPolicy: { en: String(f.get("policyEn")), fr: entry?.cancellationPolicy.fr || "", ar: entry?.cancellationPolicy.ar || "" },
      });
      notify(tr("Hotel saved", "Hôtel enregistré", "تم حفظ الفندق"));
      renderAdminHotels(panel);
    } catch (error) { err.textContent = errText(error); }
  };
  drawDemoIcons();
}

function renderAdminRooms(panel: HTMLElement, destId: string, hotelId: string, onChange: (d: string, h: string) => void) {
  const s = getState();
  const hotels = s.hotels.filter((h) => !destId || h.destinationId === Number(destId));
  const rooms = listRooms(Number(hotelId) || undefined).filter((r) => hotels.some((h) => h.id === r.hotelId));
  panel.innerHTML = `<h2>${ic("bed-double")} ${D.roomsAdmin}</h2>
    <div class="demo-filters demo-filters--admin">
      ${field(ic("map-pin") + " " + D.destination, `<select id="demo-room-dest">${opt("", D.all, destId)}${DESTINATIONS.map((d) => opt(d.id, L(d.name), destId)).join("")}</select>`)}
      ${field(ic("building-2") + " " + D.hotel, `<select id="demo-room-hotel">${opt("", D.all, hotelId)}${hotels.map((h) => opt(h.id, L(h.name), hotelId)).join("")}</select>`)}
      <button type="button" class="demo-btn demo-btn--primary" id="demo-add-room">${ic("plus")} ${D.add}</button>
    </div>
    ${hotelId ? `<p class="demo-muted">${hotelName(Number(hotelId), s)} · ${rooms.length} ${D.rooms}</p>` : ""}
    ${dataTable([D.rooms, D.hotel, D.price, tr("Capacity", "Capacité", "السعة"), tr("Units", "Unités", "الوحدات"), D.status, D.actions],
      rooms.map((r) => [
        `<div class="demo-cell-hotel"><img src="${esc(r.image)}" alt="" loading="lazy" width="56" height="42"><div><strong>${L(r.name)}</strong><small>${r.area} m²</small></div></div>`,
        hotelName(r.hotelId, s), money(r.pricePerNight), `${r.capacity} ${D.guests}`, r.quantity,
        badge(statusLabel(r.status), statusKind(r.status)),
        `<div class="demo-row-actions">${action("room-edit", r.id, "pencil", D.edit)}
          ${action("room-toggle", r.id, r.status === "available" ? "eye-off" : "eye", r.status === "available" ? D.hide : D.publish)}
          ${action("room-remove", r.id, "trash-2", D.delete, "demo-btn--danger")}</div>`
      ]))}`;
  $<HTMLSelectElement>("#demo-room-dest").onchange = (e) => onChange((e.target as HTMLSelectElement).value, "");
  $<HTMLSelectElement>("#demo-room-hotel").onchange = (e) => onChange(destId, (e.target as HTMLSelectElement).value);
  $<HTMLButtonElement>("#demo-add-room").onclick = () => roomEditor(panel, hotelId ? Number(hotelId) : undefined);
  panel.querySelectorAll<HTMLButtonElement>("[data-act]").forEach((b) => b.onclick = () => {
    const r = s.rooms.find((x) => x.id === Number(b.dataset.id))!;
    try {
      if (b.dataset.act === "room-edit") return roomEditor(panel, r.hotelId, r);
      if (b.dataset.act === "room-toggle") saveRoom({ ...r, status: r.status === "available" ? "unavailable" : "available" });
      if (b.dataset.act === "room-remove" && confirm(tr("Delete this room?", "Supprimer cette chambre ?", "واش تمسح هاد الغرفة؟"))) { removeRoom(r.id); notify(tr("Room deleted", "Chambre supprimée", "تم حذف الغرفة")); }
      renderAdminRooms(panel, destId, hotelId, onChange);
    } catch (e) { notify(errText(e), true); }
  });
  drawDemoIcons();
}

function roomEditor(panel: HTMLElement, hotelId?: number, entry?: Room) {
  const s = getState();
  const hotel = s.hotels.find((h) => h.id === hotelId || h.id === entry?.hotelId);
  if (!hotel) { notify(tr("Select a hotel first.", "Sélectionnez d’abord un hôtel.", "اختار فندق أولاً."), true); return; }
  panel.innerHTML = `<button type="button" class="demo-btn" id="demo-back">${ic("arrow-left")} ${tr("Back", "Retour", "رجوع")}</button>
    <h2>${entry ? D.edit : D.add} · ${D.roomsAdmin} — ${L(hotel.name)}</h2>
    <form id="demo-room-editor" class="demo-form demo-form--wide" novalidate>
      <div class="demo-form-grid demo-form-grid--3">
        ${field(ic("bed-double") + " " + tr("Name (EN)", "Nom (EN)", "الاسم (EN)"), `<input name="nameEn" required value="${esc(entry?.name.en || "")}">`)}
        ${field("Nom (FR)", `<input name="nameFr" value="${esc(entry?.name.fr || "")}">`)}
        ${field("الاسم (AR)", `<input name="nameAr" dir="rtl" value="${esc(entry?.name.ar || "")}">`)}
      </div>
      <div class="demo-form-grid demo-form-grid--3">
        ${field(tr("Price / night", "Prix / nuit", "الثمن / ليلة"), `<input name="pricePerNight" type="number" min="1" step="0.01" required value="${entry?.pricePerNight ?? 650}">`)}
        ${field(tr("Capacity", "Capacité", "السعة"), `<input name="capacity" type="number" min="1" required value="${entry?.capacity ?? 2}">`)}
        ${field(tr("Units", "Unités", "الوحدات"), `<input name="quantity" type="number" min="1" required value="${entry?.quantity ?? 3}">`)}
      </div>
      <div class="demo-form-grid demo-form-grid--3">
        ${field(tr("Beds", "Lits", "الأسرة"), `<input name="beds" type="number" min="1" value="${entry?.beds ?? 1}">`)}
        ${field(tr("Area (m²)", "Superficie (m²)", "المساحة (م²)"), `<input name="area" type="number" min="1" value="${entry?.area ?? 28}">`)}
        ${field(D.status, `<select name="status">${opt("available", D.available, entry?.status)}${opt("unavailable", tr("Unavailable", "Indisponible", "غير متوفر"), entry?.status)}${opt("maintenance", tr("Maintenance", "Maintenance", "الصيانة"), entry?.status)}</select>`)}
      </div>
      <div class="demo-form-grid">
        ${field(tr("Bed type (EN)", "Type de lit (EN)", "نوع السرير (EN)"), `<input name="bedTypeEn" value="${esc(entry?.bedType.en || "1 double bed")}">`)}
        ${field("Type de lit (FR)", `<input name="bedTypeFr" value="${esc(entry?.bedType.fr || "1 lit double")}">`)}
        ${field("نوع السرير (AR)", `<input name="bedTypeAr" dir="rtl" value="${esc(entry?.bedType.ar || "سرير مزدوج")}">`)}
      </div>
      ${field(tr("Description (EN)", "Description (EN)", "الوصف (EN)"), `<textarea name="descEn" rows="2">${esc(entry?.description.en || "")}</textarea>`)}
      ${field(tr("Room image", "Image de la chambre", "صورة الغرفة"), `<select name="image">${hotel.images.map((i) => opt(i.path, i.kind, entry?.image || "")).join("")}</select>`)}
      <fieldset><legend>${ic("sparkles")} ${D.amenities}</legend><div class="demo-check-grid">
        ${s.amenities.map((a) => `<label><input type="checkbox" name="amenityIds" value="${a.id}" ${entry?.amenityIds.includes(a.id) ? "checked" : ""}>${ic(iconFor(a.code))} ${L(a.label)}</label>`).join("")}</div></fieldset>
      <p id="demo-editor-error" class="demo-error" role="alert"></p>
      <div class="demo-row-actions"><button class="demo-btn demo-btn--primary" type="submit">${ic("check")} ${D.save}</button>
        <button type="button" class="demo-btn" id="demo-cancel">${D.cancel}</button></div>
    </form>`;
  $<HTMLButtonElement>("#demo-back").onclick = $<HTMLButtonElement>("#demo-cancel").onclick = () =>
    renderAdminRooms(panel, "", String(hotel.id), () => {});
  $<HTMLFormElement>("#demo-room-editor").onsubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget as HTMLFormElement);
    const err = $<HTMLElement>("#demo-editor-error");
    err.textContent = "";
    try {
      saveRoom({
        id: entry?.id, hotelId: hotel.id,
        name: { en: String(f.get("nameEn")), fr: String(f.get("nameFr")), ar: String(f.get("nameAr")) },
        pricePerNight: Number(f.get("pricePerNight")), capacity: Number(f.get("capacity")),
        quantity: Number(f.get("quantity")), beds: Number(f.get("beds")), area: Number(f.get("area")),
        status: String(f.get("status")) as Room["status"],
        bedType: { en: String(f.get("bedTypeEn")), fr: String(f.get("bedTypeFr")), ar: String(f.get("bedTypeAr")) },
        description: { en: String(f.get("descEn")), fr: entry?.description.fr || "", ar: entry?.description.ar || "" },
        image: String(f.get("image")), amenityIds: f.getAll("amenityIds").map(Number),
      });
      notify(tr("Room saved", "Chambre enregistrée", "تم حفظ الغرفة"));
      renderAdminRooms(panel, "", String(hotel.id), () => {});
    } catch (error) { err.textContent = errText(error); }
  };
  drawDemoIcons();
}

function renderAdminAmenities(panel: HTMLElement) {
  const s = getState();
  panel.innerHTML = `<h2>${ic("sparkles")} ${D.amenitiesAdmin}</h2>
    ${statsCards([{ label: D.totalCount, value: s.amenities.length, icon: "sparkles" }])}
    <button type="button" class="demo-btn demo-btn--primary" id="demo-add-amenity">${ic("plus")} ${D.add}</button>
    ${dataTable([ic("sparkles") + " " + tr("Icon", "Icône", "الأيقونة"), tr("Name (EN / FR / AR)", "Nom (EN / FR / AR)", "الاسم (EN / FR / AR)"), tr("Category", "Catégorie", "الفئة"), D.actions],
      s.amenities.map((a) => [
        `${ic(iconFor(a.code))} <code>${esc(a.icon)}</code>`,
        `<strong>${L(a.label)}</strong><br><small>${esc(a.label.en)} · ${esc(a.label.fr)} · ${esc(a.label.ar)}</small>`,
        esc(a.category),
        `<div class="demo-row-actions">${action("amenity-edit", a.id, "pencil", D.edit)}${action("amenity-remove", a.id, "trash-2", D.delete, "demo-btn--danger")}</div>`
      ]))}
    <p id="demo-editor-error" class="demo-error" role="alert"></p>`;
  $<HTMLButtonElement>("#demo-add-amenity").onclick = () => amenityEditor(panel);
  panel.querySelectorAll<HTMLButtonElement>("[data-act]").forEach((b) => b.onclick = () => {
    const a = s.amenities.find((x) => x.id === Number(b.dataset.id))!;
    if (b.dataset.act === "amenity-edit") return amenityEditor(panel, a);
    if (confirm(tr("Delete this amenity?", "Supprimer cet équipement ?", "واش تمسح هاد التجهيز؟"))) {
      try { removeAmenity(a.id); notify(tr("Amenity deleted", "Équipement supprimé", "تم حذف التجهيز")); renderAdminAmenities(panel); }
      catch (e) { $<HTMLElement>("#demo-editor-error").textContent = errText(e); }
    }
  });
  drawDemoIcons();
}

function amenityEditor(panel: HTMLElement, entry?: Amenity) {
  const icons = ["wifi", "waves", "car", "wind", "utensils", "coffee", "sparkles", "droplets", "dumbbell", "sunset", "trees", "binoculars", "mountain", "bath", "tv", "cup-soda", "lock", "door-open", "bell", "bus", "sailboat", "footprints", "accessibility", "users"];
  panel.innerHTML = `<button type="button" class="demo-btn" id="demo-back">${ic("arrow-left")} ${tr("Back", "Retour", "رجوع")}</button>
    <h2>${entry ? D.edit : D.add} · ${D.amenitiesAdmin}</h2>
    <form id="demo-amenity-editor" class="demo-form demo-form--wide" novalidate>
      <div class="demo-form-grid demo-form-grid--3">
        ${field("Name (EN)", `<input name="en" required value="${esc(entry?.label.en || "")}">`)}
        ${field("Nom (FR)", `<input name="fr" value="${esc(entry?.label.fr || "")}">`)}
        ${field("الاسم (AR)", `<input name="ar" dir="rtl" value="${esc(entry?.label.ar || "")}">`)}
      </div>
      <div class="demo-form-grid">
        ${field(tr("Category", "Catégorie", "الفئة"), `<input name="category" value="${esc(entry?.category || "Services")}">`)}
        ${field(ic("sparkles") + " " + tr("Icon", "Icône", "الأيقونة"), `<select name="icon">${icons.map((v) => opt(v, v, entry?.icon || "sparkles")).join("")}</select>`)}
        ${field(ic("image") + " " + tr("Optional image", "Image facultative", "صورة اختيارية"), `<input name="image" value="${esc(entry?.image || "")}">`)}
      </div>
      ${field(tr("Description (EN)", "Description (EN)", "الوصف (EN)"), `<textarea name="description" rows="2">${esc(entry?.description.en || "")}</textarea>`)}
      <div class="demo-row-actions"><button class="demo-btn demo-btn--primary" type="submit">${ic("check")} ${D.save}</button>
        <button type="button" class="demo-btn" id="demo-cancel">${D.cancel}</button></div>
    </form>`;
  $<HTMLButtonElement>("#demo-back").onclick = $<HTMLButtonElement>("#demo-cancel").onclick = () => renderAdminAmenities(panel);
  $<HTMLFormElement>("#demo-amenity-editor").onsubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget as HTMLFormElement);
    const desc = String(f.get("description") || "");
    saveAmenity({
      id: entry?.id, icon: String(f.get("icon")), category: String(f.get("category")),
      image: String(f.get("image")) || undefined,
      label: { en: String(f.get("en")), fr: String(f.get("fr")), ar: String(f.get("ar")) },
      description: { en: desc, fr: desc, ar: desc },
    });
    notify(tr("Amenity saved", "Équipement enregistré", "تم حفظ التجهيز"));
    renderAdminAmenities(panel);
  };
  drawDemoIcons();
}

function renderAdminBookings(panel: HTMLElement, filters: Filters, refresh: () => void) {
  const s = getState();
  const list = listBookings(filters);
  const amount = list.reduce((sum, b) => sum + b.total, 0);
  panel.innerHTML = `<h2>${ic("calendar-days")} ${D.bookingsAdmin}</h2>
    ${statsCards([
      { label: D.totalCount, value: list.length, icon: "calendar-days" },
      { label: D.pending, value: list.filter((b) => b.status === "pending").length, icon: "clock" },
      { label: D.confirmed, value: list.filter((b) => b.status === "confirmed").length, icon: "check" },
      { label: D.completed, value: list.filter((b) => b.status === "completed").length, icon: "check-check" },
      { label: D.cancelled, value: list.filter((b) => b.status === "cancelled").length, icon: "x" },
      { label: D.amount, value: money(amount), icon: "wallet" },
    ])}
    <form class="demo-filters demo-filters--admin" id="demo-booking-filters">
      ${field(ic("search") + " " + D.search, `<input name="q" placeholder="${tr("Client, reference, phone", "Client, référence, téléphone", "الزبون، المرجع، الهاتف")}" value="${esc(filters.q || "")}">`)}
      ${field(ic("map-pin") + " " + D.destination, `<select name="destinationId">${opt("", D.all, filters.destinationId)}${DESTINATIONS.map((d) => opt(d.id, L(d.name), filters.destinationId)).join("")}</select>`)}
      ${field(ic("building-2") + " " + D.hotel, `<select name="hotelId">${opt("", D.all, filters.hotelId)}${s.hotels.map((h) => opt(h.id, L(h.name), filters.hotelId)).join("")}</select>`)}
      ${field(ic("eye") + " " + D.status, `<select name="status">${opt("", D.all, filters.status)}${["pending", "confirmed", "completed", "cancelled"].map((v) => opt(v, statusLabel(v), filters.status)).join("")}</select>`)}
      ${field(ic("calendar-days") + " " + tr("From date", "Depuis le", "من تاريخ"), `<input name="from" type="date" value="${esc(filters.from || "")}">`)}
      ${field(ic("calendar-days") + " " + tr("To date", "Jusqu’au", "إلى تاريخ"), `<input name="to" type="date" value="${esc(filters.to || "")}">`)}
      <button type="submit" class="demo-btn demo-btn--primary">${ic("search")} ${D.search}</button>
      <button type="button" class="demo-btn" id="demo-clear-bookings">${ic("x")} ${D.clear}</button>
    </form>
    ${dataTable([D.reference, D.client, D.phone, D.hotel, D.destination, D.rooms, D.checkIn, D.checkOut, D.nights, D.guests, tr("Rooms count", "Nb chambres", "عدد الغرف"), D.total, D.status, D.actions],
      list.map((b) => [
        `<bdi>${esc(b.reference)}</bdi>`, esc(b.customerName), `<bdi>${esc(b.customerPhone)}</bdi>`,
        hotelName(b.hotelId, s), destName(b.destinationId), roomName(b.roomId, s),
        b.checkIn, b.checkOut, b.nights, b.guests, b.rooms, money(b.total),
        badge(statusLabel(b.status), statusKind(b.status)),
        `<div class="demo-row-actions">${action("booking-details", b.id, "eye", D.viewDetails)}
          ${b.status === "pending" ? action("booking-confirmed", b.id, "check", D.confirm, "demo-btn--primary") : ""}
          ${["pending", "confirmed"].includes(b.status) ? action("booking-cancelled", b.id, "x", D.cancel, "demo-btn--danger") : ""}
          ${b.status === "confirmed" ? action("booking-completed", b.id, "check-check", D.complete) : ""}</div>`
      ]))}
    <p id="demo-admin-error" class="demo-error" role="alert"></p>`;
  $<HTMLFormElement>("#demo-booking-filters").onsubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget as HTMLFormElement);
    for (const k of Object.keys(filters)) delete (filters as Record<string, unknown>)[k];
    f.forEach((v, k) => { if (v) (filters as Record<string, unknown>)[k] = ["destinationId", "hotelId"].includes(k) ? Number(v) : String(v); });
    renderAdminBookings(panel, filters, refresh);
  };
  $<HTMLButtonElement>("#demo-clear-bookings").onclick = () => {
    for (const k of Object.keys(filters)) delete (filters as Record<string, unknown>)[k];
    renderAdminBookings(panel, filters, refresh);
  };
  panel.querySelectorAll<HTMLButtonElement>("[data-act]").forEach((b) => b.onclick = () => {
    const id = Number(b.dataset.id);
    const booking = s.bookings.find((x) => x.id === id)!;
    const act = b.dataset.act!;
    if (act === "booking-details") return bookingModal(booking, s);
    const status = act.replace("booking-", "");
    const prompt = status === "confirmed"
      ? tr("Has the property approved this booking?", "L’établissement a-t-il confirmé la réservation ?", "واش الفندق وافق على الحجز؟")
      : `${statusLabel(status)} ?`;
    if (!confirm(prompt)) return;
    try { transitionBooking(id, status); notify(statusLabel(status)); refresh(); }
    catch (e) { $<HTMLElement>("#demo-admin-error").textContent = errText(e); }
  });
  drawDemoIcons();
}

function bookingModal(b: Booking, s: DemoState) {
  const dlg = $<HTMLDialogElement>("dialog");
  dlg.innerHTML = `<article class="demo-modal"><button class="close" aria-label="${D.close}">×</button>
    <h2>${ic("calendar-days")} ${D.viewDetails} · <bdi>${esc(b.reference)}</bdi></h2>
    ${badge(statusLabel(b.status), statusKind(b.status))}
    <dl class="demo-facts">
      <div><dt>${D.client}</dt><dd>${esc(b.customerName)}</dd></div>
      <div><dt>${D.phone}</dt><dd><bdi>${esc(b.customerPhone)}</bdi></dd></div>
      <div><dt>${ic("mail")} Email</dt><dd><bdi>${esc(b.customerEmail || "—")}</bdi></dd></div>
      <div><dt>${D.hotel}</dt><dd>${hotelName(b.hotelId, s)}</dd></div>
      <div><dt>${D.destination}</dt><dd>${destName(b.destinationId)}</dd></div>
      <div><dt>${D.rooms}</dt><dd>${roomName(b.roomId, s)}</dd></div>
      <div><dt>${D.checkIn}</dt><dd>${b.checkIn}</dd></div>
      <div><dt>${D.checkOut}</dt><dd>${b.checkOut}</dd></div>
      <div><dt>${D.nights}</dt><dd>${b.nights}</dd></div>
      <div><dt>${D.guests}</dt><dd>${b.guests}</dd></div>
      <div><dt>${D.guestRooms}</dt><dd>${b.rooms}</dd></div>
      <div><dt>${tr("Price / night", "Prix / nuit", "الثمن / ليلة")}</dt><dd>${money(b.pricePerNight)}</dd></div>
      <div><dt>${D.total}</dt><dd>${money(b.total)}</dd></div>
      <div><dt>${D.requests}</dt><dd>${esc(b.specialRequests || "—")}</dd></div>
      <div><dt>${D.date}</dt><dd>${esc(b.createdAt)}</dd></div>
    </dl></article>`;
  dlg.querySelector<HTMLButtonElement>(".close")!.onclick = () => dlg.close();
  dlg.showModal();
}

function renderAdminCommissions(panel: HTMLElement, filters: Filters, refresh: () => void) {
  const s = getState();
  const list = listCommissions(filters);
  const total = list.reduce((sum, c) => sum + c.amount, 0);
  const paid = list.filter((c) => c.status === "paid").reduce((sum, c) => sum + c.amount, 0);
  const monthParts = new Intl.DateTimeFormat("en", { timeZone: "Africa/Casablanca", year: "numeric", month: "2-digit" }).formatToParts(new Date());
  const month = monthParts.find((p) => p.type === "year")!.value + "-" + monthParts.find((p) => p.type === "month")!.value;
  const monthly = new Map<string, number>();
  s.commissions.filter((c) => c.status === "paid" && c.paidAt).forEach((c) => {
    const key = c.paidAt!.slice(0, 7);
    monthly.set(key, (monthly.get(key) || 0) + c.amount);
  });
  const rows = [...monthly.entries()].sort();
  const max = Math.max(1, ...rows.map(([, v]) => v));
  panel.innerHTML = `<h2>${ic("wallet")} ${D.commissionsAdmin}</h2>
    ${statsCards([
      { label: D.total, value: money(total), icon: "wallet" },
      { label: D.paid, value: money(paid), icon: "check" },
      { label: D.unpaid, value: money(total - paid), icon: "clock" },
      { label: tr("Paid in selected month", "Payées pendant le mois sélectionné", "العمولات المؤداة في الشهر المحدد"), value: money(list.filter((c) => c.status === "paid" && c.paidAt?.startsWith(filters.month || month)).reduce((a, c) => a + c.amount, 0)), icon: "calendar-days" },
      { label: tr("Completed bookings", "Réservations terminées", "الحجوزات المكتملة"), value: s.bookings.filter((b) => b.status === "completed").length, icon: "check-check" },
    ])}
    <section class="demo-chart"><h3>${ic("bar-chart-3")} ${D.monthlyChart}</h3>
      ${rows.length ? `<ul>${rows.map(([m, v]) => `<li><bdi>${esc(m)}</bdi><span class="demo-chart__bar"><span style="width:${Math.round(v / max * 100)}%"></span></span><strong>${money(v)}</strong></li>`).join("")}</ul>` : `<p class="demo-muted">${D.empty}</p>`}</section>
    <form class="demo-filters demo-filters--admin" id="demo-commission-filters">
      ${field(ic("building-2") + " " + D.hotel, `<select name="hotelId">${opt("", D.all, filters.hotelId)}${s.hotels.map((h) => opt(h.id, L(h.name), filters.hotelId)).join("")}</select>`)}
      ${field(ic("map-pin") + " " + D.destination, `<select name="destinationId">${opt("", D.all, filters.destinationId)}${DESTINATIONS.map((d) => opt(d.id, L(d.name), filters.destinationId)).join("")}</select>`)}
      ${field(ic("calendar-days") + " " + D.month, `<input name="month" type="month" value="${esc(filters.month || "")}">`)}
      ${field(ic("eye") + " " + D.status, `<select name="paymentStatus">${opt("", D.all, filters.paymentStatus)}${opt("paid", D.paid, filters.paymentStatus)}${opt("unpaid", D.unpaid, filters.paymentStatus)}</select>`)}
      <button type="submit" class="demo-btn demo-btn--primary">${ic("search")} ${D.search}</button>
      <button type="button" class="demo-btn" id="demo-clear-commissions">${ic("x")} ${D.clear}</button>
    </form>
    ${dataTable([D.reference, tr("Booking", "Réservation", "الحجز"), D.hotel, D.destination, tr("Booking amount", "Montant réservation", "مبلغ الحجز"), D.rate, tr("Commission", "Commission", "العمولة"), tr("Hotel share", "Part hôtel", "حصة الفندق"), D.date, D.status, D.actions],
      list.map((c) => {
        const b = s.bookings.find((x) => x.id === c.bookingId);
        return [
          `<bdi>${esc(c.reference)}</bdi>`, `<bdi>${esc(b?.reference || "—")}</bdi>`, hotelName(c.hotelId, s),
          destName(c.destinationId), money(c.bookingAmount), pct(c.rate), money(c.amount),
          money(c.hotelAmount), esc(c.createdAt.slice(0, 10)),
          badge(statusLabel(c.status), statusKind(c.status)),
          c.status === "unpaid" ? action("commission-pay", c.id, "check", D.markPaid, "demo-btn--primary") : "—"
        ];
      }))}
    <p id="demo-admin-error" class="demo-error" role="alert"></p>`;
  $<HTMLFormElement>("#demo-commission-filters").onsubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget as HTMLFormElement);
    for (const k of Object.keys(filters)) delete (filters as Record<string, unknown>)[k];
    f.forEach((v, k) => { if (v) (filters as Record<string, unknown>)[k] = ["destinationId", "hotelId"].includes(k) ? Number(v) : String(v); });
    renderAdminCommissions(panel, filters, refresh);
  };
  $<HTMLButtonElement>("#demo-clear-commissions").onclick = () => {
    for (const k of Object.keys(filters)) delete (filters as Record<string, unknown>)[k];
    renderAdminCommissions(panel, filters, refresh);
  };
  panel.querySelectorAll<HTMLButtonElement>("[data-act]").forEach((b) => b.onclick = () => {
    if (!confirm(tr("Record this commission payment?", "Enregistrer le paiement de cette commission ?", "واش تسجل أداء هاد العمولة؟"))) return;
    try { payCommission(Number(b.dataset.id)); notify(D.paid); refresh(); }
    catch (e) { $<HTMLElement>("#demo-admin-error").textContent = errText(e); }
  });
  drawDemoIcons();
}

