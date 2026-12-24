import { $, esc, icon, lang, main, pic, t } from "./shared";
import {
  amenitiesList, amenityIcons, availability, categories, drawLodgingIcons, empty, errorMessage,
  fromPrice, labels, loading, localized, lodgingApi, lodgingDescription, lodgingName, money, photoGallery,
  telephonePattern, today, type Amenity, type HotelCard, type HotelDetail, type Room,
} from "./lodging";

const renders = new WeakMap<HTMLElement, symbol>();
const hotelPath = (hotel: HotelCard) => {
  const name = hotel.name.normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 100);
  return `/destinations/${encodeURIComponent(hotel.destination_slug)}/hotels/${hotel.id}${name ? "-" + name : ""}`;
};

/** Shared with destination service tabs (Trello 19). */
export async function renderHotels(destinationId: number, target: HTMLElement) {
  const request = Symbol();
  renders.set(target, request);
  target.innerHTML = loading;
  try {
    const { hotels, amenities }: { hotels: HotelCard[]; amenities: Amenity[] } = await lodgingApi(`hotels?destination_id=${encodeURIComponent(destinationId)}`);
    if (renders.get(target) !== request) return;
    if (!hotels.length) {
      target.innerHTML = empty;
      return;
    }
    target.innerHTML = `<div class="lodging-grid">${hotels.map((hotel) => {
      const included = amenities.filter((amenity) => hotel.amenity_ids.includes(amenity.id));
      return `<article class="lodging-card">
        ${hotel.cover_image ? `<img src="${pic(hotel.cover_image)}" alt="" loading="lazy">` : ""}
        <div><small>${esc(localized(hotel.destination_name, hotel.destination_fr, hotel.destination_ar))} · ${esc(categories[hotel.category])}</small>
          <h3>${esc(lodgingName(hotel))}</h3><p>${fromPrice(hotel.price_per_night)}</p>
          ${included.length ? `<ul class="lodging-card-amenities">${included.map((amenity) =>
            `<li>${icon(amenityIcons.includes(amenity.icon) ? amenity.icon : "wifi")} ${esc(lodgingName(amenity))}</li>`).join("")}</ul>` : ""}
          <a class="pill" href="${hotelPath(hotel)}">${t("View details", "Voir les détails", "شوف التفاصيل")}</a>
        </div>
      </article>`;
    }).join("")}</div>`;
    drawLodgingIcons();
  } catch (error) {
    if (renders.get(target) !== request) return;
    target.innerHTML = `<p role="alert">${esc(errorMessage(error))} <button type="button">${labels.retry}</button></p>`;
    target.querySelector("button")!.onclick = () => renderHotels(destinationId, target);
  }
}

