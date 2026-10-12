export const siteConfig = {
  name: "Vaylen Commerce",
  tagline: "Functional Beverages & Drink Mixes",
  description: "Functional beverages engineered for hydration, focus, recovery, and gut health. Electrolyte mixes, adaptogen lattes, wellness supplements, and mushroom coffee.",
  url: "https://vaylencommerce.com",
  email: "support@vaylencommerce.com",
  phone: "+1 (708) 634-6041",
  address: { street: "10808 S RIVER FRONT PKWY STE 333", city: "SOUTH JORDAN", state: "UT", zip: "84095", country: "United States" },
  shipping: { freeThreshold: 75, standardRate: 7.95, expeditedRate: 19.95, overnightRate: 34.95 },
  legal: { companyName: "VAYLEN COMMERCE LLC", state: "Utah", governingLaw: "State of Utah, United States of America" },
  returnsWindowDays: 7,
};

export const categories = [
  { id: "electrolyte-hydration", slug: "electrolyte-hydration", name: "Electrolyte & Hydration", description: "Mineral-rich hydration powders and tablets for endurance and recovery" },
  { id: "adaptogen-lattes", slug: "adaptogen-lattes", name: "Adaptogen Lattes", description: "Stress-supporting adaptogen drink mixes and botanical blends" },
  { id: "wellness-essentials", slug: "wellness-essentials", name: "Wellness Essentials", description: "Selected wellness supplements" },
  { id: "mushroom-wellness", slug: "mushroom-wellness", name: "Mushroom & Wellness Coffee", description: "Functional mushroom blends and alternative brews" },
  { id: "energy-performance", slug: "energy-performance", name: "Energy & Performance", description: "Clean-energy drink powders and pre-workout mixes" },
  { id: "gut-health", slug: "gut-health", name: "Gut Health & Probiotics", description: "Probiotic drinks, digestive support, and fiber mixes" },
];

export const navLinks = [
  { label: "Electrolytes", href: "/shop?cat=electrolyte-hydration", mega: false },
  { label: "Adaptogens", href: "/shop?cat=adaptogen-lattes", mega: false },
  { label: "Wellness", href: "/shop?cat=wellness-essentials", mega: false },
  { label: "Mushroom", href: "/shop?cat=mushroom-wellness", mega: false },
  { label: "Shop All", href: "/shop", mega: false },
  { label: "About", href: "/about", mega: false },
];
