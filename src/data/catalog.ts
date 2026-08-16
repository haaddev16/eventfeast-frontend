import type { CatalogItem } from '../types'

export const MENU_CATALOG: CatalogItem[] = [
  { id: 'cb', name: 'Chicken Biryani', category: 'Rice & Biryani', unit: 'g', perPersonQty: 350, perPersonPrice: 400 },
  { id: 'cp', name: 'Chicken Pulao', category: 'Rice & Biryani', unit: 'g', perPersonQty: 300, perPersonPrice: 300 },
  { id: 'mb', name: 'Mutton Biryani', category: 'Rice & Biryani', unit: 'g', perPersonQty: 350, perPersonPrice: 650 },
  { id: 'dc', name: 'Daal / Chawal', category: 'Rice & Biryani', unit: 'plate', perPersonQty: 1, perPersonPrice: 200 },
  { id: 'ck', name: 'Chicken Karahi', category: 'BBQ & Karahi', unit: 'g', perPersonQty: 200, perPersonPrice: 500 },
  { id: 'mk', name: 'Mutton Karahi', category: 'BBQ & Karahi', unit: 'g', perPersonQty: 150, perPersonPrice: 600 },
  { id: 'sk', name: 'Seekh Kabab', category: 'BBQ & Karahi', unit: 'pcs', perPersonQty: 2, perPersonPrice: 250 },
  { id: 'ct', name: 'Chicken Tikka', category: 'BBQ & Karahi', unit: 'pcs', perPersonQty: 1, perPersonPrice: 200 },
  { id: 'pgc', name: 'Palak Ghosht Chicken', category: 'BBQ & Karahi', unit: 'g', perPersonQty: 200, perPersonPrice: 350 },
  { id: 'pgm', name: 'Palak Ghosht Mutton', category: 'BBQ & Karahi', unit: 'g', perPersonQty: 200, perPersonPrice: 500 },
  { id: 'nr', name: 'Naan', category: 'Live Naan', unit: 'pcs', perPersonQty: 2, perPersonPrice: 40 },
  { id: 'rn', name: 'Rogni Naan', category: 'Live Naan', unit: 'pcs', perPersonQty: 2, perPersonPrice: 70 },
  { id: 'pt', name: 'Pathora/Chany', category: 'Live Naan', unit: 'pcs', perPersonQty: 2, perPersonPrice: 100 },
  { id: 'sa', name: 'Salad', category: 'Sides', unit: 'g', perPersonQty: 100, perPersonPrice: 60 },
  { id: 'ra', name: 'Raita', category: 'Sides', unit: 'ml', perPersonQty: 100, perPersonPrice: 50 },
  { id: 'cd', name: 'Cold Drink', category: 'Drinks', unit: 'unit', perPersonQty: 1, perPersonPrice: 120 },
  { id: 'lt', name: '1.5 Ltr Bottle', category: 'Drinks', unit: 'bottle', perPersonQty: 1 / 3, perPersonPrice: 160 / 3, serves: 3, packPrice: 160, flavors: ['Coke', 'Sprite', 'Marinda', 'Zero Sprite/Coke'] },
  { id: 'mw', name: 'Mineral Water', category: 'Drinks', unit: 'bottle', perPersonQty: 1, perPersonPrice: 60 },
  { id: 'gt', name: 'Sabz Chai (Green Tea)', category: 'Drinks', unit: 'cup', perPersonQty: 1, perPersonPrice: 50 },
  { id: 'gj', name: 'Gulab Jamun', category: 'Dessert', unit: 'pcs', perPersonQty: 2, perPersonPrice: 90 },
  { id: 'kh', name: 'Kheer', category: 'Dessert', unit: 'g', perPersonQty: 150, perPersonPrice: 80 },
  { id: 'za', name: 'Zarda', category: 'Dessert', unit: 'g', perPersonQty: 200, perPersonPrice: 100 },
  { id: 'ku', name: 'Kulfa (Kulfi)', category: 'Dessert', unit: 'pcs', perPersonQty: 1, perPersonPrice: 120 },
  { id: 'gh', name: 'Gajar ka Halwa', category: 'Dessert', unit: 'g', perPersonQty: 150, perPersonPrice: 100 },
  { id: 'ph', name: 'Paithy ka Halwa', category: 'Dessert', unit: 'g', perPersonQty: 150, perPersonPrice: 95 },
]

export const CATEGORIES = ['Rice & Biryani', 'BBQ & Karahi', 'Live Naan', 'Sides', 'Drinks', 'Dessert']

export const DECOR_PACKAGES = {
  basic: {
    label: 'Basic',
    price: 32500,
    range: 'Rs 25,000 – 40,000',
    description: 'Simple stage, basic floral arrangements, standard lighting',
    icon: '🌸',
  },
  standard: {
    label: 'Standard',
    price: 65000,
    range: 'Rs 50,000 – 80,000',
    description: 'Themed stage, decorative backdrop, enhanced lighting, floral arches',
    icon: '💐',
  },
  premium: {
    label: 'Premium',
    price: 100000,
    range: 'Rs 1,00,000+',
    description: 'Elaborate stage design, premium florals, full venue styling, fairy lights',
    icon: '✨',
  },
}

export const EVENT_TYPES = [
  'Wedding – Mehndi',
  'Wedding – Baraat',
  'Wedding – Walima',
  'Wedding – Nikkah',
  'Birthday',
  'Aqiqah',
  'Corporate',
  'Other',
]
