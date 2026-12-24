/**
 * Centralised FRONTEND-ONLY demonstration service for tasks 07–13.
 * Every mutation is local to the browser (localStorage) and is clearly marked as
 * simulated. Replace this module with real API calls when the backend data is ready.
 */
import { AMENITIES, DESTINATIONS, HOTELS, ROOMS, SEED_BOOKINGS } from "./data";
import type { Amenity, Booking, Commission, DemoState, Hotel, Room } from "./types";

const STORAGE_KEY = "explore-souss-demo-v1";
const HOTEL_TYPES = ["resort", "hotel", "boutique-hotel", "guesthouse", "riad", "surf-lodge", "ecolodge"];
const ICONS = ["wifi", "waves", "car", "wind", "utensils", "coffee", "sparkles", "droplets", "dumbbell", "sunset", "trees", "binoculars", "mountain", "bath", "tv", "cup-soda", "lock", "door-open", "bell", "bus", "sailboat", "footprints", "accessibility", "users"];

export class DemoError extends Error {
  constructor(readonly code: string) {
    super(code);
  }
}

export const clone = <T>(value: T): T => JSON.parse(JSON.stringify(value));
export const today = (): string => {
  const parts = new Intl.DateTimeFormat("en", {
    timeZone: "Africa/Casablanca", year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(new Date());
  const v = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${v.year}-${v.month}-${v.day}`;
};
export const nightsBetween = (from: string, to: string) =>
  Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86400000);

/** Departure day is excluded from the occupied period: [checkIn, checkOut). */
export const overlaps = (aIn: string, aOut: string, bIn: string, bOut: string) =>
  aIn < bOut && bIn < aOut;

function initialState(): DemoState {
  const hotels = clone(HOTELS);
  const rooms = clone(ROOMS);
  const bookings = clone(SEED_BOOKINGS);
  const commissions: Commission[] = [];
  bookings
    .filter((b) => b.status === "completed")
    .forEach((b, i) => {
      const hotel = hotels.find((h) => h.id === b.hotelId)!;
      const rate = hotel.commissionRate;
      const amount = Math.round(b.total * rate) / 100;
      commissions.push({
        id: 9001 + i,
        reference: `DEMO-COM-2026-${String(i + 1).padStart(4, "0")}`,
        bookingId: b.id,
        hotelId: b.hotelId,
        destinationId: b.destinationId,
        bookingAmount: b.total,
        rate,
        amount,
        hotelAmount: Math.round((b.total - amount) * 100) / 100,
        status: i === 0 ? "paid" : "unpaid",
        createdAt: b.createdAt,
        paidAt: i === 0 ? "2026-12-02T09:00:00" : undefined,
      });
    });
  return {
    hotels, rooms, amenities: clone(AMENITIES), bookings, commissions,
    nextHotelId: Math.max(...hotels.map((h) => h.id)) + 1,
    nextRoomId: Math.max(...rooms.map((r) => r.id)) + 1,
    nextBookingId: Math.max(...bookings.map((b) => b.id)) + 1,
    nextCommissionId: Math.max(...commissions.map((c) => c.id), 9000) + 1,
    bookingSeq: bookings.length,
  };
}

let state: DemoState = load();
function load(): DemoState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as DemoState;
      if (Array.isArray(parsed.hotels) && Array.isArray(parsed.rooms) && Array.isArray(parsed.bookings)
        && Array.isArray(parsed.commissions) && Array.isArray(parsed.amenities)) return parsed;
    }
  } catch { /* corrupted demo cache: fall back to fixtures */ }
  return initialState();
}
function persist() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { /* ignore quota */ }
}
export const getState = (): DemoState => state;
export const resetDemo = (): DemoState => {
  state = initialState();
  persist();
  return state;
};
export const subscribe = (fn: () => void) => {
  const handler = (event: StorageEvent) => { if (event.key === STORAGE_KEY) { state = load(); fn(); } };
  window.addEventListener("storage", handler);
  return () => window.removeEventListener("storage", handler);
};

const assert = (ok: boolean, code: string) => { if (!ok) throw new DemoError(code); };
const dateOk = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(`${v}T00:00:00Z`));
export const phoneValid = (v: string) => {
  const compact = v.replace(/[\s().-]/g, "");
  return /^\+212[5-7]\d{8}$/.test(compact) || /^0[5-7]\d{8}$/.test(compact) || /^\+[1-9]\d{7,14}$/.test(compact);
};
export const emailValid = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const clean = (v: unknown, max = 4000) => String(v ?? "").trim().slice(0, max);

export interface AvailabilityResult { remaining: number; quantity: number; reason?: string; }
export function availability(roomId: number, checkIn: string, checkOut: string, excludeBookingId?: number): AvailabilityResult {
  const room = state.rooms.find((r) => r.id === roomId);
  assert(!!room, "not_found");
  if (room!.status !== "available") return { remaining: 0, quantity: room!.quantity, reason: "unavailable" };
  if (!dateOk(checkIn) || !dateOk(checkOut) || nightsBetween(checkIn, checkOut) < 1)
    return { remaining: 0, quantity: room!.quantity, reason: "invalid_dates" };
  // A room is occupied only on nights [arrival, departure). Use peak simultaneous
  // occupancy, not the sum of bookings that overlap different parts of the stay.
  const changes = new Map<string, number>();
  const add = (from: string, to: string, units: number) => {
    if (!overlaps(checkIn, checkOut, from, to)) return;
    const start = from < checkIn ? checkIn : from;
    const end = to > checkOut ? checkOut : to;
    changes.set(start, (changes.get(start) || 0) + units);
    changes.set(end, (changes.get(end) || 0) - units);
  };
  room!.blockedRanges.forEach((r) => add(r.from, r.to, 1));
  state.bookings.filter((b) => b.roomId === roomId && b.id !== excludeBookingId
    && (b.status === "confirmed" || b.status === "completed"))
    .forEach((b) => add(b.checkIn, b.checkOut, b.rooms));
  let used = 0, peak = 0;
  [...changes.entries()].sort(([a], [b]) => a.localeCompare(b)).forEach(([, delta]) => {
    used += delta;
    peak = Math.max(peak, used);
  });
  const remaining = Math.max(0, room!.quantity - peak);
  return { remaining, quantity: room!.quantity, reason: remaining === 0 ? "unavailable" : undefined };
}

export interface BookingInput {
  hotelId: number; roomId: number; checkIn: string; checkOut: string;
  guests: number; rooms: number; customerName: string; customerPhone: string;
  customerEmail?: string; specialRequests?: string;
}
export function createBooking(input: BookingInput): Booking {
  const hotel = state.hotels.find((h) => h.id === Number(input.hotelId));
  const room = state.rooms.find((r) => r.id === Number(input.roomId));
  assert(!!hotel && hotel.published, "hotel_unavailable");
  assert(!!room && room.hotelId === hotel!.id, "room_not_found");
  const checkIn = clean(input.checkIn, 10), checkOut = clean(input.checkOut, 10);
  assert(dateOk(checkIn) && checkIn >= today(), "check_in");
  assert(dateOk(checkOut) && nightsBetween(checkIn, checkOut) > 0, "check_out");
  const guests = Number(input.guests), qty = Number(input.rooms);
  assert(Number.isInteger(guests) && guests > 0, "guests");
  assert(Number.isInteger(qty) && qty > 0, "rooms");
  assert(guests <= room!.capacity * qty, "capacity");
  const avail = availability(room!.id, checkIn, checkOut);
  assert(qty <= avail.remaining, "unavailable");
  const name = clean(input.customerName, 120);
  const phone = clean(input.customerPhone, 35);
  const email = clean(input.customerEmail, 254);
  assert(name.length >= 2, "customer_name");
  assert(phoneValid(phone), "phone");
  assert(!email || emailValid(email), "email");
  const nights = nightsBetween(checkIn, checkOut);
  const total = Math.round(room!.pricePerNight * nights * qty * 100) / 100;
  state.bookingSeq += 1;
  const booking: Booking = {
    id: state.nextBookingId++,
    reference: `DEMO-SUS-${new Date().getUTCFullYear()}-${String(state.bookingSeq).padStart(4, "0")}`,
    hotelId: hotel!.id, roomId: room!.id, destinationId: hotel!.destinationId,
    checkIn, checkOut, guests, rooms: qty, nights,
    pricePerNight: room!.pricePerNight, total,
    customerName: name, customerPhone: phone, customerEmail: email,
    specialRequests: clean(input.specialRequests, 2000),
    status: "pending", createdAt: new Date().toISOString().slice(0, 19), demo: true,
  };
  state.bookings.unshift(booking);
  persist();
  return booking;
}

const TRANSITIONS: Record<string, string[]> = {
  pending: ["confirmed", "cancelled"],
  confirmed: ["completed", "cancelled"],
  completed: [], cancelled: [],
};
export function transitionBooking(id: number, status: string): Booking {
  const booking = state.bookings.find((b) => b.id === Number(id));
  assert(!!booking, "not_found");
  assert(TRANSITIONS[booking!.status]?.includes(status), "invalid_transition");
  if (status === "confirmed") {
    const avail = availability(booking!.roomId, booking!.checkIn, booking!.checkOut, booking!.id);
    assert(booking!.rooms <= avail.remaining, "unavailable");
  }
  if (status === "completed") {
    const hotel = state.hotels.find((h) => h.id === booking!.hotelId);
    assert(!!hotel, "not_found");
    const time = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Casablanca", hourCycle: "h23", hour: "2-digit", minute: "2-digit",
    }).format(new Date());
    assert(booking!.checkOut < today() || (booking!.checkOut === today() && time >= hotel!.checkOut.slice(0, 5)),
      "stay_not_finished");
  }
  booking!.status = status as Booking["status"];
  if (status === "completed" && !state.commissions.some((c) => c.bookingId === booking!.id)) {
    const hotel = state.hotels.find((h) => h.id === booking!.hotelId)!;
    const rate = hotel.commissionRate;
    const amount = Math.round(booking!.total * rate) / 100;
    state.commissions.unshift({
      id: state.nextCommissionId++,
      reference: `DEMO-COM-${new Date().getUTCFullYear()}-${String(state.commissions.length + 1).padStart(4, "0")}`,
      bookingId: booking!.id, hotelId: hotel.id, destinationId: hotel.destinationId,
      bookingAmount: booking!.total, rate, amount,
      hotelAmount: Math.round((booking!.total - amount) * 100) / 100,
      status: "unpaid", createdAt: new Date().toISOString().slice(0, 19),
    });
  }
  persist();
  return booking!;
}
export function payCommission(id: number): Commission {
  const commission = state.commissions.find((c) => c.id === Number(id));
  assert(!!commission, "not_found");
  assert(commission!.status === "unpaid", "invalid_transition");
  commission!.status = "paid";
  commission!.paidAt = new Date().toISOString().slice(0, 19);
  persist();
  return commission!;
}

export interface Filters {
  q?: string; destinationId?: number; status?: string; hotelId?: number;
  from?: string; to?: string; month?: string; paymentStatus?: string; type?: string;
  maxPrice?: number; amenityIds?: number[]; sort?: "price-asc" | "price-desc" | "name";
}
const match = (v: string, q: string) => !q || v.toLowerCase().includes(q.toLowerCase());

export function listHotels(f: Filters = {}): Hotel[] {
  let list = state.hotels.filter((h) => h.published
    && (!f.destinationId || h.destinationId === f.destinationId)
    && (!f.type || h.type === f.type)
    && (!f.maxPrice || h.priceFrom <= f.maxPrice)
    && (!f.amenityIds?.length || f.amenityIds.every((id) => h.amenityIds.includes(id)))
    && match(`${h.name.en} ${h.name.fr} ${h.name.ar} ${h.zone.en} ${h.zone.fr} ${h.zone.ar}`, f.q || ""));
  if (f.sort === "price-asc") list = list.sort((a, b) => a.priceFrom - b.priceFrom);
  if (f.sort === "price-desc") list = list.sort((a, b) => b.priceFrom - a.priceFrom);
  if (f.sort === "name") list = list.sort((a, b) => a.name.en.localeCompare(b.name.en));
  return list;
}
export const listRooms = (hotelId?: number) =>
  state.rooms.filter((r) => !hotelId || r.hotelId === hotelId);
export const listBookings = (f: Filters = {}): Booking[] => state.bookings.filter((b) => {
  const hotel = state.hotels.find((h) => h.id === b.hotelId);
  const room = state.rooms.find((r) => r.id === b.roomId);
  return (!f.q || match(`${b.reference} ${b.customerName} ${b.customerPhone} ${hotel?.name.en ?? ""} ${hotel?.name.fr ?? ""}`, f.q))
    && (!f.destinationId || b.destinationId === f.destinationId)
    && (!f.hotelId || b.hotelId === f.hotelId)
    && (!f.status || b.status === f.status)
    && (!f.from || b.checkOut > f.from)
    && (!f.to || b.checkIn <= f.to)
    && (!room || true);
});
export const listCommissions = (f: Filters = {}): Commission[] => state.commissions.filter((c) => {
  const hotel = state.hotels.find((h) => h.id === c.hotelId);
  return (!f.q || match(`${c.reference} ${hotel?.name.en ?? ""} ${hotel?.name.fr ?? ""}`, f.q))
    && (!f.destinationId || c.destinationId === f.destinationId)
    && (!f.hotelId || c.hotelId === f.hotelId)
    && (!f.paymentStatus || c.status === f.paymentStatus)
    && (!f.month || (c.paidAt || c.createdAt).startsWith(f.month));
});

export function saveHotel(data: Partial<Hotel> & { id?: number }): Hotel {
  const name = clean(data.name?.en, 120);
  assert(name.length >= 2, "invalid_data");
  assert(DESTINATIONS.some((d) => d.id === Number(data.destinationId)), "invalid_data");
  assert(HOTEL_TYPES.includes(data.type || ""), "invalid_data");
  assert(Number(data.priceFrom) > 0, "invalid_data");
  assert(Number(data.commissionRate) >= 0 && Number(data.commissionRate) <= 100, "invalid_data");
  const existing = data.id ? state.hotels.find((h) => h.id === data.id) : undefined;
  if (existing) {
    Object.assign(existing, {
      ...data, id: existing.id,
      name: data.name ?? existing.name,
      shortDescription: data.shortDescription ?? existing.shortDescription,
      longDescription: data.longDescription ?? existing.longDescription,
      zone: data.zone ?? existing.zone,
      cancellationPolicy: data.cancellationPolicy ?? existing.cancellationPolicy,
      address: clean(data.address ?? existing.address, 250),
      lat: Number(data.lat ?? existing.lat), lon: Number(data.lon ?? existing.lon),
      priceFrom: Number(data.priceFrom), commissionRate: Number(data.commissionRate),
      published: data.published ?? existing.published,
      amenityIds: data.amenityIds ?? existing.amenityIds,
      images: data.images ?? existing.images,
    });
    persist();
    return existing;
  }
  const id = state.nextHotelId++;
  const givenShort = data.shortDescription;
  const short = givenShort ?? { en: "", fr: "", ar: "" };
  const created: Hotel = {
    id, slug: `hotel-${id}`, destinationId: Number(data.destinationId),
    name: data.name!, type: data.type!,
    zone: data.zone ?? { en: "Demo area", fr: "Secteur de démonstration", ar: "منطقة تجريبية" },
    shortDescription: short,
    longDescription: data.longDescription ?? short,
    address: clean(data.address, 250), lat: Number(data.lat) || 30.4, lon: Number(data.lon) || -9.6,
    phone: clean(data.phone, 35), whatsapp: clean(data.whatsapp || data.phone, 35),
    email: clean(data.email, 254), website: clean(data.website, 254) || undefined,
    priceFrom: Number(data.priceFrom), stars: Number(data.stars) || 3,
    checkIn: data.checkIn || "14:00", checkOut: data.checkOut || "12:00",
    cancellationPolicy: data.cancellationPolicy ?? { en: "Demo policy", fr: "Politique de démonstration", ar: "سياسة تجريبية" },
    commissionRate: Number(data.commissionRate), published: data.published ?? true,
    real: false, dataSource: "Fictional demonstration data created in Admin demo",
    photoNote: "Photographies d’illustration sous licence libre (Wikimedia Commons).",
    amenityIds: data.amenityIds ?? [], images: data.images ?? [],
  };
  state.hotels.unshift(created);
  persist();
  return created;
}
export function removeHotel(id: number) {
  const hotel = state.hotels.find((h) => h.id === Number(id));
  assert(!!hotel, "not_found");
  state.hotels = state.hotels.filter((h) => h.id !== hotel!.id);
  persist();
}
export function setHotelPublished(id: number, published: boolean) {
  const hotel = state.hotels.find((h) => h.id === Number(id));
  assert(!!hotel, "not_found");
  hotel!.published = published;
  persist();
}

export function saveRoom(data: Partial<Room> & { id?: number }): Room {
  assert(Number(data.hotelId) > 0, "invalid_data");
  assert(state.hotels.some((h) => h.id === Number(data.hotelId)), "not_found");
  const name = clean(data.name?.en, 120);
  assert(name.length >= 2, "invalid_data");
  assert(Number(data.pricePerNight) > 0, "invalid_data");
  assert(Number(data.capacity) > 0 && Number(data.quantity) > 0, "invalid_data");
  const existing = data.id ? state.rooms.find((r) => r.id === data.id) : undefined;
  if (existing) {
    Object.assign(existing, {
      ...data, id: existing.id, hotelId: existing.hotelId,
      name: data.name ?? existing.name, description: data.description ?? existing.description,
      bedType: data.bedType ?? existing.bedType,
      pricePerNight: Number(data.pricePerNight), capacity: Number(data.capacity),
      beds: Number(data.beds ?? existing.beds), area: Number(data.area ?? existing.area),
      quantity: Number(data.quantity), status: data.status ?? existing.status,
      amenityIds: data.amenityIds ?? existing.amenityIds,
      image: data.image ?? existing.image,
    });
    persist();
    return existing;
  }
  const id = state.nextRoomId++;
  const hotel = state.hotels.find((h) => h.id === Number(data.hotelId))!;
  const created: Room = {
    id, hotelId: hotel.id,
    name: data.name!, type: clean(data.type, 80) || "standard",
    description: data.description ?? { en: "", fr: "", ar: "" },
    image: data.image ?? hotel.images.find((i) => i.kind === "standard-room")?.path ?? hotel.images[0]?.path ?? "",
    pricePerNight: Number(data.pricePerNight), capacity: Number(data.capacity),
    beds: Number(data.beds) || 1,
    bedType: data.bedType ?? { en: "1 double bed", fr: "1 lit double", ar: "سرير مزدوج" },
    area: Number(data.area) || 25, quantity: Number(data.quantity),
    amenityIds: data.amenityIds ?? [], status: data.status ?? "available",
    blockedRanges: [],
  };
  state.rooms.unshift(created);
  persist();
  return created;
}
export function removeRoom(id: number) {
  const room = state.rooms.find((r) => r.id === Number(id));
  assert(!!room, "not_found");
  assert(!state.bookings.some((b) => b.roomId === room!.id && b.status !== "cancelled"), "existing_bookings");
  state.rooms = state.rooms.filter((r) => r.id !== room!.id);
  persist();
}
export function saveAmenity(data: Partial<Amenity> & { id?: number }): Amenity {
  const existing = data.id ? state.amenities.find((a) => a.id === data.id) : undefined;
  if (data.id) assert(!!existing, "not_found");
  const supplied = data.label ?? existing?.label;
  const label = clean(supplied?.en, 120);
  assert(label.length >= 2, "invalid_data");
  const localized = { en: label, fr: clean(supplied?.fr, 120) || label, ar: clean(supplied?.ar, 120) || label };
  if (data.icon) assert(ICONS.includes(data.icon), "invalid_data");
  if (existing) {
    Object.assign(existing, {
      label: localized, description: data.description ?? existing.description,
      category: data.category ?? existing.category, icon: data.icon ?? existing.icon,
      image: data.image ?? existing.image,
    });
    persist();
    return existing;
  }
  const created: Amenity = {
    id: Math.max(...state.amenities.map((a) => a.id), 0) + 1,
    code: `custom-${Date.now()}`, icon: data.icon || "sparkles",
    label: localized,
    description: data.description ?? { en: "", fr: "", ar: "" },
    category: clean(data.category, 80) || "Services",
    image: data.image,
  };
  state.amenities.push(created);
  persist();
  return created;
}
export function removeAmenity(id: number) {
  const used = state.hotels.some((h) => h.amenityIds.includes(id))
    || state.rooms.some((r) => r.amenityIds.includes(id));
  assert(!used, "amenity_in_use");
  assert(state.amenities.some((a) => a.id === id), "not_found");
  state.amenities = state.amenities.filter((a) => a.id !== id);
  persist();
}
export function toggleAssociation(kind: "hotel" | "room", ownerId: number, amenityId: number, attach: boolean) {
  const owner = kind === "hotel"
    ? state.hotels.find((h) => h.id === ownerId)
    : state.rooms.find((r) => r.id === ownerId);
  assert(!!owner, "not_found");
  assert(state.amenities.some((a) => a.id === amenityId), "not_found");
  const ids = new Set(owner!.amenityIds);
  if (attach) ids.add(amenityId); else ids.delete(amenityId);
  owner!.amenityIds = [...ids];
  persist();
}
