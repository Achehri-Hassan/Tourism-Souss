import { api, t, main, esc, title, pic, $, type Data } from "./shared";
const labels = {
  places: t("Destinations", "Destinations", "الوجهات"),
  categories: t("Categories", "Catégories", "التصنيفات"),
  transport: t("Transport", "Transport", "النقل"),
  name: "English",
  ar: "العربية",
  fr: "Français",
  summary: "Description EN",
  summary_fr: "Description FR",
  summary_ar: "الوصف بالعربية",
  slug: t("URL name", "Nom dans le lien", "الاسم في الرابط"),
  published: t("Published", "Publié", "منشور"),
  lat: t("Latitude", "Latitude", "خط العرض"),
  lon: t("Longitude", "Longitude", "خط الطول"),
  departure: t("From", "Départ", "الانطلاق"),
  arrival: t("To", "Arrivée", "الوصول"),
  seats: t("Seats", "Places", "المقاعد"),
  price: t("Price", "Prix", "الثمن") + " (MAD)",
  phone: t("Phone", "Téléphone", "الهاتف") + " (+212…)",
  whatsapp: "WhatsApp (+212…)",
  priority: t("Order", "Ordre", "الترتيب"),
  demo: t("Example", "Exemple", "تجريبي"),
};
type Kind = keyof Data;
let kind: Kind = "places";
let data: Data;
const notify = (e: unknown) =>
  alert(
    String(e).includes("409")
      ? t(
          "Duplicate or linked record",
          "Doublon ou élément lié",
          "الاسم مكرر أو العنصر مرتبط بمعلومات أخرى",
        )
      : String(e).includes("503")
        ? t(
            "Set ADMIN_PASSWORD in .env",
            "Configurez ADMIN_PASSWORD dans .env",
            "حدد ADMIN_PASSWORD في .env",
          )
        : t(
            "Check credentials and fields",
            "Vérifiez les informations",
            "راجع بيانات الدخول والخانات",
          ),
  );
