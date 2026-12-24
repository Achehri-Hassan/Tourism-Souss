// Frontend-only demonstration dataset. Never presented as live backend data.
import type { Amenity, Booking, Destination, Hotel, Room } from "./types";
import { HOTEL_PHOTOS } from "./photos";

export const DESTINATIONS: Destination[] = [
  {
    "id": 1,
    "slug": "agadir",
    "name": {
      "en": "Agadir",
      "fr": "Agadir",
      "ar": "أكادير"
    },
    "lat": 30.4278,
    "lon": -9.5981
  },
  {
    "id": 2,
    "slug": "taghazout",
    "name": {
      "en": "Taghazout",
      "fr": "Taghazout",
      "ar": "تغازوت"
    },
    "lat": 30.5415,
    "lon": -9.7135
  },
  {
    "id": 3,
    "slug": "taroudant",
    "name": {
      "en": "Taroudant",
      "fr": "Taroudant",
      "ar": "تارودانت"
    },
    "lat": 30.47,
    "lon": -8.8776
  },
  {
    "id": 4,
    "slug": "tiznit",
    "name": {
      "en": "Tiznit",
      "fr": "Tiznit",
      "ar": "تيزنيت"
    },
    "lat": 29.7167,
    "lon": -9.7333
  },
  {
    "id": 5,
    "slug": "tafraout",
    "name": {
      "en": "Tafraout",
      "fr": "Tafraout",
      "ar": "تافراوت"
    },
    "lat": 29.72,
    "lon": -8.99
  },
  {
    "id": 6,
    "slug": "imsouane",
    "name": {
      "en": "Imsouane",
      "fr": "Imsouane",
      "ar": "إمسوان"
    },
    "lat": 30.842,
    "lon": -9.8272
  }
];

export const AMENITIES: Amenity[] = [
  {
    "id": 1,
    "code": "wifi",
    "icon": "wifi",
    "label": {
      "en": "Free Wi-Fi",
      "fr": "Wi-Fi gratuit",
      "ar": "واي فاي مجاني"
    },
    "description": {
      "en": "High-speed wireless internet throughout the property.",
      "fr": "High-speed wireless internet throughout the property.",
      "ar": "High-speed wireless internet throughout the property."
    },
    "category": "Connectivity"
  },
  {
    "id": 2,
    "code": "pool",
    "icon": "waves",
    "label": {
      "en": "Swimming pool",
      "fr": "Piscine",
      "ar": "مسبح"
    },
    "description": {
      "en": "Outdoor swimming pool for guests.",
      "fr": "Outdoor swimming pool for guests.",
      "ar": "Outdoor swimming pool for guests."
    },
    "category": "Wellness"
  },
  {
    "id": 3,
    "code": "parking",
    "icon": "car",
    "label": {
      "en": "Parking",
      "fr": "Parking",
      "ar": "موقف السيارات"
    },
    "description": {
      "en": "On-site parking for guests.",
      "fr": "On-site parking for guests.",
      "ar": "On-site parking for guests."
    },
    "category": "Services"
  },
  {
    "id": 4,
    "code": "air-conditioning",
    "icon": "wind",
    "label": {
      "en": "Air conditioning",
      "fr": "Climatisation",
      "ar": "تكييف الهواء"
    },
    "description": {
      "en": "Climate-controlled rooms and common areas.",
      "fr": "Climate-controlled rooms and common areas.",
      "ar": "Climate-controlled rooms and common areas."
    },
    "category": "Comfort"
  },
  {
    "id": 5,
    "code": "restaurant",
    "icon": "utensils",
    "label": {
      "en": "Restaurant",
      "fr": "Restaurant",
      "ar": "مطعم"
    },
    "description": {
      "en": "On-site restaurant serving regional and international dishes.",
      "fr": "On-site restaurant serving regional and international dishes.",
      "ar": "On-site restaurant serving regional and international dishes."
    },
    "category": "Dining"
  },
  {
    "id": 6,
    "code": "breakfast",
    "icon": "coffee",
    "label": {
      "en": "Breakfast included",
      "fr": "Petit-déjeuner inclus",
      "ar": "فطور مشمول"
    },
    "description": {
      "en": "Morning breakfast service.",
      "fr": "Morning breakfast service.",
      "ar": "Morning breakfast service."
    },
    "category": "Dining"
  },
  {
    "id": 7,
    "code": "spa",
    "icon": "sparkles",
    "label": {
      "en": "Spa & wellness",
      "fr": "Spa & bien-être",
      "ar": "سبا وعافية"
    },
    "description": {
      "en": "Massages and wellness treatments.",
      "fr": "Massages and wellness treatments.",
      "ar": "Massages and wellness treatments."
    },
    "category": "Wellness"
  },
  {
    "id": 8,
    "code": "hammam",
    "icon": "droplets",
    "label": {
      "en": "Traditional hammam",
      "fr": "Hammam traditionnel",
      "ar": "حمام تقليدي"
    },
    "description": {
      "en": "Traditional Moroccan steam bath.",
      "fr": "Traditional Moroccan steam bath.",
      "ar": "Traditional Moroccan steam bath."
    },
    "category": "Wellness"
  },
  {
    "id": 9,
    "code": "gym",
    "icon": "dumbbell",
    "label": {
      "en": "Fitness centre",
      "fr": "Salle de sport",
      "ar": "قاعة الرياضة"
    },
    "description": {
      "en": "Equipped fitness room.",
      "fr": "Equipped fitness room.",
      "ar": "Equipped fitness room."
    },
    "category": "Wellness"
  },
  {
    "id": 10,
    "code": "terrace",
    "icon": "sunset",
    "label": {
      "en": "Sun terrace",
      "fr": "Terrasse ensoleillée",
      "ar": "شرفة مشمسة"
    },
    "description": {
      "en": "Furnished terrace with outdoor seating.",
      "fr": "Furnished terrace with outdoor seating.",
      "ar": "Furnished terrace with outdoor seating."
    },
    "category": "Outdoors"
  },
  {
    "id": 11,
    "code": "garden",
    "icon": "trees",
    "label": {
      "en": "Garden",
      "fr": "Jardin",
      "ar": "حديقة"
    },
    "description": {
      "en": "Landscaped garden or patio.",
      "fr": "Landscaped garden or patio.",
      "ar": "Landscaped garden or patio."
    },
    "category": "Outdoors"
  },
  {
    "id": 12,
    "code": "ocean-view",
    "icon": "binoculars",
    "label": {
      "en": "Ocean view",
      "fr": "Vue sur l’océan",
      "ar": "إطلالة على المحيط"
    },
    "description": {
      "en": "Rooms or terraces overlooking the Atlantic.",
      "fr": "Rooms or terraces overlooking the Atlantic.",
      "ar": "Rooms or terraces overlooking the Atlantic."
    },
    "category": "Views"
  },
  {
    "id": 13,
    "code": "mountain-view",
    "icon": "mountain",
    "label": {
      "en": "Mountain view",
      "fr": "Vue sur les montagnes",
      "ar": "إطلالة على الجبال"
    },
    "description": {
      "en": "Panoramic views of the Anti-Atlas mountains.",
      "fr": "Panoramic views of the Anti-Atlas mountains.",
      "ar": "Panoramic views of the Anti-Atlas mountains."
    },
    "category": "Views"
  },
  {
    "id": 14,
    "code": "private-bathroom",
    "icon": "bath",
    "label": {
      "en": "Private bathroom",
      "fr": "Salle de bain privée",
      "ar": "حمام خاص"
    },
    "description": {
      "en": "En-suite bathroom with shower.",
      "fr": "En-suite bathroom with shower.",
      "ar": "En-suite bathroom with shower."
    },
    "category": "Room"
  },
  {
    "id": 15,
    "code": "tv",
    "icon": "tv",
    "label": {
      "en": "Television",
      "fr": "Télévision",
      "ar": "تلفاز"
    },
    "description": {
      "en": "Flat-screen television in the room.",
      "fr": "Flat-screen television in the room.",
      "ar": "Flat-screen television in the room."
    },
    "category": "Room"
  },
  {
    "id": 16,
    "code": "minibar",
    "icon": "cup-soda",
    "label": {
      "en": "Minibar",
      "fr": "Mini-bar",
      "ar": "ميني بار"
    },
    "description": {
      "en": "In-room minibar or fridge.",
      "fr": "In-room minibar or fridge.",
      "ar": "In-room minibar or fridge."
    },
    "category": "Room"
  },
  {
    "id": 17,
    "code": "safe",
    "icon": "lock",
    "label": {
      "en": "In-room safe",
      "fr": "Coffre-fort",
      "ar": "خزنة"
    },
    "description": {
      "en": "Secure safe for valuables.",
      "fr": "Secure safe for valuables.",
      "ar": "Secure safe for valuables."
    },
    "category": "Room"
  },
  {
    "id": 18,
    "code": "balcony",
    "icon": "door-open",
    "label": {
      "en": "Balcony",
      "fr": "Balcon",
      "ar": "شرفة"
    },
    "description": {
      "en": "Private balcony or patio.",
      "fr": "Private balcony or patio.",
      "ar": "Private balcony or patio."
    },
    "category": "Room"
  },
  {
    "id": 19,
    "code": "room-service",
    "icon": "bell",
    "label": {
      "en": "Room service",
      "fr": "Service de chambre",
      "ar": "خدمة الغرف"
    },
    "description": {
      "en": "In-room dining service.",
      "fr": "In-room dining service.",
      "ar": "In-room dining service."
    },
    "category": "Services"
  },
  {
    "id": 20,
    "code": "shuttle",
    "icon": "bus",
    "label": {
      "en": "Airport shuttle",
      "fr": "Navette aéroport",
      "ar": "نقل من المطار"
    },
    "description": {
      "en": "Organised transfer to Agadir airport.",
      "fr": "Organised transfer to Agadir airport.",
      "ar": "Organised transfer to Agadir airport."
    },
    "category": "Services"
  },
  {
    "id": 21,
    "code": "surf",
    "icon": "sailboat",
    "label": {
      "en": "Surf equipment & lessons",
      "fr": "Équipements et cours de surf",
      "ar": "معدات ودروس ركوب الأمواج"
    },
    "description": {
      "en": "Board storage, equipment rental and surf lessons.",
      "fr": "Board storage, equipment rental and surf lessons.",
      "ar": "Board storage, equipment rental and surf lessons."
    },
    "category": "Activities"
  },
  {
    "id": 22,
    "code": "hiking",
    "icon": "footprints",
    "label": {
      "en": "Hiking excursions",
      "fr": "Randonnées",
      "ar": "رحلات المشي"
    },
    "description": {
      "en": "Guided walks in the surrounding valleys.",
      "fr": "Guided walks in the surrounding valleys.",
      "ar": "Guided walks in the surrounding valleys."
    },
    "category": "Activities"
  },
  {
    "id": 23,
    "code": "accessible",
    "icon": "accessibility",
    "label": {
      "en": "Accessible facilities",
      "fr": "Accès PMR",
      "ar": "مرافق ميسّرة"
    },
    "description": {
      "en": "Step-free access and adapted rooms.",
      "fr": "Step-free access and adapted rooms.",
      "ar": "Step-free access and adapted rooms."
    },
    "category": "Services"
  },
  {
    "id": 24,
    "code": "family-rooms",
    "icon": "users",
    "label": {
      "en": "Family rooms",
      "fr": "Chambres familiales",
      "ar": "غرف عائلية"
    },
    "description": {
      "en": "Rooms configured for families and groups.",
      "fr": "Rooms configured for families and groups.",
      "ar": "Rooms configured for families and groups."
    },
    "category": "Room"
  }
];

