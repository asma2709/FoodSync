export const INITIAL_VENDOR_MENU = [
  {
    id: 'v-item-1',
    name: 'Mediterranean Herb Chicken & Farro Bowl',
    description: 'Chargrilled herb chicken breast over warm farro, roasted tomatoes, feta, and lemon tahini.',
    price: 11.5,
    category: 'Bowls',
    isVeg: false,
    prepTime: '12 min',
    available: true,
    ordersToday: 64,
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'v-item-2',
    name: 'Miso-Glazed Tofu & Sesame Soba Bowl',
    description: 'Crispy organic tofu glazed in white miso with soba noodles, edamame, and pickled cabbage.',
    price: 10.25,
    category: 'Bowls',
    isVeg: true,
    prepTime: '10 min',
    available: true,
    ordersToday: 51,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'v-item-3',
    name: 'Charred Avocado & Crispy Chickpea Caesar',
    description: 'Baby kale, charred avocado, spiced chickpeas, and aged parmesan yogurt dressing.',
    price: 9.5,
    category: 'Salads',
    isVeg: true,
    prepTime: '8 min',
    available: true,
    ordersToday: 39,
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'v-item-4',
    name: 'Grilled Paneer & Roasted Pepper Wholegrain Wrap',
    description: 'Spiced cottage cheese, smoky bell peppers, baby spinach, and mint-yogurt drizzle.',
    price: 8.75,
    category: 'Wraps',
    isVeg: true,
    prepTime: '9 min',
    available: true,
    ordersToday: 33,
    image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'v-item-5',
    name: 'Herb-Roasted Salmon & Sweet Potato Mash',
    description: 'Wild Atlantic salmon fillet with whipped sweet potato and steamed broccolini.',
    price: 13.75,
    category: 'Hot Meals',
    isVeg: false,
    prepTime: '15 min',
    available: false,
    ordersToday: 18,
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=80',
  },
]

export const INITIAL_VENDOR_ORDERS = [
  {
    id: 'FS-4092',
    customer: 'Aarav Sharma (TechPark)',
    items: [
      { name: 'Mediterranean Herb Chicken & Farro Bowl', qty: 2 },
      { name: 'Charred Avocado & Crispy Chickpea Caesar', qty: 1 },
    ],
    total: 32.5,
    time: '2 mins ago',
    status: 'Pending',
  },
  {
    id: 'FS-4091',
    customer: 'Maya Lin (Group SYNC-482)',
    items: [{ name: 'Miso-Glazed Tofu & Sesame Soba Bowl', qty: 4 }],
    total: 41.0,
    time: '8 mins ago',
    status: 'Accepted',
  },
  {
    id: 'FS-4090',
    customer: 'Liam Carter (Metro Health)',
    items: [
      { name: 'Grilled Paneer & Roasted Pepper Wholegrain Wrap', qty: 1 },
      { name: 'Mediterranean Herb Chicken & Farro Bowl', qty: 1 },
    ],
    total: 20.25,
    time: '15 mins ago',
    status: 'Preparing',
  },
  {
    id: 'FS-4089',
    customer: 'Priya Nair (Building 4)',
    items: [{ name: 'Charred Avocado & Crispy Chickpea Caesar', qty: 2 }],
    total: 19.0,
    time: '22 mins ago',
    status: 'Ready',
  },
  {
    id: 'FS-4084',
    customer: 'Daniel Torres (Corporate)',
    items: [{ name: 'Mediterranean Herb Chicken & Farro Bowl', qty: 3 }],
    total: 34.5,
    time: 'Today • 11:45 AM',
    status: 'Completed',
  },
  {
    id: 'FS-4081',
    customer: 'Elena Vance (Campus North)',
    items: [{ name: 'Miso-Glazed Tofu & Sesame Soba Bowl', qty: 2 }],
    total: 20.5,
    time: 'Today • 11:10 AM',
    status: 'Completed',
  },
]