export async function admin() {
  main.className = "wrap manage";
  try {
    data = await api("admin");
  } catch {
    main.innerHTML = `<form><h2>Explore Souss</h2><input required type="password" autocomplete="current-password" placeholder="${t("Password", "Mot de passe", "كلمة السر")}"><button class="pill">${t("Sign in", "Connexion", "دخول")}</button></form>`;
    $("form").onsubmit = async (e) => {
      e.preventDefault();
      try {
        await api("login", { password: $<HTMLInputElement>("input").value });
        await admin();
      } catch (err) {
        notify(err);
      }
    };
    return;
  }
  if (location.pathname === "/admin/lodging") {
    const { lodgingAdmin } = await import("./lodging-admin");
    return lodgingAdmin(data.places);
  }
  if (location.pathname === "/admin/demo") {
    const { renderDemoAdmin } = await import("./demo/ui");
    return renderDemoAdmin(main);
  }
  list();
}
function list() {
  const kinds: Kind[] = ["places", "categories", "transport"];
  main.innerHTML = `<div class="row"><h2>${labels[kind]}</h2><button id="logout">${t("Sign out", "Déconnexion", "خروج")}</button></div>
 ${kinds.map((k) => '<button data-kind="' + k + '">' + labels[k] + "</button>").join("")}
 <a class="pill" href="/admin/lodging">${t("Accommodation & bookings", "Hébergements et réservations", "الإقامات والحجوزات")}</a>
 <a class="pill" href="/admin/demo">${t("Demo catalog · 24 hotels", "Catalogue démo · 24 hôtels", "كتالوج تجريبي · 24 فندقاً")}</a>
 <button id="add" class="pill">+ ${t("Add", "Ajouter", "إضافة")}</button>
 ${data[kind].map((row) => `<div class="row"><img src="${pic(row.image)}" alt=""><strong>${title(row)}</strong>${row.published ? "✓" : t("Hidden", "Masqué", "مخفي")} <button data-id="${row.id}">${t("Edit", "Modifier", "تعديل")}</button></div>`).join("")}`;
  $("#logout").onclick = async () => {
    await api("logout", {});
    location.reload();
  };
  $("#add").onclick = () => edit({});
  document.querySelectorAll<HTMLButtonElement>("[data-kind]").forEach(
    (b) =>
      (b.onclick = () => {
        kind = b.dataset.kind as Kind;
        list();
      }),
  );
  document.querySelectorAll<HTMLButtonElement>("[data-id]").forEach(
    (b) =>
      (b.onclick = () =>
        edit({
          ...data[kind].find((row) => row.id === Number(b.dataset.id)),
        })),
  );
}
function edit(row: Record<string, any>) {
  const fields: (keyof typeof labels)[] = ["name", "fr", "ar"];
  if (kind !== "transport") fields.push("slug");
  if (kind === "places")
    fields.push("summary", "summary_fr", "summary_ar", "lat", "lon");
  if (kind === "transport")
    fields.push("departure", "arrival", "seats", "price", "phone", "whatsapp");
  if (kind === "categories") fields.push("priority");
  const field = (k: keyof typeof labels) => {
    const opts =
      k === "slug"
        ? 'pattern="[a-z0-9]+(-[a-z0-9]+)*" placeholder="taghazout"'
        : ["priority", "lat", "lon", "price", "seats"].includes(k)
          ? 'type="number" step="any"'
          : "";
    const value = esc(row[k] ?? "");
    return `<label>${labels[k]}${k.startsWith("summary") ? `<textarea required name="${k}">${value}</textarea>` : `<input ${opts} ${["phone", "whatsapp"].includes(k) ? "" : "required"} name="${k}" value="${value}">`}</label>`;
  };
  const check = (k: "published" | "demo") =>
    `<label><input type="checkbox" name="${k}" ${row[k] ? "checked" : ""}>${labels[k]}</label>`;
  const gallery: string[] = row.gallery || [];
  main.innerHTML = `<form><h2>${labels[kind]}</h2>
 ${kind === "transport" ? `<select required name="destination_id">${data.places.map((p) => `<option value="${p.id}" ${row.destination_id === p.id ? "selected" : ""}>${title(p)}</option>`).join("")}</select>` : ""}
 ${fields.map(field).join("")}
 ${row.image ? '<img src="' + pic(row.image) + '" alt="">' : ""}
 <label>${t("Cover", "Couverture", "صورة الغلاف")} (5 MB)<input id="cover" type="file" accept="image/png,image/webp,image/jpeg" ${row.image ? "" : "required"}></label>
 ${
   kind === "places"
     ? `<label>${t("Gallery", "Galerie", "الصور")}<input type="file" id="extra" multiple accept="image/png,image/webp,image/jpeg"></label>
 ${gallery.map((v, i) => `<label><input type="checkbox" name="keep" checked value="${i}"><img src="${pic(v)}" alt="">${t("Keep", "Garder", "احتفظ بها")}</label>`).join("")}
 <fieldset><legend>${labels.categories}</legend>${data.categories.map((c) => `<label><input type="checkbox" name="tags" value="${c.id}" ${row.tags?.includes(c.id) ? "checked" : ""}>${title(c)}</label>`).join("")}</fieldset>`
     : ""
 }
 ${kind === "transport" ? check("demo") : ""}${check("published")}
 <button class="pill" id="save">${t("Save", "Enregistrer", "حفظ")}</button>
 <button type="button" id="cancel">${t("Cancel", "Annuler", "إلغاء")}</button>
 ${row.id ? '<button type="button" id="delete">' + t("Delete", "Supprimer", "حذف") + "</button>" : ""}</form>`;
  $("#cancel").onclick = list;
  if (row.id)
    $("#delete").onclick = async () => {
      if (confirm(t("Delete?", "Supprimer ?", "واش تمسح هاد العنصر؟")))
        try {
          await api("save", { kind, id: row.id, remove: true });
          await admin();
        } catch (e) {
          notify(e);
        }
    };
  const form = $<HTMLFormElement>("form");
  form.onsubmit = async (e) => {
    e.preventDefault();
    const button = $<HTMLButtonElement>("#save");
    button.disabled = true;
    try {
      const f = new FormData(form);
      const upload = async (file: File) => {
        const payload = new FormData();
        payload.append("file", file);
        return (await api("upload", payload)).path;
      };
      const cover = $<HTMLInputElement>("#cover").files?.[0];
      const image = cover ? await upload(cover) : row.image;
      const photos = f.getAll("keep").map((i) => gallery[Number(i)]);
      if (kind === "places")
        for (const file of Array.from(
          $<HTMLInputElement>("#extra").files || [],
        ))
          photos.push(await upload(file));
      await api("save", {
        ...Object.fromEntries(f),
        id: row.id,
        kind,
        image,
        gallery: photos,
        tags: f.getAll("tags"),
      });
      await admin();
    } catch (err) {
      notify(err);
    } finally {
      button.disabled = false;
    }
  };
}
