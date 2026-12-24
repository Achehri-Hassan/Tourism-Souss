import "@fontsource-variable/dm-sans";
import "@fontsource-variable/cairo";
import "./style.css";
import gsap from "gsap";
import {
  createIcons,
  ArrowUpRight,
  ArrowRight,
  MapPin,
  LayoutGrid,
  Search,
  Globe,
  House,
  Bus,
  Compass,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Wind,
  Droplets,
  CloudSun,
  Sun,
  Cloud,
  CloudRain,
  CloudLightning,
  Snowflake,
  Map,
  Phone,
  MessageCircle,
  Users,
  Menu,
  Mountain,
  Waves,
  Trees,
  Landmark,
  Building2,
  MountainSnow,
} from "lucide";
import {
  lang,
  t,
  esc,
  title,
  pic,
  $,
  icon,
  main,
  api,
  type Data,
  type Place,
  type Ride,
} from "./shared";
import { weather } from "./weather";
import type { DestinationTab } from "./demo/ui";
const draw = () =>
  createIcons({
    icons: {
      ArrowUpRight,
      ArrowRight,
      MapPin,
      LayoutGrid,
      Search,
      Globe,
      House,
      Bus,
      Compass,
      ChevronLeft,
      ChevronRight,
      ChevronDown,
      Wind,
      Droplets,
      CloudSun,
      Sun,
      Cloud,
      CloudRain,
      CloudLightning,
      Snowflake,
      Map,
      Phone,
      MessageCircle,
      Users,
      Menu,
      Mountain,
      Waves,
      Trees,
      Landmark,
      Building2,
      MountainSnow,
    },
  });
document.documentElement.lang = lang;
document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
const [route, slug, section, item] = location.pathname.split("/").slice(1);
const destinations = t("Destinations", "Destinations", "الوجهات"),
  categories = t("Categories", "Catégories", "التصنيفات"),
  transport = t("Transport", "Transport", "النقل"),
  contact = t("Contact", "Contact", "تواصل معنا"),
  home = t("Home", "Accueil", "الرئيسية");
const brand = `<a class="brand" dir="ltr" href="/"><img src="/logo.svg" alt=""><span>Explore Souss<small>ⵙⵓⵙ · Morocco</small></span></a>`;
$("header").innerHTML = `<div class="wrap bar">${brand}<nav>${[
  ["/", icon("house") + home],
  ["/#destinations", destinations],
  ["/#categories", categories],
  ["/transport", transport],
  ["#contact", contact],
]
  .map(
    ([link, label], i) =>
      `<a class="${(route === "transport" ? 3 : route === "destinations" ? 1 : route ? 99 : 0) === i ? "active" : ""}" href="${link}">${label}</a>`,
  )
  .join("")}</nav>
<div class="languages">${icon("globe")}${["en", "fr", "ar"].map((l) => `<button data-lang="${l}" aria-pressed="${lang === l}">${l.toUpperCase()}</button>`).join("")}</div><button id="menu" aria-label="Menu">${icon("menu")}</button></div>`;
$("#menu").onclick = () => $("nav").classList.toggle("open");
$("nav").onclick = () => $("nav").classList.remove("open");
document.querySelectorAll<HTMLButtonElement>("[data-lang]").forEach(
  (b) =>
    (b.onclick = () => {
      localStorage.lang = b.dataset.lang;
      location.reload();
    }),
);
const mail = import.meta.env.VITE_CONTACT_EMAIL;
$("footer").innerHTML =
  `<div class="wrap bar" id="contact">${brand}<a href="mailto:${esc(mail || "contact@example.com")}">${contact} · ${esc(mail || "contact@example.com")}</a><a href="/credits.md">${t("Photo credits", "Crédits photos", "مصادر الصور")} ${icon("arrow-up-right")}</a></div>`;
const wave =
  '<svg class="wave" viewBox="0 0 1440 50" preserveAspectRatio="none" aria-hidden="true"><path d="M0 22 Q76 -6 230 24 T540 24 T850 22 T1120 24 T1440 15 V50 H0Z" fill="white"/></svg>';