export async function hotelPage(id: string, destinationSlug?: string) {
  main.innerHTML = loading;
  let detail: { hotel: HotelDetail; rooms: Room[]; amenities: Amenity[] };
  try {
    const key = id.match(/^(\d+)(?:-[a-z0-9-]+)?$/)?.[1];
    if (!key) throw Error("Invalid hotel route");
    detail = await lodgingApi(`hotel?id=${encodeURIComponent(key)}`);
    if (destinationSlug && detail.hotel.destination_slug !== destinationSlug) throw Error("Wrong destination");
  } catch (error) {
    main.innerHTML = `<article class="wrap"><p role="alert">${esc(errorMessage(error))}</p><a class="pill" href="/#destinations">${labels.destination}</a></article>`;
    return;
  }
  const { hotel, rooms, amenities } = detail;
  const name = lodgingName(hotel);
  const description = lodgingDescription(hotel);
  const destination = localized(hotel.destination_name, hotel.destination_fr, hotel.destination_ar);
  const destinationPath = `/destinations/${encodeURIComponent(hotel.destination_slug)}`;
  const query = hotel.latitude !== null && hotel.longitude !== null
    ? `${hotel.latitude},${hotel.longitude}` : `${hotel.name}, ${hotel.address}, ${hotel.destination_name}, Maroc`;
  const maps = `https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(query)}`;
  document.title = `${name} · Explore Souss`;
  main.innerHTML = `<div class="wrap lodging-page">
    <nav class="lodging-breadcrumb" aria-label="${t("Breadcrumbs", "Fil d’Ariane", "مسار التنقل")}">
      <a href="/">${t("Home", "Accueil", "الرئيسية")}</a><span aria-hidden="true">›</span>
      <a href="${destinationPath}">${esc(destination)}</a><span aria-hidden="true">›</span>
      <a href="${destinationPath}#hotels">${labels.hotels}</a><span aria-hidden="true">›</span>
      <span aria-current="page">${esc(name)}</span>
    </nav>
    <section class="lodging-hero">
      <div id="hotel-photos"></div>
      <div class="lodging-heading">
        <small>${esc(categories[hotel.category])} · ${esc(destination)}</small>
        <h1><a href="${maps}" target="_blank" rel="noopener">${icon("map-pin")} ${esc(name)}</a></h1>
        <p>${esc(hotel.address)}</p>
        <p class="lodging-description">${esc(description.slice(0, 190))}${description.length > 190 ? "…" : ""}</p>
        <strong>${fromPrice(hotel.price_per_night)}</strong>
      </div>
    </section>
    <div class="lodging-columns">
      <div class="lodging-stack">
        <section><h2>${labels.description}</h2><p class="lodging-description">${esc(description)}</p></section>
        <section><h2>${labels.amenities}</h2>${amenitiesList(amenities, hotel.amenity_ids)}</section>
        <section><h2>${labels.rooms}</h2><div class="lodging-grid">${rooms.map((room) => `
          <article class="lodging-card">
            <div data-room-gallery="${room.id}"></div><div>
            <h3>${esc(room.name)}</h3><small>${esc(room.type)} · ${room.capacity} ${labels.number_of_guests}</small>
            <p>${money(room.price_per_night)} · ${t("per night", "par nuit", "لليلة")}</p>
            <details><summary>${labels.details}</summary><p class="lodging-description">${esc(lodgingDescription(room))}</p>
              <h4>${labels.amenities}</h4>${amenitiesList(amenities, room.amenity_ids)}
            </details>
            ${room.availability_status === "available" ? `<button type="button" class="lodging-link" data-book-room="${room.id}">${t("Choose this room", "Choisir cette chambre", "اختيار هاد الغرفة")}</button>` : ""}
            </div>
          </article>`).join("") || empty}</div>
        </section>
        <section>
          <h2>${t("Practical information", "Informations pratiques", "معلومات عملية")}</h2>
          <dl class="lodging-facts"><dt>${labels.check_in_time}</dt><dd>${esc(hotel.check_in_time.slice(0, 5))}</dd>
          <dt>${labels.check_out_time}</dt><dd>${esc(hotel.check_out_time.slice(0, 5))}</dd>
          <dt>${t("Address", "Adresse", "العنوان")}</dt><dd>${esc(hotel.address)}</dd>
          ${hotel.email ? `<dt>Email</dt><dd><a href="mailto:${esc(hotel.email)}">${esc(hotel.email)}</a></dd>` : ""}</dl>
          <div class="lodging-contact"><a class="pill" href="tel:${esc(hotel.phone)}">${icon("phone")} ${labels.phone}</a>
          <a class="pill" target="_blank" rel="noopener" href="https://wa.me/${esc(hotel.whatsapp.slice(1))}">WhatsApp</a>
          <a class="lodging-link" href="${maps}" target="_blank" rel="noopener">${icon("map-pin")} ${esc(name)}</a></div>
        </section>
        <section><h2>${labels.cancellation_policy}</h2><p class="lodging-description">${esc(localized(hotel.cancellation_policy, hotel.cancellation_policy_fr, hotel.cancellation_policy_ar))}</p></section>
      </div>
      <aside id="hotel-booking"></aside>
    </div>
  </div>`;
  const photos = [...new Set([hotel.cover_image, ...hotel.gallery].filter((photo): photo is string => !!photo))];
  $("#hotel-photos").append(photoGallery(photos, name, true));
  rooms.forEach((room) => $(`[data-room-gallery="${room.id}"]`).append(photoGallery(room.gallery, room.name)));
  bookingForm(hotel, rooms.filter((room) => room.availability_status === "available"));
  drawLodgingIcons();
}

