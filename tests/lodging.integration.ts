import assert from "node:assert/strict";

// Dedicated Compose project and port. This suite creates fictional test data.
const base = "http://127.0.0.1:8185";
const project = "souss-fatima";
const password = process.env.ADMIN_PASSWORD;
assert(password, "Set ADMIN_PASSWORD to the isolated Compose project's admin password");
const isolation = Bun.spawnSync(["docker", "inspect", "-f", '{{index .Config.Labels "com.docker.compose.project"}}', "souss-fatima-browser"]);
assert.equal(isolation.stdout.toString().trim(), project, "The isolated Vite container must exist");
const suffix = Date.now();
let cookie = "";
let passed = 0;

async function call(path: string, body: unknown = undefined, admin = false, expected = 200, code?: string) {
  const headers: Record<string, string> = {};
  if (admin) headers.Cookie = cookie;
  if (body !== undefined) {
    headers["X-Souss"] = "1";
    if (!(body instanceof FormData)) headers["Content-Type"] = "application/json";
  }
  const response = await fetch(`${base}/api/${path}`, {
    headers, method: body === undefined ? "GET" : "POST",
    body: body === undefined ? undefined : body instanceof FormData ? body : JSON.stringify(body),
  });
  const data = await response.json();
  assert.equal(response.status, expected, `${path}: ${JSON.stringify(data)}`);
  if (code) assert.equal(data.error, code, path);
  if (path === "login") cookie = response.headers.get("set-cookie")!.split(";")[0];
  return data;
}
const catalog = () => call("lodging/admin", undefined, true);
const save = (kind: string, values: Record<string, unknown>, expected = 200, code?: string) =>
  call("lodging/save", { ...values, kind }, true, expected, code);
const transition = (id: number, status: string, expected = 200, code?: string) =>
  call("lodging/transition", { id, status }, true, expected, code);
const publicHotel = (id: number, expected = 200) => call(`lodging/hotel?id=${id}`, undefined, false, expected);
const publicHotels = (id: number) => call(`lodging/hotels?destination_id=${id}`);
const bookings = (query = "") => call(`lodging/bookings?${query}`, undefined, true);
const commissions = (query = "") => call(`lodging/commissions?${query}`, undefined, true);
const bookingId = async (reference: string) => (await bookings(`reference=${reference}`)).bookings[0].id as number;
async function check(name: string, run: () => Promise<unknown>) {
  await run();
  passed++;
  console.log(`✓ ${name}`);
}

function fixtureSql(sql: string) {
  const result = Bun.spawnSync(
    ["docker", "compose", "-p", project, "exec", "-T", "db", "sh", "-c",
      'MYSQL_PWD="$MYSQL_PASSWORD" mysql --batch --skip-column-names -u souss souss'],
    { stdin: Buffer.from(sql) },
  );
  return { ok: result.exitCode === 0, output: result.stdout.toString().trim(), error: result.stderr.toString().trim() };
}

const home = await call("home");
const agadir = home.places.find(({ slug }: { slug: string }) => slug === "agadir").id;
const taghazout = home.places.find(({ slug }: { slug: string }) => slug === "taghazout").id;
const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Casablanca", dateStyle: "short" }).format(new Date());
const parts = new Intl.DateTimeFormat("en", { timeZone: "Africa/Casablanca", day: "numeric", month: "numeric", year: "numeric" })
  .formatToParts(new Date());
const now = Object.fromEntries(parts.map(({ type, value }) => [type, Number(value)]));
const asDate = (offset: number) => new Date(Date.UTC(now.year, now.month, offset)).toISOString().slice(0, 10);
const asRelative = (offset: number) => new Date(Date.UTC(now.year, now.month - 1, now.day + offset)).toISOString().slice(0, 10);
const from = asDate(0);
const to = asDate(4);
assert(from >= asRelative(0), `Fixture should not be in the past (today: ${today})`);