const arrow = icon("arrow-right");
const dialog = $<HTMLDialogElement>("dialog");
function modal(content: string) {
  dialog.innerHTML =
    '<button class="close" aria-label="' +
    t("Close", "Fermer", "إغلاق") +
    '">×</button>' +
    content;
  $(".close").onclick = () => dialog.close();
  if (!dialog.open) dialog.showModal();
  draw();
}
function animate(selector: string) {
  if (!matchMedia("(prefers-reduced-motion:reduce)").matches) {
    gsap.killTweensOf(selector);
    gsap.fromTo(
      selector,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, stagger: 0.04, duration: 0.34, clearProps: "all" },
    );
  }
}
const none = t("No results", "Aucun résultat", "لا توجد نتائج");
function rides(data: Data, place?: Place, targetId = "rides") {
  const list = data.transport.filter(
    (r) => !place || r.destination_id === place.id,
  );
  const dest = (r: Ride) => data.places.find((p) => p.id === r.destination_id)!;
  const info = (r: Ride) =>
    `<h3>${title(r)}</h3><p>${esc(r.departure)} → ${r.arrival === dest(r).name ? title(dest(r)) : esc(r.arrival)}</p><p>${icon("users")} ${r.seats} · ${Number(r.price)} MAD</p>${r.demo ? "<small>" + t("Example only", "Exemple uniquement", "مثال تجريبي") + "</small>" : ""}`;
  $(`#${targetId}`).innerHTML =
    list
      .map(
        (r) =>
          `<button class="ride" data-ride="${r.id}"><img src="${pic(r.image)}" alt=""><article>${info(r)} ${arrow}</article></button>`,
      )
      .join("") || none;
  document.querySelectorAll<HTMLButtonElement>("[data-ride]").forEach(
    (b) =>
      (b.onclick = () => {
        const r = list.find((x) => x.id === Number(b.dataset.ride))!;
        modal(
          `<img src="${pic(r.image)}" alt=""><article>${info(r)}<p>${icon("map-pin")} ${title(dest(r))}</p>${r.demo ? "" : `<a class="pill" href="tel:${esc(r.phone)}">${icon("phone")} ${esc(r.phone)}</a> <a class="pill" target="_blank" rel="noopener" href="https://wa.me/${r.whatsapp.slice(1)}">${icon("message-circle")} WhatsApp</a>`}</article>`,
        );
      }),
  );
  draw();
}
async function detail(data: Data, p: Place, initialTab: DestinationTab = "overview") {
  document.title = title(p) + " · Explore Souss";
  const { secondaryNav, renderDestinationHotels, drawDemoIcons, tr } = await import("./demo/ui");
  const gallery = [p.image, ...p.gallery];
  main.innerHTML = `<section class="hero sub" style="--photo:url('${p.image === "Taghazout0" ? "/images/coast.png" : pic(p.image)}')"><div class="wrap"><a href="/#destinations">‹ ${destinations}</a><h1>${title(p)}</h1><p>${esc(t(p.summary, p.summary_fr, p.summary_ar) || p.summary)}</p><a class="pill" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${p.lat},${p.lon}">${icon("map-pin")} ${title(p)} ${icon("arrow-up-right")}</a></div>${wave}</section>
 ${secondaryNav(initialTab, p.slug)}
 <div id="dest-overview" class="wrap columns"${initialTab === "hotels" ? " hidden" : ""}><aside><h3>${t("Weather", "Météo", "الطقس")}</h3><div id="weather" aria-live="polite">…</div></aside><section><div class="gallery">${gallery.map((v, i) => `<button data-img="${i}"><img src="${pic(v)}" alt="${title(p)} ${i + 1}"></button>`).join("")}</div>
 <section id="hotels" class="destination-hotels"><h2>${icon("building-2")} ${t("Accommodation", "Hébergements", "الإقامات")} · ${title(p)}</h2><div id="destination-hotels" aria-live="polite">…</div></section>
 <h2>${icon("bus")} ${transport} · ${title(p)}</h2><div id="rides"></div></section></div>
 <div id="dest-hotels" class="wrap"${initialTab === "hotels" ? "" : " hidden"} aria-live="polite"></div>
 <div id="dest-other" class="wrap" hidden></div>`;
  function showSlide(i: number) {
    modal(
      '<img src="' +
        pic(gallery[i]) +
        '" alt="' +
        title(p) +
        '">' +
        (gallery.length > 1
          ? '<div class="slide"><button id="prev">' +
            icon("chevron-left") +
            "</button>" +
            (i + 1) +
            " / " +
            gallery.length +
            '<button id="next">' +
            icon("chevron-right") +
            "</button></div>"
          : ""),
    );
    if (gallery.length > 1) {
      $("#prev").onclick = () =>
        showSlide((i + gallery.length - 1) % gallery.length);
      $("#next").onclick = () => showSlide((i + 1) % gallery.length);
    }
  }
  document
    .querySelectorAll<HTMLButtonElement>("[data-img]")
    .forEach((b) => (b.onclick = () => showSlide(Number(b.dataset.img))));
  rides(data, p);
  weather(p, $("#weather")).then(draw);
  let hotelsMounted = false, liveHotelsMounted = false;
  const overview = $("#dest-overview"), hotelsTab = $("#dest-hotels"), other = $("#dest-other");
  const activate = (tab: string) => {
    const valid = ["overview", "hotels", "restaurants", "activities", "culture", "transport"];
    const active = valid.includes(tab) ? tab : "overview";
    main.querySelectorAll<HTMLAnchorElement>(".demo-subnav-link").forEach((a) => {
      const path = new URL(a.href, location.origin).pathname;
      const key = path === `/destinations/${encodeURIComponent(p.slug)}` ? "overview" : path.split("/").pop();
      a.classList.toggle("is-active", key === active);
      if (key === active) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    overview.hidden = active !== "overview";
    hotelsTab.hidden = active !== "hotels";
    other.hidden = active === "overview" || active === "hotels";
    if (active === "hotels") {
      if (!hotelsMounted) {
        hotelsMounted = true;
        void renderDestinationHotels(p.slug, hotelsTab);
      }
    } else if (!overview.hidden && !liveHotelsMounted) {
      liveHotelsMounted = true;
      // Keep the live accommodation list on the overview; it has independent IDs.
      void import("./hotels").then(({ renderHotels }) => renderHotels(p.id, $("#destination-hotels")));
    }
    if (active === "transport") {
      other.innerHTML = `<section class="wrap"><h2>${icon("bus")} ${transport} · ${title(p)}</h2><div id="rides-alt"></div></section>`;
      rides(data, p, "rides-alt");
      draw();
    } else if (!other.hidden) {
      other.innerHTML = `<div class="demo-notice">${icon("compass")}<span>${esc(tr(
        "This section is developed by another team member. Hotel listings remain available in the Hotels tab.",
        "Cette section est développée par un autre membre de l’équipe. Les hôtels restent disponibles dans l’onglet Hôtels.",
        "هاد القسم كيخدمو عضو آخر من الفريق. لائحة الفنادق باقية متوفرة فـ تبويب الفنادق."
      ))}</span></div>`;
      drawDemoIcons();
    }
  };
  main.querySelectorAll<HTMLAnchorElement>(".demo-subnav-link").forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      const path = new URL(a.href, location.origin).pathname;
      const key = path === `/destinations/${encodeURIComponent(p.slug)}` ? "overview" : path.split("/").pop() || "overview";
      history.pushState({}, "", `/destinations/${encodeURIComponent(p.slug)}${key === "overview" ? "" : "/" + key}`);
      activate(key);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });
  window.onpopstate = () => {
    const key = location.pathname.split("/").pop() || "overview";
    if (location.pathname === `/destinations/${encodeURIComponent(p.slug)}` || location.pathname === `/destinations/${encodeURIComponent(p.slug)}/${key}`) activate(key);
  };
  activate(initialTab);
}
function landing(data: Data) {
  const all = t("All categories", "Toutes les catégories", "كل التصنيفات");
  const search = t("Search", "Rechercher", "بحث");
  const heading = t(
    "Explore our destinations",
    "Explorez nos destinations",
    "اكتشف وجهاتنا",
  );
  const symbols: Record<string, string> = {
    beaches: "waves",
    mountains: "mountain",
    nature: "trees",
    desert: "sun",
    heritage: "landmark",
    cities: "building-2",
    villages: "house",
  };
  main.innerHTML = `<section class="hero"><div class="wrap intro"><h1>${t("Explore the beauty of", "Explorez la beauté de", "اكتشف جمال")}<br><em>${t("Souss-Massa", "Souss-Massa", "سوس ماسة")}</em></h1><p>${t("Discover Atlantic beaches, mountain villages and the living traditions of southern Morocco.", "Découvrez les plages atlantiques, les villages de montagne et les traditions du sud marocain.", "اكتشف شواطئ الأطلسي وقرى الجبال والتقاليد الأصيلة لجنوب المغرب.")}</p>
 <a class="pill" href="#destinations">${heading} ${arrow}</a></div>${wave}</section>
 <form class="search" role="search"><label>${icon("map-pin")}<input aria-label="${destinations}" type="search" placeholder="${t("Choose a destination", "Choisir une destination", "اختر وجهة")}" list="suggestions"></label><datalist id="suggestions"></datalist>
 <label>${icon("layout-grid")}<select aria-label="${categories}"><option value="">${all}</option>${data.categories.map((c) => `<option value="${esc(c.slug)}">${title(c)}</option>`).join("")}</select></label><button class="pill">${icon("search")}${search}</button></form>
 <section class="wrap" id="destinations"><div class="heading"><h2>${heading}</h2><div class="pager"><button aria-label="${t("Previous", "Précédent", "السابق")}">${icon("chevron-left")}</button><button aria-label="${t("Next", "Suivant", "التالي")}">${icon("chevron-right")}</button></div></div><div id="status"></div><div id="results" aria-live="polite"></div></section>
 <section class="wrap" id="categories"><div class="heading"><h2>${t("Explore by category", "Explorer par catégorie", "استكشف حسب التصنيف")}</h2></div>
 <div class="grid">${data.categories.map((c) => `<button class="tile" data-cat="${esc(c.slug)}"><img src="${pic(c.image)}" alt=""><strong>${icon(symbols[c.slug] || "compass")}${title(c)}</strong><span>${data.places.filter((p) => p.tags.includes(c.id)).length} · ${destinations}</span></button>`).join("")}</div></section>`;
  const input = $<HTMLInputElement>("input"),
    select = $<HTMLSelectElement>("select"),
    results = $("#results");
  const buttons = Array.from(
    document.querySelectorAll<HTMLButtonElement>("[data-cat]"),
  );
  function sync() {
    const u = new URL(location.href);
    input.value = u.searchParams.get("q") || "";
    const key = u.searchParams.get("category") || "";
    select.value = key;
    render(key);
  }
  function update(push = true) {
    const url = new URL(location.href);
    for (const [key, value] of [
      ["q", input.value],
      ["category", select.value],
    ])
      value ? url.searchParams.set(key, value) : url.searchParams.delete(key);
    if (url.href !== location.href)
      history[push ? "pushState" : "replaceState"]({}, "", url);
    render(select.value);
  }
  function render(key: string) {
    const cat = data.categories.find((c) => c.slug === key);
    const candidates = data.places.filter(
      (p) => !key || p.tags.includes(cat?.id ?? -1),
    );
    const matches = candidates.filter((p) =>
      [p.name, p.ar, p.fr].some((n) =>
        n?.toLowerCase().includes(input.value.trim().toLowerCase()),
      ),
    );
    $("#suggestions").innerHTML = candidates
      .map((p) => '<option value="' + title(p) + '"></option>')
      .join("");
    buttons.forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.cat === key)),
    );
    $("#destinations h2").textContent = cat
      ? t(cat.name, cat.fr, cat.ar) + " · " + matches.length
      : heading;
    $("#status").innerHTML =
      key || input.value
        ? `<button id="reset">${matches.length ? "" : none + " · "}${t("Clear filters", "Effacer les filtres", "مسح الاختيارات")} ×</button>`
        : "";
    if ($("#reset"))
      $("#reset").onclick = () => {
        select.value = "";
        input.value = "";
        update();
      };
    results.innerHTML = matches
      .map(
        (p) =>
          `<a class="tile" href="/destinations/${esc(p.slug)}"><img src="${pic(p.image)}" alt=""><strong>${icon("map-pin")}${title(p)}</strong><span>${data.categories
            .filter((c) => p.tags.includes(c.id))
            .map(title)
            .join(" • ")}</span><b>${arrow}</b></a>`,
      )
      .join("");
    results.scrollLeft = 0;
    $(".pager").hidden = results.scrollWidth <= results.clientWidth;
    draw();
    animate("#results .tile");
  }
  buttons.forEach(
    (b) =>
      (b.onclick = () => {
        select.value =
          select.value === b.dataset.cat ? "" : b.dataset.cat || "";
        update();
      }),
  );
  input.oninput = () => update(false);
  select.onchange = () => update();
  $("form").onsubmit = (e) => {
    e.preventDefault();
    update();
    $("#destinations").scrollIntoView();
  };
  document.querySelectorAll<HTMLButtonElement>(".pager button").forEach(
    (b, i) =>
      (b.onclick = () =>
        results.scrollBy({
          left: (i ? 1 : -1) * results.clientWidth,
          behavior: "smooth",
        })),
  );
  window.onpopstate = sync;
  window.onresize = () =>
    ($(".pager").hidden = results.scrollWidth <= results.clientWidth);
  sync();
  animate(".intro");
}
async function run() {
  draw();
  if (route === "admin") return (await import("./admin")).admin();
  const demoRoute = route === "demo" && slug === "hotels";
  // Keep old demo links (/hotels/123-slug) usable; numeric-only /hotels/123
  // and destination-scoped links identify live records, never demo records.
  const legacyDemo = route === "hotels" && /^\d+-[a-z0-9-]+$/.test(slug || "");
  if (demoRoute || legacyDemo) {
    const raw = demoRoute ? section || "" : slug || "";
    const key = raw.match(/^(\d+)(?:-[a-z0-9-]+)?$/)?.[1];
    if (key) {
      const result = (await import("./demo/ui")).renderHotelDetail(Number(key), main);
      if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
      return result;
    }
  }
  if (route === "hotels" || (route === "destinations" && section === "hotels" && item)) {
    const raw = route === "hotels" ? slug || "" : item || "";
    const key = raw.match(/^(\d+)(?:-[a-z0-9-]+)?$/)?.[1];
    if (key) return (await import("./hotels")).hotelPage(key, route === "destinations" ? slug : undefined);
  }
  main.innerHTML = '<div class="loading"></div>';
  const data: Data = await api("home");
  if (route === "transport") {
    main.innerHTML = `<section class="wrap travel"><h2>${transport}</h2><select aria-label="${destinations}"><option value="">${destinations}</option>${data.places.map((p) => `<option value="${p.id}">${title(p)}</option>`).join("")}</select><div id="rides"></div></section>`;
    $("select").onchange = () =>
      rides(
        data,
        data.places.find(
          (p) => p.id === Number($<HTMLSelectElement>("select").value),
        ),
      );
    rides(data);
  } else if (route === "destinations") {
    const p = data.places.find((p) => p.slug === slug);
    if (p) {
      const tabs: DestinationTab[] = ["overview", "hotels", "restaurants", "activities", "culture", "transport"];
      const active = tabs.find((tab) => tab === section) || "overview";
      await detail(data, p, active);
    }
    else
      main.innerHTML = '<article>404 · <a href="/">' + home + "</a></article>";
  } else landing(data);
  if (location.hash)
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
run().catch(() => {
  main.innerHTML =
    '<article><button onclick="location.reload()">↻ ' +
    t("Try again", "Réessayer", "إعادة المحاولة") +
    "</button></article>";
});