export const HOTELS: Hotel[] = [
  {
    "id": 101,
    "slug": "palais-argan",
    "destinationId": 1,
    "name": {
      "en": "Palais d'Argan",
      "fr": "Palais d'Argan",
      "ar": "قصر الأركان"
    },
    "type": "resort",
    "zone": {
      "en": "Tourist Zone",
      "fr": "Zone touristique",
      "ar": "المنطقة السياحية"
    },
    "shortDescription": {
      "en": "Demo establishment in Tourist Zone, Agadir.",
      "fr": "Établissement de démonstration — Zone touristique, Agadir.",
      "ar": "مؤسسة تجريبية للعرض — المنطقة السياحية، أكادير."
    },
    "longDescription": {
      "en": "Palais d'Argan is a fictional demonstration property created to illustrate the resort offer in Tourist Zone, Agadir. Descriptions, rates, availability and contact details are simulated for demonstration purposes and do not correspond to a real booking service.",
      "fr": "Palais d'Argan est un établissement fictif de démonstration créé pour illustrer l’offre resort dans le secteur Zone touristique à Agadir. Les descriptions, tarifs, disponibilités et coordonnées sont simulés et ne correspondent à aucun service de réservation réel.",
      "ar": "قصر الأركان مؤسسة خيالية للعرض أنشئت لتوضيح عرض resort في منطقة المنطقة السياحية بـأكادير. الأوصاف والأسعار والتوفر وبيانات التواصل محاكاة للعرض فقط ولا تتوافق مع أي خدمة حجز حقيقية."
    },
    "address": "Tourist Zone (demo area), Agadir, Morocco",
    "lat": 30.421,
    "lon": -9.582,
    "phone": "+212 000 000 000 (test — non opérationnel)",
    "whatsapp": "+212 000 000 000",
    "email": "demo@explore-souss.invalid",
    "website": "",
    "priceFrom": 1200,
    "stars": 4,
    "checkIn": "14:00",
    "checkOut": "12:00",
    "cancellationPolicy": {
      "en": "Demo policy: free cancellation up to 48 hours before arrival (simulated, not binding).",
      "fr": "Politique de démonstration : annulation gratuite jusqu’à 48 h avant l’arrivée (simulée, non contractuelle).",
      "ar": "سياسة تجريبية: إلغاء مجاني حتى 48 ساعة قبل الوصول (محاكاة غير ملزمة)."
    },
    "commissionRate": 8,
    "published": true,
    "real": false,
    "dataSource": "Fictional demonstration data — Explore Souss frontend mock",
    "photoNote": "Photographies d’illustration sous licence libre (Wikimedia Commons) — ne représentent pas un établissement réel.",
    "amenityIds": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12,
      14,
      15,
      16,
      17,
      18,
      19,
      20,
      24,
      23
    ],
    "images": [
      {
        "path": "/images/hotels/agadir/palais-argan/cover.webp",
        "kind": "cover",
        "alt": {
          "en": "Palais d'Argan — cover (demo illustration)",
          "fr": "Palais d'Argan — cover (illustration de démonstration)",
          "ar": "قصر الأركان — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/agadir/palais-argan/terrace.webp",
        "kind": "terrace",
        "alt": {
          "en": "Palais d'Argan — terrace (demo illustration)",
          "fr": "Palais d'Argan — terrace (illustration de démonstration)",
          "ar": "قصر الأركان — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/agadir/palais-argan/standard-room.webp",
        "kind": "standard-room",
        "alt": {
          "en": "Palais d'Argan — standard room (demo illustration)",
          "fr": "Palais d'Argan — standard room (illustration de démonstration)",
          "ar": "قصر الأركان — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/agadir/palais-argan/suite.webp",
        "kind": "suite",
        "alt": {
          "en": "Palais d'Argan — suite (demo illustration)",
          "fr": "Palais d'Argan — suite (illustration de démonstration)",
          "ar": "قصر الأركان — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/agadir/palais-argan/family-room.webp",
        "kind": "family-room",
        "alt": {
          "en": "Palais d'Argan — family room (demo illustration)",
          "fr": "Palais d'Argan — family room (illustration de démonstration)",
          "ar": "قصر الأركان — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/agadir/palais-argan/bathroom.webp",
        "kind": "bathroom",
        "alt": {
          "en": "Palais d'Argan — bathroom (demo illustration)",
          "fr": "Palais d'Argan — bathroom (illustration de démonstration)",
          "ar": "قصر الأركان — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/agadir/palais-argan/reception.webp",
        "kind": "reception",
        "alt": {
          "en": "Palais d'Argan — reception (demo illustration)",
          "fr": "Palais d'Argan — reception (illustration de démonstration)",
          "ar": "قصر الأركان — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/agadir/palais-argan/pool.webp",
        "kind": "pool",
        "alt": {
          "en": "Palais d'Argan — pool (demo illustration)",
          "fr": "Palais d'Argan — pool (illustration de démonstration)",
          "ar": "قصر الأركان — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/agadir/palais-argan/restaurant.webp",
        "kind": "restaurant",
        "alt": {
          "en": "Palais d'Argan — restaurant (demo illustration)",
          "fr": "Palais d'Argan — restaurant (illustration de démonstration)",
          "ar": "قصر الأركان — صورة توضيحية للعرض"
        }
      }
    ]
  },
  {
    "id": 102,
    "slug": "ocean-pearl",
    "destinationId": 1,
    "name": {
      "en": "Ocean Pearl Hotel",
      "fr": "Ocean Pearl Hotel",
      "ar": "فندق لؤلؤة المحيط"
    },
    "type": "hotel",
    "zone": {
      "en": "Corniche",
      "fr": "Corniche",
      "ar": "الكورنيش"
    },
    "shortDescription": {
      "en": "Demo establishment in Corniche, Agadir.",
      "fr": "Établissement de démonstration — Corniche, Agadir.",
      "ar": "مؤسسة تجريبية للعرض — الكورنيش، أكادير."
    },
    "longDescription": {
      "en": "Ocean Pearl Hotel is a fictional demonstration property created to illustrate the hotel offer in Corniche, Agadir. Descriptions, rates, availability and contact details are simulated for demonstration purposes and do not correspond to a real booking service.",
      "fr": "Ocean Pearl Hotel est un établissement fictif de démonstration créé pour illustrer l’offre hotel dans le secteur Corniche à Agadir. Les descriptions, tarifs, disponibilités et coordonnées sont simulés et ne correspondent à aucun service de réservation réel.",
      "ar": "فندق لؤلؤة المحيط مؤسسة خيالية للعرض أنشئت لتوضيح عرض hotel في منطقة الكورنيش بـأكادير. الأوصاف والأسعار والتوفر وبيانات التواصل محاكاة للعرض فقط ولا تتوافق مع أي خدمة حجز حقيقية."
    },
    "address": "Corniche (demo area), Agadir, Morocco",
    "lat": 30.4185,
    "lon": -9.604,
    "phone": "+212 000 000 000 (test — non opérationnel)",
    "whatsapp": "+212 000 000 000",
    "email": "demo@explore-souss.invalid",
    "website": "",
    "priceFrom": 850,
    "stars": 4,
    "checkIn": "14:00",
    "checkOut": "12:00",
    "cancellationPolicy": {
      "en": "Demo policy: free cancellation up to 48 hours before arrival (simulated, not binding).",
      "fr": "Politique de démonstration : annulation gratuite jusqu’à 48 h avant l’arrivée (simulée, non contractuelle).",
      "ar": "سياسة تجريبية: إلغاء مجاني حتى 48 ساعة قبل الوصول (محاكاة غير ملزمة)."
    },
    "commissionRate": 10,
    "published": true,
    "real": false,
    "dataSource": "Fictional demonstration data — Explore Souss frontend mock",
    "photoNote": "Photographies d’illustration sous licence libre (Wikimedia Commons) — ne représentent pas un établissement réel.",
    "amenityIds": [
      1,
      2,
      3,
      4,
      5,
      6,
      9,
      10,
      12,
      14,
      15,
      17,
      18,
      19,
      24
    ],
    "images": [
      {
        "path": "/images/hotels/agadir/ocean-pearl/cover.webp",
        "kind": "cover",
        "alt": {
          "en": "Ocean Pearl Hotel — cover (demo illustration)",
          "fr": "Ocean Pearl Hotel — cover (illustration de démonstration)",
          "ar": "فندق لؤلؤة المحيط — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/agadir/ocean-pearl/terrace.webp",
        "kind": "terrace",
        "alt": {
          "en": "Ocean Pearl Hotel — terrace (demo illustration)",
          "fr": "Ocean Pearl Hotel — terrace (illustration de démonstration)",
          "ar": "فندق لؤلؤة المحيط — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/agadir/ocean-pearl/standard-room.webp",
        "kind": "standard-room",
        "alt": {
          "en": "Ocean Pearl Hotel — standard room (demo illustration)",
          "fr": "Ocean Pearl Hotel — standard room (illustration de démonstration)",
          "ar": "فندق لؤلؤة المحيط — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/agadir/ocean-pearl/suite.webp",
        "kind": "suite",
        "alt": {
          "en": "Ocean Pearl Hotel — suite (demo illustration)",
          "fr": "Ocean Pearl Hotel — suite (illustration de démonstration)",
          "ar": "فندق لؤلؤة المحيط — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/agadir/ocean-pearl/family-room.webp",
        "kind": "family-room",
        "alt": {
          "en": "Ocean Pearl Hotel — family room (demo illustration)",
          "fr": "Ocean Pearl Hotel — family room (illustration de démonstration)",
          "ar": "فندق لؤلؤة المحيط — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/agadir/ocean-pearl/pool.webp",
        "kind": "pool",
        "alt": {
          "en": "Ocean Pearl Hotel — pool (demo illustration)",
          "fr": "Ocean Pearl Hotel — pool (illustration de démonstration)",
          "ar": "فندق لؤلؤة المحيط — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/agadir/ocean-pearl/restaurant.webp",
        "kind": "restaurant",
        "alt": {
          "en": "Ocean Pearl Hotel — restaurant (demo illustration)",
          "fr": "Ocean Pearl Hotel — restaurant (illustration de démonstration)",
          "ar": "فندق لؤلؤة المحيط — صورة توضيحية للعرض"
        }
      }
    ]
  },
  {
    "id": 103,
    "slug": "dar-souss",
    "destinationId": 1,
    "name": {
      "en": "Dar Souss",
      "fr": "Dar Souss",
      "ar": "دار سوس"
    },
    "type": "guesthouse",
    "zone": {
      "en": "Founty",
      "fr": "Founty",
      "ar": "فونتي"
    },
    "shortDescription": {
      "en": "Demo establishment in Founty, Agadir.",
      "fr": "Établissement de démonstration — Founty, Agadir.",
      "ar": "مؤسسة تجريبية للعرض — فونتي، أكادير."
    },
    "longDescription": {
      "en": "Dar Souss is a fictional demonstration property created to illustrate the guesthouse offer in Founty, Agadir. Descriptions, rates, availability and contact details are simulated for demonstration purposes and do not correspond to a real booking service.",
      "fr": "Dar Souss est un établissement fictif de démonstration créé pour illustrer l’offre guesthouse dans le secteur Founty à Agadir. Les descriptions, tarifs, disponibilités et coordonnées sont simulés et ne correspondent à aucun service de réservation réel.",
      "ar": "دار سوس مؤسسة خيالية للعرض أنشئت لتوضيح عرض guesthouse في منطقة فونتي بـأكادير. الأوصاف والأسعار والتوفر وبيانات التواصل محاكاة للعرض فقط ولا تتوافق مع أي خدمة حجز حقيقية."
    },
    "address": "Founty (demo area), Agadir, Morocco",
    "lat": 30.398,
    "lon": -9.562,
    "phone": "+212 000 000 000 (test — non opérationnel)",
    "whatsapp": "+212 000 000 000",
    "email": "demo@explore-souss.invalid",
    "website": "",
    "priceFrom": 400,
    "stars": 3,
    "checkIn": "14:00",
    "checkOut": "12:00",
    "cancellationPolicy": {
      "en": "Demo policy: free cancellation up to 48 hours before arrival (simulated, not binding).",
      "fr": "Politique de démonstration : annulation gratuite jusqu’à 48 h avant l’arrivée (simulée, non contractuelle).",
      "ar": "سياسة تجريبية: إلغاء مجاني حتى 48 ساعة قبل الوصول (محاكاة غير ملزمة)."
    },
    "commissionRate": 12,
    "published": true,
    "real": false,
    "dataSource": "Fictional demonstration data — Explore Souss frontend mock",
    "photoNote": "Photographies d’illustration sous licence libre (Wikimedia Commons) — ne représentent pas un établissement réel.",
    "amenityIds": [
      1,
      3,
      4,
      6,
      10,
      11,
      14,
      15,
      24
    ],
    "images": [
      {
        "path": "/images/hotels/agadir/dar-souss/cover.webp",
        "kind": "cover",
        "alt": {
          "en": "Dar Souss — cover (demo illustration)",
          "fr": "Dar Souss — cover (illustration de démonstration)",
          "ar": "دار سوس — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/agadir/dar-souss/terrace.webp",
        "kind": "terrace",
        "alt": {
          "en": "Dar Souss — terrace (demo illustration)",
          "fr": "Dar Souss — terrace (illustration de démonstration)",
          "ar": "دار سوس — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/agadir/dar-souss/standard-room.webp",
        "kind": "standard-room",
        "alt": {
          "en": "Dar Souss — standard room (demo illustration)",
          "fr": "Dar Souss — standard room (illustration de démonstration)",
          "ar": "دار سوس — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/agadir/dar-souss/suite.webp",
        "kind": "suite",
        "alt": {
          "en": "Dar Souss — suite (demo illustration)",
          "fr": "Dar Souss — suite (illustration de démonstration)",
          "ar": "دار سوس — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/agadir/dar-souss/family-room.webp",
        "kind": "family-room",
        "alt": {
          "en": "Dar Souss — family room (demo illustration)",
          "fr": "Dar Souss — family room (illustration de démonstration)",
          "ar": "دار سوس — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/agadir/dar-souss/bathroom.webp",
        "kind": "bathroom",
        "alt": {
          "en": "Dar Souss — bathroom (demo illustration)",
          "fr": "Dar Souss — bathroom (illustration de démonstration)",
          "ar": "دار سوس — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/agadir/dar-souss/reception.webp",
        "kind": "reception",
        "alt": {
          "en": "Dar Souss — reception (demo illustration)",
          "fr": "Dar Souss — reception (illustration de démonstration)",
          "ar": "دار سوس — صورة توضيحية للعرض"
        }
      }
    ]
  },
  {
    "id": 104,
    "slug": "agadir-atlantic-resort",
    "destinationId": 1,
    "name": {
      "en": "Agadir Atlantic Resort",
      "fr": "Agadir Atlantic Resort",
      "ar": "منتجع أطلسي أكادير"
    },
    "type": "resort",
    "zone": {
      "en": "Marina District",
      "fr": "Secteur de la Marina",
      "ar": "منطقة المارينا"
    },
    "shortDescription": {
      "en": "Demo establishment in Marina District, Agadir.",
      "fr": "Établissement de démonstration — Secteur de la Marina, Agadir.",
      "ar": "مؤسسة تجريبية للعرض — منطقة المارينا، أكادير."
    },
    "longDescription": {
      "en": "Agadir Atlantic Resort is a fictional demonstration property created to illustrate the resort offer in Marina District, Agadir. Descriptions, rates, availability and contact details are simulated for demonstration purposes and do not correspond to a real booking service.",
      "fr": "Agadir Atlantic Resort est un établissement fictif de démonstration créé pour illustrer l’offre resort dans le secteur Secteur de la Marina à Agadir. Les descriptions, tarifs, disponibilités et coordonnées sont simulés et ne correspondent à aucun service de réservation réel.",
      "ar": "منتجع أطلسي أكادير مؤسسة خيالية للعرض أنشئت لتوضيح عرض resort في منطقة منطقة المارينا بـأكادير. الأوصاف والأسعار والتوفر وبيانات التواصل محاكاة للعرض فقط ولا تتوافق مع أي خدمة حجز حقيقية."
    },
    "address": "Marina District (demo area), Agadir, Morocco",
    "lat": 30.429,
    "lon": -9.5885,
    "phone": "+212 000 000 000 (test — non opérationnel)",
    "whatsapp": "+212 000 000 000",
    "email": "demo@explore-souss.invalid",
    "website": "",
    "priceFrom": 1500,
    "stars": 5,
    "checkIn": "14:00",
    "checkOut": "12:00",
    "cancellationPolicy": {
      "en": "Demo policy: free cancellation up to 48 hours before arrival (simulated, not binding).",
      "fr": "Politique de démonstration : annulation gratuite jusqu’à 48 h avant l’arrivée (simulée, non contractuelle).",
      "ar": "سياسة تجريبية: إلغاء مجاني حتى 48 ساعة قبل الوصول (محاكاة غير ملزمة)."
    },
    "commissionRate": 15,
    "published": true,
    "real": false,
    "dataSource": "Fictional demonstration data — Explore Souss frontend mock",
    "photoNote": "Photographies d’illustration sous licence libre (Wikimedia Commons) — ne représentent pas un établissement réel.",
    "amenityIds": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12,
      14,
      15,
      16,
      17,
      18,
      19,
      20,
      23,
      24
    ],
    "images": [
      {
        "path": "/images/hotels/agadir/agadir-atlantic-resort/cover.webp",
        "kind": "cover",
        "alt": {
          "en": "Agadir Atlantic Resort — cover (demo illustration)",
          "fr": "Agadir Atlantic Resort — cover (illustration de démonstration)",
          "ar": "منتجع أطلسي أكادير — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/agadir/agadir-atlantic-resort/terrace.webp",
        "kind": "terrace",
        "alt": {
          "en": "Agadir Atlantic Resort — terrace (demo illustration)",
          "fr": "Agadir Atlantic Resort — terrace (illustration de démonstration)",
          "ar": "منتجع أطلسي أكادير — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/agadir/agadir-atlantic-resort/standard-room.webp",
        "kind": "standard-room",
        "alt": {
          "en": "Agadir Atlantic Resort — standard room (demo illustration)",
          "fr": "Agadir Atlantic Resort — standard room (illustration de démonstration)",
          "ar": "منتجع أطلسي أكادير — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/agadir/agadir-atlantic-resort/suite.webp",
        "kind": "suite",
        "alt": {
          "en": "Agadir Atlantic Resort — suite (demo illustration)",
          "fr": "Agadir Atlantic Resort — suite (illustration de démonstration)",
          "ar": "منتجع أطلسي أكادير — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/agadir/agadir-atlantic-resort/family-room.webp",
        "kind": "family-room",
        "alt": {
          "en": "Agadir Atlantic Resort — family room (demo illustration)",
          "fr": "Agadir Atlantic Resort — family room (illustration de démonstration)",
          "ar": "منتجع أطلسي أكادير — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/agadir/agadir-atlantic-resort/bathroom.webp",
        "kind": "bathroom",
        "alt": {
          "en": "Agadir Atlantic Resort — bathroom (demo illustration)",
          "fr": "Agadir Atlantic Resort — bathroom (illustration de démonstration)",
          "ar": "منتجع أطلسي أكادير — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/agadir/agadir-atlantic-resort/pool.webp",
        "kind": "pool",
        "alt": {
          "en": "Agadir Atlantic Resort — pool (demo illustration)",
          "fr": "Agadir Atlantic Resort — pool (illustration de démonstration)",
          "ar": "منتجع أطلسي أكادير — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/agadir/agadir-atlantic-resort/restaurant.webp",
        "kind": "restaurant",
        "alt": {
          "en": "Agadir Atlantic Resort — restaurant (demo illustration)",
          "fr": "Agadir Atlantic Resort — restaurant (illustration de démonstration)",
          "ar": "منتجع أطلسي أكادير — صورة توضيحية للعرض"
        }
      }
    ]
  },
  {
    "id": 105,
    "slug": "hyatt-place-taghazout-bay",
    "destinationId": 2,
    "name": {
      "en": "Hyatt Place Taghazout Bay",
      "fr": "Hyatt Place Taghazout Bay",
      "ar": "هايات بليس خليج تغازوت"
    },
    "type": "hotel",
    "zone": {
      "en": "Taghazout Bay",
      "fr": "Taghazout Bay",
      "ar": "خليج تغازوت"
    },
    "shortDescription": {
      "en": "Verified property in Taghazout Bay.",
      "fr": "Établissement vérifié — Taghazout Bay.",
      "ar": "مؤسسة موثّقة — خليج تغازوت."
    },
    "longDescription": {
      "en": "Hyatt Place Taghazout Bay is a verified seafront hotel at Station Touristique de Taghazout Bay, Km 17 Route d'Essaouira. Official information from Hyatt: two outdoor pools, Spa Asenfo with hammam and sauna, fitness centre, restaurant, free Wi-Fi and parking, accessible rooms. Room descriptions and GPS coordinates come from official Hyatt/Google Maps listings; rates shown here are demonstration estimates, not official tariffs.",
      "fr": "Hyatt Place Taghazout Bay est un hôtel vérifié situé à la Station Touristique de Taghazout Bay, Km 17 route d'Essaouira. Informations officielles Hyatt : deux piscines extérieures, Spa Asenfo avec hammam et sauna, salle de sport, restaurant, Wi-Fi et parking gratuits, chambres accessibles. Les descriptions de chambres et coordonnées GPS proviennent des sources officielles ; les tarifs affichés sont des estimations de démonstration et non des tarifs officiels.",
      "ar": "هايات بليس خليج تغازوت فندق موثّق يقع في المحطة السياحية لخليج تغازوت، كلم 17 طريق الصويرة. المعلومات الرسمية من هايات: مسبحان خارجيان، سبا أسينفو مع حمام تقليدي وساونا، قاعة رياضة، مطعم، واي فاي وموقف مجانيان، غرف ميسّرة. أوصاف الغرف والإحداثيات من المصادر الرسمية؛ أما الأسعار المعروضة فهي تقديرات تجريبية وليست أسعاراً رسمية."
    },
    "address": "Taghazout Bay, Taghazout, Morocco",
    "lat": 30.5311816,
    "lon": -9.6868113,
    "phone": "+212 5 28 29 68 68",
    "whatsapp": "+212 5 28 29 68 68",
    "email": "reservations@hyatt.com",
    "website": "https://www.hyatt.com/hyatt-place/en-US/agazt-hyatt-place-taghazout-bay",
    "priceFrom": 1200,
    "stars": 4,
    "checkIn": "15:00",
    "checkOut": "12:00",
    "cancellationPolicy": {
      "en": "Demo policy: free cancellation up to 48 hours before arrival (simulated, not binding).",
      "fr": "Politique de démonstration : annulation gratuite jusqu’à 48 h avant l’arrivée (simulée, non contractuelle).",
      "ar": "سياسة تجريبية: إلغاء مجاني حتى 48 ساعة قبل الوصول (محاكاة غير ملزمة)."
    },
    "commissionRate": 8,
    "published": true,
    "real": true,
    "dataSource": "Official Hyatt hotel information & Google Maps listing (verified 2026-12).",
    "photoNote": "Visuels d’ambiance de Taghazout Bay (Wikimedia Commons) : photographies authentiques de l’établissement non disponibles sous licence libre.",
    "amenityIds": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      12,
      14,
      15,
      16,
      17,
      18,
      19,
      20,
      23,
      24
    ],
    "images": [
      {
        "path": "/images/hotels/taghazout/hyatt-place-taghazout-bay/cover.webp",
        "kind": "cover",
        "alt": {
          "en": "Hyatt Place Taghazout Bay — cover (demo illustration)",
          "fr": "Hyatt Place Taghazout Bay — cover (illustration de démonstration)",
          "ar": "هايات بليس خليج تغازوت — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taghazout/hyatt-place-taghazout-bay/terrace.webp",
        "kind": "terrace",
        "alt": {
          "en": "Hyatt Place Taghazout Bay — terrace (demo illustration)",
          "fr": "Hyatt Place Taghazout Bay — terrace (illustration de démonstration)",
          "ar": "هايات بليس خليج تغازوت — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taghazout/hyatt-place-taghazout-bay/standard-room.webp",
        "kind": "standard-room",
        "alt": {
          "en": "Hyatt Place Taghazout Bay — standard room (demo illustration)",
          "fr": "Hyatt Place Taghazout Bay — standard room (illustration de démonstration)",
          "ar": "هايات بليس خليج تغازوت — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taghazout/hyatt-place-taghazout-bay/suite.webp",
        "kind": "suite",
        "alt": {
          "en": "Hyatt Place Taghazout Bay — suite (demo illustration)",
          "fr": "Hyatt Place Taghazout Bay — suite (illustration de démonstration)",
          "ar": "هايات بليس خليج تغازوت — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taghazout/hyatt-place-taghazout-bay/family-room.webp",
        "kind": "family-room",
        "alt": {
          "en": "Hyatt Place Taghazout Bay — family room (demo illustration)",
          "fr": "Hyatt Place Taghazout Bay — family room (illustration de démonstration)",
          "ar": "هايات بليس خليج تغازوت — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taghazout/hyatt-place-taghazout-bay/reception.webp",
        "kind": "reception",
        "alt": {
          "en": "Hyatt Place Taghazout Bay — reception (demo illustration)",
          "fr": "Hyatt Place Taghazout Bay — reception (illustration de démonstration)",
          "ar": "هايات بليس خليج تغازوت — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taghazout/hyatt-place-taghazout-bay/pool.webp",
        "kind": "pool",
        "alt": {
          "en": "Hyatt Place Taghazout Bay — pool (demo illustration)",
          "fr": "Hyatt Place Taghazout Bay — pool (illustration de démonstration)",
          "ar": "هايات بليس خليج تغازوت — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taghazout/hyatt-place-taghazout-bay/restaurant.webp",
        "kind": "restaurant",
        "alt": {
          "en": "Hyatt Place Taghazout Bay — restaurant (demo illustration)",
          "fr": "Hyatt Place Taghazout Bay — restaurant (illustration de démonstration)",
          "ar": "هايات بليس خليج تغازوت — صورة توضيحية للعرض"
        }
      }
    ]
  },
  {
    "id": 106,
    "slug": "hotel-dar-surf",
    "destinationId": 2,
    "name": {
      "en": "Hotel Dar Surf",
      "fr": "Hotel Dar Surf",
      "ar": "فندق دار سيرف"
    },
    "type": "boutique-hotel",
    "zone": {
      "en": "Village centre",
      "fr": "Centre du village",
      "ar": "وسط القرية"
    },
    "shortDescription": {
      "en": "Demo establishment in Village centre, Taghazout.",
      "fr": "Établissement de démonstration — Centre du village, Taghazout.",
      "ar": "مؤسسة تجريبية للعرض — وسط القرية، تغازوت."
    },
    "longDescription": {
      "en": "Hotel Dar Surf is a fictional demonstration property created to illustrate the boutique-hotel offer in Village centre, Taghazout. Descriptions, rates, availability and contact details are simulated for demonstration purposes and do not correspond to a real booking service.",
      "fr": "Hotel Dar Surf est un établissement fictif de démonstration créé pour illustrer l’offre boutique-hotel dans le secteur Centre du village à Taghazout. Les descriptions, tarifs, disponibilités et coordonnées sont simulés et ne correspondent à aucun service de réservation réel.",
      "ar": "فندق دار سيرف مؤسسة خيالية للعرض أنشئت لتوضيح عرض boutique-hotel في منطقة وسط القرية بـتغازوت. الأوصاف والأسعار والتوفر وبيانات التواصل محاكاة للعرض فقط ولا تتوافق مع أي خدمة حجز حقيقية."
    },
    "address": "Village centre (demo area), Taghazout, Morocco",
    "lat": 30.544,
    "lon": -9.71,
    "phone": "+212 000 000 000 (test — non opérationnel)",
    "whatsapp": "+212 000 000 000",
    "email": "demo@explore-souss.invalid",
    "website": "",
    "priceFrom": 750,
    "stars": 3,
    "checkIn": "14:00",
    "checkOut": "12:00",
    "cancellationPolicy": {
      "en": "Demo policy: free cancellation up to 48 hours before arrival (simulated, not binding).",
      "fr": "Politique de démonstration : annulation gratuite jusqu’à 48 h avant l’arrivée (simulée, non contractuelle).",
      "ar": "سياسة تجريبية: إلغاء مجاني حتى 48 ساعة قبل الوصول (محاكاة غير ملزمة)."
    },
    "commissionRate": 10,
    "published": true,
    "real": false,
    "dataSource": "Fictional demonstration data — Explore Souss frontend mock",
    "photoNote": "Photographies d’illustration sous licence libre (Wikimedia Commons) — ne représentent pas un établissement réel.",
    "amenityIds": [
      1,
      4,
      6,
      10,
      12,
      14,
      15,
      21,
      24
    ],
    "images": [
      {
        "path": "/images/hotels/taghazout/hotel-dar-surf/cover.webp",
        "kind": "cover",
        "alt": {
          "en": "Hotel Dar Surf — cover (demo illustration)",
          "fr": "Hotel Dar Surf — cover (illustration de démonstration)",
          "ar": "فندق دار سيرف — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taghazout/hotel-dar-surf/terrace.webp",
        "kind": "terrace",
        "alt": {
          "en": "Hotel Dar Surf — terrace (demo illustration)",
          "fr": "Hotel Dar Surf — terrace (illustration de démonstration)",
          "ar": "فندق دار سيرف — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taghazout/hotel-dar-surf/standard-room.webp",
        "kind": "standard-room",
        "alt": {
          "en": "Hotel Dar Surf — standard room (demo illustration)",
          "fr": "Hotel Dar Surf — standard room (illustration de démonstration)",
          "ar": "فندق دار سيرف — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taghazout/hotel-dar-surf/suite.webp",
        "kind": "suite",
        "alt": {
          "en": "Hotel Dar Surf — suite (demo illustration)",
          "fr": "Hotel Dar Surf — suite (illustration de démonstration)",
          "ar": "فندق دار سيرف — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taghazout/hotel-dar-surf/family-room.webp",
        "kind": "family-room",
        "alt": {
          "en": "Hotel Dar Surf — family room (demo illustration)",
          "fr": "Hotel Dar Surf — family room (illustration de démonstration)",
          "ar": "فندق دار سيرف — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taghazout/hotel-dar-surf/bathroom.webp",
        "kind": "bathroom",
        "alt": {
          "en": "Hotel Dar Surf — bathroom (demo illustration)",
          "fr": "Hotel Dar Surf — bathroom (illustration de démonstration)",
          "ar": "فندق دار سيرف — صورة توضيحية للعرض"
        }
      }
    ]
  },
  {
    "id": 107,
    "slug": "azur-surf-lodge",
    "destinationId": 2,
    "name": {
      "en": "Azur Surf Lodge",
      "fr": "Azur Surf Lodge",
      "ar": "نزل أزور للسيرف"
    },
    "type": "surf-lodge",
    "zone": {
      "en": "Near the beach",
      "fr": "Proximité de la plage",
      "ar": "قرب الشاطئ"
    },
    "shortDescription": {
      "en": "Demo establishment in Near the beach, Taghazout.",
      "fr": "Établissement de démonstration — Proximité de la plage, Taghazout.",
      "ar": "مؤسسة تجريبية للعرض — قرب الشاطئ، تغازوت."
    },
    "longDescription": {
      "en": "Azur Surf Lodge is a fictional demonstration property created to illustrate the surf-lodge offer in Near the beach, Taghazout. Descriptions, rates, availability and contact details are simulated for demonstration purposes and do not correspond to a real booking service.",
      "fr": "Azur Surf Lodge est un établissement fictif de démonstration créé pour illustrer l’offre surf-lodge dans le secteur Proximité de la plage à Taghazout. Les descriptions, tarifs, disponibilités et coordonnées sont simulés et ne correspondent à aucun service de réservation réel.",
      "ar": "نزل أزور للسيرف مؤسسة خيالية للعرض أنشئت لتوضيح عرض surf-lodge في منطقة قرب الشاطئ بـتغازوت. الأوصاف والأسعار والتوفر وبيانات التواصل محاكاة للعرض فقط ولا تتوافق مع أي خدمة حجز حقيقية."
    },
    "address": "Near the beach (demo area), Taghazout, Morocco",
    "lat": 30.538,
    "lon": -9.717,
    "phone": "+212 000 000 000 (test — non opérationnel)",
    "whatsapp": "+212 000 000 000",
    "email": "demo@explore-souss.invalid",
    "website": "",
    "priceFrom": 350,
    "stars": 2,
    "checkIn": "14:00",
    "checkOut": "12:00",
    "cancellationPolicy": {
      "en": "Demo policy: free cancellation up to 48 hours before arrival (simulated, not binding).",
      "fr": "Politique de démonstration : annulation gratuite jusqu’à 48 h avant l’arrivée (simulée, non contractuelle).",
      "ar": "سياسة تجريبية: إلغاء مجاني حتى 48 ساعة قبل الوصول (محاكاة غير ملزمة)."
    },
    "commissionRate": 12,
    "published": true,
    "real": false,
    "dataSource": "Fictional demonstration data — Explore Souss frontend mock",
    "photoNote": "Photographies d’illustration sous licence libre (Wikimedia Commons) — ne représentent pas un établissement réel.",
    "amenityIds": [
      1,
      6,
      10,
      11,
      21,
      14,
      24
    ],
    "images": [
      {
        "path": "/images/hotels/taghazout/azur-surf-lodge/cover.webp",
        "kind": "cover",
        "alt": {
          "en": "Azur Surf Lodge — cover (demo illustration)",
          "fr": "Azur Surf Lodge — cover (illustration de démonstration)",
          "ar": "نزل أزور للسيرف — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taghazout/azur-surf-lodge/terrace.webp",
        "kind": "terrace",
        "alt": {
          "en": "Azur Surf Lodge — terrace (demo illustration)",
          "fr": "Azur Surf Lodge — terrace (illustration de démonstration)",
          "ar": "نزل أزور للسيرف — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taghazout/azur-surf-lodge/standard-room.webp",
        "kind": "standard-room",
        "alt": {
          "en": "Azur Surf Lodge — standard room (demo illustration)",
          "fr": "Azur Surf Lodge — standard room (illustration de démonstration)",
          "ar": "نزل أزور للسيرف — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taghazout/azur-surf-lodge/suite.webp",
        "kind": "suite",
        "alt": {
          "en": "Azur Surf Lodge — suite (demo illustration)",
          "fr": "Azur Surf Lodge — suite (illustration de démonstration)",
          "ar": "نزل أزور للسيرف — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taghazout/azur-surf-lodge/family-room.webp",
        "kind": "family-room",
        "alt": {
          "en": "Azur Surf Lodge — family room (demo illustration)",
          "fr": "Azur Surf Lodge — family room (illustration de démonstration)",
          "ar": "نزل أزور للسيرف — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taghazout/azur-surf-lodge/bathroom.webp",
        "kind": "bathroom",
        "alt": {
          "en": "Azur Surf Lodge — bathroom (demo illustration)",
          "fr": "Azur Surf Lodge — bathroom (illustration de démonstration)",
          "ar": "نزل أزور للسيرف — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taghazout/azur-surf-lodge/reception.webp",
        "kind": "reception",
        "alt": {
          "en": "Azur Surf Lodge — reception (demo illustration)",
          "fr": "Azur Surf Lodge — reception (illustration de démonstration)",
          "ar": "نزل أزور للسيرف — صورة توضيحية للعرض"
        }
      }
    ]
  },
  {
    "id": 108,
    "slug": "riad-tifawine-ocean",
    "destinationId": 2,
    "name": {
      "en": "Riad Tifawine Ocean",
      "fr": "Riad Tifawine Ocean",
      "ar": "رياض تيفاوين المحيط"
    },
    "type": "riad",
    "zone": {
      "en": "Panoramic ocean sector",
      "fr": "Secteur panoramique face à l’océan",
      "ar": "منطقة بانورامية مطلة على المحيط"
    },
    "shortDescription": {
      "en": "Demo establishment in Panoramic ocean sector, Taghazout.",
      "fr": "Établissement de démonstration — Secteur panoramique face à l’océan, Taghazout.",
      "ar": "مؤسسة تجريبية للعرض — منطقة بانورامية مطلة على المحيط، تغازوت."
    },
    "longDescription": {
      "en": "Riad Tifawine Ocean is a fictional demonstration property created to illustrate the riad offer in Panoramic ocean sector, Taghazout. Descriptions, rates, availability and contact details are simulated for demonstration purposes and do not correspond to a real booking service.",
      "fr": "Riad Tifawine Ocean est un établissement fictif de démonstration créé pour illustrer l’offre riad dans le secteur Secteur panoramique face à l’océan à Taghazout. Les descriptions, tarifs, disponibilités et coordonnées sont simulés et ne correspondent à aucun service de réservation réel.",
      "ar": "رياض تيفاوين المحيط مؤسسة خيالية للعرض أنشئت لتوضيح عرض riad في منطقة منطقة بانورامية مطلة على المحيط بـتغازوت. الأوصاف والأسعار والتوفر وبيانات التواصل محاكاة للعرض فقط ولا تتوافق مع أي خدمة حجز حقيقية."
    },
    "address": "Panoramic ocean sector (demo area), Taghazout, Morocco",
    "lat": 30.526,
    "lon": -9.695,
    "phone": "+212 000 000 000 (test — non opérationnel)",
    "whatsapp": "+212 000 000 000",
    "email": "demo@explore-souss.invalid",
    "website": "",
    "priceFrom": 550,
    "stars": 3,
    "checkIn": "14:00",
    "checkOut": "12:00",
    "cancellationPolicy": {
      "en": "Demo policy: free cancellation up to 48 hours before arrival (simulated, not binding).",
      "fr": "Politique de démonstration : annulation gratuite jusqu’à 48 h avant l’arrivée (simulée, non contractuelle).",
      "ar": "سياسة تجريبية: إلغاء مجاني حتى 48 ساعة قبل الوصول (محاكاة غير ملزمة)."
    },
    "commissionRate": 15,
    "published": true,
    "real": false,
    "dataSource": "Fictional demonstration data — Explore Souss frontend mock",
    "photoNote": "Photographies d’illustration sous licence libre (Wikimedia Commons) — ne représentent pas un établissement réel.",
    "amenityIds": [
      1,
      4,
      6,
      10,
      11,
      12,
      8,
      14,
      15,
      24
    ],
    "images": [
      {
        "path": "/images/hotels/taghazout/riad-tifawine-ocean/cover.webp",
        "kind": "cover",
        "alt": {
          "en": "Riad Tifawine Ocean — cover (demo illustration)",
          "fr": "Riad Tifawine Ocean — cover (illustration de démonstration)",
          "ar": "رياض تيفاوين المحيط — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taghazout/riad-tifawine-ocean/terrace.webp",
        "kind": "terrace",
        "alt": {
          "en": "Riad Tifawine Ocean — terrace (demo illustration)",
          "fr": "Riad Tifawine Ocean — terrace (illustration de démonstration)",
          "ar": "رياض تيفاوين المحيط — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taghazout/riad-tifawine-ocean/standard-room.webp",
        "kind": "standard-room",
        "alt": {
          "en": "Riad Tifawine Ocean — standard room (demo illustration)",
          "fr": "Riad Tifawine Ocean — standard room (illustration de démonstration)",
          "ar": "رياض تيفاوين المحيط — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taghazout/riad-tifawine-ocean/suite.webp",
        "kind": "suite",
        "alt": {
          "en": "Riad Tifawine Ocean — suite (demo illustration)",
          "fr": "Riad Tifawine Ocean — suite (illustration de démonstration)",
          "ar": "رياض تيفاوين المحيط — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taghazout/riad-tifawine-ocean/family-room.webp",
        "kind": "family-room",
        "alt": {
          "en": "Riad Tifawine Ocean — family room (demo illustration)",
          "fr": "Riad Tifawine Ocean — family room (illustration de démonstration)",
          "ar": "رياض تيفاوين المحيط — صورة توضيحية للعرض"
        }
      }
    ]
  },
  {
    "id": 109,
    "slug": "riad-tifawine",
    "destinationId": 3,
    "name": {
      "en": "Riad Tifawine",
      "fr": "Riad Tifawine",
      "ar": "رياض تيفاوين"
    },
    "type": "riad",
    "zone": {
      "en": "Medina",
      "fr": "Médina",
      "ar": "المدينة القديمة"
    },
    "shortDescription": {
      "en": "Demo establishment in Medina, Taroudant.",
      "fr": "Établissement de démonstration — Médina, Taroudant.",
      "ar": "مؤسسة تجريبية للعرض — المدينة القديمة، تارودانت."
    },
    "longDescription": {
      "en": "Riad Tifawine is a fictional demonstration property created to illustrate the riad offer in Medina, Taroudant. Descriptions, rates, availability and contact details are simulated for demonstration purposes and do not correspond to a real booking service.",
      "fr": "Riad Tifawine est un établissement fictif de démonstration créé pour illustrer l’offre riad dans le secteur Médina à Taroudant. Les descriptions, tarifs, disponibilités et coordonnées sont simulés et ne correspondent à aucun service de réservation réel.",
      "ar": "رياض تيفاوين مؤسسة خيالية للعرض أنشئت لتوضيح عرض riad في منطقة المدينة القديمة بـتارودانت. الأوصاف والأسعار والتوفر وبيانات التواصل محاكاة للعرض فقط ولا تتوافق مع أي خدمة حجز حقيقية."
    },
    "address": "Medina (demo area), Taroudant, Morocco",
    "lat": 30.4688,
    "lon": -8.877,
    "phone": "+212 000 000 000 (test — non opérationnel)",
    "whatsapp": "+212 000 000 000",
    "email": "demo@explore-souss.invalid",
    "website": "",
    "priceFrom": 600,
    "stars": 3,
    "checkIn": "14:00",
    "checkOut": "12:00",
    "cancellationPolicy": {
      "en": "Demo policy: free cancellation up to 48 hours before arrival (simulated, not binding).",
      "fr": "Politique de démonstration : annulation gratuite jusqu’à 48 h avant l’arrivée (simulée, non contractuelle).",
      "ar": "سياسة تجريبية: إلغاء مجاني حتى 48 ساعة قبل الوصول (محاكاة غير ملزمة)."
    },
    "commissionRate": 8,
    "published": true,
    "real": false,
    "dataSource": "Fictional demonstration data — Explore Souss frontend mock",
    "photoNote": "Photographies d’illustration sous licence libre (Wikimedia Commons) — ne représentent pas un établissement réel.",
    "amenityIds": [
      1,
      4,
      6,
      10,
      11,
      8,
      14,
      15,
      24
    ],
    "images": [
      {
        "path": "/images/hotels/taroudant/riad-tifawine/cover.webp",
        "kind": "cover",
        "alt": {
          "en": "Riad Tifawine — cover (demo illustration)",
          "fr": "Riad Tifawine — cover (illustration de démonstration)",
          "ar": "رياض تيفاوين — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taroudant/riad-tifawine/terrace.webp",
        "kind": "terrace",
        "alt": {
          "en": "Riad Tifawine — terrace (demo illustration)",
          "fr": "Riad Tifawine — terrace (illustration de démonstration)",
          "ar": "رياض تيفاوين — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taroudant/riad-tifawine/standard-room.webp",
        "kind": "standard-room",
        "alt": {
          "en": "Riad Tifawine — standard room (demo illustration)",
          "fr": "Riad Tifawine — standard room (illustration de démonstration)",
          "ar": "رياض تيفاوين — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taroudant/riad-tifawine/suite.webp",
        "kind": "suite",
        "alt": {
          "en": "Riad Tifawine — suite (demo illustration)",
          "fr": "Riad Tifawine — suite (illustration de démonstration)",
          "ar": "رياض تيفاوين — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taroudant/riad-tifawine/family-room.webp",
        "kind": "family-room",
        "alt": {
          "en": "Riad Tifawine — family room (demo illustration)",
          "fr": "Riad Tifawine — family room (illustration de démonstration)",
          "ar": "رياض تيفاوين — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taroudant/riad-tifawine/bathroom.webp",
        "kind": "bathroom",
        "alt": {
          "en": "Riad Tifawine — bathroom (demo illustration)",
          "fr": "Riad Tifawine — bathroom (illustration de démonstration)",
          "ar": "رياض تيفاوين — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taroudant/riad-tifawine/reception.webp",
        "kind": "reception",
        "alt": {
          "en": "Riad Tifawine — reception (demo illustration)",
          "fr": "Riad Tifawine — reception (illustration de démonstration)",
          "ar": "رياض تيفاوين — صورة توضيحية للعرض"
        }
      }
    ]
  },
  {
    "id": 110,
    "slug": "palais-des-remparts",
    "destinationId": 3,
    "name": {
      "en": "Palais des Remparts",
      "fr": "Palais des Remparts",
      "ar": "قصر الأسوار"
    },
    "type": "riad",
    "zone": {
      "en": "Near the ramparts",
      "fr": "Proximité des remparts",
      "ar": "قرب الأسوار"
    },
    "shortDescription": {
      "en": "Demo establishment in Near the ramparts, Taroudant.",
      "fr": "Établissement de démonstration — Proximité des remparts, Taroudant.",
      "ar": "مؤسسة تجريبية للعرض — قرب الأسوار، تارودانت."
    },
    "longDescription": {
      "en": "Palais des Remparts is a fictional demonstration property created to illustrate the riad offer in Near the ramparts, Taroudant. Descriptions, rates, availability and contact details are simulated for demonstration purposes and do not correspond to a real booking service.",
      "fr": "Palais des Remparts est un établissement fictif de démonstration créé pour illustrer l’offre riad dans le secteur Proximité des remparts à Taroudant. Les descriptions, tarifs, disponibilités et coordonnées sont simulés et ne correspondent à aucun service de réservation réel.",
      "ar": "قصر الأسوار مؤسسة خيالية للعرض أنشئت لتوضيح عرض riad في منطقة قرب الأسوار بـتارودانت. الأوصاف والأسعار والتوفر وبيانات التواصل محاكاة للعرض فقط ولا تتوافق مع أي خدمة حجز حقيقية."
    },
    "address": "Near the ramparts (demo area), Taroudant, Morocco",
    "lat": 30.472,
    "lon": -8.874,
    "phone": "+212 000 000 000 (test — non opérationnel)",
    "whatsapp": "+212 000 000 000",
    "email": "demo@explore-souss.invalid",
    "website": "",
    "priceFrom": 950,
    "stars": 4,
    "checkIn": "14:00",
    "checkOut": "12:00",
    "cancellationPolicy": {
      "en": "Demo policy: free cancellation up to 48 hours before arrival (simulated, not binding).",
      "fr": "Politique de démonstration : annulation gratuite jusqu’à 48 h avant l’arrivée (simulée, non contractuelle).",
      "ar": "سياسة تجريبية: إلغاء مجاني حتى 48 ساعة قبل الوصول (محاكاة غير ملزمة)."
    },
    "commissionRate": 10,
    "published": true,
    "real": false,
    "dataSource": "Fictional demonstration data — Explore Souss frontend mock",
    "photoNote": "Photographies d’illustration sous licence libre (Wikimedia Commons) — ne représentent pas un établissement réel.",
    "amenityIds": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      10,
      11,
      14,
      15,
      16,
      17,
      18,
      19,
      24
    ],
    "images": [
      {
        "path": "/images/hotels/taroudant/palais-des-remparts/cover.webp",
        "kind": "cover",
        "alt": {
          "en": "Palais des Remparts — cover (demo illustration)",
          "fr": "Palais des Remparts — cover (illustration de démonstration)",
          "ar": "قصر الأسوار — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taroudant/palais-des-remparts/terrace.webp",
        "kind": "terrace",
        "alt": {
          "en": "Palais des Remparts — terrace (demo illustration)",
          "fr": "Palais des Remparts — terrace (illustration de démonstration)",
          "ar": "قصر الأسوار — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taroudant/palais-des-remparts/standard-room.webp",
        "kind": "standard-room",
        "alt": {
          "en": "Palais des Remparts — standard room (demo illustration)",
          "fr": "Palais des Remparts — standard room (illustration de démonstration)",
          "ar": "قصر الأسوار — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taroudant/palais-des-remparts/suite.webp",
        "kind": "suite",
        "alt": {
          "en": "Palais des Remparts — suite (demo illustration)",
          "fr": "Palais des Remparts — suite (illustration de démonstration)",
          "ar": "قصر الأسوار — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taroudant/palais-des-remparts/family-room.webp",
        "kind": "family-room",
        "alt": {
          "en": "Palais des Remparts — family room (demo illustration)",
          "fr": "Palais des Remparts — family room (illustration de démonstration)",
          "ar": "قصر الأسوار — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taroudant/palais-des-remparts/bathroom.webp",
        "kind": "bathroom",
        "alt": {
          "en": "Palais des Remparts — bathroom (demo illustration)",
          "fr": "Palais des Remparts — bathroom (illustration de démonstration)",
          "ar": "قصر الأسوار — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taroudant/palais-des-remparts/pool.webp",
        "kind": "pool",
        "alt": {
          "en": "Palais des Remparts — pool (demo illustration)",
          "fr": "Palais des Remparts — pool (illustration de démonstration)",
          "ar": "قصر الأسوار — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taroudant/palais-des-remparts/restaurant.webp",
        "kind": "restaurant",
        "alt": {
          "en": "Palais des Remparts — restaurant (demo illustration)",
          "fr": "Palais des Remparts — restaurant (illustration de démonstration)",
          "ar": "قصر الأسوار — صورة توضيحية للعرض"
        }
      }
    ]
  },
  {
    "id": 111,
    "slug": "dar-zellige",
    "destinationId": 3,
    "name": {
      "en": "Dar Zellige",
      "fr": "Dar Zellige",
      "ar": "دار الزليج"
    },
    "type": "guesthouse",
    "zone": {
      "en": "Traditional quarter",
      "fr": "Quartier traditionnel",
      "ar": "حي تقليدي"
    },
    "shortDescription": {
      "en": "Demo establishment in Traditional quarter, Taroudant.",
      "fr": "Établissement de démonstration — Quartier traditionnel, Taroudant.",
      "ar": "مؤسسة تجريبية للعرض — حي تقليدي، تارودانت."
    },
    "longDescription": {
      "en": "Dar Zellige is a fictional demonstration property created to illustrate the guesthouse offer in Traditional quarter, Taroudant. Descriptions, rates, availability and contact details are simulated for demonstration purposes and do not correspond to a real booking service.",
      "fr": "Dar Zellige est un établissement fictif de démonstration créé pour illustrer l’offre guesthouse dans le secteur Quartier traditionnel à Taroudant. Les descriptions, tarifs, disponibilités et coordonnées sont simulés et ne correspondent à aucun service de réservation réel.",
      "ar": "دار الزليج مؤسسة خيالية للعرض أنشئت لتوضيح عرض guesthouse في منطقة حي تقليدي بـتارودانت. الأوصاف والأسعار والتوفر وبيانات التواصل محاكاة للعرض فقط ولا تتوافق مع أي خدمة حجز حقيقية."
    },
    "address": "Traditional quarter (demo area), Taroudant, Morocco",
    "lat": 30.466,
    "lon": -8.88,
    "phone": "+212 000 000 000 (test — non opérationnel)",
    "whatsapp": "+212 000 000 000",
    "email": "demo@explore-souss.invalid",
    "website": "",
    "priceFrom": 400,
    "stars": 3,
    "checkIn": "14:00",
    "checkOut": "12:00",
    "cancellationPolicy": {
      "en": "Demo policy: free cancellation up to 48 hours before arrival (simulated, not binding).",
      "fr": "Politique de démonstration : annulation gratuite jusqu’à 48 h avant l’arrivée (simulée, non contractuelle).",
      "ar": "سياسة تجريبية: إلغاء مجاني حتى 48 ساعة قبل الوصول (محاكاة غير ملزمة)."
    },
    "commissionRate": 12,
    "published": true,
    "real": false,
    "dataSource": "Fictional demonstration data — Explore Souss frontend mock",
    "photoNote": "Photographies d’illustration sous licence libre (Wikimedia Commons) — ne représentent pas un établissement réel.",
    "amenityIds": [
      1,
      4,
      6,
      10,
      11,
      8,
      14,
      24
    ],
    "images": [
      {
        "path": "/images/hotels/taroudant/dar-zellige/cover.webp",
        "kind": "cover",
        "alt": {
          "en": "Dar Zellige — cover (demo illustration)",
          "fr": "Dar Zellige — cover (illustration de démonstration)",
          "ar": "دار الزليج — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taroudant/dar-zellige/terrace.webp",
        "kind": "terrace",
        "alt": {
          "en": "Dar Zellige — terrace (demo illustration)",
          "fr": "Dar Zellige — terrace (illustration de démonstration)",
          "ar": "دار الزليج — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taroudant/dar-zellige/standard-room.webp",
        "kind": "standard-room",
        "alt": {
          "en": "Dar Zellige — standard room (demo illustration)",
          "fr": "Dar Zellige — standard room (illustration de démonstration)",
          "ar": "دار الزليج — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taroudant/dar-zellige/suite.webp",
        "kind": "suite",
        "alt": {
          "en": "Dar Zellige — suite (demo illustration)",
          "fr": "Dar Zellige — suite (illustration de démonstration)",
          "ar": "دار الزليج — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taroudant/dar-zellige/family-room.webp",
        "kind": "family-room",
        "alt": {
          "en": "Dar Zellige — family room (demo illustration)",
          "fr": "Dar Zellige — family room (illustration de démonstration)",
          "ar": "دار الزليج — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taroudant/dar-zellige/reception.webp",
        "kind": "reception",
        "alt": {
          "en": "Dar Zellige — reception (demo illustration)",
          "fr": "Dar Zellige — reception (illustration de démonstration)",
          "ar": "دار الزليج — صورة توضيحية للعرض"
        }
      }
    ]
  },
  {
    "id": 112,
    "slug": "jardin-d-argan",
    "destinationId": 3,
    "name": {
      "en": "Jardin d'Argan",
      "fr": "Jardin d’Argan",
      "ar": "حديقة الأركان"
    },
    "type": "ecolodge",
    "zone": {
      "en": "Green outskirts",
      "fr": "Périphérie verdoyante",
      "ar": "أطراف خضراء"
    },
    "shortDescription": {
      "en": "Demo establishment in Green outskirts, Taroudant.",
      "fr": "Établissement de démonstration — Périphérie verdoyante, Taroudant.",
      "ar": "مؤسسة تجريبية للعرض — أطراف خضراء، تارودانت."
    },
    "longDescription": {
      "en": "Jardin d'Argan is a fictional demonstration property created to illustrate the ecolodge offer in Green outskirts, Taroudant. Descriptions, rates, availability and contact details are simulated for demonstration purposes and do not correspond to a real booking service.",
      "fr": "Jardin d’Argan est un établissement fictif de démonstration créé pour illustrer l’offre ecolodge dans le secteur Périphérie verdoyante à Taroudant. Les descriptions, tarifs, disponibilités et coordonnées sont simulés et ne correspondent à aucun service de réservation réel.",
      "ar": "حديقة الأركان مؤسسة خيالية للعرض أنشئت لتوضيح عرض ecolodge في منطقة أطراف خضراء بـتارودانت. الأوصاف والأسعار والتوفر وبيانات التواصل محاكاة للعرض فقط ولا تتوافق مع أي خدمة حجز حقيقية."
    },
    "address": "Green outskirts (demo area), Taroudant, Morocco",
    "lat": 30.454,
    "lon": -8.899,
    "phone": "+212 000 000 000 (test — non opérationnel)",
    "whatsapp": "+212 000 000 000",
    "email": "demo@explore-souss.invalid",
    "website": "",
    "priceFrom": 700,
    "stars": 4,
    "checkIn": "14:00",
    "checkOut": "12:00",
    "cancellationPolicy": {
      "en": "Demo policy: free cancellation up to 48 hours before arrival (simulated, not binding).",
      "fr": "Politique de démonstration : annulation gratuite jusqu’à 48 h avant l’arrivée (simulée, non contractuelle).",
      "ar": "سياسة تجريبية: إلغاء مجاني حتى 48 ساعة قبل الوصول (محاكاة غير ملزمة)."
    },
    "commissionRate": 15,
    "published": true,
    "real": false,
    "dataSource": "Fictional demonstration data — Explore Souss frontend mock",
    "photoNote": "Photographies d’illustration sous licence libre (Wikimedia Commons) — ne représentent pas un établissement réel.",
    "amenityIds": [
      1,
      2,
      3,
      4,
      5,
      6,
      10,
      11,
      13,
      14,
      15,
      24,
      22
    ],
    "images": [
      {
        "path": "/images/hotels/taroudant/jardin-d-argan/cover.webp",
        "kind": "cover",
        "alt": {
          "en": "Jardin d'Argan — cover (demo illustration)",
          "fr": "Jardin d’Argan — cover (illustration de démonstration)",
          "ar": "حديقة الأركان — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taroudant/jardin-d-argan/terrace.webp",
        "kind": "terrace",
        "alt": {
          "en": "Jardin d'Argan — terrace (demo illustration)",
          "fr": "Jardin d’Argan — terrace (illustration de démonstration)",
          "ar": "حديقة الأركان — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taroudant/jardin-d-argan/standard-room.webp",
        "kind": "standard-room",
        "alt": {
          "en": "Jardin d'Argan — standard room (demo illustration)",
          "fr": "Jardin d’Argan — standard room (illustration de démonstration)",
          "ar": "حديقة الأركان — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taroudant/jardin-d-argan/suite.webp",
        "kind": "suite",
        "alt": {
          "en": "Jardin d'Argan — suite (demo illustration)",
          "fr": "Jardin d’Argan — suite (illustration de démonstration)",
          "ar": "حديقة الأركان — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taroudant/jardin-d-argan/family-room.webp",
        "kind": "family-room",
        "alt": {
          "en": "Jardin d'Argan — family room (demo illustration)",
          "fr": "Jardin d’Argan — family room (illustration de démonstration)",
          "ar": "حديقة الأركان — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taroudant/jardin-d-argan/bathroom.webp",
        "kind": "bathroom",
        "alt": {
          "en": "Jardin d'Argan — bathroom (demo illustration)",
          "fr": "Jardin d’Argan — bathroom (illustration de démonstration)",
          "ar": "حديقة الأركان — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taroudant/jardin-d-argan/pool.webp",
        "kind": "pool",
        "alt": {
          "en": "Jardin d'Argan — pool (demo illustration)",
          "fr": "Jardin d’Argan — pool (illustration de démonstration)",
          "ar": "حديقة الأركان — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/taroudant/jardin-d-argan/restaurant.webp",
        "kind": "restaurant",
        "alt": {
          "en": "Jardin d'Argan — restaurant (demo illustration)",
          "fr": "Jardin d’Argan — restaurant (illustration de démonstration)",
          "ar": "حديقة الأركان — صورة توضيحية للعرض"
        }
      }
    ]
  },
  {
    "id": 113,
    "slug": "dar-tiziri",
    "destinationId": 4,
    "name": {
      "en": "Dar Tiziri",
      "fr": "Dar Tiziri",
      "ar": "دار تيزيري"
    },
    "type": "guesthouse",
    "zone": {
      "en": "Medina of Tiznit",
      "fr": "Médina de Tiznit",
      "ar": "مدينة تيزنيت القديمة"
    },
    "shortDescription": {
      "en": "Demo establishment in Medina of Tiznit, Tiznit.",
      "fr": "Établissement de démonstration — Médina de Tiznit, Tiznit.",
      "ar": "مؤسسة تجريبية للعرض — مدينة تيزنيت القديمة، تيزنيت."
    },
    "longDescription": {
      "en": "Dar Tiziri is a fictional demonstration property created to illustrate the guesthouse offer in Medina of Tiznit, Tiznit. Descriptions, rates, availability and contact details are simulated for demonstration purposes and do not correspond to a real booking service.",
      "fr": "Dar Tiziri est un établissement fictif de démonstration créé pour illustrer l’offre guesthouse dans le secteur Médina de Tiznit à Tiznit. Les descriptions, tarifs, disponibilités et coordonnées sont simulés et ne correspondent à aucun service de réservation réel.",
      "ar": "دار تيزيري مؤسسة خيالية للعرض أنشئت لتوضيح عرض guesthouse في منطقة مدينة تيزنيت القديمة بـتيزنيت. الأوصاف والأسعار والتوفر وبيانات التواصل محاكاة للعرض فقط ولا تتوافق مع أي خدمة حجز حقيقية."
    },
    "address": "Medina of Tiznit (demo area), Tiznit, Morocco",
    "lat": 29.716,
    "lon": -9.731,
    "phone": "+212 000 000 000 (test — non opérationnel)",
    "whatsapp": "+212 000 000 000",
    "email": "demo@explore-souss.invalid",
    "website": "",
    "priceFrom": 350,
    "stars": 2,
    "checkIn": "14:00",
    "checkOut": "12:00",
    "cancellationPolicy": {
      "en": "Demo policy: free cancellation up to 48 hours before arrival (simulated, not binding).",
      "fr": "Politique de démonstration : annulation gratuite jusqu’à 48 h avant l’arrivée (simulée, non contractuelle).",
      "ar": "سياسة تجريبية: إلغاء مجاني حتى 48 ساعة قبل الوصول (محاكاة غير ملزمة)."
    },
    "commissionRate": 8,
    "published": true,
    "real": false,
    "dataSource": "Fictional demonstration data — Explore Souss frontend mock",
    "photoNote": "Photographies d’illustration sous licence libre (Wikimedia Commons) — ne représentent pas un établissement réel.",
    "amenityIds": [
      1,
      4,
      6,
      10,
      14,
      24
    ],
    "images": [
      {
        "path": "/images/hotels/tiznit/dar-tiziri/cover.webp",
        "kind": "cover",
        "alt": {
          "en": "Dar Tiziri — cover (demo illustration)",
          "fr": "Dar Tiziri — cover (illustration de démonstration)",
          "ar": "دار تيزيري — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tiznit/dar-tiziri/terrace.webp",
        "kind": "terrace",
        "alt": {
          "en": "Dar Tiziri — terrace (demo illustration)",
          "fr": "Dar Tiziri — terrace (illustration de démonstration)",
          "ar": "دار تيزيري — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tiznit/dar-tiziri/standard-room.webp",
        "kind": "standard-room",
        "alt": {
          "en": "Dar Tiziri — standard room (demo illustration)",
          "fr": "Dar Tiziri — standard room (illustration de démonstration)",
          "ar": "دار تيزيري — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tiznit/dar-tiziri/suite.webp",
        "kind": "suite",
        "alt": {
          "en": "Dar Tiziri — suite (demo illustration)",
          "fr": "Dar Tiziri — suite (illustration de démonstration)",
          "ar": "دار تيزيري — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tiznit/dar-tiziri/family-room.webp",
        "kind": "family-room",
        "alt": {
          "en": "Dar Tiziri — family room (demo illustration)",
          "fr": "Dar Tiziri — family room (illustration de démonstration)",
          "ar": "دار تيزيري — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tiznit/dar-tiziri/bathroom.webp",
        "kind": "bathroom",
        "alt": {
          "en": "Dar Tiziri — bathroom (demo illustration)",
          "fr": "Dar Tiziri — bathroom (illustration de démonstration)",
          "ar": "دار تيزيري — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tiznit/dar-tiziri/reception.webp",
        "kind": "reception",
        "alt": {
          "en": "Dar Tiziri — reception (demo illustration)",
          "fr": "Dar Tiziri — reception (illustration de démonstration)",
          "ar": "دار تيزيري — صورة توضيحية للعرض"
        }
      }
    ]
  },
  {
    "id": 114,
    "slug": "riad-bab-tiznit",
    "destinationId": 4,
    "name": {
      "en": "Riad Bab Tiznit",
      "fr": "Riad Bab Tiznit",
      "ar": "رياض باب تيزنيت"
    },
    "type": "riad",
    "zone": {
      "en": "Near the ramparts",
      "fr": "Proximité des remparts",
      "ar": "قرب الأسوار"
    },
    "shortDescription": {
      "en": "Demo establishment in Near the ramparts, Tiznit.",
      "fr": "Établissement de démonstration — Proximité des remparts, Tiznit.",
      "ar": "مؤسسة تجريبية للعرض — قرب الأسوار، تيزنيت."
    },
    "longDescription": {
      "en": "Riad Bab Tiznit is a fictional demonstration property created to illustrate the riad offer in Near the ramparts, Tiznit. Descriptions, rates, availability and contact details are simulated for demonstration purposes and do not correspond to a real booking service.",
      "fr": "Riad Bab Tiznit est un établissement fictif de démonstration créé pour illustrer l’offre riad dans le secteur Proximité des remparts à Tiznit. Les descriptions, tarifs, disponibilités et coordonnées sont simulés et ne correspondent à aucun service de réservation réel.",
      "ar": "رياض باب تيزنيت مؤسسة خيالية للعرض أنشئت لتوضيح عرض riad في منطقة قرب الأسوار بـتيزنيت. الأوصاف والأسعار والتوفر وبيانات التواصل محاكاة للعرض فقط ولا تتوافق مع أي خدمة حجز حقيقية."
    },
    "address": "Near the ramparts (demo area), Tiznit, Morocco",
    "lat": 29.715,
    "lon": -9.735,
    "phone": "+212 000 000 000 (test — non opérationnel)",
    "whatsapp": "+212 000 000 000",
    "email": "demo@explore-souss.invalid",
    "website": "",
    "priceFrom": 500,
    "stars": 3,
    "checkIn": "14:00",
    "checkOut": "12:00",
    "cancellationPolicy": {
      "en": "Demo policy: free cancellation up to 48 hours before arrival (simulated, not binding).",
      "fr": "Politique de démonstration : annulation gratuite jusqu’à 48 h avant l’arrivée (simulée, non contractuelle).",
      "ar": "سياسة تجريبية: إلغاء مجاني حتى 48 ساعة قبل الوصول (محاكاة غير ملزمة)."
    },
    "commissionRate": 10,
    "published": true,
    "real": false,
    "dataSource": "Fictional demonstration data — Explore Souss frontend mock",
    "photoNote": "Photographies d’illustration sous licence libre (Wikimedia Commons) — ne représentent pas un établissement réel.",
    "amenityIds": [
      1,
      4,
      6,
      10,
      11,
      8,
      14,
      15,
      24
    ],
    "images": [
      {
        "path": "/images/hotels/tiznit/riad-bab-tiznit/cover.webp",
        "kind": "cover",
        "alt": {
          "en": "Riad Bab Tiznit — cover (demo illustration)",
          "fr": "Riad Bab Tiznit — cover (illustration de démonstration)",
          "ar": "رياض باب تيزنيت — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tiznit/riad-bab-tiznit/terrace.webp",
        "kind": "terrace",
        "alt": {
          "en": "Riad Bab Tiznit — terrace (demo illustration)",
          "fr": "Riad Bab Tiznit — terrace (illustration de démonstration)",
          "ar": "رياض باب تيزنيت — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tiznit/riad-bab-tiznit/standard-room.webp",
        "kind": "standard-room",
        "alt": {
          "en": "Riad Bab Tiznit — standard room (demo illustration)",
          "fr": "Riad Bab Tiznit — standard room (illustration de démonstration)",
          "ar": "رياض باب تيزنيت — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tiznit/riad-bab-tiznit/suite.webp",
        "kind": "suite",
        "alt": {
          "en": "Riad Bab Tiznit — suite (demo illustration)",
          "fr": "Riad Bab Tiznit — suite (illustration de démonstration)",
          "ar": "رياض باب تيزنيت — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tiznit/riad-bab-tiznit/family-room.webp",
        "kind": "family-room",
        "alt": {
          "en": "Riad Bab Tiznit — family room (demo illustration)",
          "fr": "Riad Bab Tiznit — family room (illustration de démonstration)",
          "ar": "رياض باب تيزنيت — صورة توضيحية للعرض"
        }
      }
    ]
  },
  {
    "id": 115,
    "slug": "silver-palace",
    "destinationId": 4,
    "name": {
      "en": "Silver Palace",
      "fr": "Silver Palace",
      "ar": "قصر الفضة"
    },
    "type": "hotel",
    "zone": {
      "en": "Town centre",
      "fr": "Centre-ville",
      "ar": "وسط المدينة"
    },
    "shortDescription": {
      "en": "Demo establishment in Town centre, Tiznit.",
      "fr": "Établissement de démonstration — Centre-ville, Tiznit.",
      "ar": "مؤسسة تجريبية للعرض — وسط المدينة، تيزنيت."
    },
    "longDescription": {
      "en": "Silver Palace is a fictional demonstration property created to illustrate the hotel offer in Town centre, Tiznit. Descriptions, rates, availability and contact details are simulated for demonstration purposes and do not correspond to a real booking service.",
      "fr": "Silver Palace est un établissement fictif de démonstration créé pour illustrer l’offre hotel dans le secteur Centre-ville à Tiznit. Les descriptions, tarifs, disponibilités et coordonnées sont simulés et ne correspondent à aucun service de réservation réel.",
      "ar": "قصر الفضة مؤسسة خيالية للعرض أنشئت لتوضيح عرض hotel في منطقة وسط المدينة بـتيزنيت. الأوصاف والأسعار والتوفر وبيانات التواصل محاكاة للعرض فقط ولا تتوافق مع أي خدمة حجز حقيقية."
    },
    "address": "Town centre (demo area), Tiznit, Morocco",
    "lat": 29.714,
    "lon": -9.729,
    "phone": "+212 000 000 000 (test — non opérationnel)",
    "whatsapp": "+212 000 000 000",
    "email": "demo@explore-souss.invalid",
    "website": "",
    "priceFrom": 750,
    "stars": 4,
    "checkIn": "14:00",
    "checkOut": "12:00",
    "cancellationPolicy": {
      "en": "Demo policy: free cancellation up to 48 hours before arrival (simulated, not binding).",
      "fr": "Politique de démonstration : annulation gratuite jusqu’à 48 h avant l’arrivée (simulée, non contractuelle).",
      "ar": "سياسة تجريبية: إلغاء مجاني حتى 48 ساعة قبل الوصول (محاكاة غير ملزمة)."
    },
    "commissionRate": 12,
    "published": true,
    "real": false,
    "dataSource": "Fictional demonstration data — Explore Souss frontend mock",
    "photoNote": "Photographies d’illustration sous licence libre (Wikimedia Commons) — ne représentent pas un établissement réel.",
    "amenityIds": [
      1,
      2,
      3,
      4,
      5,
      6,
      9,
      10,
      14,
      15,
      16,
      17,
      19,
      24,
      23
    ],
    "images": [
      {
        "path": "/images/hotels/tiznit/silver-palace/cover.webp",
        "kind": "cover",
        "alt": {
          "en": "Silver Palace — cover (demo illustration)",
          "fr": "Silver Palace — cover (illustration de démonstration)",
          "ar": "قصر الفضة — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tiznit/silver-palace/terrace.webp",
        "kind": "terrace",
        "alt": {
          "en": "Silver Palace — terrace (demo illustration)",
          "fr": "Silver Palace — terrace (illustration de démonstration)",
          "ar": "قصر الفضة — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tiznit/silver-palace/standard-room.webp",
        "kind": "standard-room",
        "alt": {
          "en": "Silver Palace — standard room (demo illustration)",
          "fr": "Silver Palace — standard room (illustration de démonstration)",
          "ar": "قصر الفضة — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tiznit/silver-palace/suite.webp",
        "kind": "suite",
        "alt": {
          "en": "Silver Palace — suite (demo illustration)",
          "fr": "Silver Palace — suite (illustration de démonstration)",
          "ar": "قصر الفضة — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tiznit/silver-palace/family-room.webp",
        "kind": "family-room",
        "alt": {
          "en": "Silver Palace — family room (demo illustration)",
          "fr": "Silver Palace — family room (illustration de démonstration)",
          "ar": "قصر الفضة — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tiznit/silver-palace/bathroom.webp",
        "kind": "bathroom",
        "alt": {
          "en": "Silver Palace — bathroom (demo illustration)",
          "fr": "Silver Palace — bathroom (illustration de démonstration)",
          "ar": "قصر الفضة — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tiznit/silver-palace/reception.webp",
        "kind": "reception",
        "alt": {
          "en": "Silver Palace — reception (demo illustration)",
          "fr": "Silver Palace — reception (illustration de démonstration)",
          "ar": "قصر الفضة — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tiznit/silver-palace/pool.webp",
        "kind": "pool",
        "alt": {
          "en": "Silver Palace — pool (demo illustration)",
          "fr": "Silver Palace — pool (illustration de démonstration)",
          "ar": "قصر الفضة — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tiznit/silver-palace/restaurant.webp",
        "kind": "restaurant",
        "alt": {
          "en": "Silver Palace — restaurant (demo illustration)",
          "fr": "Silver Palace — restaurant (illustration de démonstration)",
          "ar": "قصر الفضة — صورة توضيحية للعرض"
        }
      }
    ]
  },
  {
    "id": 116,
    "slug": "maison-aglou",
    "destinationId": 4,
    "name": {
      "en": "Maison Aglou",
      "fr": "Maison Aglou",
      "ar": "دار أكلو"
    },
    "type": "guesthouse",
    "zone": {
      "en": "Aglou, near Tiznit",
      "fr": "Secteur d’Aglou, à proximité de Tiznit",
      "ar": "أكلو قرب تيزنيت"
    },
    "shortDescription": {
      "en": "Demo establishment in Aglou, near Tiznit, Tiznit.",
      "fr": "Établissement de démonstration — Secteur d’Aglou, à proximité de Tiznit, Tiznit.",
      "ar": "مؤسسة تجريبية للعرض — أكلو قرب تيزنيت، تيزنيت."
    },
    "longDescription": {
      "en": "Maison Aglou is a fictional demonstration property created to illustrate the guesthouse offer in Aglou, near Tiznit, Tiznit. Descriptions, rates, availability and contact details are simulated for demonstration purposes and do not correspond to a real booking service.",
      "fr": "Maison Aglou est un établissement fictif de démonstration créé pour illustrer l’offre guesthouse dans le secteur Secteur d’Aglou, à proximité de Tiznit à Tiznit. Les descriptions, tarifs, disponibilités et coordonnées sont simulés et ne correspondent à aucun service de réservation réel.",
      "ar": "دار أكلو مؤسسة خيالية للعرض أنشئت لتوضيح عرض guesthouse في منطقة أكلو قرب تيزنيت بـتيزنيت. الأوصاف والأسعار والتوفر وبيانات التواصل محاكاة للعرض فقط ولا تتوافق مع أي خدمة حجز حقيقية."
    },
    "address": "Aglou, near Tiznit (demo area), Tiznit, Morocco",
    "lat": 29.772,
    "lon": -9.829,
    "phone": "+212 000 000 000 (test — non opérationnel)",
    "whatsapp": "+212 000 000 000",
    "email": "demo@explore-souss.invalid",
    "website": "",
    "priceFrom": 450,
    "stars": 3,
    "checkIn": "14:00",
    "checkOut": "12:00",
    "cancellationPolicy": {
      "en": "Demo policy: free cancellation up to 48 hours before arrival (simulated, not binding).",
      "fr": "Politique de démonstration : annulation gratuite jusqu’à 48 h avant l’arrivée (simulée, non contractuelle).",
      "ar": "سياسة تجريبية: إلغاء مجاني حتى 48 ساعة قبل الوصول (محاكاة غير ملزمة)."
    },
    "commissionRate": 15,
    "published": true,
    "real": false,
    "dataSource": "Fictional demonstration data — Explore Souss frontend mock",
    "photoNote": "Photographies d’illustration sous licence libre (Wikimedia Commons) — ne représentent pas un établissement réel.",
    "amenityIds": [
      1,
      3,
      4,
      6,
      10,
      12,
      11,
      14,
      24
    ],
    "images": [
      {
        "path": "/images/hotels/tiznit/maison-aglou/cover.webp",
        "kind": "cover",
        "alt": {
          "en": "Maison Aglou — cover (demo illustration)",
          "fr": "Maison Aglou — cover (illustration de démonstration)",
          "ar": "دار أكلو — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tiznit/maison-aglou/terrace.webp",
        "kind": "terrace",
        "alt": {
          "en": "Maison Aglou — terrace (demo illustration)",
          "fr": "Maison Aglou — terrace (illustration de démonstration)",
          "ar": "دار أكلو — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tiznit/maison-aglou/standard-room.webp",
        "kind": "standard-room",
        "alt": {
          "en": "Maison Aglou — standard room (demo illustration)",
          "fr": "Maison Aglou — standard room (illustration de démonstration)",
          "ar": "دار أكلو — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tiznit/maison-aglou/suite.webp",
        "kind": "suite",
        "alt": {
          "en": "Maison Aglou — suite (demo illustration)",
          "fr": "Maison Aglou — suite (illustration de démonstration)",
          "ar": "دار أكلو — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tiznit/maison-aglou/family-room.webp",
        "kind": "family-room",
        "alt": {
          "en": "Maison Aglou — family room (demo illustration)",
          "fr": "Maison Aglou — family room (illustration de démonstration)",
          "ar": "دار أكلو — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tiznit/maison-aglou/bathroom.webp",
        "kind": "bathroom",
        "alt": {
          "en": "Maison Aglou — bathroom (demo illustration)",
          "fr": "Maison Aglou — bathroom (illustration de démonstration)",
          "ar": "دار أكلو — صورة توضيحية للعرض"
        }
      }
    ]
  },
  {
    "id": 117,
    "slug": "rochers-roses-lodge",
    "destinationId": 5,
    "name": {
      "en": "Rochers Roses Lodge",
      "fr": "Rochers Roses Lodge",
      "ar": "نزل الصخور الوردية"
    },
    "type": "ecolodge",
    "zone": {
      "en": "Ameln Valley",
      "fr": "Vallée d’Ameln",
      "ar": "وادي أملن"
    },
    "shortDescription": {
      "en": "Demo establishment in Ameln Valley, Tafraout.",
      "fr": "Établissement de démonstration — Vallée d’Ameln, Tafraout.",
      "ar": "مؤسسة تجريبية للعرض — وادي أملن، تافراوت."
    },
    "longDescription": {
      "en": "Rochers Roses Lodge is a fictional demonstration property created to illustrate the ecolodge offer in Ameln Valley, Tafraout. Descriptions, rates, availability and contact details are simulated for demonstration purposes and do not correspond to a real booking service.",
      "fr": "Rochers Roses Lodge est un établissement fictif de démonstration créé pour illustrer l’offre ecolodge dans le secteur Vallée d’Ameln à Tafraout. Les descriptions, tarifs, disponibilités et coordonnées sont simulés et ne correspondent à aucun service de réservation réel.",
      "ar": "نزل الصخور الوردية مؤسسة خيالية للعرض أنشئت لتوضيح عرض ecolodge في منطقة وادي أملن بـتافراوت. الأوصاف والأسعار والتوفر وبيانات التواصل محاكاة للعرض فقط ولا تتوافق مع أي خدمة حجز حقيقية."
    },
    "address": "Ameln Valley (demo area), Tafraout, Morocco",
    "lat": 29.71,
    "lon": -8.975,
    "phone": "+212 000 000 000 (test — non opérationnel)",
    "whatsapp": "+212 000 000 000",
    "email": "demo@explore-souss.invalid",
    "website": "",
    "priceFrom": 650,
    "stars": 3,
    "checkIn": "14:00",
    "checkOut": "12:00",
    "cancellationPolicy": {
      "en": "Demo policy: free cancellation up to 48 hours before arrival (simulated, not binding).",
      "fr": "Politique de démonstration : annulation gratuite jusqu’à 48 h avant l’arrivée (simulée, non contractuelle).",
      "ar": "سياسة تجريبية: إلغاء مجاني حتى 48 ساعة قبل الوصول (محاكاة غير ملزمة)."
    },
    "commissionRate": 8,
    "published": true,
    "real": false,
    "dataSource": "Fictional demonstration data — Explore Souss frontend mock",
    "photoNote": "Photographies d’illustration sous licence libre (Wikimedia Commons) — ne représentent pas un établissement réel.",
    "amenityIds": [
      1,
      3,
      6,
      5,
      10,
      11,
      13,
      14,
      22,
      24
    ],
    "images": [
      {
        "path": "/images/hotels/tafraout/rochers-roses-lodge/cover.webp",
        "kind": "cover",
        "alt": {
          "en": "Rochers Roses Lodge — cover (demo illustration)",
          "fr": "Rochers Roses Lodge — cover (illustration de démonstration)",
          "ar": "نزل الصخور الوردية — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tafraout/rochers-roses-lodge/terrace.webp",
        "kind": "terrace",
        "alt": {
          "en": "Rochers Roses Lodge — terrace (demo illustration)",
          "fr": "Rochers Roses Lodge — terrace (illustration de démonstration)",
          "ar": "نزل الصخور الوردية — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tafraout/rochers-roses-lodge/standard-room.webp",
        "kind": "standard-room",
        "alt": {
          "en": "Rochers Roses Lodge — standard room (demo illustration)",
          "fr": "Rochers Roses Lodge — standard room (illustration de démonstration)",
          "ar": "نزل الصخور الوردية — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tafraout/rochers-roses-lodge/suite.webp",
        "kind": "suite",
        "alt": {
          "en": "Rochers Roses Lodge — suite (demo illustration)",
          "fr": "Rochers Roses Lodge — suite (illustration de démonstration)",
          "ar": "نزل الصخور الوردية — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tafraout/rochers-roses-lodge/family-room.webp",
        "kind": "family-room",
        "alt": {
          "en": "Rochers Roses Lodge — family room (demo illustration)",
          "fr": "Rochers Roses Lodge — family room (illustration de démonstration)",
          "ar": "نزل الصخور الوردية — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tafraout/rochers-roses-lodge/reception.webp",
        "kind": "reception",
        "alt": {
          "en": "Rochers Roses Lodge — reception (demo illustration)",
          "fr": "Rochers Roses Lodge — reception (illustration de démonstration)",
          "ar": "نزل الصخور الوردية — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tafraout/rochers-roses-lodge/restaurant.webp",
        "kind": "restaurant",
        "alt": {
          "en": "Rochers Roses Lodge — restaurant (demo illustration)",
          "fr": "Rochers Roses Lodge — restaurant (illustration de démonstration)",
          "ar": "نزل الصخور الوردية — صورة توضيحية للعرض"
        }
      }
    ]
  },
  {
    "id": 118,
    "slug": "dar-ameln",
    "destinationId": 5,
    "name": {
      "en": "Dar Ameln",
      "fr": "Dar Ameln",
      "ar": "دار أملن"
    },
    "type": "guesthouse",
    "zone": {
      "en": "Tafraout centre",
      "fr": "Centre de Tafraout",
      "ar": "وسط تافراوت"
    },
    "shortDescription": {
      "en": "Demo establishment in Tafraout centre, Tafraout.",
      "fr": "Établissement de démonstration — Centre de Tafraout, Tafraout.",
      "ar": "مؤسسة تجريبية للعرض — وسط تافراوت، تافراوت."
    },
    "longDescription": {
      "en": "Dar Ameln is a fictional demonstration property created to illustrate the guesthouse offer in Tafraout centre, Tafraout. Descriptions, rates, availability and contact details are simulated for demonstration purposes and do not correspond to a real booking service.",
      "fr": "Dar Ameln est un établissement fictif de démonstration créé pour illustrer l’offre guesthouse dans le secteur Centre de Tafraout à Tafraout. Les descriptions, tarifs, disponibilités et coordonnées sont simulés et ne correspondent à aucun service de réservation réel.",
      "ar": "دار أملن مؤسسة خيالية للعرض أنشئت لتوضيح عرض guesthouse في منطقة وسط تافراوت بـتافراوت. الأوصاف والأسعار والتوفر وبيانات التواصل محاكاة للعرض فقط ولا تتوافق مع أي خدمة حجز حقيقية."
    },
    "address": "Tafraout centre (demo area), Tafraout, Morocco",
    "lat": 29.723,
    "lon": -8.988,
    "phone": "+212 000 000 000 (test — non opérationnel)",
    "whatsapp": "+212 000 000 000",
    "email": "demo@explore-souss.invalid",
    "website": "",
    "priceFrom": 400,
    "stars": 2,
    "checkIn": "14:00",
    "checkOut": "12:00",
    "cancellationPolicy": {
      "en": "Demo policy: free cancellation up to 48 hours before arrival (simulated, not binding).",
      "fr": "Politique de démonstration : annulation gratuite jusqu’à 48 h avant l’arrivée (simulée, non contractuelle).",
      "ar": "سياسة تجريبية: إلغاء مجاني حتى 48 ساعة قبل الوصول (محاكاة غير ملزمة)."
    },
    "commissionRate": 10,
    "published": true,
    "real": false,
    "dataSource": "Fictional demonstration data — Explore Souss frontend mock",
    "photoNote": "Photographies d’illustration sous licence libre (Wikimedia Commons) — ne représentent pas un établissement réel.",
    "amenityIds": [
      1,
      4,
      6,
      10,
      14,
      24
    ],
    "images": [
      {
        "path": "/images/hotels/tafraout/dar-ameln/cover.webp",
        "kind": "cover",
        "alt": {
          "en": "Dar Ameln — cover (demo illustration)",
          "fr": "Dar Ameln — cover (illustration de démonstration)",
          "ar": "دار أملن — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tafraout/dar-ameln/terrace.webp",
        "kind": "terrace",
        "alt": {
          "en": "Dar Ameln — terrace (demo illustration)",
          "fr": "Dar Ameln — terrace (illustration de démonstration)",
          "ar": "دار أملن — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tafraout/dar-ameln/standard-room.webp",
        "kind": "standard-room",
        "alt": {
          "en": "Dar Ameln — standard room (demo illustration)",
          "fr": "Dar Ameln — standard room (illustration de démonstration)",
          "ar": "دار أملن — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tafraout/dar-ameln/suite.webp",
        "kind": "suite",
        "alt": {
          "en": "Dar Ameln — suite (demo illustration)",
          "fr": "Dar Ameln — suite (illustration de démonstration)",
          "ar": "دار أملن — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tafraout/dar-ameln/family-room.webp",
        "kind": "family-room",
        "alt": {
          "en": "Dar Ameln — family room (demo illustration)",
          "fr": "Dar Ameln — family room (illustration de démonstration)",
          "ar": "دار أملن — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tafraout/dar-ameln/bathroom.webp",
        "kind": "bathroom",
        "alt": {
          "en": "Dar Ameln — bathroom (demo illustration)",
          "fr": "Dar Ameln — bathroom (illustration de démonstration)",
          "ar": "دار أملن — صورة توضيحية للعرض"
        }
      }
    ]
  },
  {
    "id": 119,
    "slug": "atlas-panorama",
    "destinationId": 5,
    "name": {
      "en": "Atlas Panorama",
      "fr": "Atlas Panorama",
      "ar": "أطلس بانوراما"
    },
    "type": "ecolodge",
    "zone": {
      "en": "Pink granite mountains",
      "fr": "Proximité des montagnes de granite rose",
      "ar": "قرب جبال الغرانيت الوردي"
    },
    "shortDescription": {
      "en": "Demo establishment in Pink granite mountains, Tafraout.",
      "fr": "Établissement de démonstration — Proximité des montagnes de granite rose, Tafraout.",
      "ar": "مؤسسة تجريبية للعرض — قرب جبال الغرانيت الوردي، تافراوت."
    },
    "longDescription": {
      "en": "Atlas Panorama is a fictional demonstration property created to illustrate the ecolodge offer in Pink granite mountains, Tafraout. Descriptions, rates, availability and contact details are simulated for demonstration purposes and do not correspond to a real booking service.",
      "fr": "Atlas Panorama est un établissement fictif de démonstration créé pour illustrer l’offre ecolodge dans le secteur Proximité des montagnes de granite rose à Tafraout. Les descriptions, tarifs, disponibilités et coordonnées sont simulés et ne correspondent à aucun service de réservation réel.",
      "ar": "أطلس بانوراما مؤسسة خيالية للعرض أنشئت لتوضيح عرض ecolodge في منطقة قرب جبال الغرانيت الوردي بـتافراوت. الأوصاف والأسعار والتوفر وبيانات التواصل محاكاة للعرض فقط ولا تتوافق مع أي خدمة حجز حقيقية."
    },
    "address": "Pink granite mountains (demo area), Tafraout, Morocco",
    "lat": 29.734,
    "lon": -8.962,
    "phone": "+212 000 000 000 (test — non opérationnel)",
    "whatsapp": "+212 000 000 000",
    "email": "demo@explore-souss.invalid",
    "website": "",
    "priceFrom": 800,
    "stars": 4,
    "checkIn": "14:00",
    "checkOut": "12:00",
    "cancellationPolicy": {
      "en": "Demo policy: free cancellation up to 48 hours before arrival (simulated, not binding).",
      "fr": "Politique de démonstration : annulation gratuite jusqu’à 48 h avant l’arrivée (simulée, non contractuelle).",
      "ar": "سياسة تجريبية: إلغاء مجاني حتى 48 ساعة قبل الوصول (محاكاة غير ملزمة)."
    },
    "commissionRate": 12,
    "published": true,
    "real": false,
    "dataSource": "Fictional demonstration data — Explore Souss frontend mock",
    "photoNote": "Photographies d’illustration sous licence libre (Wikimedia Commons) — ne représentent pas un établissement réel.",
    "amenityIds": [
      1,
      2,
      3,
      4,
      5,
      6,
      10,
      11,
      13,
      14,
      15,
      17,
      18,
      22,
      24
    ],
    "images": [
      {
        "path": "/images/hotels/tafraout/atlas-panorama/cover.webp",
        "kind": "cover",
        "alt": {
          "en": "Atlas Panorama — cover (demo illustration)",
          "fr": "Atlas Panorama — cover (illustration de démonstration)",
          "ar": "أطلس بانوراما — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tafraout/atlas-panorama/terrace.webp",
        "kind": "terrace",
        "alt": {
          "en": "Atlas Panorama — terrace (demo illustration)",
          "fr": "Atlas Panorama — terrace (illustration de démonstration)",
          "ar": "أطلس بانوراما — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tafraout/atlas-panorama/standard-room.webp",
        "kind": "standard-room",
        "alt": {
          "en": "Atlas Panorama — standard room (demo illustration)",
          "fr": "Atlas Panorama — standard room (illustration de démonstration)",
          "ar": "أطلس بانوراما — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tafraout/atlas-panorama/suite.webp",
        "kind": "suite",
        "alt": {
          "en": "Atlas Panorama — suite (demo illustration)",
          "fr": "Atlas Panorama — suite (illustration de démonstration)",
          "ar": "أطلس بانوراما — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tafraout/atlas-panorama/family-room.webp",
        "kind": "family-room",
        "alt": {
          "en": "Atlas Panorama — family room (demo illustration)",
          "fr": "Atlas Panorama — family room (illustration de démonstration)",
          "ar": "أطلس بانوراما — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tafraout/atlas-panorama/bathroom.webp",
        "kind": "bathroom",
        "alt": {
          "en": "Atlas Panorama — bathroom (demo illustration)",
          "fr": "Atlas Panorama — bathroom (illustration de démonstration)",
          "ar": "أطلس بانوراما — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tafraout/atlas-panorama/reception.webp",
        "kind": "reception",
        "alt": {
          "en": "Atlas Panorama — reception (demo illustration)",
          "fr": "Atlas Panorama — reception (illustration de démonstration)",
          "ar": "أطلس بانوراما — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tafraout/atlas-panorama/pool.webp",
        "kind": "pool",
        "alt": {
          "en": "Atlas Panorama — pool (demo illustration)",
          "fr": "Atlas Panorama — pool (illustration de démonstration)",
          "ar": "أطلس بانوراما — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tafraout/atlas-panorama/restaurant.webp",
        "kind": "restaurant",
        "alt": {
          "en": "Atlas Panorama — restaurant (demo illustration)",
          "fr": "Atlas Panorama — restaurant (illustration de démonstration)",
          "ar": "أطلس بانوراما — صورة توضيحية للعرض"
        }
      }
    ]
  },
  {
    "id": 120,
    "slug": "kasbah-des-amandiers",
    "destinationId": 5,
    "name": {
      "en": "Kasbah des Amandiers",
      "fr": "Kasbah des Amandiers",
      "ar": "قصبة اللوز"
    },
    "type": "riad",
    "zone": {
      "en": "Panoramic natural sector",
      "fr": "Secteur naturel panoramique",
      "ar": "منطقة طبيعية بانورامية"
    },
    "shortDescription": {
      "en": "Demo establishment in Panoramic natural sector, Tafraout.",
      "fr": "Établissement de démonstration — Secteur naturel panoramique, Tafraout.",
      "ar": "مؤسسة تجريبية للعرض — منطقة طبيعية بانورامية، تافراوت."
    },
    "longDescription": {
      "en": "Kasbah des Amandiers is a fictional demonstration property created to illustrate the riad offer in Panoramic natural sector, Tafraout. Descriptions, rates, availability and contact details are simulated for demonstration purposes and do not correspond to a real booking service.",
      "fr": "Kasbah des Amandiers est un établissement fictif de démonstration créé pour illustrer l’offre riad dans le secteur Secteur naturel panoramique à Tafraout. Les descriptions, tarifs, disponibilités et coordonnées sont simulés et ne correspondent à aucun service de réservation réel.",
      "ar": "قصبة اللوز مؤسسة خيالية للعرض أنشئت لتوضيح عرض riad في منطقة منطقة طبيعية بانورامية بـتافراوت. الأوصاف والأسعار والتوفر وبيانات التواصل محاكاة للعرض فقط ولا تتوافق مع أي خدمة حجز حقيقية."
    },
    "address": "Panoramic natural sector (demo area), Tafraout, Morocco",
    "lat": 29.716,
    "lon": -8.998,
    "phone": "+212 000 000 000 (test — non opérationnel)",
    "whatsapp": "+212 000 000 000",
    "email": "demo@explore-souss.invalid",
    "website": "",
    "priceFrom": 550,
    "stars": 3,
    "checkIn": "14:00",
    "checkOut": "12:00",
    "cancellationPolicy": {
      "en": "Demo policy: free cancellation up to 48 hours before arrival (simulated, not binding).",
      "fr": "Politique de démonstration : annulation gratuite jusqu’à 48 h avant l’arrivée (simulée, non contractuelle).",
      "ar": "سياسة تجريبية: إلغاء مجاني حتى 48 ساعة قبل الوصول (محاكاة غير ملزمة)."
    },
    "commissionRate": 15,
    "published": true,
    "real": false,
    "dataSource": "Fictional demonstration data — Explore Souss frontend mock",
    "photoNote": "Photographies d’illustration sous licence libre (Wikimedia Commons) — ne représentent pas un établissement réel.",
    "amenityIds": [
      1,
      3,
      4,
      6,
      10,
      11,
      13,
      8,
      14,
      22,
      24
    ],
    "images": [
      {
        "path": "/images/hotels/tafraout/kasbah-des-amandiers/cover.webp",
        "kind": "cover",
        "alt": {
          "en": "Kasbah des Amandiers — cover (demo illustration)",
          "fr": "Kasbah des Amandiers — cover (illustration de démonstration)",
          "ar": "قصبة اللوز — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tafraout/kasbah-des-amandiers/terrace.webp",
        "kind": "terrace",
        "alt": {
          "en": "Kasbah des Amandiers — terrace (demo illustration)",
          "fr": "Kasbah des Amandiers — terrace (illustration de démonstration)",
          "ar": "قصبة اللوز — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tafraout/kasbah-des-amandiers/standard-room.webp",
        "kind": "standard-room",
        "alt": {
          "en": "Kasbah des Amandiers — standard room (demo illustration)",
          "fr": "Kasbah des Amandiers — standard room (illustration de démonstration)",
          "ar": "قصبة اللوز — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tafraout/kasbah-des-amandiers/suite.webp",
        "kind": "suite",
        "alt": {
          "en": "Kasbah des Amandiers — suite (demo illustration)",
          "fr": "Kasbah des Amandiers — suite (illustration de démonstration)",
          "ar": "قصبة اللوز — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/tafraout/kasbah-des-amandiers/family-room.webp",
        "kind": "family-room",
        "alt": {
          "en": "Kasbah des Amandiers — family room (demo illustration)",
          "fr": "Kasbah des Amandiers — family room (illustration de démonstration)",
          "ar": "قصبة اللوز — صورة توضيحية للعرض"
        }
      }
    ]
  },
  {
    "id": 121,
    "slug": "blue-bay-surf-hotel",
    "destinationId": 6,
    "name": {
      "en": "Blue Bay Surf Hotel",
      "fr": "Blue Bay Surf Hotel",
      "ar": "فندق الخليج الأزرق للسيرف"
    },
    "type": "hotel",
    "zone": {
      "en": "Near the bay",
      "fr": "Proximité de la baie",
      "ar": "قرب الخليج"
    },
    "shortDescription": {
      "en": "Demo establishment in Near the bay, Imsouane.",
      "fr": "Établissement de démonstration — Proximité de la baie, Imsouane.",
      "ar": "مؤسسة تجريبية للعرض — قرب الخليج، إمسوان."
    },
    "longDescription": {
      "en": "Blue Bay Surf Hotel is a fictional demonstration property created to illustrate the hotel offer in Near the bay, Imsouane. Descriptions, rates, availability and contact details are simulated for demonstration purposes and do not correspond to a real booking service.",
      "fr": "Blue Bay Surf Hotel est un établissement fictif de démonstration créé pour illustrer l’offre hotel dans le secteur Proximité de la baie à Imsouane. Les descriptions, tarifs, disponibilités et coordonnées sont simulés et ne correspondent à aucun service de réservation réel.",
      "ar": "فندق الخليج الأزرق للسيرف مؤسسة خيالية للعرض أنشئت لتوضيح عرض hotel في منطقة قرب الخليج بـإمسوان. الأوصاف والأسعار والتوفر وبيانات التواصل محاكاة للعرض فقط ولا تتوافق مع أي خدمة حجز حقيقية."
    },
    "address": "Near the bay (demo area), Imsouane, Morocco",
    "lat": 30.841,
    "lon": -9.826,
    "phone": "+212 000 000 000 (test — non opérationnel)",
    "whatsapp": "+212 000 000 000",
    "email": "demo@explore-souss.invalid",
    "website": "",
    "priceFrom": 700,
    "stars": 3,
    "checkIn": "14:00",
    "checkOut": "12:00",
    "cancellationPolicy": {
      "en": "Demo policy: free cancellation up to 48 hours before arrival (simulated, not binding).",
      "fr": "Politique de démonstration : annulation gratuite jusqu’à 48 h avant l’arrivée (simulée, non contractuelle).",
      "ar": "سياسة تجريبية: إلغاء مجاني حتى 48 ساعة قبل الوصول (محاكاة غير ملزمة)."
    },
    "commissionRate": 8,
    "published": true,
    "real": false,
    "dataSource": "Fictional demonstration data — Explore Souss frontend mock",
    "photoNote": "Photographies d’illustration sous licence libre (Wikimedia Commons) — ne représentent pas un établissement réel.",
    "amenityIds": [
      1,
      4,
      6,
      5,
      10,
      12,
      14,
      15,
      21,
      24
    ],
    "images": [
      {
        "path": "/images/hotels/imsouane/blue-bay-surf-hotel/cover.webp",
        "kind": "cover",
        "alt": {
          "en": "Blue Bay Surf Hotel — cover (demo illustration)",
          "fr": "Blue Bay Surf Hotel — cover (illustration de démonstration)",
          "ar": "فندق الخليج الأزرق للسيرف — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/imsouane/blue-bay-surf-hotel/terrace.webp",
        "kind": "terrace",
        "alt": {
          "en": "Blue Bay Surf Hotel — terrace (demo illustration)",
          "fr": "Blue Bay Surf Hotel — terrace (illustration de démonstration)",
          "ar": "فندق الخليج الأزرق للسيرف — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/imsouane/blue-bay-surf-hotel/standard-room.webp",
        "kind": "standard-room",
        "alt": {
          "en": "Blue Bay Surf Hotel — standard room (demo illustration)",
          "fr": "Blue Bay Surf Hotel — standard room (illustration de démonstration)",
          "ar": "فندق الخليج الأزرق للسيرف — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/imsouane/blue-bay-surf-hotel/suite.webp",
        "kind": "suite",
        "alt": {
          "en": "Blue Bay Surf Hotel — suite (demo illustration)",
          "fr": "Blue Bay Surf Hotel — suite (illustration de démonstration)",
          "ar": "فندق الخليج الأزرق للسيرف — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/imsouane/blue-bay-surf-hotel/family-room.webp",
        "kind": "family-room",
        "alt": {
          "en": "Blue Bay Surf Hotel — family room (demo illustration)",
          "fr": "Blue Bay Surf Hotel — family room (illustration de démonstration)",
          "ar": "فندق الخليج الأزرق للسيرف — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/imsouane/blue-bay-surf-hotel/bathroom.webp",
        "kind": "bathroom",
        "alt": {
          "en": "Blue Bay Surf Hotel — bathroom (demo illustration)",
          "fr": "Blue Bay Surf Hotel — bathroom (illustration de démonstration)",
          "ar": "فندق الخليج الأزرق للسيرف — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/imsouane/blue-bay-surf-hotel/reception.webp",
        "kind": "reception",
        "alt": {
          "en": "Blue Bay Surf Hotel — reception (demo illustration)",
          "fr": "Blue Bay Surf Hotel — reception (illustration de démonstration)",
          "ar": "فندق الخليج الأزرق للسيرف — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/imsouane/blue-bay-surf-hotel/restaurant.webp",
        "kind": "restaurant",
        "alt": {
          "en": "Blue Bay Surf Hotel — restaurant (demo illustration)",
          "fr": "Blue Bay Surf Hotel — restaurant (illustration de démonstration)",
          "ar": "فندق الخليج الأزرق للسيرف — صورة توضيحية للعرض"
        }
      }
    ]
  },
  {
    "id": 122,
    "slug": "ocean-wave-lodge",
    "destinationId": 6,
    "name": {
      "en": "Ocean Wave Lodge",
      "fr": "Ocean Wave Lodge",
      "ar": "نزل موج المحيط"
    },
    "type": "surf-lodge",
    "zone": {
      "en": "Imsouane village",
      "fr": "Village d’Imsouane",
      "ar": "قرية إمسوان"
    },
    "shortDescription": {
      "en": "Demo establishment in Imsouane village, Imsouane.",
      "fr": "Établissement de démonstration — Village d’Imsouane, Imsouane.",
      "ar": "مؤسسة تجريبية للعرض — قرية إمسوان، إمسوان."
    },
    "longDescription": {
      "en": "Ocean Wave Lodge is a fictional demonstration property created to illustrate the surf-lodge offer in Imsouane village, Imsouane. Descriptions, rates, availability and contact details are simulated for demonstration purposes and do not correspond to a real booking service.",
      "fr": "Ocean Wave Lodge est un établissement fictif de démonstration créé pour illustrer l’offre surf-lodge dans le secteur Village d’Imsouane à Imsouane. Les descriptions, tarifs, disponibilités et coordonnées sont simulés et ne correspondent à aucun service de réservation réel.",
      "ar": "نزل موج المحيط مؤسسة خيالية للعرض أنشئت لتوضيح عرض surf-lodge في منطقة قرية إمسوان بـإمسوان. الأوصاف والأسعار والتوفر وبيانات التواصل محاكاة للعرض فقط ولا تتوافق مع أي خدمة حجز حقيقية."
    },
    "address": "Imsouane village (demo area), Imsouane, Morocco",
    "lat": 30.843,
    "lon": -9.829,
    "phone": "+212 000 000 000 (test — non opérationnel)",
    "whatsapp": "+212 000 000 000",
    "email": "demo@explore-souss.invalid",
    "website": "",
    "priceFrom": 350,
    "stars": 2,
    "checkIn": "14:00",
    "checkOut": "12:00",
    "cancellationPolicy": {
      "en": "Demo policy: free cancellation up to 48 hours before arrival (simulated, not binding).",
      "fr": "Politique de démonstration : annulation gratuite jusqu’à 48 h avant l’arrivée (simulée, non contractuelle).",
      "ar": "سياسة تجريبية: إلغاء مجاني حتى 48 ساعة قبل الوصول (محاكاة غير ملزمة)."
    },
    "commissionRate": 10,
    "published": true,
    "real": false,
    "dataSource": "Fictional demonstration data — Explore Souss frontend mock",
    "photoNote": "Photographies d’illustration sous licence libre (Wikimedia Commons) — ne représentent pas un établissement réel.",
    "amenityIds": [
      1,
      6,
      10,
      12,
      21,
      14,
      24
    ],
    "images": [
      {
        "path": "/images/hotels/imsouane/ocean-wave-lodge/cover.webp",
        "kind": "cover",
        "alt": {
          "en": "Ocean Wave Lodge — cover (demo illustration)",
          "fr": "Ocean Wave Lodge — cover (illustration de démonstration)",
          "ar": "نزل موج المحيط — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/imsouane/ocean-wave-lodge/terrace.webp",
        "kind": "terrace",
        "alt": {
          "en": "Ocean Wave Lodge — terrace (demo illustration)",
          "fr": "Ocean Wave Lodge — terrace (illustration de démonstration)",
          "ar": "نزل موج المحيط — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/imsouane/ocean-wave-lodge/standard-room.webp",
        "kind": "standard-room",
        "alt": {
          "en": "Ocean Wave Lodge — standard room (demo illustration)",
          "fr": "Ocean Wave Lodge — standard room (illustration de démonstration)",
          "ar": "نزل موج المحيط — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/imsouane/ocean-wave-lodge/suite.webp",
        "kind": "suite",
        "alt": {
          "en": "Ocean Wave Lodge — suite (demo illustration)",
          "fr": "Ocean Wave Lodge — suite (illustration de démonstration)",
          "ar": "نزل موج المحيط — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/imsouane/ocean-wave-lodge/family-room.webp",
        "kind": "family-room",
        "alt": {
          "en": "Ocean Wave Lodge — family room (demo illustration)",
          "fr": "Ocean Wave Lodge — family room (illustration de démonstration)",
          "ar": "نزل موج المحيط — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/imsouane/ocean-wave-lodge/bathroom.webp",
        "kind": "bathroom",
        "alt": {
          "en": "Ocean Wave Lodge — bathroom (demo illustration)",
          "fr": "Ocean Wave Lodge — bathroom (illustration de démonstration)",
          "ar": "نزل موج المحيط — صورة توضيحية للعرض"
        }
      }
    ]
  },
  {
    "id": 123,
    "slug": "dar-imsouane",
    "destinationId": 6,
    "name": {
      "en": "Dar Imsouane",
      "fr": "Dar Imsouane",
      "ar": "دار إمسوان"
    },
    "type": "guesthouse",
    "zone": {
      "en": "Port sector",
      "fr": "Secteur du port",
      "ar": "منطقة الميناء"
    },
    "shortDescription": {
      "en": "Demo establishment in Port sector, Imsouane.",
      "fr": "Établissement de démonstration — Secteur du port, Imsouane.",
      "ar": "مؤسسة تجريبية للعرض — منطقة الميناء، إمسوان."
    },
    "longDescription": {
      "en": "Dar Imsouane is a fictional demonstration property created to illustrate the guesthouse offer in Port sector, Imsouane. Descriptions, rates, availability and contact details are simulated for demonstration purposes and do not correspond to a real booking service.",
      "fr": "Dar Imsouane est un établissement fictif de démonstration créé pour illustrer l’offre guesthouse dans le secteur Secteur du port à Imsouane. Les descriptions, tarifs, disponibilités et coordonnées sont simulés et ne correspondent à aucun service de réservation réel.",
      "ar": "دار إمسوان مؤسسة خيالية للعرض أنشئت لتوضيح عرض guesthouse في منطقة منطقة الميناء بـإمسوان. الأوصاف والأسعار والتوفر وبيانات التواصل محاكاة للعرض فقط ولا تتوافق مع أي خدمة حجز حقيقية."
    },
    "address": "Port sector (demo area), Imsouane, Morocco",
    "lat": 30.839,
    "lon": -9.831,
    "phone": "+212 000 000 000 (test — non opérationnel)",
    "whatsapp": "+212 000 000 000",
    "email": "demo@explore-souss.invalid",
    "website": "",
    "priceFrom": 450,
    "stars": 3,
    "checkIn": "14:00",
    "checkOut": "12:00",
    "cancellationPolicy": {
      "en": "Demo policy: free cancellation up to 48 hours before arrival (simulated, not binding).",
      "fr": "Politique de démonstration : annulation gratuite jusqu’à 48 h avant l’arrivée (simulée, non contractuelle).",
      "ar": "سياسة تجريبية: إلغاء مجاني حتى 48 ساعة قبل الوصول (محاكاة غير ملزمة)."
    },
    "commissionRate": 12,
    "published": true,
    "real": false,
    "dataSource": "Fictional demonstration data — Explore Souss frontend mock",
    "photoNote": "Photographies d’illustration sous licence libre (Wikimedia Commons) — ne représentent pas un établissement réel.",
    "amenityIds": [
      1,
      4,
      6,
      10,
      12,
      14,
      15,
      21
    ],
    "images": [
      {
        "path": "/images/hotels/imsouane/dar-imsouane/cover.webp",
        "kind": "cover",
        "alt": {
          "en": "Dar Imsouane — cover (demo illustration)",
          "fr": "Dar Imsouane — cover (illustration de démonstration)",
          "ar": "دار إمسوان — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/imsouane/dar-imsouane/terrace.webp",
        "kind": "terrace",
        "alt": {
          "en": "Dar Imsouane — terrace (demo illustration)",
          "fr": "Dar Imsouane — terrace (illustration de démonstration)",
          "ar": "دار إمسوان — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/imsouane/dar-imsouane/standard-room.webp",
        "kind": "standard-room",
        "alt": {
          "en": "Dar Imsouane — standard room (demo illustration)",
          "fr": "Dar Imsouane — standard room (illustration de démonstration)",
          "ar": "دار إمسوان — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/imsouane/dar-imsouane/suite.webp",
        "kind": "suite",
        "alt": {
          "en": "Dar Imsouane — suite (demo illustration)",
          "fr": "Dar Imsouane — suite (illustration de démonstration)",
          "ar": "دار إمسوان — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/imsouane/dar-imsouane/family-room.webp",
        "kind": "family-room",
        "alt": {
          "en": "Dar Imsouane — family room (demo illustration)",
          "fr": "Dar Imsouane — family room (illustration de démonstration)",
          "ar": "دار إمسوان — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/imsouane/dar-imsouane/reception.webp",
        "kind": "reception",
        "alt": {
          "en": "Dar Imsouane — reception (demo illustration)",
          "fr": "Dar Imsouane — reception (illustration de démonstration)",
          "ar": "دار إمسوان — صورة توضيحية للعرض"
        }
      }
    ]
  },
  {
    "id": 124,
    "slug": "atlantic-sunset",
    "destinationId": 6,
    "name": {
      "en": "Atlantic Sunset",
      "fr": "Atlantic Sunset",
      "ar": "غروب الأطلسي"
    },
    "type": "boutique-hotel",
    "zone": {
      "en": "Panoramic Atlantic sector",
      "fr": "Secteur panoramique face à l’Atlantique",
      "ar": "منطقة بانورامية مطلة على الأطلسي"
    },
    "shortDescription": {
      "en": "Demo establishment in Panoramic Atlantic sector, Imsouane.",
      "fr": "Établissement de démonstration — Secteur panoramique face à l’Atlantique, Imsouane.",
      "ar": "مؤسسة تجريبية للعرض — منطقة بانورامية مطلة على الأطلسي، إمسوان."
    },
    "longDescription": {
      "en": "Atlantic Sunset is a fictional demonstration property created to illustrate the boutique-hotel offer in Panoramic Atlantic sector, Imsouane. Descriptions, rates, availability and contact details are simulated for demonstration purposes and do not correspond to a real booking service.",
      "fr": "Atlantic Sunset est un établissement fictif de démonstration créé pour illustrer l’offre boutique-hotel dans le secteur Secteur panoramique face à l’Atlantique à Imsouane. Les descriptions, tarifs, disponibilités et coordonnées sont simulés et ne correspondent à aucun service de réservation réel.",
      "ar": "غروب الأطلسي مؤسسة خيالية للعرض أنشئت لتوضيح عرض boutique-hotel في منطقة منطقة بانورامية مطلة على الأطلسي بـإمسوان. الأوصاف والأسعار والتوفر وبيانات التواصل محاكاة للعرض فقط ولا تتوافق مع أي خدمة حجز حقيقية."
    },
    "address": "Panoramic Atlantic sector (demo area), Imsouane, Morocco",
    "lat": 30.846,
    "lon": -9.822,
    "phone": "+212 000 000 000 (test — non opérationnel)",
    "whatsapp": "+212 000 000 000",
    "email": "demo@explore-souss.invalid",
    "website": "",
    "priceFrom": 950,
    "stars": 4,
    "checkIn": "14:00",
    "checkOut": "12:00",
    "cancellationPolicy": {
      "en": "Demo policy: free cancellation up to 48 hours before arrival (simulated, not binding).",
      "fr": "Politique de démonstration : annulation gratuite jusqu’à 48 h avant l’arrivée (simulée, non contractuelle).",
      "ar": "سياسة تجريبية: إلغاء مجاني حتى 48 ساعة قبل الوصول (محاكاة غير ملزمة)."
    },
    "commissionRate": 15,
    "published": true,
    "real": false,
    "dataSource": "Fictional demonstration data — Explore Souss frontend mock",
    "photoNote": "Photographies d’illustration sous licence libre (Wikimedia Commons) — ne représentent pas un établissement réel.",
    "amenityIds": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      10,
      11,
      12,
      14,
      15,
      16,
      17,
      18,
      19,
      21,
      24
    ],
    "images": [
      {
        "path": "/images/hotels/imsouane/atlantic-sunset/cover.webp",
        "kind": "cover",
        "alt": {
          "en": "Atlantic Sunset — cover (demo illustration)",
          "fr": "Atlantic Sunset — cover (illustration de démonstration)",
          "ar": "غروب الأطلسي — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/imsouane/atlantic-sunset/terrace.webp",
        "kind": "terrace",
        "alt": {
          "en": "Atlantic Sunset — terrace (demo illustration)",
          "fr": "Atlantic Sunset — terrace (illustration de démonstration)",
          "ar": "غروب الأطلسي — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/imsouane/atlantic-sunset/standard-room.webp",
        "kind": "standard-room",
        "alt": {
          "en": "Atlantic Sunset — standard room (demo illustration)",
          "fr": "Atlantic Sunset — standard room (illustration de démonstration)",
          "ar": "غروب الأطلسي — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/imsouane/atlantic-sunset/suite.webp",
        "kind": "suite",
        "alt": {
          "en": "Atlantic Sunset — suite (demo illustration)",
          "fr": "Atlantic Sunset — suite (illustration de démonstration)",
          "ar": "غروب الأطلسي — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/imsouane/atlantic-sunset/family-room.webp",
        "kind": "family-room",
        "alt": {
          "en": "Atlantic Sunset — family room (demo illustration)",
          "fr": "Atlantic Sunset — family room (illustration de démonstration)",
          "ar": "غروب الأطلسي — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/imsouane/atlantic-sunset/bathroom.webp",
        "kind": "bathroom",
        "alt": {
          "en": "Atlantic Sunset — bathroom (demo illustration)",
          "fr": "Atlantic Sunset — bathroom (illustration de démonstration)",
          "ar": "غروب الأطلسي — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/imsouane/atlantic-sunset/pool.webp",
        "kind": "pool",
        "alt": {
          "en": "Atlantic Sunset — pool (demo illustration)",
          "fr": "Atlantic Sunset — pool (illustration de démonstration)",
          "ar": "غروب الأطلسي — صورة توضيحية للعرض"
        }
      },
      {
        "path": "/images/hotels/imsouane/atlantic-sunset/restaurant.webp",
        "kind": "restaurant",
        "alt": {
          "en": "Atlantic Sunset — restaurant (demo illustration)",
          "fr": "Atlantic Sunset — restaurant (illustration de démonstration)",
          "ar": "غروب الأطلسي — صورة توضيحية للعرض"
        }
      }
    ]
  }
];

export const ROOMS: Room[] = [
  {
    "id": 1001,
    "hotelId": 101,
    "name": {
      "en": "Standard Double Room",
      "fr": "Chambre Double Standard",
      "ar": "غرفة مزدوجة عادية"
    },
    "type": "standard",
    "description": {
      "en": "Standard Double Room at Palais d'Argan — 24 m², up to 2 guests, 1 bed(s). Simulated demo room.",
      "fr": "Chambre Double Standard à Palais d'Argan — 24 m², jusqu’à 2 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة مزدوجة عادية في قصر الأركان — 24 متر مربع، حتى 2 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/agadir/palais-argan/standard-room.webp",
    "pricePerNight": 1200,
    "capacity": 2,
    "beds": 1,
    "bedType": {
      "en": "1 double bed",
      "fr": "1 lit double",
      "ar": "سرير مزدوج واحد"
    },
    "area": 24,
    "quantity": 4,
    "amenityIds": [
      1,
      4,
      14,
      15,
      17,
      18,
      16
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-03-10",
        "to": "2027-03-14"
      },
      {
        "from": "2027-09-04",
        "to": "2027-09-08"
      }
    ]
  },
  {
    "id": 1002,
    "hotelId": 101,
    "name": {
      "en": "Ocean / Panorama Suite",
      "fr": "Suite Océan / Panorama",
      "ar": "جناح بإطلالة"
    },
    "type": "suite",
    "description": {
      "en": "Ocean / Panorama Suite at Palais d'Argan — 38 m², up to 3 guests, 1 bed(s). Simulated demo room.",
      "fr": "Suite Océan / Panorama à Palais d'Argan — 38 m², jusqu’à 3 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "جناح بإطلالة في قصر الأركان — 38 متر مربع، حتى 3 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/agadir/palais-argan/suite.webp",
    "pricePerNight": 1860,
    "capacity": 3,
    "beds": 1,
    "bedType": {
      "en": "1 king bed + sofa bed",
      "fr": "1 lit king size + canapé-lit",
      "ar": "سرير كبير + أريكة"
    },
    "area": 38,
    "quantity": 2,
    "amenityIds": [
      1,
      4,
      14,
      15,
      17,
      18,
      16,
      18,
      16
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-04-02",
        "to": "2027-04-06"
      }
    ]
  },
  {
    "id": 1003,
    "hotelId": 101,
    "name": {
      "en": "Family Room",
      "fr": "Chambre Familiale",
      "ar": "غرفة عائلية"
    },
    "type": "family",
    "description": {
      "en": "Family Room at Palais d'Argan — 46 m², up to 4 guests, 2 bed(s). Simulated demo room.",
      "fr": "Chambre Familiale à Palais d'Argan — 46 m², jusqu’à 4 personnes, 2 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة عائلية في قصر الأركان — 46 متر مربع، حتى 4 أشخاص، 2 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/agadir/palais-argan/family-room.webp",
    "pricePerNight": 2280,
    "capacity": 4,
    "beds": 2,
    "bedType": {
      "en": "1 double bed + 2 single beds",
      "fr": "1 lit double + 2 lits simples",
      "ar": "سرير مزدوج + سريران"
    },
    "area": 46,
    "quantity": 2,
    "amenityIds": [
      1,
      4,
      14,
      15,
      17,
      18,
      16,
      24
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-05-15",
        "to": "2027-05-19"
      }
    ]
  },
  {
    "id": 1004,
    "hotelId": 102,
    "name": {
      "en": "Standard Double Room",
      "fr": "Chambre Double Standard",
      "ar": "غرفة مزدوجة عادية"
    },
    "type": "standard",
    "description": {
      "en": "Standard Double Room at Ocean Pearl Hotel — 24 m², up to 2 guests, 1 bed(s). Simulated demo room.",
      "fr": "Chambre Double Standard à Ocean Pearl Hotel — 24 m², jusqu’à 2 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة مزدوجة عادية في فندق لؤلؤة المحيط — 24 متر مربع، حتى 2 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/agadir/ocean-pearl/standard-room.webp",
    "pricePerNight": 850,
    "capacity": 2,
    "beds": 1,
    "bedType": {
      "en": "1 double bed",
      "fr": "1 lit double",
      "ar": "سرير مزدوج واحد"
    },
    "area": 24,
    "quantity": 4,
    "amenityIds": [
      1,
      4,
      14,
      15,
      17
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-06-01",
        "to": "2027-06-05"
      }
    ]
  },
  {
    "id": 1005,
    "hotelId": 102,
    "name": {
      "en": "Ocean / Panorama Suite",
      "fr": "Suite Océan / Panorama",
      "ar": "جناح بإطلالة"
    },
    "type": "suite",
    "description": {
      "en": "Ocean / Panorama Suite at Ocean Pearl Hotel — 38 m², up to 3 guests, 1 bed(s). Simulated demo room.",
      "fr": "Suite Océan / Panorama à Ocean Pearl Hotel — 38 m², jusqu’à 3 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "جناح بإطلالة في فندق لؤلؤة المحيط — 38 متر مربع، حتى 3 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/agadir/ocean-pearl/suite.webp",
    "pricePerNight": 1318,
    "capacity": 3,
    "beds": 1,
    "bedType": {
      "en": "1 king bed + sofa bed",
      "fr": "1 lit king size + canapé-lit",
      "ar": "سرير كبير + أريكة"
    },
    "area": 38,
    "quantity": 2,
    "amenityIds": [
      1,
      4,
      14,
      15,
      17,
      18,
      16
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-07-12",
        "to": "2027-07-17"
      }
    ]
  },
  {
    "id": 1006,
    "hotelId": 102,
    "name": {
      "en": "Family Room",
      "fr": "Chambre Familiale",
      "ar": "غرفة عائلية"
    },
    "type": "family",
    "description": {
      "en": "Family Room at Ocean Pearl Hotel — 46 m², up to 4 guests, 2 bed(s). Simulated demo room.",
      "fr": "Chambre Familiale à Ocean Pearl Hotel — 46 m², jusqu’à 4 personnes, 2 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة عائلية في فندق لؤلؤة المحيط — 46 متر مربع، حتى 4 أشخاص، 2 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/agadir/ocean-pearl/family-room.webp",
    "pricePerNight": 1615,
    "capacity": 4,
    "beds": 2,
    "bedType": {
      "en": "1 double bed + 2 single beds",
      "fr": "1 lit double + 2 lits simples",
      "ar": "سرير مزدوج + سريران"
    },
    "area": 46,
    "quantity": 2,
    "amenityIds": [
      1,
      4,
      14,
      15,
      17,
      24
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-08-20",
        "to": "2027-08-24"
      },
      {
        "from": "2027-09-04",
        "to": "2027-09-08"
      }
    ]
  },
  {
    "id": 1007,
    "hotelId": 103,
    "name": {
      "en": "Standard Double Room",
      "fr": "Chambre Double Standard",
      "ar": "غرفة مزدوجة عادية"
    },
    "type": "standard",
    "description": {
      "en": "Standard Double Room at Dar Souss — 24 m², up to 2 guests, 1 bed(s). Simulated demo room.",
      "fr": "Chambre Double Standard à Dar Souss — 24 m², jusqu’à 2 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة مزدوجة عادية في دار سوس — 24 متر مربع، حتى 2 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/agadir/dar-souss/standard-room.webp",
    "pricePerNight": 400,
    "capacity": 2,
    "beds": 1,
    "bedType": {
      "en": "1 double bed",
      "fr": "1 lit double",
      "ar": "سرير مزدوج واحد"
    },
    "area": 24,
    "quantity": 4,
    "amenityIds": [
      1,
      4,
      14,
      15
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-03-10",
        "to": "2027-03-14"
      }
    ]
  },
  {
    "id": 1008,
    "hotelId": 103,
    "name": {
      "en": "Ocean / Panorama Suite",
      "fr": "Suite Océan / Panorama",
      "ar": "جناح بإطلالة"
    },
    "type": "suite",
    "description": {
      "en": "Ocean / Panorama Suite at Dar Souss — 38 m², up to 3 guests, 1 bed(s). Simulated demo room.",
      "fr": "Suite Océan / Panorama à Dar Souss — 38 m², jusqu’à 3 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "جناح بإطلالة في دار سوس — 38 متر مربع، حتى 3 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/agadir/dar-souss/suite.webp",
    "pricePerNight": 620,
    "capacity": 3,
    "beds": 1,
    "bedType": {
      "en": "1 king bed + sofa bed",
      "fr": "1 lit king size + canapé-lit",
      "ar": "سرير كبير + أريكة"
    },
    "area": 38,
    "quantity": 2,
    "amenityIds": [
      1,
      4,
      14,
      15,
      18,
      16
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-04-02",
        "to": "2027-04-06"
      }
    ]
  },
  {
    "id": 1009,
    "hotelId": 103,
    "name": {
      "en": "Family Room",
      "fr": "Chambre Familiale",
      "ar": "غرفة عائلية"
    },
    "type": "family",
    "description": {
      "en": "Family Room at Dar Souss — 46 m², up to 4 guests, 2 bed(s). Simulated demo room.",
      "fr": "Chambre Familiale à Dar Souss — 46 m², jusqu’à 4 personnes, 2 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة عائلية في دار سوس — 46 متر مربع، حتى 4 أشخاص، 2 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/agadir/dar-souss/family-room.webp",
    "pricePerNight": 760,
    "capacity": 4,
    "beds": 2,
    "bedType": {
      "en": "1 double bed + 2 single beds",
      "fr": "1 lit double + 2 lits simples",
      "ar": "سرير مزدوج + سريران"
    },
    "area": 46,
    "quantity": 2,
    "amenityIds": [
      1,
      4,
      14,
      15,
      24
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-05-15",
        "to": "2027-05-19"
      }
    ]
  },
  {
    "id": 1010,
    "hotelId": 104,
    "name": {
      "en": "Standard Double Room",
      "fr": "Chambre Double Standard",
      "ar": "غرفة مزدوجة عادية"
    },
    "type": "standard",
    "description": {
      "en": "Standard Double Room at Agadir Atlantic Resort — 24 m², up to 2 guests, 1 bed(s). Simulated demo room.",
      "fr": "Chambre Double Standard à Agadir Atlantic Resort — 24 m², jusqu’à 2 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة مزدوجة عادية في منتجع أطلسي أكادير — 24 متر مربع، حتى 2 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/agadir/agadir-atlantic-resort/standard-room.webp",
    "pricePerNight": 1500,
    "capacity": 2,
    "beds": 1,
    "bedType": {
      "en": "1 double bed",
      "fr": "1 lit double",
      "ar": "سرير مزدوج واحد"
    },
    "area": 24,
    "quantity": 4,
    "amenityIds": [
      1,
      4,
      14,
      15,
      16,
      17,
      18
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-06-01",
        "to": "2027-06-05"
      }
    ]
  },
  {
    "id": 1011,
    "hotelId": 104,
    "name": {
      "en": "Ocean / Panorama Suite",
      "fr": "Suite Océan / Panorama",
      "ar": "جناح بإطلالة"
    },
    "type": "suite",
    "description": {
      "en": "Ocean / Panorama Suite at Agadir Atlantic Resort — 38 m², up to 3 guests, 1 bed(s). Simulated demo room.",
      "fr": "Suite Océan / Panorama à Agadir Atlantic Resort — 38 m², jusqu’à 3 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "جناح بإطلالة في منتجع أطلسي أكادير — 38 متر مربع، حتى 3 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/agadir/agadir-atlantic-resort/suite.webp",
    "pricePerNight": 2325,
    "capacity": 3,
    "beds": 1,
    "bedType": {
      "en": "1 king bed + sofa bed",
      "fr": "1 lit king size + canapé-lit",
      "ar": "سرير كبير + أريكة"
    },
    "area": 38,
    "quantity": 2,
    "amenityIds": [
      1,
      4,
      14,
      15,
      16,
      17,
      18,
      18,
      16
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-07-12",
        "to": "2027-07-17"
      },
      {
        "from": "2027-09-04",
        "to": "2027-09-08"
      }
    ]
  },
  {
    "id": 1012,
    "hotelId": 104,
    "name": {
      "en": "Family Room",
      "fr": "Chambre Familiale",
      "ar": "غرفة عائلية"
    },
    "type": "family",
    "description": {
      "en": "Family Room at Agadir Atlantic Resort — 46 m², up to 4 guests, 2 bed(s). Simulated demo room.",
      "fr": "Chambre Familiale à Agadir Atlantic Resort — 46 m², jusqu’à 4 personnes, 2 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة عائلية في منتجع أطلسي أكادير — 46 متر مربع، حتى 4 أشخاص، 2 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/agadir/agadir-atlantic-resort/family-room.webp",
    "pricePerNight": 2850,
    "capacity": 4,
    "beds": 2,
    "bedType": {
      "en": "1 double bed + 2 single beds",
      "fr": "1 lit double + 2 lits simples",
      "ar": "سرير مزدوج + سريران"
    },
    "area": 46,
    "quantity": 2,
    "amenityIds": [
      1,
      4,
      14,
      15,
      16,
      17,
      18,
      24
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-08-20",
        "to": "2027-08-24"
      }
    ]
  },
  {
    "id": 1013,
    "hotelId": 105,
    "name": {
      "en": "Standard King Room",
      "fr": "Chambre Standard King",
      "ar": "غرفة عادية كينغ"
    },
    "type": "standard",
    "description": {
      "en": "Standard King Room at Hyatt Place Taghazout Bay — 35 m², up to 3 guests, 1 bed(s). Room type verified from official Hyatt listing; price is a demo estimate.",
      "fr": "Chambre Standard King à Hyatt Place Taghazout Bay — 35 m², jusqu’à 3 personnes, 1 lit(s). Type de chambre vérifié sur le site officiel Hyatt ; tarif estimatif de démonstration.",
      "ar": "غرفة عادية كينغ في هايات بليس خليج تغازوت — 35 متر مربع، حتى 3 أشخاص، 1 سرير. نوع الغرفة موثّق من موقع هايات الرسمي؛ الثمن تقدير تجريبي."
    },
    "image": "/images/hotels/taghazout/hyatt-place-taghazout-bay/standard-room.webp",
    "pricePerNight": 1200,
    "capacity": 3,
    "beds": 1,
    "bedType": {
      "en": "1 king bed + sofa bed",
      "fr": "1 lit king size + canapé-lit",
      "ar": "سرير كبير + أريكة"
    },
    "area": 35,
    "quantity": 5,
    "amenityIds": [
      1,
      4,
      14,
      15,
      17,
      16,
      18
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-03-10",
        "to": "2027-03-14"
      }
    ]
  },
  {
    "id": 1014,
    "hotelId": 105,
    "name": {
      "en": "Ocean View Suite",
      "fr": "Suite Vue Océan",
      "ar": "جناح بإطلالة على المحيط"
    },
    "type": "suite",
    "description": {
      "en": "Ocean View Suite at Hyatt Place Taghazout Bay — 48 m², up to 3 guests, 1 bed(s). Room type verified from official Hyatt listing; price is a demo estimate.",
      "fr": "Suite Vue Océan à Hyatt Place Taghazout Bay — 48 m², jusqu’à 3 personnes, 1 lit(s). Type de chambre vérifié sur le site officiel Hyatt ; tarif estimatif de démonstration.",
      "ar": "جناح بإطلالة على المحيط في هايات بليس خليج تغازوت — 48 متر مربع، حتى 3 أشخاص، 1 سرير. نوع الغرفة موثّق من موقع هايات الرسمي؛ الثمن تقدير تجريبي."
    },
    "image": "/images/hotels/taghazout/hyatt-place-taghazout-bay/suite.webp",
    "pricePerNight": 1750,
    "capacity": 3,
    "beds": 1,
    "bedType": {
      "en": "1 king bed + sofa bed",
      "fr": "1 lit king size + canapé-lit",
      "ar": "سرير كبير + أريكة"
    },
    "area": 48,
    "quantity": 3,
    "amenityIds": [
      1,
      4,
      14,
      15,
      17,
      16,
      18
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-04-02",
        "to": "2027-04-06"
      }
    ]
  },
  {
    "id": 1015,
    "hotelId": 105,
    "name": {
      "en": "Family Room",
      "fr": "Chambre Familiale",
      "ar": "غرفة عائلية"
    },
    "type": "family",
    "description": {
      "en": "Family Room at Hyatt Place Taghazout Bay — 55 m², up to 4 guests, 2 bed(s). Room type verified from official Hyatt listing; price is a demo estimate.",
      "fr": "Chambre Familiale à Hyatt Place Taghazout Bay — 55 m², jusqu’à 4 personnes, 2 lit(s). Type de chambre vérifié sur le site officiel Hyatt ; tarif estimatif de démonstration.",
      "ar": "غرفة عائلية في هايات بليس خليج تغازوت — 55 متر مربع، حتى 4 أشخاص، 2 سرير. نوع الغرفة موثّق من موقع هايات الرسمي؛ الثمن تقدير تجريبي."
    },
    "image": "/images/hotels/taghazout/hyatt-place-taghazout-bay/family-room.webp",
    "pricePerNight": 2100,
    "capacity": 4,
    "beds": 2,
    "bedType": {
      "en": "1 king bed + 2 single beds",
      "fr": "1 lit king size + 2 lits simples",
      "ar": "سرير كبير + سريران"
    },
    "area": 55,
    "quantity": 2,
    "amenityIds": [
      1,
      4,
      14,
      15,
      17,
      18,
      24
    ],
    "status": "unavailable",
    "blockedRanges": [
      {
        "from": "2027-05-15",
        "to": "2027-05-19"
      }
    ]
  },
  {
    "id": 1016,
    "hotelId": 106,
    "name": {
      "en": "Standard Double Room",
      "fr": "Chambre Double Standard",
      "ar": "غرفة مزدوجة عادية"
    },
    "type": "standard",
    "description": {
      "en": "Standard Double Room at Hotel Dar Surf — 24 m², up to 2 guests, 1 bed(s). Simulated demo room.",
      "fr": "Chambre Double Standard à Hotel Dar Surf — 24 m², jusqu’à 2 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة مزدوجة عادية في فندق دار سيرف — 24 متر مربع، حتى 2 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/taghazout/hotel-dar-surf/standard-room.webp",
    "pricePerNight": 750,
    "capacity": 2,
    "beds": 1,
    "bedType": {
      "en": "1 double bed",
      "fr": "1 lit double",
      "ar": "سرير مزدوج واحد"
    },
    "area": 24,
    "quantity": 4,
    "amenityIds": [
      1,
      4,
      14,
      15
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-06-01",
        "to": "2027-06-05"
      },
      {
        "from": "2027-09-04",
        "to": "2027-09-08"
      }
    ]
  },
  {
    "id": 1017,
    "hotelId": 106,
    "name": {
      "en": "Ocean / Panorama Suite",
      "fr": "Suite Océan / Panorama",
      "ar": "جناح بإطلالة"
    },
    "type": "suite",
    "description": {
      "en": "Ocean / Panorama Suite at Hotel Dar Surf — 38 m², up to 3 guests, 1 bed(s). Simulated demo room.",
      "fr": "Suite Océan / Panorama à Hotel Dar Surf — 38 m², jusqu’à 3 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "جناح بإطلالة في فندق دار سيرف — 38 متر مربع، حتى 3 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/taghazout/hotel-dar-surf/suite.webp",
    "pricePerNight": 1162,
    "capacity": 3,
    "beds": 1,
    "bedType": {
      "en": "1 king bed + sofa bed",
      "fr": "1 lit king size + canapé-lit",
      "ar": "سرير كبير + أريكة"
    },
    "area": 38,
    "quantity": 2,
    "amenityIds": [
      1,
      4,
      14,
      15,
      18,
      16
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-07-12",
        "to": "2027-07-17"
      }
    ]
  },
  {
    "id": 1018,
    "hotelId": 106,
    "name": {
      "en": "Family Room",
      "fr": "Chambre Familiale",
      "ar": "غرفة عائلية"
    },
    "type": "family",
    "description": {
      "en": "Family Room at Hotel Dar Surf — 46 m², up to 4 guests, 2 bed(s). Simulated demo room.",
      "fr": "Chambre Familiale à Hotel Dar Surf — 46 m², jusqu’à 4 personnes, 2 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة عائلية في فندق دار سيرف — 46 متر مربع، حتى 4 أشخاص، 2 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/taghazout/hotel-dar-surf/family-room.webp",
    "pricePerNight": 1425,
    "capacity": 4,
    "beds": 2,
    "bedType": {
      "en": "1 double bed + 2 single beds",
      "fr": "1 lit double + 2 lits simples",
      "ar": "سرير مزدوج + سريران"
    },
    "area": 46,
    "quantity": 2,
    "amenityIds": [
      1,
      4,
      14,
      15,
      24
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-08-20",
        "to": "2027-08-24"
      }
    ]
  },
  {
    "id": 1019,
    "hotelId": 107,
    "name": {
      "en": "Surf Dormitory Bed",
      "fr": "Lit en Dortoir Surf",
      "ar": "سرير في مهجع السيرف"
    },
    "type": "dorm",
    "description": {
      "en": "Surf Dormitory Bed at Azur Surf Lodge — 14 m², up to 1 guests, 1 bed(s). Simulated demo room.",
      "fr": "Lit en Dortoir Surf à Azur Surf Lodge — 14 m², jusqu’à 1 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "سرير في مهجع السيرف في نزل أزور للسيرف — 14 متر مربع، حتى 1 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/taghazout/azur-surf-lodge/standard-room.webp",
    "pricePerNight": 350,
    "capacity": 1,
    "beds": 1,
    "bedType": {
      "en": "1 single bed",
      "fr": "1 lit simple",
      "ar": "سرير مفرد"
    },
    "area": 14,
    "quantity": 8,
    "amenityIds": [
      1,
      14
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-03-10",
        "to": "2027-03-14"
      }
    ]
  },
  {
    "id": 1020,
    "hotelId": 107,
    "name": {
      "en": "Surf Twin Room",
      "fr": "Chambre Surf Twin",
      "ar": "غرفة سيرف بتوين"
    },
    "type": "twin",
    "description": {
      "en": "Surf Twin Room at Azur Surf Lodge — 20 m², up to 2 guests, 2 bed(s). Simulated demo room.",
      "fr": "Chambre Surf Twin à Azur Surf Lodge — 20 m², jusqu’à 2 personnes, 2 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة سيرف بتوين في نزل أزور للسيرف — 20 متر مربع، حتى 2 أشخاص، 2 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/taghazout/azur-surf-lodge/suite.webp",
    "pricePerNight": 520,
    "capacity": 2,
    "beds": 2,
    "bedType": {
      "en": "2 single beds",
      "fr": "2 lits simples",
      "ar": "سريران مفردان"
    },
    "area": 20,
    "quantity": 4,
    "amenityIds": [
      1,
      4,
      14,
      18
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-04-02",
        "to": "2027-04-06"
      }
    ]
  },
  {
    "id": 1021,
    "hotelId": 107,
    "name": {
      "en": "Ocean Surf Suite",
      "fr": "Suite Surf Océan",
      "ar": "جناح السيرف المطل على البحر"
    },
    "type": "suite",
    "description": {
      "en": "Ocean Surf Suite at Azur Surf Lodge — 30 m², up to 3 guests, 1 bed(s). Simulated demo room.",
      "fr": "Suite Surf Océan à Azur Surf Lodge — 30 m², jusqu’à 3 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "جناح السيرف المطل على البحر في نزل أزور للسيرف — 30 متر مربع، حتى 3 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/taghazout/azur-surf-lodge/family-room.webp",
    "pricePerNight": 780,
    "capacity": 3,
    "beds": 1,
    "bedType": {
      "en": "1 double bed + 1 single bed",
      "fr": "1 lit double + 1 lit simple",
      "ar": "سرير مزدوج + مفرد"
    },
    "area": 30,
    "quantity": 2,
    "amenityIds": [
      1,
      4,
      14,
      18,
      21
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-05-15",
        "to": "2027-05-19"
      },
      {
        "from": "2027-09-04",
        "to": "2027-09-08"
      }
    ]
  },
  {
    "id": 1022,
    "hotelId": 108,
    "name": {
      "en": "Standard Double Room",
      "fr": "Chambre Double Standard",
      "ar": "غرفة مزدوجة عادية"
    },
    "type": "standard",
    "description": {
      "en": "Standard Double Room at Riad Tifawine Ocean — 24 m², up to 2 guests, 1 bed(s). Simulated demo room.",
      "fr": "Chambre Double Standard à Riad Tifawine Ocean — 24 m², jusqu’à 2 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة مزدوجة عادية في رياض تيفاوين المحيط — 24 متر مربع، حتى 2 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/taghazout/riad-tifawine-ocean/standard-room.webp",
    "pricePerNight": 550,
    "capacity": 2,
    "beds": 1,
    "bedType": {
      "en": "1 double bed",
      "fr": "1 lit double",
      "ar": "سرير مزدوج واحد"
    },
    "area": 24,
    "quantity": 4,
    "amenityIds": [
      1,
      4,
      14,
      15
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-06-01",
        "to": "2027-06-05"
      }
    ]
  },
  {
    "id": 1023,
    "hotelId": 108,
    "name": {
      "en": "Ocean / Panorama Suite",
      "fr": "Suite Océan / Panorama",
      "ar": "جناح بإطلالة"
    },
    "type": "suite",
    "description": {
      "en": "Ocean / Panorama Suite at Riad Tifawine Ocean — 38 m², up to 3 guests, 1 bed(s). Simulated demo room.",
      "fr": "Suite Océan / Panorama à Riad Tifawine Ocean — 38 m², jusqu’à 3 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "جناح بإطلالة في رياض تيفاوين المحيط — 38 متر مربع، حتى 3 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/taghazout/riad-tifawine-ocean/suite.webp",
    "pricePerNight": 852,
    "capacity": 3,
    "beds": 1,
    "bedType": {
      "en": "1 king bed + sofa bed",
      "fr": "1 lit king size + canapé-lit",
      "ar": "سرير كبير + أريكة"
    },
    "area": 38,
    "quantity": 2,
    "amenityIds": [
      1,
      4,
      14,
      15,
      18,
      16
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-07-12",
        "to": "2027-07-17"
      }
    ]
  },
  {
    "id": 1024,
    "hotelId": 108,
    "name": {
      "en": "Family Room",
      "fr": "Chambre Familiale",
      "ar": "غرفة عائلية"
    },
    "type": "family",
    "description": {
      "en": "Family Room at Riad Tifawine Ocean — 46 m², up to 4 guests, 2 bed(s). Simulated demo room.",
      "fr": "Chambre Familiale à Riad Tifawine Ocean — 46 m², jusqu’à 4 personnes, 2 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة عائلية في رياض تيفاوين المحيط — 46 متر مربع، حتى 4 أشخاص، 2 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/taghazout/riad-tifawine-ocean/family-room.webp",
    "pricePerNight": 1045,
    "capacity": 4,
    "beds": 2,
    "bedType": {
      "en": "1 double bed + 2 single beds",
      "fr": "1 lit double + 2 lits simples",
      "ar": "سرير مزدوج + سريران"
    },
    "area": 46,
    "quantity": 2,
    "amenityIds": [
      1,
      4,
      14,
      15,
      24
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-08-20",
        "to": "2027-08-24"
      }
    ]
  },
  {
    "id": 1025,
    "hotelId": 109,
    "name": {
      "en": "Standard Double Room",
      "fr": "Chambre Double Standard",
      "ar": "غرفة مزدوجة عادية"
    },
    "type": "standard",
    "description": {
      "en": "Standard Double Room at Riad Tifawine — 24 m², up to 2 guests, 1 bed(s). Simulated demo room.",
      "fr": "Chambre Double Standard à Riad Tifawine — 24 m², jusqu’à 2 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة مزدوجة عادية في رياض تيفاوين — 24 متر مربع، حتى 2 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/taroudant/riad-tifawine/standard-room.webp",
    "pricePerNight": 600,
    "capacity": 2,
    "beds": 1,
    "bedType": {
      "en": "1 double bed",
      "fr": "1 lit double",
      "ar": "سرير مزدوج واحد"
    },
    "area": 24,
    "quantity": 4,
    "amenityIds": [
      1,
      4,
      14,
      15
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-03-10",
        "to": "2027-03-14"
      }
    ]
  },
  {
    "id": 1026,
    "hotelId": 109,
    "name": {
      "en": "Ocean / Panorama Suite",
      "fr": "Suite Océan / Panorama",
      "ar": "جناح بإطلالة"
    },
    "type": "suite",
    "description": {
      "en": "Ocean / Panorama Suite at Riad Tifawine — 38 m², up to 3 guests, 1 bed(s). Simulated demo room.",
      "fr": "Suite Océan / Panorama à Riad Tifawine — 38 m², jusqu’à 3 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "جناح بإطلالة في رياض تيفاوين — 38 متر مربع، حتى 3 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/taroudant/riad-tifawine/suite.webp",
    "pricePerNight": 930,
    "capacity": 3,
    "beds": 1,
    "bedType": {
      "en": "1 king bed + sofa bed",
      "fr": "1 lit king size + canapé-lit",
      "ar": "سرير كبير + أريكة"
    },
    "area": 38,
    "quantity": 2,
    "amenityIds": [
      1,
      4,
      14,
      15,
      18,
      16
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-04-02",
        "to": "2027-04-06"
      },
      {
        "from": "2027-09-04",
        "to": "2027-09-08"
      }
    ]
  },
  {
    "id": 1027,
    "hotelId": 109,
    "name": {
      "en": "Family Room",
      "fr": "Chambre Familiale",
      "ar": "غرفة عائلية"
    },
    "type": "family",
    "description": {
      "en": "Family Room at Riad Tifawine — 46 m², up to 4 guests, 2 bed(s). Simulated demo room.",
      "fr": "Chambre Familiale à Riad Tifawine — 46 m², jusqu’à 4 personnes, 2 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة عائلية في رياض تيفاوين — 46 متر مربع، حتى 4 أشخاص، 2 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/taroudant/riad-tifawine/family-room.webp",
    "pricePerNight": 1140,
    "capacity": 4,
    "beds": 2,
    "bedType": {
      "en": "1 double bed + 2 single beds",
      "fr": "1 lit double + 2 lits simples",
      "ar": "سرير مزدوج + سريران"
    },
    "area": 46,
    "quantity": 2,
    "amenityIds": [
      1,
      4,
      14,
      15,
      24
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-05-15",
        "to": "2027-05-19"
      }
    ]
  },
  {
    "id": 1028,
    "hotelId": 110,
    "name": {
      "en": "Standard Double Room",
      "fr": "Chambre Double Standard",
      "ar": "غرفة مزدوجة عادية"
    },
    "type": "standard",
    "description": {
      "en": "Standard Double Room at Palais des Remparts — 24 m², up to 2 guests, 1 bed(s). Simulated demo room.",
      "fr": "Chambre Double Standard à Palais des Remparts — 24 m², jusqu’à 2 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة مزدوجة عادية في قصر الأسوار — 24 متر مربع، حتى 2 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/taroudant/palais-des-remparts/standard-room.webp",
    "pricePerNight": 950,
    "capacity": 2,
    "beds": 1,
    "bedType": {
      "en": "1 double bed",
      "fr": "1 lit double",
      "ar": "سرير مزدوج واحد"
    },
    "area": 24,
    "quantity": 4,
    "amenityIds": [
      1,
      4,
      14,
      15,
      17,
      16
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-06-01",
        "to": "2027-06-05"
      }
    ]
  },
  {
    "id": 1029,
    "hotelId": 110,
    "name": {
      "en": "Ocean / Panorama Suite",
      "fr": "Suite Océan / Panorama",
      "ar": "جناح بإطلالة"
    },
    "type": "suite",
    "description": {
      "en": "Ocean / Panorama Suite at Palais des Remparts — 38 m², up to 3 guests, 1 bed(s). Simulated demo room.",
      "fr": "Suite Océan / Panorama à Palais des Remparts — 38 m², jusqu’à 3 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "جناح بإطلالة في قصر الأسوار — 38 متر مربع، حتى 3 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/taroudant/palais-des-remparts/suite.webp",
    "pricePerNight": 1472,
    "capacity": 3,
    "beds": 1,
    "bedType": {
      "en": "1 king bed + sofa bed",
      "fr": "1 lit king size + canapé-lit",
      "ar": "سرير كبير + أريكة"
    },
    "area": 38,
    "quantity": 2,
    "amenityIds": [
      1,
      4,
      14,
      15,
      17,
      16,
      18,
      16
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-07-12",
        "to": "2027-07-17"
      }
    ]
  },
  {
    "id": 1030,
    "hotelId": 110,
    "name": {
      "en": "Family Room",
      "fr": "Chambre Familiale",
      "ar": "غرفة عائلية"
    },
    "type": "family",
    "description": {
      "en": "Family Room at Palais des Remparts — 46 m², up to 4 guests, 2 bed(s). Simulated demo room.",
      "fr": "Chambre Familiale à Palais des Remparts — 46 m², jusqu’à 4 personnes, 2 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة عائلية في قصر الأسوار — 46 متر مربع، حتى 4 أشخاص، 2 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/taroudant/palais-des-remparts/family-room.webp",
    "pricePerNight": 1805,
    "capacity": 4,
    "beds": 2,
    "bedType": {
      "en": "1 double bed + 2 single beds",
      "fr": "1 lit double + 2 lits simples",
      "ar": "سرير مزدوج + سريران"
    },
    "area": 46,
    "quantity": 2,
    "amenityIds": [
      1,
      4,
      14,
      15,
      17,
      16,
      24
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-08-20",
        "to": "2027-08-24"
      }
    ]
  },
  {
    "id": 1031,
    "hotelId": 111,
    "name": {
      "en": "Standard Double Room",
      "fr": "Chambre Double Standard",
      "ar": "غرفة مزدوجة عادية"
    },
    "type": "standard",
    "description": {
      "en": "Standard Double Room at Dar Zellige — 24 m², up to 2 guests, 1 bed(s). Simulated demo room.",
      "fr": "Chambre Double Standard à Dar Zellige — 24 m², jusqu’à 2 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة مزدوجة عادية في دار الزليج — 24 متر مربع، حتى 2 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/taroudant/dar-zellige/standard-room.webp",
    "pricePerNight": 400,
    "capacity": 2,
    "beds": 1,
    "bedType": {
      "en": "1 double bed",
      "fr": "1 lit double",
      "ar": "سرير مزدوج واحد"
    },
    "area": 24,
    "quantity": 4,
    "amenityIds": [
      1,
      4,
      14
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-03-10",
        "to": "2027-03-14"
      },
      {
        "from": "2027-09-04",
        "to": "2027-09-08"
      }
    ]
  },
  {
    "id": 1032,
    "hotelId": 111,
    "name": {
      "en": "Ocean / Panorama Suite",
      "fr": "Suite Océan / Panorama",
      "ar": "جناح بإطلالة"
    },
    "type": "suite",
    "description": {
      "en": "Ocean / Panorama Suite at Dar Zellige — 38 m², up to 3 guests, 1 bed(s). Simulated demo room.",
      "fr": "Suite Océan / Panorama à Dar Zellige — 38 m², jusqu’à 3 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "جناح بإطلالة في دار الزليج — 38 متر مربع، حتى 3 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/taroudant/dar-zellige/suite.webp",
    "pricePerNight": 620,
    "capacity": 3,
    "beds": 1,
    "bedType": {
      "en": "1 king bed + sofa bed",
      "fr": "1 lit king size + canapé-lit",
      "ar": "سرير كبير + أريكة"
    },
    "area": 38,
    "quantity": 2,
    "amenityIds": [
      1,
      4,
      14,
      18,
      16
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-04-02",
        "to": "2027-04-06"
      }
    ]
  },
  {
    "id": 1033,
    "hotelId": 111,
    "name": {
      "en": "Family Room",
      "fr": "Chambre Familiale",
      "ar": "غرفة عائلية"
    },
    "type": "family",
    "description": {
      "en": "Family Room at Dar Zellige — 46 m², up to 4 guests, 2 bed(s). Simulated demo room.",
      "fr": "Chambre Familiale à Dar Zellige — 46 m², jusqu’à 4 personnes, 2 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة عائلية في دار الزليج — 46 متر مربع، حتى 4 أشخاص، 2 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/taroudant/dar-zellige/family-room.webp",
    "pricePerNight": 760,
    "capacity": 4,
    "beds": 2,
    "bedType": {
      "en": "1 double bed + 2 single beds",
      "fr": "1 lit double + 2 lits simples",
      "ar": "سرير مزدوج + سريران"
    },
    "area": 46,
    "quantity": 2,
    "amenityIds": [
      1,
      4,
      14,
      24
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-05-15",
        "to": "2027-05-19"
      }
    ]
  },
  {
    "id": 1034,
    "hotelId": 112,
    "name": {
      "en": "Standard Double Room",
      "fr": "Chambre Double Standard",
      "ar": "غرفة مزدوجة عادية"
    },
    "type": "standard",
    "description": {
      "en": "Standard Double Room at Jardin d'Argan — 24 m², up to 2 guests, 1 bed(s). Simulated demo room.",
      "fr": "Chambre Double Standard à Jardin d’Argan — 24 m², jusqu’à 2 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة مزدوجة عادية في حديقة الأركان — 24 متر مربع، حتى 2 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/taroudant/jardin-d-argan/standard-room.webp",
    "pricePerNight": 700,
    "capacity": 2,
    "beds": 1,
    "bedType": {
      "en": "1 double bed",
      "fr": "1 lit double",
      "ar": "سرير مزدوج واحد"
    },
    "area": 24,
    "quantity": 4,
    "amenityIds": [
      1,
      4,
      14,
      15,
      18
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-06-01",
        "to": "2027-06-05"
      }
    ]
  },
  {
    "id": 1035,
    "hotelId": 112,
    "name": {
      "en": "Ocean / Panorama Suite",
      "fr": "Suite Océan / Panorama",
      "ar": "جناح بإطلالة"
    },
    "type": "suite",
    "description": {
      "en": "Ocean / Panorama Suite at Jardin d'Argan — 38 m², up to 3 guests, 1 bed(s). Simulated demo room.",
      "fr": "Suite Océan / Panorama à Jardin d’Argan — 38 m², jusqu’à 3 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "جناح بإطلالة في حديقة الأركان — 38 متر مربع، حتى 3 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/taroudant/jardin-d-argan/suite.webp",
    "pricePerNight": 1085,
    "capacity": 3,
    "beds": 1,
    "bedType": {
      "en": "1 king bed + sofa bed",
      "fr": "1 lit king size + canapé-lit",
      "ar": "سرير كبير + أريكة"
    },
    "area": 38,
    "quantity": 2,
    "amenityIds": [
      1,
      4,
      14,
      15,
      18,
      18,
      16
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-07-12",
        "to": "2027-07-17"
      }
    ]
  },
  {
    "id": 1036,
    "hotelId": 112,
    "name": {
      "en": "Family Room",
      "fr": "Chambre Familiale",
      "ar": "غرفة عائلية"
    },
    "type": "family",
    "description": {
      "en": "Family Room at Jardin d'Argan — 46 m², up to 4 guests, 2 bed(s). Simulated demo room.",
      "fr": "Chambre Familiale à Jardin d’Argan — 46 m², jusqu’à 4 personnes, 2 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة عائلية في حديقة الأركان — 46 متر مربع، حتى 4 أشخاص، 2 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/taroudant/jardin-d-argan/family-room.webp",
    "pricePerNight": 1330,
    "capacity": 4,
    "beds": 2,
    "bedType": {
      "en": "1 double bed + 2 single beds",
      "fr": "1 lit double + 2 lits simples",
      "ar": "سرير مزدوج + سريران"
    },
    "area": 46,
    "quantity": 2,
    "amenityIds": [
      1,
      4,
      14,
      15,
      18,
      24
    ],
    "status": "unavailable",
    "blockedRanges": [
      {
        "from": "2027-08-20",
        "to": "2027-08-24"
      },
      {
        "from": "2027-09-04",
        "to": "2027-09-08"
      }
    ]
  },
  {
    "id": 1037,
    "hotelId": 113,
    "name": {
      "en": "Standard Double Room",
      "fr": "Chambre Double Standard",
      "ar": "غرفة مزدوجة عادية"
    },
    "type": "standard",
    "description": {
      "en": "Standard Double Room at Dar Tiziri — 24 m², up to 2 guests, 1 bed(s). Simulated demo room.",
      "fr": "Chambre Double Standard à Dar Tiziri — 24 m², jusqu’à 2 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة مزدوجة عادية في دار تيزيري — 24 متر مربع، حتى 2 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/tiznit/dar-tiziri/standard-room.webp",
    "pricePerNight": 350,
    "capacity": 2,
    "beds": 1,
    "bedType": {
      "en": "1 double bed",
      "fr": "1 lit double",
      "ar": "سرير مزدوج واحد"
    },
    "area": 24,
    "quantity": 4,
    "amenityIds": [
      1,
      4,
      14
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-03-10",
        "to": "2027-03-14"
      }
    ]
  },
  {
    "id": 1038,
    "hotelId": 113,
    "name": {
      "en": "Ocean / Panorama Suite",
      "fr": "Suite Océan / Panorama",
      "ar": "جناح بإطلالة"
    },
    "type": "suite",
    "description": {
      "en": "Ocean / Panorama Suite at Dar Tiziri — 38 m², up to 3 guests, 1 bed(s). Simulated demo room.",
      "fr": "Suite Océan / Panorama à Dar Tiziri — 38 m², jusqu’à 3 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "جناح بإطلالة في دار تيزيري — 38 متر مربع، حتى 3 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/tiznit/dar-tiziri/suite.webp",
    "pricePerNight": 542,
    "capacity": 3,
    "beds": 1,
    "bedType": {
      "en": "1 king bed + sofa bed",
      "fr": "1 lit king size + canapé-lit",
      "ar": "سرير كبير + أريكة"
    },
    "area": 38,
    "quantity": 2,
    "amenityIds": [
      1,
      4,
      14,
      18,
      16
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-04-02",
        "to": "2027-04-06"
      }
    ]
  },
  {
    "id": 1039,
    "hotelId": 113,
    "name": {
      "en": "Family Room",
      "fr": "Chambre Familiale",
      "ar": "غرفة عائلية"
    },
    "type": "family",
    "description": {
      "en": "Family Room at Dar Tiziri — 46 m², up to 4 guests, 2 bed(s). Simulated demo room.",
      "fr": "Chambre Familiale à Dar Tiziri — 46 m², jusqu’à 4 personnes, 2 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة عائلية في دار تيزيري — 46 متر مربع، حتى 4 أشخاص، 2 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/tiznit/dar-tiziri/family-room.webp",
    "pricePerNight": 665,
    "capacity": 4,
    "beds": 2,
    "bedType": {
      "en": "1 double bed + 2 single beds",
      "fr": "1 lit double + 2 lits simples",
      "ar": "سرير مزدوج + سريران"
    },
    "area": 46,
    "quantity": 2,
    "amenityIds": [
      1,
      4,
      14,
      24
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-05-15",
        "to": "2027-05-19"
      }
    ]
  },
  {
    "id": 1040,
    "hotelId": 114,
    "name": {
      "en": "Standard Double Room",
      "fr": "Chambre Double Standard",
      "ar": "غرفة مزدوجة عادية"
    },
    "type": "standard",
    "description": {
      "en": "Standard Double Room at Riad Bab Tiznit — 24 m², up to 2 guests, 1 bed(s). Simulated demo room.",
      "fr": "Chambre Double Standard à Riad Bab Tiznit — 24 m², jusqu’à 2 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة مزدوجة عادية في رياض باب تيزنيت — 24 متر مربع، حتى 2 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/tiznit/riad-bab-tiznit/standard-room.webp",
    "pricePerNight": 500,
    "capacity": 2,
    "beds": 1,
    "bedType": {
      "en": "1 double bed",
      "fr": "1 lit double",
      "ar": "سرير مزدوج واحد"
    },
    "area": 24,
    "quantity": 4,
    "amenityIds": [
      1,
      4,
      14,
      15
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-06-01",
        "to": "2027-06-05"
      }
    ]
  },
  {
    "id": 1041,
    "hotelId": 114,
    "name": {
      "en": "Ocean / Panorama Suite",
      "fr": "Suite Océan / Panorama",
      "ar": "جناح بإطلالة"
    },
    "type": "suite",
    "description": {
      "en": "Ocean / Panorama Suite at Riad Bab Tiznit — 38 m², up to 3 guests, 1 bed(s). Simulated demo room.",
      "fr": "Suite Océan / Panorama à Riad Bab Tiznit — 38 m², jusqu’à 3 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "جناح بإطلالة في رياض باب تيزنيت — 38 متر مربع، حتى 3 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/tiznit/riad-bab-tiznit/suite.webp",
    "pricePerNight": 775,
    "capacity": 3,
    "beds": 1,
    "bedType": {
      "en": "1 king bed + sofa bed",
      "fr": "1 lit king size + canapé-lit",
      "ar": "سرير كبير + أريكة"
    },
    "area": 38,
    "quantity": 2,
    "amenityIds": [
      1,
      4,
      14,
      15,
      18,
      16
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-07-12",
        "to": "2027-07-17"
      },
      {
        "from": "2027-09-04",
        "to": "2027-09-08"
      }
    ]
  },
  {
    "id": 1042,
    "hotelId": 114,
    "name": {
      "en": "Family Room",
      "fr": "Chambre Familiale",
      "ar": "غرفة عائلية"
    },
    "type": "family",
    "description": {
      "en": "Family Room at Riad Bab Tiznit — 46 m², up to 4 guests, 2 bed(s). Simulated demo room.",
      "fr": "Chambre Familiale à Riad Bab Tiznit — 46 m², jusqu’à 4 personnes, 2 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة عائلية في رياض باب تيزنيت — 46 متر مربع، حتى 4 أشخاص، 2 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/tiznit/riad-bab-tiznit/family-room.webp",
    "pricePerNight": 950,
    "capacity": 4,
    "beds": 2,
    "bedType": {
      "en": "1 double bed + 2 single beds",
      "fr": "1 lit double + 2 lits simples",
      "ar": "سرير مزدوج + سريران"
    },
    "area": 46,
    "quantity": 2,
    "amenityIds": [
      1,
      4,
      14,
      15,
      24
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-08-20",
        "to": "2027-08-24"
      }
    ]
  },
  {
    "id": 1043,
    "hotelId": 115,
    "name": {
      "en": "Standard Double Room",
      "fr": "Chambre Double Standard",
      "ar": "غرفة مزدوجة عادية"
    },
    "type": "standard",
    "description": {
      "en": "Standard Double Room at Silver Palace — 24 m², up to 2 guests, 1 bed(s). Simulated demo room.",
      "fr": "Chambre Double Standard à Silver Palace — 24 m², jusqu’à 2 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة مزدوجة عادية في قصر الفضة — 24 متر مربع، حتى 2 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/tiznit/silver-palace/standard-room.webp",
    "pricePerNight": 750,
    "capacity": 2,
    "beds": 1,
    "bedType": {
      "en": "1 double bed",
      "fr": "1 lit double",
      "ar": "سرير مزدوج واحد"
    },
    "area": 24,
    "quantity": 4,
    "amenityIds": [
      1,
      4,
      14,
      15,
      17,
      16
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-03-10",
        "to": "2027-03-14"
      }
    ]
  },
  {
    "id": 1044,
    "hotelId": 115,
    "name": {
      "en": "Ocean / Panorama Suite",
      "fr": "Suite Océan / Panorama",
      "ar": "جناح بإطلالة"
    },
    "type": "suite",
    "description": {
      "en": "Ocean / Panorama Suite at Silver Palace — 38 m², up to 3 guests, 1 bed(s). Simulated demo room.",
      "fr": "Suite Océan / Panorama à Silver Palace — 38 m², jusqu’à 3 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "جناح بإطلالة في قصر الفضة — 38 متر مربع، حتى 3 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/tiznit/silver-palace/suite.webp",
    "pricePerNight": 1162,
    "capacity": 3,
    "beds": 1,
    "bedType": {
      "en": "1 king bed + sofa bed",
      "fr": "1 lit king size + canapé-lit",
      "ar": "سرير كبير + أريكة"
    },
    "area": 38,
    "quantity": 2,
    "amenityIds": [
      1,
      4,
      14,
      15,
      17,
      16,
      18,
      16
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-04-02",
        "to": "2027-04-06"
      }
    ]
  },
  {
    "id": 1045,
    "hotelId": 115,
    "name": {
      "en": "Family Room",
      "fr": "Chambre Familiale",
      "ar": "غرفة عائلية"
    },
    "type": "family",
    "description": {
      "en": "Family Room at Silver Palace — 46 m², up to 4 guests, 2 bed(s). Simulated demo room.",
      "fr": "Chambre Familiale à Silver Palace — 46 m², jusqu’à 4 personnes, 2 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة عائلية في قصر الفضة — 46 متر مربع، حتى 4 أشخاص، 2 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/tiznit/silver-palace/family-room.webp",
    "pricePerNight": 1425,
    "capacity": 4,
    "beds": 2,
    "bedType": {
      "en": "1 double bed + 2 single beds",
      "fr": "1 lit double + 2 lits simples",
      "ar": "سرير مزدوج + سريران"
    },
    "area": 46,
    "quantity": 2,
    "amenityIds": [
      1,
      4,
      14,
      15,
      17,
      16,
      24
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-05-15",
        "to": "2027-05-19"
      }
    ]
  },
  {
    "id": 1046,
    "hotelId": 116,
    "name": {
      "en": "Standard Double Room",
      "fr": "Chambre Double Standard",
      "ar": "غرفة مزدوجة عادية"
    },
    "type": "standard",
    "description": {
      "en": "Standard Double Room at Maison Aglou — 24 m², up to 2 guests, 1 bed(s). Simulated demo room.",
      "fr": "Chambre Double Standard à Maison Aglou — 24 m², jusqu’à 2 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة مزدوجة عادية في دار أكلو — 24 متر مربع، حتى 2 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/tiznit/maison-aglou/standard-room.webp",
    "pricePerNight": 450,
    "capacity": 2,
    "beds": 1,
    "bedType": {
      "en": "1 double bed",
      "fr": "1 lit double",
      "ar": "سرير مزدوج واحد"
    },
    "area": 24,
    "quantity": 4,
    "amenityIds": [
      1,
      4,
      14,
      18
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-06-01",
        "to": "2027-06-05"
      },
      {
        "from": "2027-09-04",
        "to": "2027-09-08"
      }
    ]
  },
  {
    "id": 1047,
    "hotelId": 116,
    "name": {
      "en": "Ocean / Panorama Suite",
      "fr": "Suite Océan / Panorama",
      "ar": "جناح بإطلالة"
    },
    "type": "suite",
    "description": {
      "en": "Ocean / Panorama Suite at Maison Aglou — 38 m², up to 3 guests, 1 bed(s). Simulated demo room.",
      "fr": "Suite Océan / Panorama à Maison Aglou — 38 m², jusqu’à 3 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "جناح بإطلالة في دار أكلو — 38 متر مربع، حتى 3 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/tiznit/maison-aglou/suite.webp",
    "pricePerNight": 698,
    "capacity": 3,
    "beds": 1,
    "bedType": {
      "en": "1 king bed + sofa bed",
      "fr": "1 lit king size + canapé-lit",
      "ar": "سرير كبير + أريكة"
    },
    "area": 38,
    "quantity": 2,
    "amenityIds": [
      1,
      4,
      14,
      18,
      18,
      16
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-07-12",
        "to": "2027-07-17"
      }
    ]
  },
  {
    "id": 1048,
    "hotelId": 116,
    "name": {
      "en": "Family Room",
      "fr": "Chambre Familiale",
      "ar": "غرفة عائلية"
    },
    "type": "family",
    "description": {
      "en": "Family Room at Maison Aglou — 46 m², up to 4 guests, 2 bed(s). Simulated demo room.",
      "fr": "Chambre Familiale à Maison Aglou — 46 m², jusqu’à 4 personnes, 2 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة عائلية في دار أكلو — 46 متر مربع، حتى 4 أشخاص، 2 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/tiznit/maison-aglou/family-room.webp",
    "pricePerNight": 855,
    "capacity": 4,
    "beds": 2,
    "bedType": {
      "en": "1 double bed + 2 single beds",
      "fr": "1 lit double + 2 lits simples",
      "ar": "سرير مزدوج + سريران"
    },
    "area": 46,
    "quantity": 2,
    "amenityIds": [
      1,
      4,
      14,
      18,
      24
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-08-20",
        "to": "2027-08-24"
      }
    ]
  },
  {
    "id": 1049,
    "hotelId": 117,
    "name": {
      "en": "Standard Double Room",
      "fr": "Chambre Double Standard",
      "ar": "غرفة مزدوجة عادية"
    },
    "type": "standard",
    "description": {
      "en": "Standard Double Room at Rochers Roses Lodge — 24 m², up to 2 guests, 1 bed(s). Simulated demo room.",
      "fr": "Chambre Double Standard à Rochers Roses Lodge — 24 m², jusqu’à 2 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة مزدوجة عادية في نزل الصخور الوردية — 24 متر مربع، حتى 2 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/tafraout/rochers-roses-lodge/standard-room.webp",
    "pricePerNight": 650,
    "capacity": 2,
    "beds": 1,
    "bedType": {
      "en": "1 double bed",
      "fr": "1 lit double",
      "ar": "سرير مزدوج واحد"
    },
    "area": 24,
    "quantity": 4,
    "amenityIds": [
      1,
      14,
      18
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-03-10",
        "to": "2027-03-14"
      }
    ]
  },
  {
    "id": 1050,
    "hotelId": 117,
    "name": {
      "en": "Ocean / Panorama Suite",
      "fr": "Suite Océan / Panorama",
      "ar": "جناح بإطلالة"
    },
    "type": "suite",
    "description": {
      "en": "Ocean / Panorama Suite at Rochers Roses Lodge — 38 m², up to 3 guests, 1 bed(s). Simulated demo room.",
      "fr": "Suite Océan / Panorama à Rochers Roses Lodge — 38 m², jusqu’à 3 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "جناح بإطلالة في نزل الصخور الوردية — 38 متر مربع، حتى 3 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/tafraout/rochers-roses-lodge/suite.webp",
    "pricePerNight": 1008,
    "capacity": 3,
    "beds": 1,
    "bedType": {
      "en": "1 king bed + sofa bed",
      "fr": "1 lit king size + canapé-lit",
      "ar": "سرير كبير + أريكة"
    },
    "area": 38,
    "quantity": 2,
    "amenityIds": [
      1,
      14,
      18,
      18,
      16
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-04-02",
        "to": "2027-04-06"
      }
    ]
  },
  {
    "id": 1051,
    "hotelId": 117,
    "name": {
      "en": "Family Room",
      "fr": "Chambre Familiale",
      "ar": "غرفة عائلية"
    },
    "type": "family",
    "description": {
      "en": "Family Room at Rochers Roses Lodge — 46 m², up to 4 guests, 2 bed(s). Simulated demo room.",
      "fr": "Chambre Familiale à Rochers Roses Lodge — 46 m², jusqu’à 4 personnes, 2 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة عائلية في نزل الصخور الوردية — 46 متر مربع، حتى 4 أشخاص، 2 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/tafraout/rochers-roses-lodge/family-room.webp",
    "pricePerNight": 1235,
    "capacity": 4,
    "beds": 2,
    "bedType": {
      "en": "1 double bed + 2 single beds",
      "fr": "1 lit double + 2 lits simples",
      "ar": "سرير مزدوج + سريران"
    },
    "area": 46,
    "quantity": 2,
    "amenityIds": [
      1,
      14,
      18,
      24
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-05-15",
        "to": "2027-05-19"
      },
      {
        "from": "2027-09-04",
        "to": "2027-09-08"
      }
    ]
  },
  {
    "id": 1052,
    "hotelId": 118,
    "name": {
      "en": "Standard Double Room",
      "fr": "Chambre Double Standard",
      "ar": "غرفة مزدوجة عادية"
    },
    "type": "standard",
    "description": {
      "en": "Standard Double Room at Dar Ameln — 24 m², up to 2 guests, 1 bed(s). Simulated demo room.",
      "fr": "Chambre Double Standard à Dar Ameln — 24 m², jusqu’à 2 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة مزدوجة عادية في دار أملن — 24 متر مربع، حتى 2 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/tafraout/dar-ameln/standard-room.webp",
    "pricePerNight": 400,
    "capacity": 2,
    "beds": 1,
    "bedType": {
      "en": "1 double bed",
      "fr": "1 lit double",
      "ar": "سرير مزدوج واحد"
    },
    "area": 24,
    "quantity": 4,
    "amenityIds": [
      1,
      4,
      14
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-06-01",
        "to": "2027-06-05"
      }
    ]
  },
  {
    "id": 1053,
    "hotelId": 118,
    "name": {
      "en": "Ocean / Panorama Suite",
      "fr": "Suite Océan / Panorama",
      "ar": "جناح بإطلالة"
    },
    "type": "suite",
    "description": {
      "en": "Ocean / Panorama Suite at Dar Ameln — 38 m², up to 3 guests, 1 bed(s). Simulated demo room.",
      "fr": "Suite Océan / Panorama à Dar Ameln — 38 m², jusqu’à 3 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "جناح بإطلالة في دار أملن — 38 متر مربع، حتى 3 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/tafraout/dar-ameln/suite.webp",
    "pricePerNight": 620,
    "capacity": 3,
    "beds": 1,
    "bedType": {
      "en": "1 king bed + sofa bed",
      "fr": "1 lit king size + canapé-lit",
      "ar": "سرير كبير + أريكة"
    },
    "area": 38,
    "quantity": 2,
    "amenityIds": [
      1,
      4,
      14,
      18,
      16
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-07-12",
        "to": "2027-07-17"
      }
    ]
  },
  {
    "id": 1054,
    "hotelId": 118,
    "name": {
      "en": "Family Room",
      "fr": "Chambre Familiale",
      "ar": "غرفة عائلية"
    },
    "type": "family",
    "description": {
      "en": "Family Room at Dar Ameln — 46 m², up to 4 guests, 2 bed(s). Simulated demo room.",
      "fr": "Chambre Familiale à Dar Ameln — 46 m², jusqu’à 4 personnes, 2 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة عائلية في دار أملن — 46 متر مربع، حتى 4 أشخاص، 2 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/tafraout/dar-ameln/family-room.webp",
    "pricePerNight": 760,
    "capacity": 4,
    "beds": 2,
    "bedType": {
      "en": "1 double bed + 2 single beds",
      "fr": "1 lit double + 2 lits simples",
      "ar": "سرير مزدوج + سريران"
    },
    "area": 46,
    "quantity": 2,
    "amenityIds": [
      1,
      4,
      14,
      24
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-08-20",
        "to": "2027-08-24"
      }
    ]
  },
  {
    "id": 1055,
    "hotelId": 119,
    "name": {
      "en": "Standard Double Room",
      "fr": "Chambre Double Standard",
      "ar": "غرفة مزدوجة عادية"
    },
    "type": "standard",
    "description": {
      "en": "Standard Double Room at Atlas Panorama — 24 m², up to 2 guests, 1 bed(s). Simulated demo room.",
      "fr": "Chambre Double Standard à Atlas Panorama — 24 m², jusqu’à 2 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة مزدوجة عادية في أطلس بانوراما — 24 متر مربع، حتى 2 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/tafraout/atlas-panorama/standard-room.webp",
    "pricePerNight": 800,
    "capacity": 2,
    "beds": 1,
    "bedType": {
      "en": "1 double bed",
      "fr": "1 lit double",
      "ar": "سرير مزدوج واحد"
    },
    "area": 24,
    "quantity": 4,
    "amenityIds": [
      1,
      4,
      14,
      15,
      18
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-03-10",
        "to": "2027-03-14"
      }
    ]
  },
  {
    "id": 1056,
    "hotelId": 119,
    "name": {
      "en": "Ocean / Panorama Suite",
      "fr": "Suite Océan / Panorama",
      "ar": "جناح بإطلالة"
    },
    "type": "suite",
    "description": {
      "en": "Ocean / Panorama Suite at Atlas Panorama — 38 m², up to 3 guests, 1 bed(s). Simulated demo room.",
      "fr": "Suite Océan / Panorama à Atlas Panorama — 38 m², jusqu’à 3 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "جناح بإطلالة في أطلس بانوراما — 38 متر مربع، حتى 3 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/tafraout/atlas-panorama/suite.webp",
    "pricePerNight": 1240,
    "capacity": 3,
    "beds": 1,
    "bedType": {
      "en": "1 king bed + sofa bed",
      "fr": "1 lit king size + canapé-lit",
      "ar": "سرير كبير + أريكة"
    },
    "area": 38,
    "quantity": 2,
    "amenityIds": [
      1,
      4,
      14,
      15,
      18,
      18,
      16
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-04-02",
        "to": "2027-04-06"
      },
      {
        "from": "2027-09-04",
        "to": "2027-09-08"
      }
    ]
  },
  {
    "id": 1057,
    "hotelId": 119,
    "name": {
      "en": "Family Room",
      "fr": "Chambre Familiale",
      "ar": "غرفة عائلية"
    },
    "type": "family",
    "description": {
      "en": "Family Room at Atlas Panorama — 46 m², up to 4 guests, 2 bed(s). Simulated demo room.",
      "fr": "Chambre Familiale à Atlas Panorama — 46 m², jusqu’à 4 personnes, 2 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة عائلية في أطلس بانوراما — 46 متر مربع، حتى 4 أشخاص، 2 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/tafraout/atlas-panorama/family-room.webp",
    "pricePerNight": 1520,
    "capacity": 4,
    "beds": 2,
    "bedType": {
      "en": "1 double bed + 2 single beds",
      "fr": "1 lit double + 2 lits simples",
      "ar": "سرير مزدوج + سريران"
    },
    "area": 46,
    "quantity": 2,
    "amenityIds": [
      1,
      4,
      14,
      15,
      18,
      24
    ],
    "status": "unavailable",
    "blockedRanges": [
      {
        "from": "2027-05-15",
        "to": "2027-05-19"
      }
    ]
  },
  {
    "id": 1058,
    "hotelId": 120,
    "name": {
      "en": "Standard Double Room",
      "fr": "Chambre Double Standard",
      "ar": "غرفة مزدوجة عادية"
    },
    "type": "standard",
    "description": {
      "en": "Standard Double Room at Kasbah des Amandiers — 24 m², up to 2 guests, 1 bed(s). Simulated demo room.",
      "fr": "Chambre Double Standard à Kasbah des Amandiers — 24 m², jusqu’à 2 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة مزدوجة عادية في قصبة اللوز — 24 متر مربع، حتى 2 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/tafraout/kasbah-des-amandiers/standard-room.webp",
    "pricePerNight": 550,
    "capacity": 2,
    "beds": 1,
    "bedType": {
      "en": "1 double bed",
      "fr": "1 lit double",
      "ar": "سرير مزدوج واحد"
    },
    "area": 24,
    "quantity": 4,
    "amenityIds": [
      1,
      4,
      14,
      18
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-06-01",
        "to": "2027-06-05"
      }
    ]
  },
  {
    "id": 1059,
    "hotelId": 120,
    "name": {
      "en": "Ocean / Panorama Suite",
      "fr": "Suite Océan / Panorama",
      "ar": "جناح بإطلالة"
    },
    "type": "suite",
    "description": {
      "en": "Ocean / Panorama Suite at Kasbah des Amandiers — 38 m², up to 3 guests, 1 bed(s). Simulated demo room.",
      "fr": "Suite Océan / Panorama à Kasbah des Amandiers — 38 m², jusqu’à 3 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "جناح بإطلالة في قصبة اللوز — 38 متر مربع، حتى 3 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/tafraout/kasbah-des-amandiers/suite.webp",
    "pricePerNight": 852,
    "capacity": 3,
    "beds": 1,
    "bedType": {
      "en": "1 king bed + sofa bed",
      "fr": "1 lit king size + canapé-lit",
      "ar": "سرير كبير + أريكة"
    },
    "area": 38,
    "quantity": 2,
    "amenityIds": [
      1,
      4,
      14,
      18,
      18,
      16
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-07-12",
        "to": "2027-07-17"
      }
    ]
  },
  {
    "id": 1060,
    "hotelId": 120,
    "name": {
      "en": "Family Room",
      "fr": "Chambre Familiale",
      "ar": "غرفة عائلية"
    },
    "type": "family",
    "description": {
      "en": "Family Room at Kasbah des Amandiers — 46 m², up to 4 guests, 2 bed(s). Simulated demo room.",
      "fr": "Chambre Familiale à Kasbah des Amandiers — 46 m², jusqu’à 4 personnes, 2 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة عائلية في قصبة اللوز — 46 متر مربع، حتى 4 أشخاص، 2 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/tafraout/kasbah-des-amandiers/family-room.webp",
    "pricePerNight": 1045,
    "capacity": 4,
    "beds": 2,
    "bedType": {
      "en": "1 double bed + 2 single beds",
      "fr": "1 lit double + 2 lits simples",
      "ar": "سرير مزدوج + سريران"
    },
    "area": 46,
    "quantity": 2,
    "amenityIds": [
      1,
      4,
      14,
      18,
      24
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-08-20",
        "to": "2027-08-24"
      }
    ]
  },
  {
    "id": 1061,
    "hotelId": 121,
    "name": {
      "en": "Standard Double Room",
      "fr": "Chambre Double Standard",
      "ar": "غرفة مزدوجة عادية"
    },
    "type": "standard",
    "description": {
      "en": "Standard Double Room at Blue Bay Surf Hotel — 24 m², up to 2 guests, 1 bed(s). Simulated demo room.",
      "fr": "Chambre Double Standard à Blue Bay Surf Hotel — 24 m², jusqu’à 2 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة مزدوجة عادية في فندق الخليج الأزرق للسيرف — 24 متر مربع، حتى 2 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/imsouane/blue-bay-surf-hotel/standard-room.webp",
    "pricePerNight": 700,
    "capacity": 2,
    "beds": 1,
    "bedType": {
      "en": "1 double bed",
      "fr": "1 lit double",
      "ar": "سرير مزدوج واحد"
    },
    "area": 24,
    "quantity": 4,
    "amenityIds": [
      1,
      4,
      14,
      15,
      18
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-03-10",
        "to": "2027-03-14"
      },
      {
        "from": "2027-09-04",
        "to": "2027-09-08"
      }
    ]
  },
  {
    "id": 1062,
    "hotelId": 121,
    "name": {
      "en": "Ocean / Panorama Suite",
      "fr": "Suite Océan / Panorama",
      "ar": "جناح بإطلالة"
    },
    "type": "suite",
    "description": {
      "en": "Ocean / Panorama Suite at Blue Bay Surf Hotel — 38 m², up to 3 guests, 1 bed(s). Simulated demo room.",
      "fr": "Suite Océan / Panorama à Blue Bay Surf Hotel — 38 m², jusqu’à 3 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "جناح بإطلالة في فندق الخليج الأزرق للسيرف — 38 متر مربع، حتى 3 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/imsouane/blue-bay-surf-hotel/suite.webp",
    "pricePerNight": 1085,
    "capacity": 3,
    "beds": 1,
    "bedType": {
      "en": "1 king bed + sofa bed",
      "fr": "1 lit king size + canapé-lit",
      "ar": "سرير كبير + أريكة"
    },
    "area": 38,
    "quantity": 2,
    "amenityIds": [
      1,
      4,
      14,
      15,
      18,
      18,
      16
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-04-02",
        "to": "2027-04-06"
      }
    ]
  },
  {
    "id": 1063,
    "hotelId": 121,
    "name": {
      "en": "Family Room",
      "fr": "Chambre Familiale",
      "ar": "غرفة عائلية"
    },
    "type": "family",
    "description": {
      "en": "Family Room at Blue Bay Surf Hotel — 46 m², up to 4 guests, 2 bed(s). Simulated demo room.",
      "fr": "Chambre Familiale à Blue Bay Surf Hotel — 46 m², jusqu’à 4 personnes, 2 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة عائلية في فندق الخليج الأزرق للسيرف — 46 متر مربع، حتى 4 أشخاص، 2 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/imsouane/blue-bay-surf-hotel/family-room.webp",
    "pricePerNight": 1330,
    "capacity": 4,
    "beds": 2,
    "bedType": {
      "en": "1 double bed + 2 single beds",
      "fr": "1 lit double + 2 lits simples",
      "ar": "سرير مزدوج + سريران"
    },
    "area": 46,
    "quantity": 2,
    "amenityIds": [
      1,
      4,
      14,
      15,
      18,
      24
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-05-15",
        "to": "2027-05-19"
      }
    ]
  },
  {
    "id": 1064,
    "hotelId": 122,
    "name": {
      "en": "Surf Twin Room",
      "fr": "Chambre Surf Twin",
      "ar": "غرفة سيرف بتوين"
    },
    "type": "twin",
    "description": {
      "en": "Surf Twin Room at Ocean Wave Lodge — 18 m², up to 2 guests, 2 bed(s). Simulated demo room.",
      "fr": "Chambre Surf Twin à Ocean Wave Lodge — 18 m², jusqu’à 2 personnes, 2 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة سيرف بتوين في نزل موج المحيط — 18 متر مربع، حتى 2 أشخاص، 2 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/imsouane/ocean-wave-lodge/standard-room.webp",
    "pricePerNight": 350,
    "capacity": 2,
    "beds": 2,
    "bedType": {
      "en": "2 single beds",
      "fr": "2 lits simples",
      "ar": "سريران مفردان"
    },
    "area": 18,
    "quantity": 5,
    "amenityIds": [
      1,
      14
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-06-01",
        "to": "2027-06-05"
      }
    ]
  },
  {
    "id": 1065,
    "hotelId": 122,
    "name": {
      "en": "Bay View Double",
      "fr": "Chambre Double Vue Baie",
      "ar": "غرفة مزدوجة مطلة على الخليج"
    },
    "type": "double",
    "description": {
      "en": "Bay View Double at Ocean Wave Lodge — 22 m², up to 2 guests, 1 bed(s). Simulated demo room.",
      "fr": "Chambre Double Vue Baie à Ocean Wave Lodge — 22 m², jusqu’à 2 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة مزدوجة مطلة على الخليج في نزل موج المحيط — 22 متر مربع، حتى 2 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/imsouane/ocean-wave-lodge/suite.webp",
    "pricePerNight": 540,
    "capacity": 2,
    "beds": 1,
    "bedType": {
      "en": "1 double bed",
      "fr": "1 lit double",
      "ar": "سرير مزدوج"
    },
    "area": 22,
    "quantity": 4,
    "amenityIds": [
      1,
      14,
      18
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-07-12",
        "to": "2027-07-17"
      }
    ]
  },
  {
    "id": 1066,
    "hotelId": 122,
    "name": {
      "en": "Surf Family Suite",
      "fr": "Suite Familiale Surf",
      "ar": "جناح عائلي للسيرف"
    },
    "type": "suite",
    "description": {
      "en": "Surf Family Suite at Ocean Wave Lodge — 36 m², up to 4 guests, 2 bed(s). Simulated demo room.",
      "fr": "Suite Familiale Surf à Ocean Wave Lodge — 36 m², jusqu’à 4 personnes, 2 lit(s). Chambre de démonstration simulée.",
      "ar": "جناح عائلي للسيرف في نزل موج المحيط — 36 متر مربع، حتى 4 أشخاص، 2 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/imsouane/ocean-wave-lodge/family-room.webp",
    "pricePerNight": 790,
    "capacity": 4,
    "beds": 2,
    "bedType": {
      "en": "1 double bed + 2 single beds",
      "fr": "1 lit double + 2 lits simples",
      "ar": "سرير مزدوج + سريران"
    },
    "area": 36,
    "quantity": 2,
    "amenityIds": [
      1,
      14,
      18,
      24
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-08-20",
        "to": "2027-08-24"
      },
      {
        "from": "2027-09-04",
        "to": "2027-09-08"
      }
    ]
  },
  {
    "id": 1067,
    "hotelId": 123,
    "name": {
      "en": "Standard Double Room",
      "fr": "Chambre Double Standard",
      "ar": "غرفة مزدوجة عادية"
    },
    "type": "standard",
    "description": {
      "en": "Standard Double Room at Dar Imsouane — 24 m², up to 2 guests, 1 bed(s). Simulated demo room.",
      "fr": "Chambre Double Standard à Dar Imsouane — 24 m², jusqu’à 2 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة مزدوجة عادية في دار إمسوان — 24 متر مربع، حتى 2 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/imsouane/dar-imsouane/standard-room.webp",
    "pricePerNight": 450,
    "capacity": 2,
    "beds": 1,
    "bedType": {
      "en": "1 double bed",
      "fr": "1 lit double",
      "ar": "سرير مزدوج واحد"
    },
    "area": 24,
    "quantity": 4,
    "amenityIds": [
      1,
      4,
      14,
      15
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-03-10",
        "to": "2027-03-14"
      }
    ]
  },
  {
    "id": 1068,
    "hotelId": 123,
    "name": {
      "en": "Ocean / Panorama Suite",
      "fr": "Suite Océan / Panorama",
      "ar": "جناح بإطلالة"
    },
    "type": "suite",
    "description": {
      "en": "Ocean / Panorama Suite at Dar Imsouane — 38 m², up to 3 guests, 1 bed(s). Simulated demo room.",
      "fr": "Suite Océan / Panorama à Dar Imsouane — 38 m², jusqu’à 3 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "جناح بإطلالة في دار إمسوان — 38 متر مربع، حتى 3 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/imsouane/dar-imsouane/suite.webp",
    "pricePerNight": 698,
    "capacity": 3,
    "beds": 1,
    "bedType": {
      "en": "1 king bed + sofa bed",
      "fr": "1 lit king size + canapé-lit",
      "ar": "سرير كبير + أريكة"
    },
    "area": 38,
    "quantity": 2,
    "amenityIds": [
      1,
      4,
      14,
      15,
      18,
      16
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-04-02",
        "to": "2027-04-06"
      }
    ]
  },
  {
    "id": 1069,
    "hotelId": 123,
    "name": {
      "en": "Family Room",
      "fr": "Chambre Familiale",
      "ar": "غرفة عائلية"
    },
    "type": "family",
    "description": {
      "en": "Family Room at Dar Imsouane — 46 m², up to 4 guests, 2 bed(s). Simulated demo room.",
      "fr": "Chambre Familiale à Dar Imsouane — 46 m², jusqu’à 4 personnes, 2 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة عائلية في دار إمسوان — 46 متر مربع، حتى 4 أشخاص، 2 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/imsouane/dar-imsouane/family-room.webp",
    "pricePerNight": 855,
    "capacity": 4,
    "beds": 2,
    "bedType": {
      "en": "1 double bed + 2 single beds",
      "fr": "1 lit double + 2 lits simples",
      "ar": "سرير مزدوج + سريران"
    },
    "area": 46,
    "quantity": 2,
    "amenityIds": [
      1,
      4,
      14,
      15,
      24
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-05-15",
        "to": "2027-05-19"
      }
    ]
  },
  {
    "id": 1070,
    "hotelId": 124,
    "name": {
      "en": "Standard Double Room",
      "fr": "Chambre Double Standard",
      "ar": "غرفة مزدوجة عادية"
    },
    "type": "standard",
    "description": {
      "en": "Standard Double Room at Atlantic Sunset — 24 m², up to 2 guests, 1 bed(s). Simulated demo room.",
      "fr": "Chambre Double Standard à Atlantic Sunset — 24 m², jusqu’à 2 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة مزدوجة عادية في غروب الأطلسي — 24 متر مربع، حتى 2 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/imsouane/atlantic-sunset/standard-room.webp",
    "pricePerNight": 950,
    "capacity": 2,
    "beds": 1,
    "bedType": {
      "en": "1 double bed",
      "fr": "1 lit double",
      "ar": "سرير مزدوج واحد"
    },
    "area": 24,
    "quantity": 4,
    "amenityIds": [
      1,
      4,
      14,
      15,
      16,
      17,
      18
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-06-01",
        "to": "2027-06-05"
      }
    ]
  },
  {
    "id": 1071,
    "hotelId": 124,
    "name": {
      "en": "Ocean / Panorama Suite",
      "fr": "Suite Océan / Panorama",
      "ar": "جناح بإطلالة"
    },
    "type": "suite",
    "description": {
      "en": "Ocean / Panorama Suite at Atlantic Sunset — 38 m², up to 3 guests, 1 bed(s). Simulated demo room.",
      "fr": "Suite Océan / Panorama à Atlantic Sunset — 38 m², jusqu’à 3 personnes, 1 lit(s). Chambre de démonstration simulée.",
      "ar": "جناح بإطلالة في غروب الأطلسي — 38 متر مربع، حتى 3 أشخاص، 1 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/imsouane/atlantic-sunset/suite.webp",
    "pricePerNight": 1472,
    "capacity": 3,
    "beds": 1,
    "bedType": {
      "en": "1 king bed + sofa bed",
      "fr": "1 lit king size + canapé-lit",
      "ar": "سرير كبير + أريكة"
    },
    "area": 38,
    "quantity": 2,
    "amenityIds": [
      1,
      4,
      14,
      15,
      16,
      17,
      18,
      18,
      16
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-07-12",
        "to": "2027-07-17"
      },
      {
        "from": "2027-09-04",
        "to": "2027-09-08"
      }
    ]
  },
  {
    "id": 1072,
    "hotelId": 124,
    "name": {
      "en": "Family Room",
      "fr": "Chambre Familiale",
      "ar": "غرفة عائلية"
    },
    "type": "family",
    "description": {
      "en": "Family Room at Atlantic Sunset — 46 m², up to 4 guests, 2 bed(s). Simulated demo room.",
      "fr": "Chambre Familiale à Atlantic Sunset — 46 m², jusqu’à 4 personnes, 2 lit(s). Chambre de démonstration simulée.",
      "ar": "غرفة عائلية في غروب الأطلسي — 46 متر مربع، حتى 4 أشخاص، 2 سرير. غرفة تجريبية محاكاة."
    },
    "image": "/images/hotels/imsouane/atlantic-sunset/family-room.webp",
    "pricePerNight": 1805,
    "capacity": 4,
    "beds": 2,
    "bedType": {
      "en": "1 double bed + 2 single beds",
      "fr": "1 lit double + 2 lits simples",
      "ar": "سرير مزدوج + سريران"
    },
    "area": 46,
    "quantity": 2,
    "amenityIds": [
      1,
      4,
      14,
      15,
      16,
      17,
      18,
      24
    ],
    "status": "available",
    "blockedRanges": [
      {
        "from": "2027-08-20",
        "to": "2027-08-24"
      }
    ]
  }
];

export const SEED_BOOKINGS: Booking[] = [
  {
    "id": 5001,
    "reference": "DEMO-SUS-2026-0101",
    "hotelId": 101,
    "roomId": 1001,
    "destinationId": 1,
    "checkIn": "2027-02-10",
    "checkOut": "2027-02-13",
    "guests": 2,
    "rooms": 1,
    "nights": 3,
    "pricePerNight": 1200,
    "total": 3600,
    "customerName": "Yasmine Benali",
    "customerPhone": "+212661234501",
    "customerEmail": "",
    "specialRequests": "",
    "status": "pending",
    "createdAt": "2026-12-01T10:00:00",
    "demo": true
  },
  {
    "id": 5002,
    "reference": "DEMO-SUS-2026-0102",
    "hotelId": 102,
    "roomId": 1004,
    "destinationId": 1,
    "checkIn": "2027-02-14",
    "checkOut": "2027-02-17",
    "guests": 3,
    "rooms": 2,
    "nights": 3,
    "pricePerNight": 850,
    "total": 5100,
    "customerName": "Karim Alaoui",
    "customerPhone": "+212662345602",
    "customerEmail": "",
    "specialRequests": "",
    "status": "confirmed",
    "createdAt": "2026-12-01T10:00:00",
    "demo": true
  },
  {
    "id": 5003,
    "reference": "DEMO-SUS-2026-0103",
    "hotelId": 105,
    "roomId": 1013,
    "destinationId": 2,
    "checkIn": "2026-10-05",
    "checkOut": "2026-10-08",
    "guests": 2,
    "rooms": 1,
    "nights": 3,
    "pricePerNight": 1200,
    "total": 3600,
    "customerName": "Sofia Idrissi",
    "customerPhone": "+212663456703",
    "customerEmail": "",
    "specialRequests": "",
    "status": "completed",
    "createdAt": "2026-12-01T10:00:00",
    "demo": true
  },
  {
    "id": 5004,
    "reference": "DEMO-SUS-2026-0104",
    "hotelId": 109,
    "roomId": 1027,
    "destinationId": 3,
    "checkIn": "2026-11-12",
    "checkOut": "2026-11-15",
    "guests": 4,
    "rooms": 1,
    "nights": 3,
    "pricePerNight": 1140,
    "total": 3420,
    "customerName": "Omar Tazi",
    "customerPhone": "+212664567804",
    "customerEmail": "",
    "specialRequests": "",
    "status": "completed",
    "createdAt": "2026-12-01T10:00:00",
    "demo": true
  },
  {
    "id": 5005,
    "reference": "DEMO-SUS-2026-0105",
    "hotelId": 113,
    "roomId": 1041,
    "destinationId": 4,
    "checkIn": "2027-01-20",
    "checkOut": "2027-01-23",
    "guests": 2,
    "rooms": 1,
    "nights": 3,
    "pricePerNight": 775,
    "total": 2325,
    "customerName": "Nadia Chraibi",
    "customerPhone": "+212665678905",
    "customerEmail": "",
    "specialRequests": "",
    "status": "cancelled",
    "createdAt": "2026-12-01T10:00:00",
    "demo": true
  },
  {
    "id": 5006,
    "reference": "DEMO-SUS-2026-0106",
    "hotelId": 117,
    "roomId": 1053,
    "destinationId": 5,
    "checkIn": "2026-12-03",
    "checkOut": "2026-12-06",
    "guests": 3,
    "rooms": 1,
    "nights": 3,
    "pricePerNight": 620,
    "total": 1860,
    "customerName": "Youssef Amrani",
    "customerPhone": "+212666789006",
    "customerEmail": "",
    "specialRequests": "",
    "status": "completed",
    "createdAt": "2026-12-01T10:00:00",
    "demo": true
  },
  {
    "id": 5007,
    "reference": "DEMO-SUS-2026-0107",
    "hotelId": 121,
    "roomId": 1066,
    "destinationId": 6,
    "checkIn": "2027-03-02",
    "checkOut": "2027-03-05",
    "guests": 2,
    "rooms": 1,
    "nights": 3,
    "pricePerNight": 790,
    "total": 2370,
    "customerName": "Salma Berrada",
    "customerPhone": "+212667890107",
    "customerEmail": "",
    "specialRequests": "",
    "status": "confirmed",
    "createdAt": "2026-12-01T10:00:00",
    "demo": true
  },
  {
    "id": 5008,
    "reference": "DEMO-SUS-2026-0108",
    "hotelId": 124,
    "roomId": 1072,
    "destinationId": 6,
    "checkIn": "2026-09-18",
    "checkOut": "2026-09-21",
    "guests": 2,
    "rooms": 2,
    "nights": 3,
    "pricePerNight": 1805,
    "total": 10830,
    "customerName": "Mehdi El Fassi",
    "customerPhone": "+212668901208",
    "customerEmail": "",
    "specialRequests": "",
    "status": "completed",
    "createdAt": "2026-12-01T10:00:00",
    "demo": true
  }
];

export const HOTEL_TYPES = {
  "resort": {
    "en": "Resort",
    "fr": "Resort",
    "ar": "منتجع"
  },
  "hotel": {
    "en": "Hotel",
    "fr": "Hôtel",
    "ar": "فندق"
  },
  "boutique-hotel": {
    "en": "Boutique hotel",
    "fr": "Boutique hôtel",
    "ar": "فندق بوتيك"
  },
  "guesthouse": {
    "en": "Guesthouse",
    "fr": "Maison d’hôtes",
    "ar": "دار ضيافة"
  },
  "riad": {
    "en": "Riad",
    "fr": "Riad",
    "ar": "رياض"
  },
  "surf-lodge": {
    "en": "Surf lodge",
    "fr": "Surf lodge",
    "ar": "نزل ركوب الأمواج"
  },
  "ecolodge": {
    "en": "Ecolodge",
    "fr": "Écolodge",
    "ar": "نزل بيئي"
  }
} as Record<string, { en: string; fr: string; ar: string }>;
