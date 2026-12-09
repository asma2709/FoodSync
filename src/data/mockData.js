export const DISCOVERY_MEALS = [
  {
    id: 'med-farro-bowl',
    name: 'Mediterranean Herb Chicken & Farro Bowl',
    vendor: 'Verdant Kitchen • Campus & Corporate',
    sector: 'Corporate',
    dietary: ['High-Protein', 'Nut-Free'],
    calories: 560,
    protein: '42g',
    price: '$11.50',
    rating: 4.9,
    prepTime: '12 min',
    demandBadge: 'High Demand',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80',
    allergens: ['Dairy (Feta optional)', 'Gluten (Farro)'],
  },
  {
    id: 'miso-tofu-soba',
    name: 'Miso-Glazed Tofu & Sesame Soba Bowl',
    vendor: 'Nori & Sprout • Retail & Education',
    sector: 'Education',
    dietary: ['Plant-Based', 'Dairy-Free'],
    calories: 490,
    protein: '26g',
    price: '$10.25',
    rating: 4.8,
    prepTime: '10 min',
    demandBadge: 'Trending',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80',
    allergens: ['Soy', 'Sesame'],
  },
  {
    id: 'recovery-salmon-plate',
    name: 'Herb-Roasted Salmon & Sweet Potato Mash',
    vendor: 'CarePlate Culinary • Healthcare',
    sector: 'Healthcare',
    dietary: ['Gluten-Free', 'Heart-Healthy'],
    calories: 520,
    protein: '38g',
    price: '$13.00',
    rating: 4.9,
    prepTime: '15 min',
    demandBadge: 'Dietitian Pick',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=80',
    allergens: ['Fish'],
  },
]

export const AI_PREVIEW_SCENARIOS = [
  {
    id: 'allergen-audit',
    label: 'Allergen & Nutrition Check',
    sector: 'Healthcare',
    prompt:
      'Filter today’s Ward 4B patient lunch menu for low-sodium (<500mg), gluten-free, and 30g+ protein options.',
    responseTitle: '3 Compliant Menus Matched • Ward 4B Protocol',
    summary:
      'Screened 18 active vendor items against cardiac & celiac dietary rules. Top match keeps sodium at 410mg with 38g lean protein.',
    highlights: [
      { label: 'Herb-Roasted Salmon Plate', meta: '410mg Na • 38g Protein • GF' },
      { label: 'Poached Chicken & Quinoa Broth', meta: '380mg Na • 34g Protein • GF' },
      { label: 'Steamed Cod & Zucchini Ribbons', meta: '350mg Na • 31g Protein • GF' },
    ],
    confidence: '99.2% policy match',
  },
  {
    id: 'campus-budget',
    label: 'Campus Meal Balancing',
    sector: 'Education',
    prompt:
      'Build a 5-day student dining rotation under $9.20/meal with at least 40% plant-forward dishes.',
    responseTitle: 'Weekly Rotation Generated • $8.85 Avg / Meal',
    summary:
      'Balanced macro targets across 1,400 student meal plans while prioritizing local seasonal produce and zero-nut allergen zones.',
    highlights: [
      { label: 'Plant-Forward Share', meta: '46% across 15 rotating entrees' },
      { label: 'Estimated Waste Reduction', meta: '-22% via portion-calibrated prep' },
      { label: 'Unit Cost Savings', meta: '$0.35 below target cap per tray' },
    ],
    confidence: '97.8% budget fit',
  },
  {
    id: 'shift-fuel',
    label: 'Industrial Shift Fueling',
    sector: 'Industrial',
    prompt:
      'Plan high-energy hot meals for 280 night-shift logistics workers arriving at 11:30 PM.',
    responseTitle: 'Night-Shift Batch Plan • 280 Portions Staged',
    summary:
      'Staggered two hot-holding waves (11:15 PM & 12:15 AM) to preserve texture and hit 750–850 kcal recovery targets.',
    highlights: [
      { label: 'Wave 1 Dispatch (160 trays)', meta: '11:15 PM • Dock A & B Canteen' },
      { label: 'Wave 2 Dispatch (120 trays)', meta: '12:15 AM • Packaging Wing' },
      { label: 'Packaging Format', meta: 'Compostable thermal-lock containers' },
    ],
    confidence: '98.5% on-time readiness',
  },
]

