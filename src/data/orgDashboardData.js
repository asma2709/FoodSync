export const INITIAL_ORG_PROFILE = {
  name: 'Kovai Multi-Sector Hub',
  sector: 'Corporate & Education',
  email: 'dining-ops@kovaihub.in',
  phone: '+91 422 254 8810',
  website: 'https://kovaihub.in',
  headquarters: 'Avinashi Road, Peelamedu, Coimbatore, Tamil Nadu',
  description:
    'Unified workplace, college, and hospital dining network in Coimbatore managing 4 branches, 1,840 active members, and curated South Indian culinary partners.',
  logoInitials: 'KH',
}

export const INITIAL_ORG_LOCATIONS = [
  {
    id: 'loc-1',
    name: 'RS Puram, Coimbatore, Tamil Nadu',
    address: 'DB Road, RS Puram, Coimbatore 641002',
    assignedVendors: ['Kovai Spice Kitchen', 'Annapoorna Tiffin Hub'],
    active: true,
    dailyOrders: 312,
    membersCount: 740,
  },
  {
    id: 'loc-2',
    name: 'Peelamedu, Coimbatore, Tamil Nadu',
    address: 'Avinashi Road, TIDEL Park Zone, Peelamedu 641004',
    assignedVendors: ['Kongu Banana Leaf Meals', 'Kovai Spice Kitchen'],
    active: true,
    dailyOrders: 248,
    membersCount: 520,
  },
  {
    id: 'loc-3',
    name: 'Gandhipuram, Coimbatore, Tamil Nadu',
    address: 'Cross Cut Road, Gandhipuram, Coimbatore 641012',
    assignedVendors: ['Annapoorna Tiffin Hub', 'Madurai Tawa & Parotta'],
    active: true,
    dailyOrders: 194,
    membersCount: 410,
  },
  {
    id: 'loc-4',
    name: 'Singanallur, Coimbatore, Tamil Nadu',
    address: 'Trichy Road Industrial Corridor, Singanallur 641005',
    assignedVendors: ['Kongu Banana Leaf Meals'],
    active: false,
    dailyOrders: 0,
    membersCount: 170,
  },
]

export const INITIAL_ORG_VENDORS = [
  {
    id: 'ov-1',
    name: 'Kovai Spice Kitchen',
    cuisine: 'South Indian Tiffin & Kongu Biryani',
    email: 'vendor@foodsync.io',
    approvalStatus: 'Approved',
    active: true,
    assignedLocations: ['RS Puram, Coimbatore, Tamil Nadu', 'Peelamedu, Coimbatore, Tamil Nadu'],
    rating: 4.9,
    ordersThisWeek: 642,
    onTimeRate: '98.6%',
  },
  {
    id: 'ov-2',
    name: 'Annapoorna Tiffin Hub',
    cuisine: 'Ghee Roast, Pongal & Filter Coffee',
    email: 'tiffin@annapoornakovai.in',
    approvalStatus: 'Approved',
    active: true,
    assignedLocations: ['RS Puram, Coimbatore, Tamil Nadu', 'Gandhipuram, Coimbatore, Tamil Nadu'],
    rating: 4.9,
    ordersThisWeek: 518,
    onTimeRate: '99.1%',
  },
  {
    id: 'ov-3',
    name: 'Kongu Banana Leaf Meals',
    cuisine: 'Full Meals, Mini Meals & Variety Rice',
    email: 'ops@kongumeals.in',
    approvalStatus: 'Approved',
    active: true,
    assignedLocations: ['Peelamedu, Coimbatore, Tamil Nadu'],
    rating: 4.8,
    ordersThisWeek: 405,
    onTimeRate: '97.4%',
  },
  {
    id: 'ov-4',
    name: 'Madurai Tawa & Parotta',
    cuisine: 'Kothu Parotta & Chicken 65',
    email: 'partner@maduraitawa.in',
    approvalStatus: 'Pending',
    active: false,
    assignedLocations: ['Gandhipuram, Coimbatore, Tamil Nadu'],
    rating: 4.8,
    ordersThisWeek: 0,
    onTimeRate: 'New Applicant',
  },
  {
    id: 'ov-5',
    name: 'Saibaba Fresh Juices',
    cuisine: 'Cold-Pressed Juices & Degree Kaapi',
    email: 'hello@saibabajuices.in',
    approvalStatus: 'Pending',
    active: false,
    assignedLocations: ['Saibaba Colony, Coimbatore, Tamil Nadu'],
    rating: 4.7,
    ordersThisWeek: 0,
    onTimeRate: 'New Applicant',
  },
]

export const INITIAL_ORG_MEMBERS = [
  {
    id: 'mem-1',
    name: 'Karthik Subramanian',
    email: 'customer@foodsync.io',
    location: 'RS Puram, Coimbatore, Tamil Nadu',
    role: 'Member',
    dietary: 'Vegetarian • Tiffin & Meals',
    active: true,
    ordersCount: 28,
  },
  {
    id: 'mem-2',
    name: 'Dr. Divya Rajendran',
    email: 'divya.r@kovaihub.in',
    location: 'Peelamedu, Coimbatore, Tamil Nadu',
    role: 'Site Coordinator',
    dietary: 'Vegetarian • Low-Spice',
    active: true,
    ordersCount: 41,
  },
  {
    id: 'mem-3',
    name: 'Praveen Kumar',
    email: 'praveen.k@kovaihub.in',
    location: 'RS Puram, Coimbatore, Tamil Nadu',
    role: 'Department Lead',
    dietary: 'High-Protein • Non-Veg',
    active: true,
    ordersCount: 19,
  },
  {
    id: 'mem-4',
    name: 'Nandhini Mohan',
    email: 'nandhini.m@kovaihub.in',
    location: 'Gandhipuram, Coimbatore, Tamil Nadu',
    role: 'Member',
    dietary: 'Vegetarian',
    active: true,
    ordersCount: 15,
  },
  {
    id: 'mem-5',
    name: 'Senthil Nathan',
    email: 'senthil.n@kovaihub.in',
    location: 'Singanallur, Coimbatore, Tamil Nadu',
    role: 'Site Coordinator',
    dietary: 'No Restrictions',
    active: false,
    ordersCount: 7,
  },
]

