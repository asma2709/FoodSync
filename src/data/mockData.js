export const DISCOVERY_MEALS = [
  {
    id: 'ghee-roast-dosa',
    name: 'Madurai Ghee Roast & Sambar',
    vendor: 'Kovai Spice Kitchen • RS Puram, Coimbatore',
    sector: 'Corporate',
    dietary: ['Vegetarian', 'Ghee Special'],
    calories: 440,
    protein: '10g',
    price: '₹120',
    rating: 4.9,
    prepTime: '12 min',
    demandBadge: 'Bestseller',
    image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=80',
    allergens: ['Dairy (Ghee)'],
  },
  {
    id: 'sambar-idli-combo',
    name: 'Sambar Idli & Medu Vada Tiffin',
    vendor: 'Annapoorna Tiffin Hub • Gandhipuram, Coimbatore',
    sector: 'Education',
    dietary: ['Vegetarian', 'Steamed'],
    calories: 340,
    protein: '11g',
    price: '₹95',
    rating: 4.9,
    prepTime: '8 min',
    demandBadge: 'Morning Favorite',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=900&q=80',
    allergens: ['None'],
  },
  {
    id: 'kongu-chicken-biryani',
    name: 'Kongu Seeraga Samba Chicken Biryani',
    vendor: 'Kovai Spice Kitchen • Peelamedu, Coimbatore',
    sector: 'Healthcare',
    dietary: ['High-Protein', 'Seeraga Samba'],
    calories: 690,
    protein: '36g',
    price: '₹240',
    rating: 4.9,
    prepTime: '18 min',
    demandBadge: 'Chef Special',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=80',
    allergens: ['Dairy (Raita)'],
  },
]

export const AI_PREVIEW_SCENARIOS = [
  {
    id: 'hospital-diet',
    label: 'Clinical Tiffin & Nutrition Check',
    sector: 'Healthcare',
    prompt:
      'Filter today’s KMCH Ward lunch menu for easily digestible, low-spice, vegetarian South Indian options under ₹120.',
    responseTitle: '3 Compliant Menus Matched • Ward Protocol',
    summary:
      'Screened 18 active Coimbatore kitchen items for gentle digestion and balanced carbs. Steamed Idli & Curd Rice lead compliance.',
    highlights: [
      { label: 'Soft Steamed Idli (2 Pcs) + Mild Sambar', meta: '₹50 • 210 kcal • Steamed' },
      { label: 'Probiotic Curd Rice with Pomegranate', meta: '₹70 • 330 kcal • Low-Spice' },
      { label: 'Ven Pongal (Low Ghee Portion)', meta: '₹85 • 360 kcal • Comfort Meal' },
    ],
    confidence: '99.2% policy match',
  },
  {
    id: 'campus-budget',
    label: 'Campus Mess & Tiffin Balancing',
    sector: 'Education',
    prompt:
      'Build a 5-day Peelamedu college dining rotation under ₹130/meal with morning tiffin and afternoon variety rice.',
    responseTitle: 'Weekly Rotation Generated • ₹115 Avg / Meal',
    summary:
      'Balanced nutrition across 1,400 student meal plans in Peelamedu while prioritizing fresh local produce and zero-waste prep.',
    highlights: [
      { label: 'Morning Tiffin Rotation', meta: 'Sambar Idli, Ven Pongal, Poori Masala' },
      { label: 'Estimated Waste Reduction', meta: '-22% via portion-calibrated prep' },
      { label: 'Unit Cost Savings', meta: '₹15 below target cap per meal' },
    ],
    confidence: '97.8% budget fit',
  },
  {
    id: 'shift-fuel',
    label: 'Industrial Shift Fueling',
    sector: 'Industrial',
    prompt:
      'Plan high-energy hot meals for 280 night-shift manufacturing workers near Singanallur arriving at 11:00 PM.',
    responseTitle: 'Night-Shift Batch Plan • 280 Portions Staged',
    summary:
      'Staggered two hot-holding waves (10:45 PM & 11:45 PM) for Singanallur industrial canteen with Kothu Parotta & Mini Meals.',
    highlights: [
      { label: 'Wave 1 Dispatch (160 packs)', meta: '10:45 PM • Singanallur Unit A' },
      { label: 'Wave 2 Dispatch (120 packs)', meta: '11:45 PM • Avinashi Rd Wing' },
      { label: 'Packaging Format', meta: 'Food-grade thermal-lock containers' },
    ],
    confidence: '98.5% on-time readiness',
  },
]

export const GROUP_PLANNER_SAMPLE = {
  groupName: 'RS Puram Product & Ops Lunch',
  deliveryWindow: 'Thu, 12:30 PM – 12:45 PM',
  location: 'Avinashi Road • Peelamedu Hub, Coimbatore',
  budgetPerPerson: '₹200',
  members: [
    { name: 'Karthik S.', role: 'Product Lead', choice: 'South Indian Meals', tag: 'Full Thali', status: 'Confirmed', initials: 'KS' },
    { name: 'Divya R.', role: 'Frontend Eng', choice: 'Masala Dosa + Filter Coffee', tag: 'Vegetarian', status: 'Confirmed', initials: 'DR' },
    { name: 'Praveen K.', role: 'UX Designer', choice: 'Chicken Biryani', tag: 'High-Protein', status: 'Confirmed', initials: 'PK' },
    { name: 'Nandhini M.', role: 'Ops Analyst', choice: 'Pending selection', tag: 'Mini Meals', status: 'Invited', initials: 'NM' },
  ],
  summary: {
    totalHeadcount: 18,
    confirmed: 15,
    avgCost: '₹155',
    consolidatedVendors: 2,
  },
}

