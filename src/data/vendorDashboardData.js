export const LOW_STOCK_ALERTS = [
  {
    id: 'ls-1',
    ingredient: 'Seeraga Samba Rice',
    remaining: '4.5 kg left',
    severity: 'high',
    note: 'Chicken & Mutton Biryani afternoon batch requires restock by 2:00 PM.',
  },
  {
    id: 'ls-2',
    ingredient: 'Fresh Fermented Dosa Batter',
    remaining: '8 litres remaining',
    severity: 'medium',
    note: 'Sufficient for ~65 dosas; evening batter batch ready at 4:30 PM.',
  },
  {
    id: 'ls-3',
    ingredient: 'Kumbakonam Coffee Decoction',
    remaining: '1.5 L remaining',
    severity: 'low',
    note: 'Fresh decoction brew scheduled before 4:00 PM tea rush.',
  },
]

export const INITIAL_VENDOR_OFFERS = [
  {
    id: 'vo-1',
    code: 'KOVAI20',
    discount: 20,
    title: '20% Off Morning Tiffin & Filter Coffee',
    validUntil: '2026-12-31',
    active: true,
  },
  {
    id: 'vo-2',
    code: 'TEAM150',
    discount: 15,
    title: '15% Off Group South Indian Meals (4+ Packs)',
    validUntil: '2026-12-25',
    active: true,
  },
]

export const VENDOR_REVIEWS = [
  {
    id: 'rev-1',
    customer: 'Divya Rajendran',
    dish: 'Ghee Roast',
    rating: 5,
    comment: 'Super crispy ghee roast and piping hot sambar. Delivered right on time to Peelamedu!',
    date: '2 hours ago',
  },
  {
    id: 'rev-2',
    customer: 'Karthik Subramanian',
    dish: 'South Indian Meals',
    rating: 5,
    comment: 'Authentic Coimbatore banana-leaf flavours. Rasam and poriyal tasted just like home.',
    date: 'Yesterday',
  },
  {
    id: 'rev-3',
    customer: 'Praveen Kumar',
    dish: 'Chicken Biryani',
    rating: 4,
    comment: 'Great seeraga samba aroma and tender pieces. Loved the brinjal curry on the side.',
    date: '2 days ago',
  },
]

export const REVENUE_SERIES_WEEKLY = [
  { label: 'Mon', revenue: 18400, orders: 142 },
  { label: 'Tue', revenue: 21200, orders: 165 },
  { label: 'Wed', revenue: 24600, orders: 188 },
  { label: 'Thu', revenue: 28900, orders: 214 },
  { label: 'Fri', revenue: 23500, orders: 176 },
  { label: 'Sat', revenue: 16800, orders: 124 },
  { label: 'Sun', revenue: 15200, orders: 112 },
]

export const REVENUE_SERIES_DAILY = [
  { label: '8 AM', revenue: 4200, orders: 48 },
  { label: '10 AM', revenue: 3100, orders: 36 },
  { label: '12 PM', revenue: 9400, orders: 72 },
  { label: '1 PM', revenue: 8100, orders: 64 },
  { label: '4 PM', revenue: 3600, orders: 44 },
  { label: '7 PM', revenue: 5800, orders: 46 },
  { label: '9 PM', revenue: 2900, orders: 22 },
]

export const PEAK_HOURS = [
  { window: '7:30 AM – 9:30 AM', share: '34%', volume: 'Morning Tiffin & Filter Coffee' },
  { window: '12:00 PM – 1:45 PM', share: '44%', volume: 'South Indian Meals & Biryani Wave' },
  { window: '7:00 PM – 9:00 PM', share: '22%', volume: 'Dosa, Parotta & Dinner Orders' },
]

export const INITIAL_STORE_SETTINGS = {
  ownerName: 'Chef Meenakshi Sundaram',
  storeName: 'Kovai Spice Kitchen — RS Puram',
  description:
    'Authentic Coimbatore South Indian tiffin, traditional meals, Kongu biryani, and degree filter coffee.',
  email: 'vendor@foodsync.io',
  phone: '+91 98422 41025',
  hours: 'Mon–Sun • 6:30 AM – 10:30 PM',
  location: 'DB Road, RS Puram, Coimbatore, Tamil Nadu 641002',
}
