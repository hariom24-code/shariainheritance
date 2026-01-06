
import { ServiceCategory } from './types';

export const BUSINESS_INFO = {
  name: "BrowArt Salon & Spa",
  address: "1230 E Lake St (Next to Caputo’s), Hanover Park, IL 60133",
  salonPhone: "630-366-1001",
  contacts: [
    { name: "Anisha", phone: "224-522-6555" },
    { name: "Dipu", phone: "847-338-0522" }
  ],
  hours: {
    monSat: "10:00 AM – 7:00 PM",
    sun: "12:00 PM – 6:00 PM"
  },
  whatsapp: "12245226555"
};

export const SERVICES: ServiceCategory[] = [
  {
    id: "threading",
    title: "Threading & Waxing",
    image: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&q=80&w=800",
    items: [
      { name: "Eyebrows" }, { name: "Men Eyebrows" }, { name: "Upper Lip" },
      { name: "Lower Lip" }, { name: "Chin" }, { name: "Forehead" },
      { name: "Neck" }, { name: "Sideburns" }, { name: "Full Face" },
      { name: "Nose Waxing" }, { name: "Ear Hair Removed" }
    ]
  },
  {
    id: "body-waxing",
    title: "Waxing",
    image: "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&q=80&w=800",
    items: [
      { name: "Full Arm" }, { name: "Half Arm" }, { name: "Full Leg" },
      { name: "Half Leg" }, { name: "Under Arms" }, { name: "Chest" },
      { name: "Stomach" }, { name: "Full Back" }, { name: "Bikini Line" },
      { name: "Brazilian" }, { name: "Full Brazilian" }, { name: "Full Body Wax" }
    ]
  },
  {
    id: "tinting",
    title: "Tinting & Brows",
    image: "https://images.unsplash.com/photo-1621236304198-651a21733b09?auto=format&fit=crop&q=80&w=800",
    items: [
      { name: "Eyebrow Tint" }, { name: "Eyelash Tint" }, { name: "Microblading" },
      { name: "Eyebrow Lamination" }, { name: "Eyebrow Lamination + Tint" }
    ]
  },
  {
    id: "eyelashes",
    title: "Eyelashes",
    image: "https://images.unsplash.com/photo-1583001931037-6593955aa015?auto=format&fit=crop&q=80&w=800",
    items: [
      { name: "Individual Eyelash" }, { name: "Natural (Cluster)" },
      { name: "Individual Eyelash Full" }, { name: "Strip Eyelash" },
      { name: "Strip Eyelash Application" }, { name: "Lash Lift" },
      { name: "Lash Lift + Tint" }
    ]
  },
  {
    id: "facial",
    title: "Facial & Massage",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800",
    items: [
      { name: "10 Min Massage" }, { name: "Eye Massage (15–20 min)" },
      { name: "Face Cleanup" }, { name: "Herbal Facial" }, { name: "Gold Facial" },
      { name: "Pearl Facial" }, { name: "Fruit Facial" }, { name: "Anti-aging Facial" },
      { name: "Body Massage" }
    ]
  },
  {
    id: "hair",
    title: "Hair Services",
    image: "https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&q=80&w=800",
    items: [
      { name: "Hair Cut" }, { name: "Hair Color (Full)" }, { name: "Root Touch Up" },
      { name: "Root Touch Up without Wash" }, { name: "Scalp Massage" },
      { name: "Hot Oil Treatment" }, { name: "Hot Oil with Shampoo" }
    ]
  },
  {
    id: "bridal",
    title: "Party & Bridal",
    image: "https://images.unsplash.com/photo-1481391319762-47dff72954d9?auto=format&fit=crop&q=80&w=800",
    items: [
      { name: "Hair Updo" }, { name: "Flat Iron" }, { name: "Curls (Medium / Long)" },
      { name: "Prom Updo + Curls" }, { name: "Party Makeup" },
      { name: "Party Airbrush Makeup" }, { name: "Saree Draping" },
      { name: "Bridal Henna" }
    ]
  },
  {
    id: "piercing",
    title: "Piercing",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800",
    items: [
      { name: "Ear Piercing" }, { name: "Nose Piercing" }
    ]
  }
];