export const VENDOR_FORECAST_DATA = {
  vendorName: 'Kovai Spice Kitchen — RS Puram, Coimbatore',
  accuracy: '96.4%',
  wasteSaved: '31%',
  weeklySeries: [
    { day: 'Mon', predicted: 420, baseline: 490 },
    { day: 'Tue', predicted: 485, baseline: 530 },
    { day: 'Wed', predicted: 540, baseline: 600 },
    { day: 'Thu', predicted: 590, baseline: 615 },
    { day: 'Fri', predicted: 460, baseline: 540 },
    { day: 'Sat', predicted: 280, baseline: 340 },
    { day: 'Sun', predicted: 240, baseline: 300 },
  ],
  alerts: [
    {
      title: 'Thursday Lunch Surge (+18%)',
      detail: 'Peelamedu IT Park event detected — recommend +75 South Indian Meals prep.',
      tone: 'amber',
    },
    {
      title: 'Friday Evening Tiffin Peak',
      detail: 'Gandhipuram commuter rush — increase Ghee Roast & Filter Coffee batter by 15%.',
      tone: 'emerald',
    },
  ],
}

export const SECTORS = [
  {
    id: 'education',
    name: 'Education',
    headline: 'Smart campus dining across Coimbatore colleges & schools',
    description:
      'Automate hostel & mess meal planning, balance student tiffin budgets, and predict dining hall rush hours in Peelamedu and Gandhipuram.',
    metrics: [
      { label: 'Food Waste Cut', value: '28%' },
      { label: 'Allergen Accuracy', value: '99.9%' },
    ],
    features: ['Parent & student meal portals', 'Exam-week demand forecasting', 'Hygienic tiffin & meal batching'],
    color: 'emerald',
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    headline: 'Clinical-grade South Indian nutrition for patients & staff',
    description:
      'Match patient nutrition orders against low-sodium, diabetic, and soft-diet rules while keeping 24/7 hospital staff fueled.',
    metrics: [
      { label: 'Order Precision', value: '99.4%' },
      { label: 'Tray Turnaround', value: '-22%' },
    ],
    features: ['Therapeutic diet rule engine', 'Ward-level batch scheduling', 'Night-shift clinician tiffin & coffee'],
    color: 'teal',
  },
  {
    id: 'corporate',
    name: 'Corporate',
    headline: 'Hybrid-aware workplace dining along Avinashi Road & TIDEL Park',
    description:
      'Sync office attendance trends with local Coimbatore kitchens so every in-office workday lunch feels effortless.',
    metrics: [
      { label: 'Hybrid Forecast Fit', value: '95%' },
      { label: 'Employee Satisfaction', value: '4.9/5' },
    ],
    features: ['Group lunch planner & INR stipends', 'Multi-vendor consolidated drop-off', 'Per-department cost analytics'],
    color: 'amber',
  },
  {
    id: 'retail',
    name: 'Retail',
    headline: 'Food-court velocity & fresh counter intelligence',
    description:
      'Optimize express tiffin & beverage counters across RS Puram & Race Course retail hubs with hourly SKU velocity tracking.',
    metrics: [
      { label: 'Margin Lift', value: '+14%' },
      { label: 'Shrinkage Reduction', value: '33%' },
    ],
    features: ['Hourly SKU velocity tracking', 'Automated batter & prep cues', 'Cross-branch trend benchmarking'],
    color: 'emerald',
  },
  {
    id: 'industrial',
    name: 'Industrial',
    headline: 'High-volume shift fueling for Singanallur & Kurichi plants',
    description:
      'Coordinate hot, energy-dense South Indian meal waves around 24/7 manufacturing shift handoffs and plant canteens.',
    metrics: [
      { label: 'On-Time Shift Waves', value: '99.6%' },
      { label: 'Cost Variance', value: '<2%' },
    ],
    features: ['Multi-shift batch staging', 'High-energy macro profiling', 'Fast canteen check-ins'],
    color: 'slate',
  },
]

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Connect Your Ecosystem',
    description:
      'Onboard your Coimbatore organization, dietary policies, and preferred local South Indian culinary partners in minutes.',
  },
  {
    step: '02',
    title: 'Discover & Personalize',
    description:
      'Teams, students, or patients browse fresh tiffin, dosa, meals, and biryani filtered by budget and dietary preferences.',
  },
  {
    step: '03',
    title: 'Plan Groups Effortlessly',
    description:
      'Consolidate individual preferences into unified group orders with automated INR stipend rules and timed delivery waves.',
  },
  {
    step: '04',
    title: 'Predict & Eliminate Waste',
    description:
      'Kitchens receive AI-driven demand curves ahead of prep windows—cutting overproduction while keeping quality peak.',
  },
]