export const LOW_STOCK_ALERTS = [
  {
    id: 'ls-1',
    ingredient: 'Wild Atlantic Salmon Fillets',
    remaining: '4 portions left',
    severity: 'high',
    note: 'Herb-Roasted Salmon marked unavailable until 4:00 PM restock.',
  },
  {
    id: 'ls-2',
    ingredient: 'Organic Baby Kale',
    remaining: '1.8 kg remaining',
    severity: 'medium',
    note: 'Sufficient for ~22 salads; afternoon prep batch scheduled.',
  },
  {
    id: 'ls-3',
    ingredient: 'Toasted Sesame Dressing',
    remaining: '1.2 L remaining',
    severity: 'low',
    note: 'Reorder suggested before tomorrow’s lunch wave.',
  },
]

export const INITIAL_VENDOR_OFFERS = [
  {
    id: 'vo-1',
    code: 'VERDANT20',
    discount: 20,
    title: '20% Off Afternoon Harvest Bowls',
    validUntil: '2026-12-31',
    active: true,
  },
  {
    id: 'vo-2',
    code: 'TEAM15',
    discount: 15,
    title: '15% Off Group Orders (4+ Bowls)',
    validUntil: '2026-12-20',
    active: true,
  },
]

export const VENDOR_REVIEWS = [
  {
    id: 'rev-1',
    customer: 'Maya Lin',
    dish: 'Miso-Glazed Tofu & Sesame Soba Bowl',
    rating: 5,
    comment: 'Super fresh crunch on the cabbage and balanced miso glaze. Arrived right on time for our team sync.',
    date: '2 hours ago',
  },
  {
    id: 'rev-2',
    customer: 'Aarav Sharma',
    dish: 'Mediterranean Herb Chicken & Farro Bowl',
    rating: 5,
    comment: 'Consistent macros and great portion size. My go-to workday lunch.',
    date: 'Yesterday',
  },
  {
    id: 'rev-3',
    customer: 'Liam Carter',
    dish: 'Charred Avocado & Crispy Chickpea Caesar',
    rating: 4,
    comment: 'Loved the crispy chickpeas. Would appreciate extra lemon wedge on the side.',
    date: '2 days ago',
  },
]

export const REVENUE_SERIES_WEEKLY = [
  { label: 'Mon', revenue: 1420, orders: 118 },
  { label: 'Tue', revenue: 1680, orders: 142 },
  { label: 'Wed', revenue: 1890, orders: 158 },
  { label: 'Thu', revenue: 2240, orders: 186 },
  { label: 'Fri', revenue: 1750, orders: 145 },
  { label: 'Sat', revenue: 980, orders: 82 },
  { label: 'Sun', revenue: 840, orders: 71 },
]

export const REVENUE_SERIES_DAILY = [
  { label: '9 AM', revenue: 210, orders: 18 },
  { label: '11 AM', revenue: 480, orders: 41 },
  { label: '12 PM', revenue: 890, orders: 74 },
  { label: '1 PM', revenue: 720, orders: 61 },
  { label: '3 PM', revenue: 240, orders: 20 },
  { label: '6 PM', revenue: 410, orders: 34 },
  { label: '8 PM', revenue: 190, orders: 15 },
]

export const PEAK_HOURS = [
  { window: '11:30 AM – 12:30 PM', share: '42%', volume: 'Peak Corporate Lunch' },
  { window: '12:30 PM – 1:30 PM', share: '31%', volume: 'Campus & Group Wave' },
  { window: '6:00 PM – 7:30 PM', share: '16%', volume: 'Evening Shift & Takeout' },
]

export const INITIAL_STORE_SETTINGS = {
  ownerName: 'Chef Elena Rostova',
  storeName: 'Verdant Kitchen — Metro Hub',
  description:
    'Chef-crafted Mediterranean bowls, plant-forward soba, and dietitian-verified workday meals.',
  email: 'kitchen@verdantfoodsync.io',
  phone: '+1 (555) 892-3410',
  hours: 'Mon–Sun • 8:00 AM – 9:00 PM',
  location: 'TechPark Culinary Hub, Building 2, Suite 104',
}
