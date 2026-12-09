export const CUSTOMER_LOCATIONS = [
  'TechPark Campus • Building 4',
  'Metro Health Hub • Wing B',
  'Greenfield University • North',
  'Harbor Retail Plaza • Food Hall',
]

export const FOOD_CATEGORIES = [
  'All',
  'Bowls',
  'Salads',
  'Wraps',
  'Hot Meals',
  'Smoothies',
]

export const CUSTOMER_FOOD_ITEMS = [
  {
    id: 'med-chicken-farro',
    name: 'Mediterranean Herb Chicken & Farro Bowl',
    vendor: 'Verdant Kitchen',
    price: 11.5,
    rating: 4.9,
    prepTime: '12 min',
    isVeg: false,
    available: true,
    category: 'Bowls',
    calories: 560,
    protein: '42g',
    image:
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80',
    recommended: true,
  },
  {
    id: 'miso-tofu-soba',
    name: 'Miso-Glazed Tofu & Sesame Soba Bowl',
    vendor: 'Nori & Sprout',
    price: 10.25,
    rating: 4.8,
    prepTime: '10 min',
    isVeg: true,
    available: true,
    category: 'Bowls',
    calories: 490,
    protein: '26g',
    image:
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80',
    recommended: true,
  },
  {
    id: 'herb-salmon-plate',
    name: 'Herb-Roasted Salmon & Sweet Potato Mash',
    vendor: 'CarePlate Culinary',
    price: 13.75,
    rating: 4.9,
    prepTime: '15 min',
    isVeg: false,
    available: true,
    category: 'Hot Meals',
    calories: 520,
    protein: '38g',
    image:
      'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=80',
    recommended: true,
  },
  {
    id: 'avocado-kale-caesar',
    name: 'Charred Avocado & Crispy Chickpea Caesar',
    vendor: 'Verdant Kitchen',
    price: 9.5,
    rating: 4.7,
    prepTime: '8 min',
    isVeg: true,
    available: true,
    category: 'Salads',
    calories: 410,
    protein: '18g',
    image:
      'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80',
    recommended: false,
  },
  {
    id: 'peri-peri-wrap',
    name: 'Grilled Paneer & Roasted Pepper Wholegrain Wrap',
    vendor: 'SpiceRoute Express',
    price: 8.75,
    rating: 4.6,
    prepTime: '9 min',
    isVeg: true,
    available: true,
    category: 'Wraps',
    calories: 470,
    protein: '24g',
    image:
      'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=900&q=80',
    recommended: false,
  },
  {
    id: 'teriyaki-chicken-skillet',
    name: 'Ginger Teriyaki Chicken & Jasmine Rice',
    vendor: 'Nori & Sprout',
    price: 12.0,
    rating: 4.8,
    prepTime: '14 min',
    isVeg: false,
    available: true,
    category: 'Hot Meals',
    calories: 610,
    protein: '40g',
    image:
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80',
    recommended: false,
  },
  {
    id: 'matcha-berry-smoothie',
    name: 'Matcha Almond & Chia Protein Smoothie',
    vendor: 'PurePress Bar',
    price: 6.5,
    rating: 4.8,
    prepTime: '5 min',
    isVeg: true,
    available: true,
    category: 'Smoothies',
    calories: 290,
    protein: '19g',
    image:
      'https://images.unsplash.com/photo-1505252585461-04db1eb84625?auto=format&fit=crop&w=900&q=80',
    recommended: false,
  },
  {
    id: 'quinoa-harvest-salad',
    name: 'Roasted Beet, Feta & Wild Quinoa Salad',
    vendor: 'CarePlate Culinary',
    price: 10.0,
    rating: 4.5,
    prepTime: '10 min',
    isVeg: true,
    available: false,
    category: 'Salads',
    calories: 380,
    protein: '16g',
    image:
      'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&w=900&q=80',
    recommended: false,
  },
]

