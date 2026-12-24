import { beforeEach, describe, expect, test } from "bun:test";
import {
  availability, createBooking, getState, listBookings, listCommissions,
  listHotels, payCommission, resetDemo, saveAmenity, today, transitionBooking,
} from "../frontend/src/demo/service";
import { DESTINATIONS } from "../frontend/src/demo/data";

const date = (offset: number) => {
  const d = new Date(today() + "T12:00:00Z");
  d.setUTCDate(d.getUTCDate() + offset);
  return d.toISOString().slice(0, 10);
};

function fixture() {
  const s = getState();
  const hotel = s.hotels[0];
  const room = s.rooms.find(r => r.hotelId === hotel.id)!;
  hotel.commissionRate = 10;
  room.pricePerNight = 600;
  room.quantity = 2;
  room.capacity = 2;
  room.status = "available";
  room.blockedRanges = [];
  s.bookings = [];
  s.commissions = [];
  return { s, hotel, room };
}
function book(hotelId: number, roomId: number, from: number, to: number) {
  return createBooking({
    hotelId, roomId, checkIn: date(from), checkOut: date(to),
    guests: 1, rooms: 1, customerName: "Test fixture", customerPhone: "+212600000000",
  });
}

beforeEach(() => { resetDemo(); });

describe("Hotel catalogue regressions (local demo only)", () => {
  test("Each destination slug resolves its own four hotel images", () => {
    for (const destination of DESTINATIONS) {
      const hotels = listHotels({ destinationId: destination.id });
      expect(hotels).toHaveLength(4);
      for (const hotel of hotels) {
        expect(hotel.images[0].path).toContain("/" + destination.slug + "/");
      }
    }
  });
  test("Adjacent overlapping stays use peak, not sum; cancelled stay releases stock", () => {
    const { hotel, room } = fixture();
    const a = book(hotel.id, room.id, 1, 3);
    const b = book(hotel.id, room.id, 3, 5);
    transitionBooking(a.id, "confirmed");
    transitionBooking(b.id, "confirmed");
    expect(availability(room.id, date(1), date(5)).remaining).toBe(1);
    transitionBooking(a.id, "cancelled");
    expect(availability(room.id, date(1), date(3)).remaining).toBe(2);
  });
  test("A three-night 600 DH booking yields a single 180 DH commission after checkout and payment", () => {
    const { s, hotel, room } = fixture();
    const b = book(hotel.id, room.id, 5, 8);
    expect(b.total).toBe(1800);
    expect(b.status).toBe("pending");
    expect(listBookings({ hotelId: hotel.id, destinationId: hotel.destinationId })).toHaveLength(1);
    transitionBooking(b.id, "confirmed");
    expect(s.commissions).toHaveLength(0);
    expect(() => transitionBooking(b.id, "completed")).toThrow("stay_not_finished");
    // Isolated test record only: simulate the passage of time without altering the system clock.
    b.checkIn = date(-4);
    b.checkOut = date(-1);
    transitionBooking(b.id, "completed");
    expect(s.commissions).toHaveLength(1);
    const c = s.commissions[0];
    expect(c.amount).toBe(180);
    expect(() => transitionBooking(b.id, "completed")).toThrow("invalid_transition");
    expect(s.commissions).toHaveLength(1);
    c.createdAt = "2000-01-01T00:00:00";
    payCommission(c.id);
    expect(c.status).toBe("paid");
    expect(listCommissions({ month: c.paidAt!.slice(0, 7), paymentStatus: "paid" })).toHaveLength(1);
    expect(listCommissions({ month: "2000-01", paymentStatus: "paid" })).toHaveLength(0);
    expect(() => payCommission(c.id)).toThrow("invalid_transition");
  });
  test("Amenity creation uses a valid localized label", () => {
    const a = saveAmenity({ label: { en: "Test amenity", fr: "", ar: "" }, icon: "wifi" });
    expect(a.label).toEqual({ en: "Test amenity", fr: "Test amenity", ar: "Test amenity" });
    expect(() => saveAmenity({ label: { en: "", fr: "", ar: "" } })).toThrow("invalid_data");
  });
});
