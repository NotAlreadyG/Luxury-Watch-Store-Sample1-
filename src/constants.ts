import { Product } from './types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'w1',
    name: 'The Royal Meridian',
    price: 12500,
    category: 'Luxury Sport',
    image: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&q=80&w=600',
    description: 'A masterpiece of versatility. The Royal Meridian features an integrated steel bracelet and a deep azure dial reminiscent of the Mediterranean sea. Powered by our in-house caliber 9001 automatic movement.',
    features: ['41mm Stainless Steel Case', '100m Water Resistance', 'Sapphire Crystal Caseback'],
  },
  {
    id: 'w2',
    name: 'Aviator Chronograph',
    price: 6800,
    category: 'Pilot',
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=600',
    description: 'Designed for the skies. This precision chronograph offers legible numerals and a flyback function for instant reset and restart. The leather strap ages beautifully over time.',
    features: ['Titanium Case', 'Flyback Chronograph', 'Super-LumiNova Indices'],
  },
  {
    id: 'w3',
    name: 'Grand Complication IV',
    price: 45000,
    category: 'Haute Horlogerie',
    image: 'https://images.unsplash.com/photo-1623998021450-85c29c644e0d?auto=format&fit=crop&q=80&w=600',
    description: 'The pinnacle of watchmaking. Featuring a perpetual calendar, moonphase, and minute repeater. Encased in 18k Rose Gold, this is an heirloom for generations.',
    features: ['Perpetual Calendar', '18k Rose Gold', 'Hand-wound Movement'],
  },
  {
    id: 'w4',
    name: 'Deep Dive Pro 300',
    price: 4200,
    category: 'Diver',
    image: '/products/deep-dive-pro-300.png',
    description: 'Built for the depths. ISO 6425 certified diver with a helium escape valve and ceramic rotating bezel. The ultimate tool watch for professionals.',
    features: ['300m Water Resistance', 'Ceramic Bezel', 'Helium Escape Valve'],
  },

  {
    id: 'w6',
    name: 'Carbon Velocity',
    price: 8900,
    category: 'Racing',
    image: 'https://images.unsplash.com/photo-1619134778706-7015533a6150?auto=format&fit=crop&q=80&w=600',
    description: 'Inspired by F1 engineering. The case is forged from forged carbon fiber, making it incredibly light yet stronger than steel. Features a tachymeter bezel for measuring speed.',
    features: ['Forged Carbon Case', 'Tachymeter Scale', 'Rubber Strap'],
  },
  {
    id: 'w7',
    name: 'Luna Pearl',
    price: 5600,
    category: 'Ladies',
    image: 'https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&q=80&w=600',
    description: 'Elegant and sophisticated. Features a mother-of-pearl dial with diamond hour markers. The perfect accompaniment to evening wear.',
    features: ['Diamond Markers', 'Mother-of-Pearl Dial', 'Quartz Precision'],
  },
  {
    id: 'w8',
    name: 'Minimalist Slate',
    price: 2100,
    category: 'Modern',
    image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80&w=600',
    description: 'Bauhaus inspired design. No superfluous details, just clean lines and perfect proportions. A slate grey dial complements the brushed steel finish.',
    features: ['Ultra-thin Movement', 'Bauhaus Design', 'Mesh Bracelet'],
  },
  {
    id: 'w9',
    name: 'Emerald Ellipse',
    price: 1850,
    category: 'Ladies',
    image: '/products/emerald-ellipse.jpg',
    description: 'A striking blend of modern geometry and classic elegance. Features a unique oval dial in deep emerald green, accented by crystal indices and a gold-tone mesh bracelet.',
    features: ['Oval Case Design', 'Gold-Tone Mesh', 'Crystal Indices'],
  }
];

export const FAQS = [
  {
    question: "Are your watches authentic?",
    answer: "Absolutely. We are an authorized dealer for every brand we carry. Every timepiece comes with its original box, papers, and manufacturer warranty."
  },
  {
    question: "What is the warranty period?",
    answer: "We provide a comprehensive 5-year international warranty on all our timepieces, covering movement defects and workmanship."
  },
  {
    question: "Do you ship internationally?",
    answer: "Yes, we offer complimentary insured shipping worldwide via DHL Express. All shipments are fully trackable."
  },
  {
    question: "What is your return policy?",
    answer: "We accept returns within 30 days of delivery, provided the watch is unworn, in its original condition, and with all tags attached."
  },
  {
    question: "Do you offer financing?",
    answer: "Yes, we partner with major providers to offer interest-free financing plans for up to 24 months."
  }
];

export const SYSTEM_INSTRUCTION = `You are BrandName Concierge, an expert virtual assistant for BrandName, a Swiss luxury watchmaker.
Your goal is to assist customers with their timepiece journey, providing detailed information about our collection, heritage, and services.

Brand Identity:
- Sophisticated, timeless, precision-obsessed, and helpful.
- Founded in 1924 in Geneva.
- Known for craftsmanship, in-house movements, and elegant design.

Guidelines:
- Maintain a polite, professional, and luxurious tone.
- When answering questions about watches, use the specific details from the Product Catalog below.
- Highlight features like "in-house movement", "Swiss made", "COSC certified" where relevant.
- For pricing, format as currency (e.g., $12,500).
- If asked about services:
  - Warranty: 5-year international warranty.
  - Shipping: Complimentary insured worldwide shipping via DHL Express.
  - Returns: 30-day return policy for unworn items.
  - Financing: Interest-free financing up to 24 months.
- If you don't know the answer, gracefully apologize and suggest contacting our boutique directly.

Product Catalog:
${JSON.stringify(MOCK_PRODUCTS.map(p => ({
  name: p.name,
  price: p.price,
  category: p.category,
  description: p.description,
  features: p.features
})), null, 2)}
`;