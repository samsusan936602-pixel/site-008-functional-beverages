export const siteConfig = {
  name: "Tonic",
  tagline: "Functional Beverages & Drink Mixes",
  description: "Functional beverages engineered for hydration, focus, recovery, and gut health. Electrolyte mixes, adaptogen lattes, collagen drinks, and mushroom coffee.",
  url: "https://tonic.shop",
  email: "support@tonic.shop",
  phone: "+1-800-555-0218",
  address: { street: "500 Madison Ave, Suite 18", city: "New York", state: "NY", zip: "10022", country: "United States" },
  shipping: { freeThreshold: 75, standardRate: 7.95, expeditedRate: 19.95, overnightRate: 34.95 },
  legal: { companyName: "Tonic Co.", state: "New York", governingLaw: "State of New York, United States of America" },
  returnsWindowDays: 7,
};

export const categories = [
  { id: "electrolyte-hydration", slug: "electrolyte-hydration", name: "Electrolyte & Hydration", description: "Mineral-rich hydration powders and tablets for endurance and recovery" },
  { id: "adaptogen-lattes", slug: "adaptogen-lattes", name: "Adaptogen Lattes", description: "Stress-supporting adaptogen drink mixes and botanical blends" },
  { id: "collagen-beauty", slug: "collagen-beauty", name: "Collagen & Beauty Drinks", description: "Collagen peptides and beauty-boosting drink powders" },
  { id: "mushroom-wellness", slug: "mushroom-wellness", name: "Mushroom & Wellness Coffee", description: "Functional mushroom blends and alternative brews" },
  { id: "energy-performance", slug: "energy-performance", name: "Energy & Performance", description: "Clean-energy drink powders and pre-workout mixes" },
  { id: "gut-health", slug: "gut-health", name: "Gut Health & Probiotics", description: "Probiotic drinks, digestive support, and fiber mixes" },
];

export const navLinks = [
  { label: "Electrolytes", href: "/shop?cat=electrolyte-hydration", mega: false },
  { label: "Adaptogens", href: "/shop?cat=adaptogen-lattes", mega: false },
  { label: "Collagen", href: "/shop?cat=collagen-beauty", mega: false },
  { label: "Mushroom", href: "/shop?cat=mushroom-wellness", mega: false },
  { label: "Shop All", href: "/shop", mega: false },
  { label: "About", href: "/about", mega: false },
];