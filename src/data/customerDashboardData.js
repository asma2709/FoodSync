export const CUSTOMER_LOCATIONS = [
  'RS Puram, Coimbatore, Tamil Nadu',
  'Gandhipuram, Coimbatore, Tamil Nadu',
  'Peelamedu, Coimbatore, Tamil Nadu',
  'Saibaba Colony, Coimbatore, Tamil Nadu',
  'Singanallur, Coimbatore, Tamil Nadu',
  'Avinashi Road, Coimbatore, Tamil Nadu',
]

export const FOOD_CATEGORIES = [
  'All',
  'Tiffin & Idli',
  'Dosa & Roast',
  'Meals & Rice',
  'Biryani & Non-Veg',
  'Parotta & Sides',
  'Beverages',
]

export const POPULAR_VENDORS = [
  {
    id: 'kovai-spice',
    name: 'Kovai Spice Kitchen',
    specialty: 'RS Puram • South Indian Tiffin & Kongu Biryani',
    rating: 4.9,
    eta: '12–18 min',
    tag: 'Top Rated',
  },
  {
    id: 'annapoorna-hub',
    name: 'Annapoorna Tiffin Hub',
    specialty: 'Gandhipuram • Ghee Roast, Pongal & Filter Kaapi',
    rating: 4.9,
    eta: '10–15 min',
    tag: 'Fast Prep',
  },
  {
    id: 'kongu-leaf',
    name: 'Kongu Banana Leaf Meals',
    specialty: 'Peelamedu • Full Meals, Mini Meals & Variety Rice',
    rating: 4.8,
    eta: '15–20 min',
    tag: 'Office Favorite',
  },
  {
    id: 'madurai-tawa',
    name: 'Madurai Tawa & Parotta',
    specialty: 'Saibaba Colony • Kothu Parotta & Chicken 65',
    rating: 4.8,
    eta: '15–22 min',
    tag: 'Evening Hit',
  },
]

export const SPECIAL_OFFERS = [
  {
    id: 'offer-1',
    code: 'KOVAI20',
    title: '20% Off Morning Tiffin',
    description: 'Valid on Idli, Ven Pongal, Masala Dosa & Filter Coffee before 11:00 AM in Coimbatore.',
    badge: 'Today Only',
  },
  {
    id: 'offer-2',
    code: 'TEAM150',
    title: '₹150 Off Group Meals',
    description: 'Automatically applied on consolidated group lunch sessions with 4+ participants.',
    badge: 'Group Deal',
  },
  {
    id: 'offer-3',
    code: 'KAAPI40',
    title: 'Free Filter Coffee Upgrade',
    description: 'Enjoy complimentary Degree Filter Coffee with any South Indian Meals order.',
    badge: 'Member Perk',
  },
]

export const AI_PREFERENCES = [
  'Vegetarian',
  'Under ₹100',
  'High-Protein',
  'Quick Prep (<10m)',
]

export const GROUP_SESSION_SAMPLE = {
  code: 'KOVAI-482',
  title: 'Thursday Avinashi Road Team Lunch',
  location: 'Peelamedu, Coimbatore, Tamil Nadu',
  deliveryWindow: '12:30 PM – 12:45 PM',
  participants: [
    {
      name: 'Karthik Subramanian (You)',
      preference: 'Full Meals • Veg',
      budget: '₹180',
      pick: 'South Indian Meals',
    },
    {
      name: 'Divya Rajendran',
      preference: 'Tiffin • Crispy',
      budget: '₹150',
      pick: 'Ghee Roast + Filter Coffee',
    },
    {
      name: 'Praveen Kumar',
      preference: 'High-Protein • Non-Veg',
      budget: '₹260',
      pick: 'Chicken Biryani',
    },
    {
      name: 'Nandhini Mohan',
      preference: 'Vegetarian • Light Lunch',
      budget: '₹130',
      pick: 'Mini Meals',
    },
  ],
  recommendations: [
    {
      vendor: 'Kovai Spice Kitchen (RS Puram)',
      summary: 'Consolidated drop saves ₹60 in delivery fees and fits all 4 Coimbatore team budgets.',
      avgPrice: '₹155 / person',
    },
    {
      vendor: 'Annapoorna Tiffin Hub Add-On',
      summary: 'Bundle 4 Degree Filter Coffees for ₹140 total using code KAAPI40.',
      avgPrice: '₹35 / person',
    },
  ],
}