await check("Existing destinations, categories and destination-scoped transport", async () => {
  assert(home.categories.length > 0);
  assert(home.places.every((place: { tags: unknown }) => Array.isArray(place.tags)));
  assert(home.transport.every((ride: { destination_id: number }) => home.places.some(({ id }: Named) => id === ride.destination_id)));
});
await check("Visitor cannot read admin catalog, bookings or commissions, or manage data", async () => {
  for (const route of ["admin", "bookings", "commissions", "statistics"]) await call(`lodging/${route}`, undefined, false, 401);
  for (const route of ["save", "transition", "pay"]) await call(`lodging/${route}`, {}, false, 401);
  await call("upload", new FormData(), false, 401);
});
await check("Route methods and write header", async () => {
  await call("lodging/book", undefined, false, 405);
  await call("lodging/missing", undefined, false, 404);
  assert.equal((await fetch(`${base}/api/lodging/book`, { method: "POST", body: "{}" })).status, 403);
});
await check("Existing login and protected administration", async () => {
  await call("login", { password });
  assert(cookie.startsWith("PHPSESSID="));
  assert((await call("admin", undefined, true)).places.length > 0);
  assert(Array.isArray((await catalog()).providers));
});

let photos: string[];
await check("Upload serves WebP bytes and rejects a non-image", async () => {
  const invalid = new FormData();
  invalid.append("file", new Blob(["not a picture"]), "invalid.png");
  await call("upload", invalid, true, 422);
  photos = [];
  for (const image of ["Agadir0.webp", "Agadir1.webp"]) {
    const form = new FormData();
    form.append("file", Bun.file(`frontend/public/images/${image}`), image);
    const { path } = await call("upload", form, true);
    const response = await fetch(`${base}${path}`);
    assert.equal(response.headers.get("content-type"), "image/webp");
    assert.deepEqual(await response.arrayBuffer(), await Bun.file(`frontend/public/images/${image}`).arrayBuffer());
    photos.push(path);
  }
});
const { id: provider } = await save("providers", { name: `Prestataire fictif ${suffix}`, commission_rate: "8.25" });
const amenityData = { name: `Amazigh Breakfast ${suffix}`, name_fr: "Petit-déjeuner amazigh", name_ar: "فطور أمازيغي",
  description: "Example amenity", description_fr: "Équipement fictif", description_ar: "تجهيز تجريبي", category: "Restauration", icon: "coffee", image: photos![1] };
