/**
 * WashSlot Data Configuration - Bengaluru Hyperlocal Car & Bike Wash Booking
 * Includes 4 verified Default Bengaluru Washing Centers with complete slot data.
 */

export const BENGALURU_LOCALITIES = [
  "All Bengaluru",
  "HSR Layout",
  "Koramangala",
  "Indiranagar",
  "Whitefield",
  "Electronic City",
  "Marathahalli",
  "Bellandur",
  "Jayanagar",
  "JP Nagar",
  "Hebbal",
  "MG Road"
];

export const CATEGORIES = [
  { id: "all", label: "All Washes", icon: "Sparkles" },
  { id: "car", label: "Car Wash", icon: "Car" },
  { id: "bike", label: "Bike Wash", icon: "Bike" },
  { id: "foam", label: "Foam & Interior", icon: "ShieldCheck" }
];

/**
 * Standard Operational Time Slots across all centers
 */
export const STANDARD_SLOTS = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
  "06:00 PM"
];

/**
 * 4 Default Bengaluru Washing Centers
 * For HSR Layout, Koramangala, Indiranagar, and Whitefield
 */
export const DEFAULT_BENGALURU_CENTERS = [
  {
    id: "greenspark-hsr",
    name: "GreenSpark Eco Detailing & Wash",
    tagline: "Eco-friendly zero-wastewater car & bike detailing studio",
    location: "HSR Layout",
    locality: "HSR Layout",
    lat: 12.9121,
    lng: 77.6446,
    latitude: 12.9121,
    longitude: 77.6446,
    address: "#412, 14th Main Rd, Sector 4, HSR Layout, Bengaluru, Karnataka 560102",
    landmark: "Near BDA Complex & Agara Lake Junction",
    rating: 4.9,
    reviewsCount: 38,
    startingPrice: 149,
    max_capacity: 2,
    maxCapacityPerSlot: 2,
    vendor_pin: "1234",
    vendorPin: "1234",
    phone: "+91 98450 12890",
    admin_contact: "+91 98765 43210",
    adminContactNumber: "+91 98765 43210",
    active: true,
    status: "active",
    timings: "08:00 AM - 08:30 PM",
    distance: "1.2 km away",
    slotsAvailableToday: 14,
    categories: ["car", "bike", "foam"],
    facilities: ["BWSSB Recycled Water", "Air Conditioned Lounge", "Free High-Speed Wi-Fi", "Live Bay CCTV View", "Card / UPI Accepted"],
    services: [
      {
        id: "gs-bike-express",
        title: "Bike Express Wash",
        vehicleType: "Bike",
        category: "bike",
        price: 149,
        originalPrice: 199,
        duration: "20 mins",
        popular: true,
        description: "Touchless snow foam rinse, high-pressure jet wash, chain degreasing & lube, and tire dressing.",
        includes: ["Touchless foam rinse", "High-pressure jet wash", "Motul chain lube", "Tire shine coating"]
      },
      {
        id: "gs-car-foam",
        title: "Quick Foam Wash",
        vehicleType: "Car",
        category: "foam",
        price: 299,
        originalPrice: 399,
        duration: "30 mins",
        popular: true,
        description: "3-stage pH-neutral snow foam wash with dual underchassis rinse and microfiber hand drying.",
        includes: ["Touchless snow foam", "Underbody chassis rinse", "Streak-free glass wipe", "Tire shine coating"]
      },
      {
        id: "gs-car-interior",
        title: "Deep Interior Vacuum & Wash",
        vehicleType: "Car",
        category: "foam",
        price: 699,
        originalPrice: 899,
        duration: "55 mins",
        popular: false,
        description: "Complete exterior snow foam wash plus 360-degree cabin vacuuming, mat scrubbing, and AC vent steam sanitization.",
        includes: ["Complete exterior foam wash", "Deep cabin vacuuming", "Boot & carpet scrub", "AC vent steam sanitization"]
      }
    ],
    timeSlots: STANDARD_SLOTS.map((t) => ({ time: t, available: true })),
    image: "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=1200&q=80",
    coverImage: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&w=1600&q=80",
    reviews: []
  },
  {
    id: "hydroshine-koramangala",
    name: "HydroShine Ceramic & Pressure Studio",
    tagline: "High-pressure touchless detailing and hydraulic bay care",
    location: "Koramangala",
    locality: "Koramangala",
    lat: 12.9352,
    lng: 77.6245,
    latitude: 12.9352,
    longitude: 77.6245,
    address: "80 Feet Road, 4th Block, Koramangala, Bengaluru, Karnataka 560034",
    landmark: "Near Sony World Signal & Wipro Park",
    rating: 4.8,
    reviewsCount: 45,
    startingPrice: 149,
    max_capacity: 2,
    maxCapacityPerSlot: 2,
    vendor_pin: "1234",
    vendorPin: "1234",
    phone: "+91 98451 98765",
    admin_contact: "+91 98451 98765",
    adminContactNumber: "+91 98451 98765",
    active: true,
    status: "active",
    timings: "08:00 AM - 08:30 PM",
    distance: "2.1 km away",
    slotsAvailableToday: 12,
    categories: ["car", "bike", "foam"],
    facilities: ["High-Gloss Ceramic Spray", "Customer Espresso Lounge", "Hydraulic Bike Lift", "Fastag & UPI Payment"],
    services: [
      {
        id: "hs-bike-express",
        title: "Bike Express Wash",
        vehicleType: "Bike",
        category: "bike",
        price: 149,
        originalPrice: 199,
        duration: "20 mins",
        popular: true,
        description: "Touchless snow foam rinse, high-pressure jet wash, chain degreasing & lube, and tire dressing.",
        includes: ["Touchless foam rinse", "High-pressure jet wash", "Motul chain lube", "Tire shine coating"]
      },
      {
        id: "hs-car-foam",
        title: "Quick Foam Wash",
        vehicleType: "Car",
        category: "foam",
        price: 299,
        originalPrice: 399,
        duration: "30 mins",
        popular: true,
        description: "3-stage pH-neutral snow foam wash with dual underchassis rinse and microfiber hand drying.",
        includes: ["Touchless snow foam", "Underbody chassis rinse", "Streak-free glass wipe", "Tire shine coating"]
      },
      {
        id: "hs-car-interior",
        title: "Deep Interior Vacuum & Wash",
        vehicleType: "Car",
        category: "foam",
        price: 699,
        originalPrice: 899,
        duration: "55 mins",
        popular: false,
        description: "Complete exterior snow foam wash plus 360-degree cabin vacuuming, mat scrubbing, and AC vent steam sanitization.",
        includes: ["Complete exterior foam wash", "Deep cabin vacuuming", "Boot & carpet scrub", "AC vent steam sanitization"]
      }
    ],
    timeSlots: STANDARD_SLOTS.map((t) => ({ time: t, available: true })),
    image: "https://images.unsplash.com/photo-1552930294-6b595f4c2974?auto=format&fit=crop&w=1200&q=80",
    coverImage: "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=1600&q=80",
    reviews: []
  },
  {
    id: "speedyglow-indiranagar",
    name: "SpeedyGlow Auto Spa & Detailing",
    tagline: "Precision 3-stage foam wash and paint decontamination",
    location: "Indiranagar",
    locality: "Indiranagar",
    lat: 12.9784,
    lng: 77.6408,
    latitude: 12.9784,
    longitude: 77.6408,
    address: "742, 100 Feet Rd, HAL 2nd Stage, Indiranagar, Bengaluru, Karnataka 560038",
    landmark: "Opposite Toit Brewpub, near Metro Pillar 42",
    rating: 4.8,
    reviewsCount: 52,
    startingPrice: 149,
    max_capacity: 2,
    maxCapacityPerSlot: 2,
    vendor_pin: "1234",
    vendorPin: "1234",
    phone: "+91 98801 92837",
    admin_contact: "+91 98860 19280",
    adminContactNumber: "+91 98860 19280",
    active: true,
    status: "active",
    timings: "08:30 AM - 09:00 PM",
    distance: "3.4 km away",
    slotsAvailableToday: 8,
    categories: ["car", "bike", "foam"],
    facilities: ["High-Gloss Ceramic Spray", "Customer Espresso Bar", "Dedicated Bike Hydraulic Ramp", "UPI & Fastag Payment"],
    services: [
      {
        id: "sg-bike-express",
        title: "Bike Express Wash",
        vehicleType: "Bike",
        category: "bike",
        price: 149,
        originalPrice: 199,
        duration: "20 mins",
        popular: true,
        description: "Touchless snow foam rinse, high-pressure jet wash, chain degreasing & lube, and tire dressing.",
        includes: ["Touchless foam rinse", "High-pressure jet wash", "Motul chain lube", "Tire shine coating"]
      },
      {
        id: "sg-car-foam",
        title: "Quick Foam Wash",
        vehicleType: "Car",
        category: "foam",
        price: 299,
        originalPrice: 399,
        duration: "30 mins",
        popular: true,
        description: "3-stage pH-neutral snow foam wash with dual underchassis rinse and microfiber hand drying.",
        includes: ["Touchless snow foam", "Underbody chassis rinse", "Streak-free glass wipe", "Tire shine coating"]
      },
      {
        id: "sg-car-interior",
        title: "Deep Interior Vacuum & Wash",
        vehicleType: "Car",
        category: "foam",
        price: 699,
        originalPrice: 899,
        duration: "55 mins",
        popular: false,
        description: "Complete exterior snow foam wash plus 360-degree cabin vacuuming, mat scrubbing, and AC vent steam sanitization.",
        includes: ["Complete exterior foam wash", "Deep cabin vacuuming", "Boot & carpet scrub", "AC vent steam sanitization"]
      }
    ],
    timeSlots: STANDARD_SLOTS.map((t) => ({ time: t, available: true })),
    image: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1200&q=80",
    coverImage: "https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&w=1600&q=80",
    reviews: []
  },
  {
    id: "aquaglide-whitefield",
    name: "AquaGlide Detailing Studio",
    tagline: "European touchless jet-wash tech for IT corridor commuters",
    location: "Whitefield",
    locality: "Whitefield",
    lat: 12.9698,
    lng: 77.7499,
    latitude: 12.9698,
    longitude: 77.7499,
    address: "ITPL Main Rd, near Pattandur Agrahara, Whitefield, Bengaluru, Karnataka 560066",
    landmark: "Close to ITPL Back Gate & Hope Farm Junction",
    rating: 4.7,
    reviewsCount: 31,
    startingPrice: 149,
    max_capacity: 2,
    maxCapacityPerSlot: 2,
    vendor_pin: "1234",
    vendorPin: "1234",
    phone: "+91 97420 55123",
    admin_contact: "+91 98860 33440",
    adminContactNumber: "+91 98860 33440",
    active: true,
    status: "active",
    timings: "08:00 AM - 09:30 PM",
    distance: "6.8 km away",
    slotsAvailableToday: 15,
    categories: ["car", "bike", "foam"],
    facilities: ["Multi-bay Simultaneous Wash", "Zero Swirl Guarantee", "Workstation Desk with Wi-Fi", "Zero-Water Eco Option"],
    services: [
      {
        id: "ag-bike-express",
        title: "Bike Express Wash",
        vehicleType: "Bike",
        category: "bike",
        price: 149,
        originalPrice: 199,
        duration: "20 mins",
        popular: true,
        description: "Touchless snow foam rinse, high-pressure jet wash, chain degreasing & lube, and tire dressing.",
        includes: ["Touchless foam rinse", "High-pressure jet wash", "Motul chain lube", "Tire shine coating"]
      },
      {
        id: "ag-car-foam",
        title: "Quick Foam Wash",
        vehicleType: "Car",
        category: "foam",
        price: 299,
        originalPrice: 399,
        duration: "30 mins",
        popular: true,
        description: "3-stage pH-neutral snow foam wash with dual underchassis rinse and microfiber hand drying.",
        includes: ["Touchless snow foam", "Underbody chassis rinse", "Streak-free glass wipe", "Tire shine coating"]
      },
      {
        id: "ag-car-interior",
        title: "Deep Interior Vacuum & Wash",
        vehicleType: "Car",
        category: "foam",
        price: 699,
        originalPrice: 899,
        duration: "55 mins",
        popular: false,
        description: "Complete exterior snow foam wash plus 360-degree cabin vacuuming, mat scrubbing, and AC vent steam sanitization.",
        includes: ["Complete exterior foam wash", "Deep cabin vacuuming", "Boot & carpet scrub", "AC vent steam sanitization"]
      }
    ],
    timeSlots: STANDARD_SLOTS.map((t) => ({ time: t, available: true })),
    image: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&w=1200&q=80",
    coverImage: "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=1600&q=80",
    reviews: []
  }
];

export const BENGALURU_STARTER_CENTERS_SEED = DEFAULT_BENGALURU_CENTERS;
export const WASHING_CENTERS = DEFAULT_BENGALURU_CENTERS;

// Default Clean State: Zero bookings until customers book live bays
export const INITIAL_MOCK_BOOKINGS = [];