export const POPULAR_VENDORS = [
  {
    id: 'verdant',
    name: 'Verdant Kitchen',
    specialty: 'Mediterranean & Harvest Bowls',
    rating: 4.9,
    eta: '12–15 min',
    tag: 'Top Rated',
  },
  {
    id: 'nori',
    name: 'Nori & Sprout',
    specialty: 'Asian Fusion & Plant-Forward',
    rating: 4.8,
    eta: '10–14 min',
    tag: 'Fast Prep',
  },
  {
    id: 'careplate',
    name: 'CarePlate Culinary',
    specialty: 'Dietitian-Balanced Hot Meals',
    rating: 4.9,
    eta: '15–18 min',
    tag: 'Clinical Grade',
  },
  {
    id: 'purepress',
    name: 'PurePress Bar',
    specialty: 'Cold-Pressed & Protein Smoothies',
    rating: 4.7,
    eta: '5–8 min',
    tag: 'Express',
  },
]

export const SPECIAL_OFFERS = [
  {
    id: 'offer-1',
    code: 'CAMPUS20',
    title: '20% Off Plant-Forward Bowls',
    description: 'Valid on all vegetarian bowls from Verdant Kitchen & Nori & Sprout before 2 PM.',
    badge: 'Today Only',
  },
  {
    id: 'offer-2',
    code: 'TEAM15',
    title: '$15 Group Order Credit',
    description: 'Automatically applied on consolidated group sessions with 4+ participants.',
    badge: 'Group Deal',
  },
  {
    id: 'offer-3',
    code: 'EXPRESS5',
    title: 'Free Smoothie Upgrade',
    description: 'Add a PurePress protein boost at no extra cost with any Hot Meal order.',
    badge: 'Member Perk',
  },
]

export const RECENT_ORDERS = [
  {
    id: 'ORD-9421',
    item: 'Mediterranean Herb Chicken & Farro Bowl',
    vendor: 'Verdant Kitchen',
    date: 'Yesterday • 12:20 PM',
    total: '$11.50',
    status: 'Delivered',
  },
  {
    id: 'ORD-9388',
    item: 'Miso-Glazed Tofu & Sesame Soba Bowl + Matcha Smoothie',
    vendor: 'Nori & Sprout',
    date: 'Dec 5 • 1:05 PM',
    total: '$16.75',
    status: 'Delivered',
  },
  {
    id: 'ORD-9312',
    item: 'Herb-Roasted Salmon & Sweet Potato Mash',
    vendor: 'CarePlate Culinary',
    date: 'Dec 3 • 12:40 PM',
    total: '$13.75',
    status: 'Delivered',
  },
]

export const AI_PREFERENCES = [
  'High-Protein',
  'Vegetarian',
  'Under 500 kcal',
  'Quick Prep (<10m)',
]

export const GROUP_SESSION_SAMPLE = {
  code: 'SYNC-482',
  title: 'Thursday Product & Ops Lunch',
  location: 'TechPark Campus • Building 4',
  deliveryWindow: '12:30 PM – 12:45 PM',
  participants: [
    {
      name: 'Aarav Sharma (You)',
      preference: 'High-Protein • Any',
      budget: '$14.00',
      pick: 'Mediterranean Herb Chicken & Farro Bowl',
    },
    {
      name: 'Maya Lin',
      preference: 'Vegetarian • Dairy-Free',
      budget: '$12.00',
      pick: 'Miso-Glazed Tofu & Sesame Soba Bowl',
    },
    {
      name: 'Liam Carter',
      preference: 'Heart-Healthy • GF',
      budget: '$15.00',
      pick: 'Herb-Roasted Salmon & Sweet Potato Mash',
    },
    {
      name: 'Priya Nair',
      preference: 'Vegetarian • Quick Prep',
      budget: '$10.00',
      pick: 'Grilled Paneer & Roasted Pepper Wrap',
    },
  ],
  recommendations: [
    {
      vendor: 'Verdant Kitchen + Nori & Sprout',
      summary: 'Consolidated 2-vendor drop saves $4.50 in delivery fees and meets all 4 budgets.',
      avgPrice: '$11.00 / person',
    },
    {
      vendor: 'PurePress Bar Add-On',
      summary: 'Bundle 4 Matcha Almond Smoothies for $22.00 total using TEAM15.',
      avgPrice: '$5.50 / person',
    },
  ],
}
