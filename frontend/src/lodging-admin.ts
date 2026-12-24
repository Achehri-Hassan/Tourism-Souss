import { $, api, esc, icon, main, pic, t, type Place } from "./shared";
import {
  amenitiesList, amenityIcons, availability, badge, bookingStatuses, categories, drawLodgingIcons,
  empty, errorMessage, labels, loading, lodgingApi, lodgingName, money, paymentStatuses, photoGallery, telephonePattern,
  type Amenity, type Hotel, type Provider, type Room,
} from "./lodging";

type Catalog = { hotels: Hotel[]; rooms: Room[]; amenities: Amenity[]; providers: Provider[] };
type Entity = keyof Catalog;
type Tab = Entity | "bookings" | "commissions";
type Named = { id: number; name: string };
type Booking = {
  id: number; booking_reference: string; customer_name: string; customer_phone: string; hotel_name: string;
  room_name: string; destination_name: string; check_in_date: string; check_out_date: string;
  number_of_guests: number; number_of_nights: number; total_price: string; price_per_night: string;
  status: string; created_at: string; special_requests: string; customer_email: string;
};
type Commission = {
  id: number; booking_reference: string; hotel_name: string; provider_name: string; booking_amount: string; commission_rate: string;
  commission_amount: string; provider_amount: string; payment_status: string; paid_at: string | null; created_at: string;
};
const tabs: Tab[] = ["hotels", "rooms", "amenities", "providers", "bookings", "commissions"];
const deleted = t("Delete", "Supprimer", "حذف");
const actions = t("Actions", "Actions", "الإجراءات");
const created = t("Created", "Création", "تاريخ الإنشاء");
const month = t("Month", "Mois", "الشهر");
const paidAt = t("Paid on", "Payée le", "تاريخ الأداء");
const providerRate = t("Commission rate (%)", "Taux de commission (%)", "نسبة العمولة (%)");
const commissionAmount = t("Commission", "Commission", "العمولة");
const published = t("Published", "Publié", "منشور");
const hidden = t("Hidden", "Masqué", "مخفي");
const hotelLabel = t("Hotel", "Hébergement", "الفندق");
const roomLabel = t("Room", "Chambre", "الغرفة");
const providerLabel = t("Provider", "Prestataire", "مقدم الخدمة");
const decide = {
  confirmed: t("Confirm", "Confirmer", "تأكيد"),
  cancelled: t("Cancel booking", "Annuler la réservation", "إلغاء الحجز"),
  completed: t("Mark as completed", "Marquer comme terminée", "إنهاء الحجز"),
};
const files = "image/png,image/webp,image/jpeg";
const option = (value: string | number, label: string, selected?: unknown) =>
  `<option value="${esc(value)}"${String(value) === String(selected) ? " selected" : ""}>${esc(label)}</option>`;
const options = (values: Record<string, string>, selected?: unknown) =>
  Object.entries(values).map(([key, value]) => option(key, value, selected)).join("");
const namedOptions = (values: Named[], selected?: unknown) =>
  values.map(({ id, name }) => option(id, name, selected)).join("");
const filterPlaceholder = () => option("", t("All", "Tous", "الكل"));
const button = (action: string, id: number, text: string) =>
  `<button type="button" data-action="${action}" data-id="${id}">${text}</button>`;

