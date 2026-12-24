export type Lang = "en" | "fr" | "ar";
export type Localized = { en: string; fr: string; ar: string };

export interface Destination {
  id: number;
  slug: string;
  name: Localized;
  lat: number;
  lon: number;
}

export interface Amenity {
  id: number;
  code: string;
  icon: string;
  label: Localized;
  description: Localized;
  category: string;
  image?: string;
}

export type HotelImageKind =
  | "cover" | "reception" | "standard-room" | "suite" | "family-room"
  | "bathroom" | "pool" | "restaurant" | "terrace";

export interface HotelImage {
  path: string;
  kind: HotelImageKind;
  alt: Localized;
}

export interface Hotel {
  id: number;
  slug: string;
  destinationId: number;
  name: Localized;
  type: string;
  zone: Localized;
  shortDescription: Localized;
  longDescription: Localized;
  address: string;
  lat: number;
  lon: number;
  phone: string;
  whatsapp: string;
  email: string;
  website?: string;
  priceFrom: number;
  stars: number;
  checkIn: string;
  checkOut: string;
  cancellationPolicy: Localized;
  commissionRate: number;
  published: boolean;
  real: boolean;
  dataSource: string;
  photoNote?: string;
  amenityIds: number[];
  images: HotelImage[];
}

export interface Room {
  id: number;
  hotelId: number;
  name: Localized;
  type: string;
  description: Localized;
  image: string;
  pricePerNight: number;
  capacity: number;
  beds: number;
  bedType: Localized;
  area: number;
  quantity: number;
  amenityIds: number[];
  status: "available" | "maintenance" | "unavailable";
  blockedRanges: { from: string; to: string }[];
}

export interface Booking {
  id: number;
  reference: string;
  hotelId: number;
  roomId: number;
  destinationId: number;
  checkIn: string;
  checkOut: string;
  guests: number;
  rooms: number;
  nights: number;
  pricePerNight: number;
  total: number;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  specialRequests?: string;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  createdAt: string;
  demo: boolean;
}

export interface Commission {
  id: number;
  reference: string;
  bookingId: number;
  hotelId: number;
  destinationId: number;
  bookingAmount: number;
  rate: number;
  amount: number;
  hotelAmount: number;
  status: "unpaid" | "paid";
  createdAt: string;
  paidAt?: string;
}

export interface DemoState {
  hotels: Hotel[];
  rooms: Room[];
  amenities: Amenity[];
  bookings: Booking[];
  commissions: Commission[];
  nextHotelId: number;
  nextRoomId: number;
  nextBookingId: number;
  nextCommissionId: number;
  bookingSeq: number;
}