const { id: amenity } = await save("amenities", amenityData);
const { id: removedAmenity } = await save("amenities", { ...amenityData, name: "Équipement à retirer", icon: "wifi" });
await check("Edit amenity, icon and image", async () => {
  await save("amenities", { ...amenityData, id: amenity, name: `Petit-déjeuner amazigh ${suffix} · modifié` });
  const row = (await catalog()).amenities.find(({ id }: Named) => id === amenity);
  assert.equal(row.icon, "coffee");
  assert.equal(row.image, photos![1]);
  assert.match(row.name, /modifié/);
  assert.equal(row.name_ar, amenityData.name_ar);
});
await check("12 default amenities have EN, FR, AR labels and Lucide icons", async () => {
  const defaults = (await catalog()).amenities.filter((entry: { default_code: string }) => entry.default_code);
  assert.equal(defaults.length, 12);
  assert(defaults.every((entry: typeof amenityData) => entry.name && entry.name_fr && entry.name_ar && entry.icon));
});
const hotelData = {
  name: `Ocean View Hotel · Demo ${suffix}`, name_fr: `Hôtel Vue Océan · Démo ${suffix}`, name_ar: "فندق إطلالة المحيط · تجريبي",
  destination_id: taghazout, provider_id: provider,
  description: "Fictional hotel for gallery and booking tests.", description_fr: "Hôtel fictif pour tester la réservation.",
  description_ar: "فندق خيالي لاختبار الحجز.", category: "riad", stars: 4,
  address: "Adresse fictive, Taghazout", price_per_night: "900.00", commission_rate: "8.25", phone: "0600000000", whatsapp: "+212600000000",
  email: "", latitude: "30.545", longitude: "-9.708", check_in_time: "14:00", check_out_time: "12:00",
  cancellation_policy: "Free cancellation until 24 hours before arrival.",
  cancellation_policy_fr: "Annulation gratuite jusqu’à 24 h avant l’arrivée.",
  cover_image: photos![0], gallery: photos!, published: 0,
  amenity_ids: [amenity, removedAmenity],
};
const { id: hotel } = await save("hotels", hotelData);
const otherHotelData = { ...hotelData, destination_id: agadir, name: `Argan House · Demo ${suffix}`, published: 1 };
const { id: otherHotel } = await save("hotels", otherHotelData);
await check("Hidden hotel absent from destination and detail; publish reveals it only in its destination", async () => {
  assert(!(await publicHotels(taghazout)).hotels.some(({ id }: Named) => id === hotel));
  await publicHotel(hotel, 404);
  await save("hotels", { id: hotel, action: "publish" });
  assert((await publicHotels(taghazout)).hotels.some(({ id }: Named) => id === hotel));
  assert(!(await publicHotels(agadir)).hotels.some(({ id }: Named) => id === hotel));
  assert((await publicHotels(agadir)).hotels.some(({ id }: Named) => id === otherHotel));
});
await check("Hotel updates, rejects bad prices, missing destination, missing photos and non-existent uploads", async () => {
  await save("hotels", { ...hotelData, id: hotel, price_per_night: "-10" }, 422);
  await save("hotels", { ...hotelData, id: hotel, destination_id: 4294967295 }, 409);
  for (const gallery of [[], ["/uploads/00000000000000000000000000000000.webp"]]) {
    await save("hotels", { ...hotelData, id: hotel, cover_image: null, gallery }, 422, "image");
  }
  await save("hotels", { ...hotelData, id: hotel, published: 1, check_in_time: "15:00" });
  await save("hotels", { id: hotel, action: "hide" });
  await publicHotel(hotel, 404);
  await save("hotels", { id: hotel, action: "publish" });
});
await check("Hotel detail returns correct gallery, hours, cancellation rules and map inputs", async () => {
  const data = await publicHotel(hotel);
  assert.equal(data.hotel.id, hotel);
  assert.equal(data.hotel.cover_image, photos![0]);
  assert.equal(data.hotel.name_fr, hotelData.name_fr);
  assert.equal(data.hotel.description_ar, hotelData.description_ar);
  assert.deepEqual(data.hotel.gallery, photos!);
  assert.equal(data.hotel.check_in_time, "15:00:00");
  assert.equal(data.hotel.check_out_time, "12:00:00");
  assert.equal(data.hotel.cancellation_policy, hotelData.cancellation_policy);
  assert.equal(Number(data.hotel.latitude), 30.545);
  assert.equal(Number(data.hotel.longitude), -9.708);
  assert(data.amenities.some(({ id }: Named) => id === amenity));
});
const roomData = {
  hotel_id: hotel, name: "Chambre Tafukt", description: "Example double room", description_fr: "Une chambre double fictive",
  description_ar: "غرفة مزدوجة تجريبية", type: "Double", price_per_night: "600.05",
  capacity: 2, quantity: 1, availability_status: "available", gallery: photos!, amenity_ids: [amenity],
};
const { id: room } = await save("rooms", roomData);
const { id: otherRoom } = await save("rooms", { ...roomData, hotel_id: otherHotel });
const { id: maintenanceRoom } = await save("rooms", { ...roomData, name: "Chambre en maintenance", price_per_night: "150.00", availability_status: "maintenance" });
const { id: archiveRoom } = await save("rooms", { ...roomData, name: "Chambre à archiver" });
await check("Room creation, update, archive, correct hotel, gallery and amenity assignments", async () => {
  await save("rooms", { id: archiveRoom, action: "remove" });
  await save("rooms", { ...roomData, id: room, hotel_id: otherHotel, name: "Chambre Tafukt · Double" });
  const data = await publicHotel(hotel);
  assert.deepEqual(data.rooms.map(({ id }: Named) => id), [room]);
  const current = data.rooms.find(({ id }: Named) => id === room);
  assert.equal(current.hotel_id, hotel);
  assert.equal(current.name, "Chambre Tafukt · Double");
  assert.equal(current.description_fr, roomData.description_fr);
  assert.deepEqual(current.gallery, photos!);
  assert.deepEqual(current.amenity_ids, [amenity]);
  assert.equal(data.amenities.find(({ id }: Named) => id === amenity).image, photos![1]);
  assert.deepEqual((await publicHotel(otherHotel)).rooms.map(({ id }: Named) => id), [otherRoom]);
});
await check("Cards use the lowest active room price and contain the existing destination and amenity data", async () => {
  const result = await publicHotels(taghazout);
  const row = result.hotels.find(({ id }: Named) => id === hotel);
  assert.equal(row.price_per_night, "600.05");
  assert.equal(row.destination_slug, "taghazout");
  assert.equal(row.cover_image, photos![0]);
  assert(result.amenities.some(({ id }: Named) => id === amenity));
  assert((await call("lodging/hotels")).hotels.some(({ id }: Named) => id === otherHotel));
});
await check("An amenity can only be deleted when unused; its removal leaves other amenities intact", async () => {
  await save("amenities", { id: removedAmenity, action: "remove" }, 409, "amenity_in_use");
  await save("hotels", { ...hotelData, id: hotel, published: 1, amenity_ids: [amenity] });
  await save("hotels", { ...otherHotelData, id: otherHotel, amenity_ids: [amenity] });
  await save("amenities", { id: removedAmenity, action: "remove" });
  assert(!(await publicHotel(hotel)).hotel.amenity_ids.includes(removedAmenity));
  assert.deepEqual((await publicHotel(otherHotel)).hotel.amenity_ids, [amenity]);
  assert.deepEqual((await publicHotel(hotel)).hotel.amenity_ids, [amenity]);
});
const booking = {
  hotel_id: hotel, room_id: room, check_in_date: from, check_out_date: to, number_of_guests: 2,
  customer_name: "Sara Exemple", customer_phone: "0611111111", special_requests: "Une arrivée tardive",
  customer_email: "sara@example.test",
  total_price: "0.01", price_per_night: "0.01",
};
const book = (override = {}, expected = 201, code?: string) => call("lodging/book", { ...booking, ...override }, false, expected, code);
const remaining = async (overrides = {}) =>
  (await call("lodging/availability?" + new URLSearchParams(Object.fromEntries(
    Object.entries({ hotel_id: hotel, room_id: room, check_in_date: from, check_out_date: to, ...overrides })
      .map(([key, value]) => [key, String(value)]),
  )))).remaining;