export const GROUP_PLANNER_SAMPLE = {
  groupName: 'Product & Design Weekly Sync',
  deliveryWindow: 'Thu, 12:15 PM – 12:30 PM',
  location: 'Building 4 • Floor 3 Commons',
  budgetPerPerson: '$15.00',
  members: [
    { name: 'Maya R.', role: 'Product Lead', choice: 'Mediterranean Herb Chicken Bowl', tag: 'High-Protein', status: 'Confirmed', initials: 'MR' },
    { name: 'Liam K.', role: 'Frontend Eng', choice: 'Miso-Glazed Tofu Soba Bowl', tag: 'Plant-Based', status: 'Confirmed', initials: 'LK' },
    { name: 'Priya S.', role: 'UX Researcher', choice: 'Herb-Roasted Salmon Plate', tag: 'Gluten-Free', status: 'Confirmed', initials: 'PS' },
    { name: 'Daniel T.', role: 'Ops Analyst', choice: 'Pending selection', tag: 'Nut-Free', status: 'Invited', initials: 'DT' },
  ],
  summary: {
    totalHeadcount: 18,
    confirmed: 15,
    avgCost: '$12.40',
    consolidatedVendors: 2,
  },
}

export const VENDOR_FORECAST_DATA = {
  vendorName: 'Verdant Kitchen — Metro Hub',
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
      title: 'Thursday Peak Surge (+18%)',
      detail: 'All-hands campus event detected — recommend +75 chicken farro prep units.',
      tone: 'amber',
    },
    {
      title: 'Friday Afternoon Tapering',
      detail: 'Hybrid attendance dip — trim perishable salad greens order by 14%.',
      tone: 'emerald',
    },
  ],
}

export const SECTORS = [
  {
    id: 'education',
    name: 'Education',
    headline: 'Smart campus dining & K-12 nutrition compliance',
    description:
      'Automate USDA & allergen compliance, balance student meal budgets, and predict dining hall rush hours across semesters.',
    metrics: [
      { label: 'Food Waste Cut', value: '28%' },
      { label: 'Allergen Accuracy', value: '99.9%' },
    ],
    features: ['Parent & student dietary portals', 'Exam-week demand forecasting', 'Zero-nut & allergen zone tagging'],
    color: 'emerald',
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    headline: 'Clinical-grade meal precision for patients & staff',
    description:
      'Match patient nutrition orders against sodium, glycemic, and texture rules while keeping 24/7 hospital staff fueled.',
    metrics: [
      { label: 'Order Precision', value: '99.4%' },
      { label: 'Tray Turnaround', value: '-22%' },
    ],
    features: ['Therapeutic diet rule engine', 'Ward-level batch scheduling', 'Night-shift clinician grab-and-go'],
    color: 'teal',
  },
  {
    id: 'corporate',
    name: 'Corporate',
    headline: 'Hybrid-aware workplace dining & team stipends',
    description:
      'Sync office attendance trends with local culinary partners so every in-office day feels effortless and zero-waste.',
    metrics: [
      { label: 'Hybrid Forecast Fit', value: '95%' },
      { label: 'Employee Satisfaction', value: '4.9/5' },
    ],
    features: ['Group lunch planner & stipends', 'Multi-vendor consolidated drop-off', 'Per-department cost analytics'],
    color: 'amber',
  },
  {
    id: 'retail',
    name: 'Retail',
    headline: 'Fresh-food velocity & dynamic shelf intelligence',
    description:
      'Optimize grab-and-go displays, track hourly SKU sell-through, and prevent end-of-day markdowns across store locations.',
    metrics: [
      { label: 'Margin Lift', value: '+14%' },
      { label: 'Shrinkage Reduction', value: '33%' },
    ],
    features: ['Hourly SKU velocity tracking', 'Automated replenishment cues', 'Cross-store trend benchmarking'],
    color: 'emerald',
  },
  {
    id: 'industrial',
    name: 'Industrial',
    headline: 'High-volume shift fueling for plants & logistics',
    description:
      'Coordinate high-calorie, nutrient-dense meal waves around 24/7 shift handoffs, safety rules, and remote site canteens.',
    metrics: [
      { label: 'On-Time Shift Waves', value: '99.6%' },
      { label: 'Cost Variance', value: '<2%' },
    ],
    features: ['Multi-shift batch staging', 'High-energy macro profiling', 'Offline-resilient kiosk check-ins'],
    color: 'slate',
  },
]

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Connect Your Ecosystem',
    description:
      'Onboard your organization, dietary policies, and preferred local or enterprise culinary vendors in minutes.',
  },
  {
    step: '02',
    title: 'Discover & Personalize',
    description:
      'Teams, students, or patients browse curated menus filtered by allergens, macros, budget, and sustainability.',
  },
  {
    step: '03',
    title: 'Plan Groups Effortlessly',
    description:
      'Consolidate individual preferences into unified group orders with automated stipend rules and timed delivery waves.',
  },
  {
    step: '04',
    title: 'Predict & Eliminate Waste',
    description:
      'Vendors receive AI-driven demand curves ahead of prep windows—cutting overproduction while keeping quality peak.',
  },
]