export function lodgingAdmin(places: Place[]) {
  let catalog: Catalog;
  const tabFromHash = () => tabs.find((value) => value === location.hash.slice(1)) ?? "hotels";
  let tab = tabFromHash();
  let roomHotel = "";
  const filters = { bookings: new URLSearchParams(), commissions: new URLSearchParams() };
  const destinations = places.map((place) => ({
    id: place.id, name: t(place.name, place.fr, place.ar) || place.name,
  }));
  main.innerHTML = `<div class="row"><a href="/admin" class="lodging-link">‹ ${t("Administration", "Administration", "الإدارة")}</a>
    <button id="logout">${t("Sign out", "Déconnexion", "خروج")}</button></div>
    <div class="lodging-admin-menu" aria-label="${labels.hotels}">${tabs.map((value) => `<button type="button" data-tab="${value}">${labels[value]}</button>`).join("")}<a class="pill" href="/admin/demo">${t("Demo catalog · 24 hotels", "Catalogue démo · 24 hôtels", "كتالوج تجريبي · 24 فندقاً")}</a></div>
    <section class="lodging-admin-panel" id="lodging-admin-panel"></section>`;
  const panel = $("#lodging-admin-panel");
  const menu = main.querySelectorAll<HTMLButtonElement>("[data-tab]");
  $("#logout").onclick = async () => {
    try {
      await api("logout", {});
      location.reload();
    } catch (error) {
      alert(errorMessage(error));
    }
  };
  menu.forEach((entry) => {
    entry.onclick = () => {
      location.hash = entry.dataset.tab!;
    };
  });
  window.addEventListener("hashchange", () => {
    const next = tabFromHash();
    if (next === tab) return;
    tab = next;
    void render();
  });
  let revision = 0;
  async function render() {
    const current = ++revision;
    const screen = tab;
    menu.forEach((entry) => entry.setAttribute("aria-current", entry.dataset.tab === screen ? "page" : "false"));
    panel.innerHTML = `<h2>${labels[screen]}</h2>${loading}`;
    try {
      catalog = await lodgingApi("admin");
      if (current !== revision) return;
      if (screen === "bookings" || screen === "commissions") {
        const result = await lodgingApi(`${screen}?${filters[screen]}`);
        if (current !== revision) return;
        if (screen === "bookings") renderBookings(result);
        else renderCommissions(result);
      } else renderCatalog(screen);
      drawLodgingIcons();
    } catch (error) {
      if (current !== revision) return;
      panel.innerHTML = `<h2>${labels[screen]}</h2><p class="lodging-error" role="alert">${esc(errorMessage(error))}</p><button type="button" id="lodging-retry">${labels.retry}</button>`;
      $("#lodging-retry").onclick = render;
    }
  }

  function renderCatalog(kind: Entity) {
    const list = kind === "rooms" && roomHotel
      ? catalog.rooms.filter(({ hotel_id }) => hotel_id === Number(roomHotel)) : catalog[kind];
    panel.innerHTML = `<h2>${labels[kind]}</h2>
      ${kind === "rooms" ? `<label>${hotelLabel}<select id="lodging-room-filter">${filterPlaceholder()}${namedOptions(catalog.hotels, roomHotel)}</select></label>` : ""}
      <button class="pill" type="button" id="lodging-add">+ ${labels.add}</button>
      ${list.map((row) => {
        const hotel = kind === "hotels" ? row as Hotel : null;
        const room = kind === "rooms" ? row as Room : null;
        const amenity = kind === "amenities" ? row as Amenity : null;
        const image = hotel?.cover_image ?? room?.gallery[0] ?? amenity?.image;
        return `<div class="row">
          ${image ? `<img src="${pic(image)}" alt="">` : ""}<strong>${esc(lodgingName(row))}</strong>
          ${hotel ? badge(hotel.published ? "published" : "hidden", { published, hidden }) : ""}
          ${room ? `${esc(catalog.hotels.find(({ id }) => id === room.hotel_id)?.name)} · ${badge(room.availability_status, availability)}` : ""}
          ${amenity ? `${icon(amenity.icon)} ${esc(amenity.category)}` : ""}
          ${kind === "providers" ? `${esc((row as Provider).commission_rate)}%` : ""}
          <div>${kind !== "providers" ? button("details", row.id, labels.details) : ""}${button("edit", row.id, labels.edit)}
          ${hotel ? button(hotel.published ? "hide" : "publish", row.id, hotel.published ? t("Hide", "Masquer", "إخفاء") : t("Publish", "Publier", "نشر")) : ""}
          ${kind !== "providers" ? button("remove", row.id, deleted) : ""}</div>
        </div>`;
      }).join("") || empty}<p class="lodging-error" id="lodging-admin-error" role="alert"></p>`;
    if (kind === "rooms") {
      $<HTMLSelectElement>("#lodging-room-filter").onchange = (event) => {
        roomHotel = (event.target as HTMLSelectElement).value;
        renderCatalog(kind);
      };
    }
    $("#lodging-add").onclick = () => editor(kind);
    bindActions(async (action, id) => {
      const row = catalog[kind].find((entry) => entry.id === id)!;
      if (action === "edit") return editor(kind, row);
      if (action === "details") return details(kind, row);
      if (action === "remove" && !confirm(t("Delete this item?", "Supprimer cet élément ?", "واش تمسح هاد العنصر؟"))) return;
      await lodgingApi("save", { kind, id, action });
      await render();
    });
    drawLodgingIcons();
  }

  function bindActions(handle: (action: string, id: number) => Promise<void>) {
    panel.querySelectorAll<HTMLButtonElement>("[data-action]").forEach((control) => {
      control.onclick = async () => {
        const error = $("#lodging-admin-error");
        error.textContent = "";
        control.disabled = true;
        try {
          await handle(control.dataset.action!, Number(control.dataset.id));
        } catch (err) {
          error.textContent = errorMessage(err);
        } finally {
          control.disabled = false;
        }
      };
    });
  }

  function details(kind: Entity, row: Catalog[Entity][number]) {
    const id = row.id;
    const hotel = kind === "hotels" ? row as Hotel : null;
    const room = kind === "rooms" ? row as Room : null;
    const amenity = kind === "amenities" ? row as Amenity : null;
    const photos = hotel ? [...new Set([...(hotel.cover_image ? [hotel.cover_image] : []), ...hotel.gallery])] : room?.gallery ?? [];
    const items = hotel ? {
      [labels.destination]: destinations.find((entry) => entry.id === hotel.destination_id)?.name,
      [providerLabel]: catalog.providers.find((entry) => entry.id === hotel.provider_id)?.name,
      [labels.category]: categories[hotel.category], [providerRate]: `${hotel.commission_rate ?? catalog.providers.find((entry) => entry.id === hotel.provider_id)?.commission_rate ?? "0"}%`,
      [t("Address", "Adresse", "العنوان")]: hotel.address,
      [labels.phone]: hotel.phone, WhatsApp: hotel.whatsapp, Email: hotel.email,
      [labels.check_in_time]: hotel.check_in_time.slice(0, 5), [labels.check_out_time]: hotel.check_out_time.slice(0, 5),
      [labels.cancellation_policy]: hotel.cancellation_policy,
    } : room ? {
      [hotelLabel]: catalog.hotels.find((entry) => entry.id === room.hotel_id)?.name,
      [labels.number_of_guests]: room.capacity, [labels.price_per_night]: money(room.price_per_night),
      [labels.status]: availability[room.availability_status],
    } : { [labels.category]: amenity?.category };
    panel.innerHTML = `<button type="button" id="lodging-back">‹ ${labels.back}</button><h2>${esc(row.name)}</h2>
      <div id="lodging-detail-photos">${amenity?.image ? `<img src="${pic(amenity.image)}" alt="${esc(amenity.name)}">` : ""}</div>
      <p class="lodging-description">${esc(hotel?.description ?? room?.description ?? amenity?.description)}</p>
      ${facts(items)}
      ${hotel || room ? `<h3>${labels.amenities}</h3>${amenitiesList(catalog.amenities, hotel?.amenity_ids ?? room!.amenity_ids)}` : ""}
      <button type="button" id="lodging-edit" class="pill">${labels.edit}</button>`;
    if (photos.length) $("#lodging-detail-photos").append(photoGallery(photos, row.name));
    $("#lodging-edit").onclick = () => editor(kind, catalog[kind].find((entry) => entry.id === id));
    $("#lodging-back").onclick = () => renderCatalog(kind);
    drawLodgingIcons();
  }

  function editor(kind: Entity, entry?: Catalog[Entity][number]) {
    const row: Record<string, unknown> = { ...entry };
    const gallery = (row.gallery as string[] | undefined) ?? [];
    const cover = row.cover_image as string | undefined;
    const selected = (row.amenity_ids as number[] | undefined) ?? [];
    const field = (key: string, label: string, attributes = "required", value = "") =>
      `<label>${label}<input name="${key}" ${attributes} value="${esc(row[key] ?? value)}"></label>`;
    const area = (key: string, label: string, required = true) =>
      `<label>${label}<textarea name="${key}" maxlength="4000" ${required ? "required" : ""}>${esc(row[key])}</textarea></label>`;
    const select = (key: string, label: string, choices: string, attributes = "required") =>
      `<label>${label}<select name="${key}" ${attributes}>${choices}</select></label>`;
    const isHotel = kind === "hotels";
    const isRoom = kind === "rooms";
    const image = row.image as string | undefined;
    let fields = field("name", labels.name, "required maxlength=120");
    if (isHotel || kind === "amenities") {
      fields += field("name_fr", `${labels.name} FR`, "maxlength=120")
        + field("name_ar", `${labels.name} AR`, 'dir="rtl" maxlength="120"');
    }
    if (isHotel || isRoom || kind === "amenities") {
      fields += area("description", `${labels.description} EN`, kind !== "amenities")
        + area("description_fr", `${labels.description} FR`, false)
        + area("description_ar", `${labels.description} AR`, false);
    }
    if (isHotel) {
      fields += select("destination_id", labels.destination, namedOptions(destinations, row.destination_id))
        + select("provider_id", providerLabel, namedOptions(catalog.providers, row.provider_id))
        + field("commission_rate", providerRate, 'required type="number" min="0" max="100" step="0.01"',
          catalog.providers.find(({ id }) => id === (row.provider_id ?? catalog.providers[0]?.id))?.commission_rate ?? "0")
        + select("category", labels.category, options(categories, row.category))
        + field("stars", t("Stars", "Étoiles", "النجوم"), 'required type="number" min="0" max="5"', "0")
        + field("address", t("Address", "Adresse", "العنوان"), "required maxlength=250")
        + field("phone", labels.phone, `required type="tel" maxlength="30" pattern="${telephonePattern}"`)
        + field("whatsapp", "WhatsApp", `required type="tel" maxlength="30" pattern="${telephonePattern}"`)
        + field("email", "Email", 'type="email" maxlength="254"')
        + `<div class="lodging-form-grid">${field("latitude", "Latitude", 'type="number" min="-90" max="90" step="any"')}${field("longitude", "Longitude", 'type="number" min="-180" max="180" step="any"')}</div>`
        + `<div class="lodging-form-grid">${field("check_in_time", labels.check_in_time, 'required type="time"', "14:00")}${field("check_out_time", labels.check_out_time, 'required type="time"', "12:00")}</div>`
        + area("cancellation_policy", `${labels.cancellation_policy} EN`)
        + area("cancellation_policy_fr", `${labels.cancellation_policy} FR`, false)
        + area("cancellation_policy_ar", `${labels.cancellation_policy} AR`, false)
        + `<label>${t("Cover image", "Photo de couverture", "صورة الغلاف")} (5 MB)
          ${cover ? `<img src="${pic(cover)}" alt="">` : ""}<input id="lodging-cover" type="file" accept="${files}" ${cover ? "" : "required"}></label>`
        + `<label><input type="checkbox" name="published" value="1" ${row.published ? "checked" : ""}>${published}</label>`;
    } else if (isRoom) {
      fields += select("hotel_id", hotelLabel, namedOptions(catalog.hotels, row.hotel_id ?? roomHotel), entry ? "disabled" : "required")
        + field("type", t("Room type", "Type de chambre", "نوع الغرفة"), "required maxlength=80")
        + field("price_per_night", labels.price_per_night, 'required type="number" min="0.01" max="9999999.99" step="0.01"')
        + field("capacity", t("Capacity", "Capacité", "السعة"), 'required type="number" min="1" max="65535"', "2")
        + field("quantity", t("Units", "Quantité", "عدد الوحدات"), 'required type="number" min="1" max="65535"', "1")
        + select("availability_status", labels.status, options(availability, row.availability_status));
    } else if (kind === "amenities") {
      fields += field("category", labels.category, "maxlength=80")
        + select("icon", t("Icon", "Icône", "الأيقونة"), amenityIcons.map((name) => option(name, name, row.icon)).join(""))
        + `<label>${t("Image", "Image", "الصورة")} (5 MB)<input id="lodging-files" type="file" accept="${files}"></label>`
        + (image ? `<label><input type="checkbox" name="keep_image" checked><img src="${pic(image)}" alt="">${t("Keep image", "Conserver l’image", "احتفظ بالصورة")}</label>` : "");
    } else {
      fields += field("commission_rate", providerRate, 'required type="number" min="0" max="100" step="0.01"', "0");
    }
    if (isHotel || isRoom) {
      fields += `<fieldset><legend>${t("Gallery", "Galerie", "معرض الصور")} (5 MB)</legend>
        <input id="lodging-files" type="file" multiple accept="${files}" ${!isHotel && !gallery.length ? "required" : ""}>
        ${gallery.map((photo, index) => `<label><input type="checkbox" name="keep" value="${index}" checked><img src="${pic(photo)}" alt="">${t("Keep", "Conserver", "احتفظ بها")}</label>`).join("")}</fieldset>
        <fieldset><legend>${labels.amenities}</legend>
        ${catalog.amenities.map(({ id, name, category }) => `<label><input type="checkbox" name="amenity_ids" value="${id}" ${selected.includes(id) ? "checked" : ""}>${esc(name)} · ${esc(category)}</label>`).join("") || empty}</fieldset>`;
    }
    if ((isHotel && (!catalog.providers.length || !destinations.length)) || (isRoom && !catalog.hotels.length)) {
      panel.innerHTML = `<h2>${labels[kind]}</h2><p role="status">${isHotel
        ? t("Create a provider and a destination first.", "Ajoutez d’abord un prestataire et une destination.", "زيد مقدم خدمة ووجهة أولاً.")
        : t("Create a hotel first.", "Ajoutez d’abord un hébergement.", "زيد فندق أولاً.")}</p>
        ${isHotel ? `<a class="pill" href="/admin">${labels.destination}</a><button id="lodging-provider" type="button">${labels.providers}</button>` : ""}
        <button id="lodging-back" type="button">${labels.back}</button>`;
      if (isHotel) $("#lodging-provider").onclick = () => {
        location.hash = "providers";
      };
      $("#lodging-back").onclick = () => renderCatalog(kind);
      return;
    }
    panel.innerHTML = `<form id="lodging-editor"><h2>${entry ? labels.edit : labels.add} · ${labels[kind]}</h2>${fields}
      <p id="lodging-admin-error" class="lodging-error" role="alert"></p>
      <div><button type="submit" class="pill">${labels.save}</button><button type="button" id="lodging-back">${labels.back}</button></div></form>`;
    $("#lodging-back").onclick = () => renderCatalog(kind);
    const form = $<HTMLFormElement>("#lodging-editor");
    form.onsubmit = async (event) => {
      event.preventDefault();
      const submit = form.querySelector<HTMLButtonElement>("[type=submit]")!;
      const error = $("#lodging-admin-error");
      error.textContent = "";
      submit.disabled = true;
      try {
        const values = new FormData(form);
        const uploads = Array.from($<HTMLInputElement>("#lodging-files")?.files ?? []);
        const coverUpload = $<HTMLInputElement>("#lodging-cover")?.files?.[0];
        const kept = values.getAll("keep").map((index) => gallery[Number(index)]);
        if (((isRoom && kept.length + uploads.length < 1) || (isHotel || isRoom) && kept.length + uploads.length > 15)
          || [...uploads, ...(coverUpload ? [coverUpload] : [])].some(({ size, type }) => size > 5242880 || (type && !files.split(",").includes(type)))) {
          error.textContent = t("Select 1–15 JPG, PNG or WebP photos (up to 5 MB each).", "Choisissez 1 à 15 photos JPG, PNG ou WebP (5 Mo maximum chacune).", "اختار من 1 حتى 15 صورة JPG أو PNG أو WebP (حتى 5 MB للصورة).");
          return;
        }
        const upload = async (file: File) => {
          const payload = new FormData();
          payload.append("file", file);
          return (await api("upload", payload)).path as string;
        };
        const paths: string[] = [];
        for (const file of uploads) paths.push(await upload(file));
        await lodgingApi("save", {
          ...Object.fromEntries(values), kind, id: entry?.id,
          ...(isHotel ? { cover_image: coverUpload ? await upload(coverUpload) : cover } : {}),
          gallery: [...kept, ...paths], amenity_ids: values.getAll("amenity_ids"),
          image: paths[0] ?? (values.has("keep_image") ? image : null),
        });
        await render();
      } catch (err) {
        error.textContent = errorMessage(err);
      } finally {
        submit.disabled = false;
      }
    };
  }

  function facts(values: Record<string, unknown>) {
    return `<dl class="lodging-facts">${Object.entries(values).map(([label, value]) =>
      `<dt>${label}</dt><dd>${esc(value) || "—"}</dd>`).join("")}</dl>`;
  }

  function table(headers: string[], rows: string[][]) {
    return rows.length ? `<div class="lodging-table" tabindex="0"><table>
      <thead><tr>${headers.map((label) => `<th scope="col">${label}</th>`).join("")}</tr></thead>
      <tbody>${rows.map((cells) => `<tr>${cells.map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("")}</tbody>
      </table></div>` : empty;
  }
  function stats(values: Record<string, unknown>) {
    return `<ul class="lodging-stats">${Object.entries(values).map(([name, value]) =>
      `<li>${name}<strong>${esc(value)}</strong></li>`).join("")}</ul>`;
  }

  function filterControls(screen: "bookings" | "commissions", fields: string, total: number) {
    const page = Number(filters[screen].get("page") ?? 1);
    return `<form class="lodging-filters"><div class="lodging-form-grid">${fields}</div>
      <div><button type="submit" class="pill">${t("Filter", "Filtrer", "تصفية")}</button><button type="button" id="lodging-clear">${t("Clear", "Effacer", "مسح")}</button></div></form>
      <div><small>${total} · ${t("Results", "Résultats", "النتائج")}</small>
      ${page > 1 ? `<button type="button" data-page="${page - 1}">‹ ${t("Previous", "Précédent", "السابق")}</button>` : ""}
      ${page * 25 < total ? `<button type="button" data-page="${page + 1}">${t("Next", "Suivant", "التالي")} ›</button>` : ""}</div>`;
  }

  function bindFilters(screen: "bookings" | "commissions") {
    const form = panel.querySelector("form")!;
    form.onsubmit = (event) => {
      event.preventDefault();
      filters[screen] = new URLSearchParams();
      new FormData(form).forEach((value, key) => { if (value) filters[screen].set(key, String(value)); });
      void render();
    };
    $("#lodging-clear").onclick = () => {
      filters[screen] = new URLSearchParams();
      void render();
    };
    panel.querySelectorAll<HTMLButtonElement>("[data-page]").forEach((control) => {
      control.onclick = () => {
        filters[screen].set("page", control.dataset.page!);
        void render();
      };
    });
  }

  function renderBookings(result: { bookings: Booking[]; stats: Record<string, number>; total: number; hotels: Named[] }) {
    const values = filters.bookings;
    const filtersMarkup = `<label>${labels.reference}<input name="reference" maxlength="40" value="${esc(values.get("reference"))}"></label>
      <label>${labels.customer_name}<input name="customer_name" maxlength="120" value="${esc(values.get("customer_name"))}"></label>
      <label>${hotelLabel}<select name="hotel_id">${filterPlaceholder()}${namedOptions(result.hotels, values.get("hotel_id"))}</select></label>
      <label>${labels.destination}<select name="destination_id">${filterPlaceholder()}${namedOptions(destinations, values.get("destination_id"))}</select></label>
      <label>${labels.check_in_date}<input name="check_in_date" type="date" value="${esc(values.get("check_in_date"))}"></label>
      <label>${labels.check_out_date}<input name="check_out_date" type="date" value="${esc(values.get("check_out_date"))}"></label>
      <label>${labels.status}<select name="status">${filterPlaceholder()}${options(bookingStatuses, values.get("status"))}</select></label>`;
    panel.innerHTML = `<h2>${labels.bookings}</h2>${stats({
      [labels.total_price]: result.stats.total, ...Object.fromEntries(Object.entries(bookingStatuses).map(([key, label]) => [label, result.stats[key]])),
    })}${filterControls("bookings", filtersMarkup, result.total)}
    <p id="lodging-admin-error" class="lodging-error" role="alert"></p>
    ${table(
      [labels.reference, labels.customer_name, labels.phone, hotelLabel, roomLabel, labels.check_in_date, labels.check_out_date,
        labels.number_of_guests, labels.number_of_nights, labels.total_price, labels.status, created, actions],
      result.bookings.map((entry) => [
        esc(entry.booking_reference), esc(entry.customer_name), `<bdi>${esc(entry.customer_phone)}</bdi>${entry.customer_email ? `<br><bdi>${esc(entry.customer_email)}</bdi>` : ""}`,
        esc(entry.hotel_name), esc(entry.room_name), esc(entry.check_in_date), esc(entry.check_out_date),
        esc(entry.number_of_guests), esc(entry.number_of_nights), money(entry.total_price), badge(entry.status, bookingStatuses), esc(entry.created_at),
        `<div class="lodging-actions">${button("details", entry.id, labels.details)}
        ${entry.status === "pending" ? button("confirmed", entry.id, decide.confirmed) : ""}
        ${["pending", "confirmed"].includes(entry.status) ? button("cancelled", entry.id, decide.cancelled) : ""}
        ${entry.status === "confirmed" ? button("completed", entry.id, decide.completed) : ""}</div>`,
      ]),
    )}`;
    bindFilters("bookings");
    bindActions(async (action, id) => {
      const entry = result.bookings.find((booking) => booking.id === id)!;
      if (action === "details") {
        const dialog = $<HTMLDialogElement>("dialog");
        dialog.innerHTML = `<article><button class="close" aria-label="${labels.close}">×</button><h2>${labels.details}</h2>
          ${facts({
            [labels.reference]: entry.booking_reference, [labels.customer_name]: entry.customer_name,
            [labels.phone]: entry.customer_phone, Email: entry.customer_email, [hotelLabel]: entry.hotel_name, [roomLabel]: entry.room_name,
            [labels.destination]: entry.destination_name, [labels.check_in_date]: entry.check_in_date,
            [labels.check_out_date]: entry.check_out_date, [labels.number_of_guests]: entry.number_of_guests,
            [labels.number_of_nights]: entry.number_of_nights, [labels.price_per_night]: money(entry.price_per_night),
            [labels.total_price]: money(entry.total_price), [labels.status]: bookingStatuses[entry.status],
            [created]: entry.created_at, [labels.special_requests]: entry.special_requests,
          })}
          <a class="pill" href="https://wa.me/${esc(entry.customer_phone.slice(1))}" target="_blank" rel="noopener">WhatsApp</a></article>`;
        dialog.querySelector<HTMLButtonElement>(".close")!.onclick = () => dialog.close();
        dialog.showModal();
        return;
      }
      const prompt = action === "confirmed"
        ? t("Has the property approved this booking?", "L’établissement a-t-il confirmé la réservation ?", "واش الفندق وافق على الحجز؟")
        : `${decide[action as keyof typeof decide]} ?`;
      if (!confirm(prompt)) return;
      await lodgingApi("transition", { id, status: action });
      await render();
    });
  }

  function renderCommissions(result: {
    commissions: Commission[]; stats: Record<string, string>; total: number; monthly: { month: string; amount: string }[];
  }) {
    const values = filters.commissions;
    const filtersMarkup = `<label>${providerLabel}<select name="provider_id">${filterPlaceholder()}${namedOptions(catalog.providers, values.get("provider_id"))}</select></label>
      <label>${month}<input name="month" type="month" value="${esc(values.get("month"))}"></label>
      <label>${labels.status}<select name="status">${filterPlaceholder()}${options(paymentStatuses, values.get("status"))}</select></label>`;
    const max = Math.max(1, ...result.monthly.map(({ amount }) => Number(amount)));
    const chartTitle = t("Monthly paid revenue", "Revenus payés par mois", "المداخيل المؤداة شهرياً");
    panel.innerHTML = `<h2>${labels.commissions}</h2>${stats({
      [t("Completed booking value", "Valeur des séjours terminés", "قيمة الحجوزات المكتملة")]: money(result.stats.booking_value),
      [t("Earned commissions", "Commissions acquises", "العمولات المستحقة")]: money(result.stats.total),
      [t("Collected commissions", "Commissions encaissées", "العمولات المحصلة")]: money(result.stats.paid),
      [paymentStatuses.unpaid]: money(result.stats.unpaid),
      [t("Revenue this month", "Revenus du mois", "مداخيل الشهر")]: money(result.stats.month),
      [t("Revenue this year", "Revenus de l’année", "مداخيل السنة")]: money(result.stats.year),
    })}
    <section class="lodging-chart"><h3>${chartTitle}</h3>${result.monthly.length ? `<ul>${result.monthly.map((row) =>
      `<li><bdi>${esc(row.month)}</bdi><meter value="${Number(row.amount)}" max="${max}" aria-label="${esc(row.month)}"></meter><span>${money(row.amount)}</span></li>`).join("")}</ul>` : empty}</section>
    ${filterControls("commissions", filtersMarkup, result.total)}
    <p id="lodging-admin-error" class="lodging-error" role="alert"></p>
    ${table([labels.reference, hotelLabel, providerLabel, labels.total_price, providerRate, commissionAmount,
      t("Provider amount", "Montant fournisseur", "مبلغ مقدم الخدمة"), labels.status, created, paidAt, actions],
      result.commissions.map((entry) => [
        esc(entry.booking_reference), esc(entry.hotel_name), esc(entry.provider_name), money(entry.booking_amount), `${esc(entry.commission_rate)}%`,
        money(entry.commission_amount), money(entry.provider_amount), badge(entry.payment_status, paymentStatuses),
        esc(entry.created_at), esc(entry.paid_at) || "—",
        entry.payment_status === "unpaid" ? button("pay", entry.id, t("Record payment", "Enregistrer le paiement", "تسجيل الأداء")) : "—",
      ]),
    )}`;
    bindFilters("commissions");
    bindActions(async (_, id) => {
      if (!confirm(t("Record this payment?", "Enregistrer ce paiement ?", "واش تسجل الأداء؟"))) return;
      await lodgingApi("pay", { id });
      await render();
    });
  }

  return render();
}