function bookingForm(hotel: HotelDetail, rooms: Room[]) {
  const panel = $("#hotel-booking");
  const heading = t("Booking request", "Demande de réservation", "طلب الحجز");
  const submit = t("Send request", "Envoyer la demande", "إرسال الطلب");
  panel.innerHTML = `<h2>${heading}</h2>`;
  if (!rooms.length) {
    panel.insertAdjacentHTML("beforeend", `<p>${t("No bookable rooms.", "Aucune chambre réservable.", "ما كايناش غرف قابلة للحجز.")}</p>`);
    return;
  }
  panel.insertAdjacentHTML("beforeend", `<form class="lodging-form">
    <label>${labels.rooms}<select required name="room_id">${rooms.map((room) => `<option value="${room.id}">${esc(room.name)}</option>`).join("")}</select></label>
    <small id="room-summary" aria-live="polite"></small>
    <div class="lodging-form-grid">
      <label>${labels.check_in_date}<input required name="check_in_date" type="date" min="${today()}"></label>
      <label>${labels.check_out_date}<input required name="check_out_date" type="date" min="${today()}"></label>
    </div>
    <label>${labels.number_of_guests}<input required name="number_of_guests" type="number" min="1" step="1" value="1"></label>
    <label>${labels.customer_name}<input required name="customer_name" autocomplete="name" maxlength="120"></label>
    <label>${labels.phone}<input required name="customer_phone" type="tel" autocomplete="tel" pattern="${telephonePattern}" placeholder="+212…" maxlength="35"></label>
    <label>${t("Email (optional)", "E-mail (facultatif)", "البريد الإلكتروني (اختياري)")}<input name="customer_email" type="email" autocomplete="email" maxlength="254"></label>
    <label>${labels.special_requests}<textarea name="special_requests" maxlength="2000"></textarea></label>
    <output id="booking-estimate" aria-live="polite"></output>
    <small id="room-remaining" aria-live="polite"></small>
    <small id="booking-error" class="lodging-error" role="alert"></small>
    <button class="pill">${submit}</button>
  </form>`);
  const form = panel.querySelector("form")!;
  const roomSelect = form.elements.namedItem("room_id") as HTMLSelectElement;
  const start = form.elements.namedItem("check_in_date") as HTMLInputElement;
  const end = form.elements.namedItem("check_out_date") as HTMLInputElement;
  const guests = form.elements.namedItem("number_of_guests") as HTMLInputElement;
  const estimate = $("#booking-estimate");
  const remaining = $("#room-remaining");
  const error = $("#booking-error");
  let revision = 0;
  async function estimateStay() {
    const current = ++revision;
    const room = rooms.find(({ id }) => id === Number(roomSelect.value))!;
    guests.max = String(room.capacity);
    $("#room-summary").textContent = `${room.type} · ${room.capacity} ${labels.number_of_guests} · ${lodgingDescription(room)}`;
    const nights = (end.valueAsNumber - start.valueAsNumber) / 86400000;
    const validDates = nights > 0 && start.value >= today();
    end.setCustomValidity(end.value && start.value && nights <= 0
      ? t("Departure must be after arrival.", "La date de départ doit être postérieure à la date d’arrivée.", "المغادرة خاصها تكون من بعد الوصول.")
      : "");
    estimate.textContent = validDates ? `${nights} ${labels.number_of_nights} × ${money(room.price_per_night)} = ${money(nights * Number(room.price_per_night))}` : money(room.price_per_night);
    remaining.textContent = "";
    if (!validDates) return;
    const params = new URLSearchParams({ hotel_id: String(hotel.id), room_id: roomSelect.value, check_in_date: start.value, check_out_date: end.value });
    try {
      const result: { remaining: number } = await lodgingApi(`availability?${params}`);
      if (current === revision) remaining.textContent = result.remaining > 0
        ? `${result.remaining} · ${availability.available}` : availability.unavailable;
    } catch (err) {
      if (current === revision) remaining.textContent = errorMessage(err);
    }
  }
  form.oninput = () => { error.textContent = ""; };
  for (const field of [start, end, roomSelect]) field.onchange = estimateStay;
  void estimateStay();
  document.querySelectorAll<HTMLButtonElement>("[data-book-room]").forEach((button) => {
    button.onclick = () => {
      roomSelect.value = button.dataset.bookRoom!;
      void estimateStay();
      panel.scrollIntoView({ block: "start" });
      start.focus({ preventScroll: true });
    };
  });
  form.onsubmit = async (event) => {
    event.preventDefault();
    const button = form.querySelector("button")!;
    button.disabled = true;
    button.textContent = labels.loading;
    error.textContent = "";
    try {
      const result = await lodgingApi("book", { ...Object.fromEntries(new FormData(form)), hotel_id: hotel.id, language: lang });
      panel.innerHTML = `<h2>${heading}</h2><div id="booking-success" role="status" tabindex="-1">
        <p>${t("Your booking request has been saved.", "Votre demande de réservation a été enregistrée avec succès.", "تسجل طلب الحجز بنجاح.")}</p>
        <p>${labels.reference} : <strong><bdi>${esc(result.booking_reference)}</bdi></strong></p>
        <p>${labels.total_price} : ${money(result.total_price)}</p>
        <p>${t("Your request is pending confirmation by the property.", "Votre demande est en attente de confirmation par l’établissement.", "الطلب كيتسنى تأكيد المؤسسة.")}</p>
        <a class="pill" href="${esc(result.whatsapp_url)}" target="_blank" rel="noopener">${t("Open WhatsApp", "Ouvrir WhatsApp", "فتح واتساب")}</a>
      </div>`;
      $("#booking-success").focus();
      document.querySelectorAll<HTMLButtonElement>("[data-book-room]").forEach((request) => { request.disabled = true; });
    } catch (err) {
      error.textContent = errorMessage(err);
    } finally {
      button.disabled = false;
      button.textContent = submit;
    }
  };
}