export const INITIAL_FOOD_SERVICES = [
  {
    id: 'fs-1',
    name: 'Peelamedu Corporate Lunch Wave',
    window: '12:00 PM – 2:00 PM',
    subsidy: '₹150 daily stipend',
    active: true,
    participants: 740,
  },
  {
    id: 'fs-2',
    name: 'Clinical & Ward Nutrition Program',
    window: '24/7 Scheduled Trays',
    subsidy: 'Full clinical coverage',
    active: true,
    participants: 520,
  },
  {
    id: 'fs-3',
    name: 'Campus Morning Tiffin Initiative',
    window: '7:00 AM – 10:30 AM',
    subsidy: '20% student tiffin discount',
    active: true,
    participants: 410,
  },
  {
    id: 'fs-4',
    name: 'Singanallur Night-Shift Fueling',
    window: '10:30 PM – 12:30 AM',
    subsidy: '₹160 shift meal',
    active: false,
    participants: 170,
  },
]

export const ORG_ORDERS_SAMPLE = [
  {
    id: 'ORG-8841',
    location: 'RS Puram, Coimbatore, Tamil Nadu',
    vendor: 'Kovai Spice Kitchen',
    member: 'Karthik Subramanian',
    itemsSummary: '2× South Indian Meals',
    total: 320.0,
    status: 'Completed',
    time: '12:18 PM',
  },
  {
    id: 'ORG-8840',
    location: 'Peelamedu, Coimbatore, Tamil Nadu',
    vendor: 'Kongu Banana Leaf Meals',
    member: 'Dr. Divya Rajendran',
    itemsSummary: '4× Mini Meals',
    total: 480.0,
    status: 'Preparing',
    time: '12:12 PM',
  },
  {
    id: 'ORG-8839',
    location: 'Gandhipuram, Coimbatore, Tamil Nadu',
    vendor: 'Annapoorna Tiffin Hub',
    member: 'Nandhini Mohan',
    itemsSummary: '2× Masala Dosa + Filter Coffee',
    total: 270.0,
    status: 'Ready',
    time: '12:05 PM',
  },
]

export const ORG_RECENT_ACTIVITY = [
  {
    id: 'act-1',
    title: 'New Vendor Application',
    detail: 'Madurai Tawa & Parotta applied to serve Gandhipuram, Coimbatore.',
    time: '18 mins ago',
  },
  {
    id: 'act-2',
    title: 'Group Lunch Wave Consolidated',
    detail: 'Peelamedu IT Hub consolidated 18 South Indian Meals orders into 2 vendor drops.',
    time: '45 mins ago',
  },
  {
    id: 'act-3',
    title: 'Tiffin Quality Audit Passed',
    detail: 'RS Puram branch achieved 99.4% hygiene & on-time compliance this week.',
    time: '2 hours ago',
  },
]

export const ORG_ORDER_TRENDS_WEEKLY = [
  { label: 'Mon', orders: 640 },
  { label: 'Tue', orders: 720 },
  { label: 'Wed', orders: 790 },
  { label: 'Thu', orders: 860 },
  { label: 'Fri', orders: 690 },
  { label: 'Sat', orders: 310 },
  { label: 'Sun', orders: 265 },
]

export const ORG_ORDER_TRENDS_DAILY = [
  { label: '8 AM', orders: 185 },
  { label: '10 AM', orders: 140 },
  { label: '12 PM', orders: 345 },
  { label: '2 PM', orders: 165 },
  { label: '4 PM', orders: 110 },
  { label: '7 PM', orders: 150 },
  { label: '9 PM', orders: 75 },
]

export const ORG_POPULAR_ITEMS = [
  { name: 'South Indian Meals', vendor: 'Kovai Spice Kitchen', orders: 412 },
  { name: 'Masala Dosa', vendor: 'Annapoorna Tiffin Hub', orders: 356 },
  { name: 'Chicken Biryani', vendor: 'Kovai Spice Kitchen', orders: 298 },
  { name: 'Sambar Idli', vendor: 'Annapoorna Tiffin Hub', orders: 241 },
]

export const INITIAL_ORG_SETTINGS = {
  operatingHours: 'Mon–Sun: 6:30 AM – 10:30 PM (Coimbatore Standard Time)',
  autoApproveVerifiedVendors: false,
  requireAllergenTags: true,
  allowGuestOrders: false,
  rolePermissions: {
    siteCoordinatorApproveOrders: true,
    departmentLeadManageBudgets: true,
    membersCreateGroupSessions: true,
  },
  notifications: {
    vendorApplicationAlerts: true,
    dailySummaryDigest: true,
    lowComplianceWarnings: true,
  },
}