const invalidBookings: [string, Record<string, unknown>, number, string][] = [
  ["Past arrival", { check_in_date: asRelative(-1) }, 422, "check_in"],
  ["Impossible arrival date", { check_in_date: `${now.year}-02-30` }, 422, "check_in"],
  ["Departure before arrival", { check_out_date: asDate(-1) }, 422, "check_out"],
  ["Same-day checkout", { check_out_date: from }, 422, "check_out"],
  ["Zero guests", { number_of_guests: 0 }, 422, "guests"],
  ["Over capacity", { number_of_guests: 3 }, 422, "capacity"],
  ["Invalid phone", { customer_phone: "123" }, 422, "phone"],
  ["Invalid optional email", { customer_email: "sara@" }, 422, "email"],
  ["Blank name", { customer_name: "   " }, 422, "customer_name"],
  ["Wrong hotel room", { room_id: otherRoom }, 404, "not_found"],
  ["Maintenance", { room_id: maintenanceRoom }, 409, "unavailable"],
  ["Archived room", { room_id: archiveRoom }, 409, "unavailable"],
];
for (const [label, values, status, code] of invalidBookings) await check(label, () => book(values, status, code));

let first: string;
let second: string;
await check("Guest booking crosses months, calculates price server-side, stores pending and returns WhatsApp details", async () => {
  assert.equal(await remaining(), 1);
  const result = await book();
  first = result.booking_reference;
  assert.match(first, /^SUS-\d{4}-[A-F0-9]{20}$/);
  assert.equal(result.status, "pending");
  assert.equal(result.number_of_nights, 4);
  assert.equal(result.price_per_night, "600.05");
  assert.equal(result.total_price, "2400.20");
  const wa = new URL(result.whatsapp_url);
  assert.equal(wa.origin + wa.pathname, "https://wa.me/212600000000");
  assert(wa.searchParams.get("text")!.includes(first));
  assert(wa.searchParams.get("text")!.includes("2400.20 DH"));
  assert(!("customer_email" in result));
  assert(!("customer_phone" in result));
  assert(!wa.searchParams.get("text")!.includes("sara@example.test"));
  const persisted = (await bookings(`reference=${first}`)).bookings[0];
  assert.equal(persisted.status, "pending");
  assert.equal(persisted.customer_phone, "+212611111111");
  assert.equal(persisted.customer_email, "sara@example.test");
  assert.equal(persisted.special_requests, booking.special_requests);
});
await check("Unique references; filters by reference, status, destination, hotel and both dates", async () => {
  const result = await book({ customer_name: "Autre client démo", customer_email: "", language: "ar" });
  second = result.booking_reference;
  assert(new URL(result.whatsapp_url).searchParams.get("text")!.includes("طلب الحجز"));
  assert.notEqual(first, second);
  const params = new URLSearchParams({
    reference: second, customer_name: "client démo", status: "pending", hotel_id: String(hotel), destination_id: String(taghazout), check_in_date: from, check_out_date: to,
  });
  assert.deepEqual((await bookings(String(params))).bookings.map(({ booking_reference }: BookingRow) => booking_reference), [second]);
  params.set("status", "confirmed");
  assert.equal((await bookings(String(params))).total, 0);
});
type BookingRow = { id: number; booking_reference: string; status: string };
const firstId = await bookingId(first!);
const secondId = await bookingId(second!);
await check("Pending cannot complete and does not produce commissions", async () => {
  await transition(firstId, "completed", 409, "invalid_transition");
  assert.equal((await commissions(`provider_id=${provider}`)).total, 0);
});
let confirmed: number;
let pending: number;
await check("Concurrent confirmations leave exactly one booking confirmed for a single room", async () => {
  const submissions = await Promise.all([firstId, secondId].map(async (id) => {
    const response = await fetch(`${base}/api/lodging/transition`, {
      method: "POST", headers: { "Content-Type": "application/json", "X-Souss": "1", Cookie: cookie },
      body: JSON.stringify({ id, status: "confirmed" }),
    });
    return { id, status: response.status, data: await response.json() };
  }));
  assert.deepEqual(submissions.map(({ status }) => status).sort(), [200, 409], JSON.stringify(submissions));
  confirmed = submissions.find(({ status }) => status === 200)!.id;
  pending = submissions.find(({ status }) => status === 409)!.id;
  assert.equal(await remaining(), 0);
  await book({}, 409, "unavailable");
  assert.equal((await commissions(`provider_id=${provider}`)).total, 0);
});
await check("Checkout and next arrival can share a day", async () => {
  const adjacent = { check_in_date: to, check_out_date: asDate(6) };
  assert.equal(await remaining(adjacent), 1);
  await transition(await bookingId((await book(adjacent)).booking_reference), "confirmed");
});
await check("Cancellation releases availability; cancelled cannot complete and generates no commission", async () => {
  await transition(confirmed!, "cancelled");
  assert.equal(await remaining(), 1);
  await transition(confirmed!, "completed", 409, "invalid_transition");
  assert.equal((await commissions(`provider_id=${provider}`)).total, 0);
});
await check("A hidden hotel rejects new requests while the admin can confirm an existing request", async () => {
  await save("hotels", { id: hotel, action: "hide" });
  await book({}, 404, "not_found");
  await transition(pending!, "confirmed");
  await save("hotels", { id: hotel, action: "publish" });
  assert.equal(await remaining(), 0);
});
await check("Confirmed future stay cannot complete", async () => {
  await transition(pending!, "completed", 409, "stay_not_finished");
  assert.equal((await commissions(`provider_id=${provider}`)).total, 0);
});
await check("Quantity uses peak nightly occupancy, not the number of overlapping stays", async () => {
  const { id } = await save("rooms", { ...roomData, name: "Deux unités", quantity: 2 });
  for (const [check_in_date, check_out_date] of [[from, to], [to, asDate(6)]]) {
    await transition(await bookingId((await book({ room_id: id, check_in_date, check_out_date })).booking_reference), "confirmed");
  }
  assert.equal(await remaining({ room_id: id, check_out_date: asDate(6) }), 1);
  const reference = (await book({ room_id: id, check_out_date: asDate(6) })).booking_reference;
  await transition(await bookingId(reference), "confirmed");
  assert.equal(await remaining({ room_id: id, check_out_date: asDate(6) }), 0);
  await save("rooms", { ...roomData, id, quantity: 1 }, 409, "existing_bookings");
});
let commissionId: number;
await check("Completed stay creates exactly one commission with correct rounding and an immutable rate", async () => {
  await save("hotels", { ...hotelData, id: hotel, published: 1, commission_rate: "22.00" });
  const dated = fixtureSql(`UPDATE bookings SET check_in_date='${asRelative(-5)}',check_out_date='${asRelative(-1)}' WHERE id=${pending};`);
  assert(dated.ok, dated.error);
  await Promise.all([transition(pending!, "completed"), transition(pending!, "completed")]);
  const result = await commissions(`provider_id=${provider}`);
  assert.equal(result.total, 1);
  const commission = result.commissions[0];
  commissionId = commission.id;
  assert.equal(commission.commission_rate, "8.25");
  assert.equal(commission.booking_amount, "2400.20");
  assert.equal(commission.hotel_name, hotelData.name);
  assert.equal(commission.commission_amount, "198.02");
  assert.equal(commission.provider_amount, "2202.18");
  assert.equal(commission.payment_status, "unpaid");
  const duplicate = fixtureSql(`INSERT INTO commissions (booking_id,provider_id,booking_amount,commission_rate,commission_amount,provider_amount)
    SELECT booking_id,provider_id,booking_amount,commission_rate,commission_amount,provider_amount FROM commissions WHERE id=${commissionId};`);
  assert(!duplicate.ok && /Duplicate entry/.test(duplicate.error), duplicate.error);
  await save("providers", { id: provider, name: `Prestataire ${suffix}`, commission_rate: "12.00" });
  assert.equal((await commissions(`provider_id=${provider}`)).commissions[0].commission_rate, "8.25");
});
await check("Paid commission records timestamp once; current month uses paid_at and supports provider/status/month filters", async () => {
  const previousMonth = new Date(Date.UTC(now.year, now.month - 2, 1)).toISOString().slice(0, 10);
  const created = fixtureSql(`UPDATE commissions SET created_at='${previousMonth} 12:00:00' WHERE id=${commissionId};`);
  assert(created.ok, created.error);
  const before = (await commissions()).stats.month;
  const paid = await call("lodging/pay", { id: commissionId! }, true);
  assert.equal(paid.payment_status, "paid");
  assert.equal((await call("lodging/pay", { id: commissionId! }, true)).paid_at, paid.paid_at);
  const month = paid.paid_at.slice(0, 7);
  const result = await commissions(`provider_id=${provider}&status=paid&month=${month}`);
  assert.equal(result.total, 1);
  assert.equal(Number(result.stats.month).toFixed(2), (Number(before) + 198.02).toFixed(2));
  assert(result.monthly.some((entry: { month: string; amount: string }) => entry.month === month && Number(entry.amount) >= 198.02));
  assert.equal((await commissions(`provider_id=${provider}&status=paid&month=${previousMonth.slice(0, 7)}`)).total, 0);
  assert(Number(result.stats.booking_value) > Number(result.stats.total));
  const summary = await call("lodging/statistics", undefined, true);
  assert(summary.bookings.completed >= 1 && Number(summary.hotels.published) >= 1);
});
await check("Archiving a room and hotel preserves booking and commission history", async () => {
  await save("rooms", { id: room, action: "remove" });
  await save("hotels", { id: hotel, action: "remove" });
  await publicHotel(hotel, 404);
  assert(!(await publicHotels(taghazout)).hotels.some(({ id }: Named) => id === hotel));
  assert((await bookings(`hotel_id=${hotel}&status=completed`)).bookings.some(({ id }: BookingRow) => id === pending));
  assert.equal((await commissions(`provider_id=${provider}`)).total, 1);
  await publicHotel(otherHotel);
});
await check("Sign-out removes administration access", async () => {
  await call("logout", {}, true);
  await call("lodging/admin", undefined, true, 401);
});

console.log(`\n${passed} integration scenarios passed.`);
console.log(`Public fixture for browser checks: ${base}/hotels/${otherHotel}`);
