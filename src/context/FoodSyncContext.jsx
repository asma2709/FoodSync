import { createContext, useContext, useState, useEffect } from 'react'
import {
  INITIAL_ORG_PROFILE,
  INITIAL_ORG_LOCATIONS,
  INITIAL_ORG_VENDORS,
  INITIAL_ORG_MEMBERS,
  INITIAL_FOOD_SERVICES,
  INITIAL_ORG_SETTINGS,
} from '../data/orgDashboardData'
import { INITIAL_VENDOR_OFFERS, INITIAL_STORE_SETTINGS } from '../data/vendorDashboardData'
import { CUSTOMER_FOOD_ITEMS } from '../data/customerDashboardData'

const STORAGE_KEY = 'foodsync_prototype_store_v1'

const SEED_USERS = [
  {
    id: 'u-cust-1',
    fullName: 'Aarav Sharma',
    email: 'customer@foodsync.io',
    phone: '+1 (555) 201-4400',
    password: 'password123',
    role: 'customer',
  },
  {
    id: 'u-vend-1',
    fullName: 'Chef Elena Rostova',
    email: 'vendor@foodsync.io',
    phone: '+1 (555) 892-3410',
    password: 'password123',
    role: 'vendor',
    vendorName: 'Verdant Kitchen',
  },
  {
    id: 'u-org-1',
    fullName: 'Marcus Vance',
    email: 'admin@foodsync.io',
    phone: '+1 (555) 402-8810',
    password: 'password123',
    role: 'org_admin',
    organizationName: 'Meridian Multi-Sector Campus',
  },
]

const SEED_ORDERS = [
  {
    id: 'FS-4092',
    customerName: 'Aarav Sharma',
    customerEmail: 'customer@foodsync.io',
    vendor: 'Verdant Kitchen',
    organization: 'Meridian Multi-Sector Campus',
    location: 'TechPark Building 4',
    items: [
      { id: 'med-chicken-farro', name: 'Mediterranean Herb Chicken & Farro Bowl', qty: 2, price: 11.5 },
      { id: 'avocado-kale-caesar', name: 'Charred Avocado & Crispy Chickpea Caesar', qty: 1, price: 9.5 },
    ],
    total: 32.5,
    status: 'Pending',
    createdAt: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
    timeLabel: '2 mins ago',
  },
  {
    id: 'FS-4091',
    customerName: 'Maya Lin',
    customerEmail: 'maya.lin@meridiancampus.org',
    vendor: 'Nori & Sprout',
    organization: 'Meridian Multi-Sector Campus',
    location: 'Greenfield North Hall',
    items: [{ id: 'miso-tofu-soba', name: 'Miso-Glazed Tofu & Sesame Soba Bowl', qty: 4, price: 10.25 }],
    total: 41.0,
    status: 'Accepted',
    createdAt: new Date(Date.now() - 8 * 60 * 1000).toISOString(),
    timeLabel: '8 mins ago',
  },
  {
    id: 'FS-4090',
    customerName: 'Liam Carter',
    customerEmail: 'liam.carter@meridiancampus.org',
    vendor: 'CarePlate Culinary',
    organization: 'Meridian Multi-Sector Campus',
    location: 'Metro Health Wing B',
    items: [{ id: 'herb-salmon-plate', name: 'Herb-Roasted Salmon & Sweet Potato Mash', qty: 2, price: 13.75 }],
    total: 27.5,
    status: 'Preparing',
    createdAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    timeLabel: '15 mins ago',
  },
  {
    id: 'FS-4089',
    customerName: 'Priya Nair',
    customerEmail: 'priya.nair@meridiancampus.org',
    vendor: 'Verdant Kitchen',
    organization: 'Meridian Multi-Sector Campus',
    location: 'TechPark Building 4',
    items: [{ id: 'avocado-kale-caesar', name: 'Charred Avocado & Crispy Chickpea Caesar', qty: 2, price: 9.5 }],
    total: 19.0,
    status: 'Ready',
    createdAt: new Date(Date.now() - 22 * 60 * 1000).toISOString(),
    timeLabel: '22 mins ago',
  },
  {
    id: 'FS-4084',
    customerName: 'Aarav Sharma',
    customerEmail: 'customer@foodsync.io',
    vendor: 'Verdant Kitchen',
    organization: 'Meridian Multi-Sector Campus',
    location: 'TechPark Building 4',
    items: [{ id: 'med-chicken-farro', name: 'Mediterranean Herb Chicken & Farro Bowl', qty: 1, price: 11.5 }],
    total: 11.5,
    status: 'Completed',
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    timeLabel: 'Yesterday',
  },
]

const SEED_MENU_ITEMS = CUSTOMER_FOOD_ITEMS.map((item, idx) => ({
  ...item,
  description:
    item.description ||
    `Freshly prepared ${item.category.toLowerCase()} with ${item.protein} protein and ${item.calories} kcal.`,
  ordersToday: Math.max(12, 64 - idx * 7),
}))

function getInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (parsed && typeof parsed === 'object') {
        return {
          users: parsed.users || SEED_USERS,
          currentUser: parsed.currentUser || null,
          orgProfile: parsed.orgProfile || INITIAL_ORG_PROFILE,
          locations: parsed.locations || INITIAL_ORG_LOCATIONS,
          vendors: parsed.vendors || INITIAL_ORG_VENDORS,
          members: parsed.members || INITIAL_ORG_MEMBERS,
          services: parsed.services || INITIAL_FOOD_SERVICES,
          orgSettings: parsed.orgSettings || INITIAL_ORG_SETTINGS,
          menuItems: parsed.menuItems || SEED_MENU_ITEMS,
          orders: parsed.orders || SEED_ORDERS,
          vendorOffers: parsed.vendorOffers || INITIAL_VENDOR_OFFERS,
          storeSettings: parsed.storeSettings || INITIAL_STORE_SETTINGS,
        }
      }
    }
  } catch {
    // Fallback to seed data if localStorage is unavailable or corrupted
  }

  return {
    users: SEED_USERS,
    currentUser: null,
    orgProfile: INITIAL_ORG_PROFILE,
    locations: INITIAL_ORG_LOCATIONS,
    vendors: INITIAL_ORG_VENDORS,
    members: INITIAL_ORG_MEMBERS,
    services: INITIAL_FOOD_SERVICES,
    orgSettings: INITIAL_ORG_SETTINGS,
    menuItems: SEED_MENU_ITEMS,
    orders: SEED_ORDERS,
    vendorOffers: INITIAL_VENDOR_OFFERS,
    storeSettings: INITIAL_STORE_SETTINGS,
  }
}

const FoodSyncContext = createContext(null)

export function FoodSyncProvider({ children }) {
  const [state, setState] = useState(getInitialState)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // Ignore storage quota errors in prototype mode
    }
  }, [state])

  // --- Auth Actions (Prototype localStorage session) ---
  function login({ email, password }) {
    const normalizedEmail = email.trim().toLowerCase()
    const user = state.users.find(
      (u) => u.email.toLowerCase() === normalizedEmail && u.password === password
    )
    if (!user) {
      return { ok: false, error: 'Invalid email or password. Try a demo account below or register.' }
    }
    const sessionUser = {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
      vendorName: user.vendorName || null,
      organizationName: user.organizationName || state.orgProfile.name,
    }
    setState((prev) => ({ ...prev, currentUser: sessionUser }))
    return { ok: true, user: sessionUser }
  }

  function register({ fullName, email, phone, password, accountType }) {
    const normalizedEmail = email.trim().toLowerCase()
    const exists = state.users.some((u) => u.email.toLowerCase() === normalizedEmail)
    if (exists) {
      return { ok: false, error: 'An account with this email already exists.' }
    }

    const vendorName = accountType === 'vendor' ? `${fullName.trim()}'s Kitchen` : null
    const newUser = {
      id: `u-${Date.now()}`,
      fullName: fullName.trim(),
      email: normalizedEmail,
      phone: phone.trim(),
      password,
      role: accountType,
      vendorName,
      organizationName: state.orgProfile.name,
    }

    const sessionUser = {
      id: newUser.id,
      fullName: newUser.fullName,
      email: newUser.email,
      role: newUser.role,
      vendorName,
      organizationName: newUser.organizationName,
    }

    setState((prev) => {
      const nextVendors =
        accountType === 'vendor'
          ? [
              {
                id: `ov-${Date.now()}`,
                name: vendorName,
                cuisine: 'Fresh Multi-Sector Kitchen (New Applicant)',
                email: normalizedEmail,
                approvalStatus: 'Pending',
                active: false,
                assignedLocations: [],
                rating: 5.0,
                ordersThisWeek: 0,
                onTimeRate: 'New Applicant',
              },
              ...prev.vendors,
            ]
          : prev.vendors

      const nextMembers =
        accountType === 'customer'
          ? [
              {
                id: `mem-${Date.now()}`,
                name: newUser.fullName,
                email: normalizedEmail,
                location: prev.locations[0]?.name || 'TechPark Building 4',
                role: 'Member',
                dietary: 'No Restrictions',
                active: true,
                ordersCount: 0,
              },
              ...prev.members,
            ]
          : prev.members

      return {
        ...prev,
        users: [...prev.users, newUser],
        currentUser: sessionUser,
        vendors: nextVendors,
        members: nextMembers,
      }
    })

    return { ok: true, user: sessionUser }
  }

  function logout() {
    setState((prev) => ({ ...prev, currentUser: null }))
  }

  function completeOrganizationSetup({ orgName, orgTypeLabel, orgEmail, location, branches }) {
    setState((prev) => ({
      ...prev,
      orgProfile: {
        ...prev.orgProfile,
        name: orgName.trim(),
        sector: orgTypeLabel || prev.orgProfile.sector,
        email: orgEmail.trim(),
        headquarters: location.trim(),
        logoInitials: orgName
          .trim()
          .split(/\s+/)
          .slice(0, 2)
          .map((w) => w[0]?.toUpperCase() || '')
          .join('') || 'FS',
      },
      currentUser: prev.currentUser
        ? { ...prev.currentUser, organizationName: orgName.trim() }
        : prev.currentUser,
      locations:
        prev.locations.some((l) => l.name.toLowerCase() === location.trim().toLowerCase())
          ? prev.locations
          : [
              {
                id: `loc-${Date.now()}`,
                name: `${orgName.trim()} — Primary (${branches} ${Number(branches) === 1 ? 'Branch' : 'Branches'})`,
                address: location.trim(),
                assignedVendors: prev.vendors
                  .filter((v) => v.approvalStatus === 'Approved')
                  .slice(0, 2)
                  .map((v) => v.name),
                active: true,
                dailyOrders: 0,
                membersCount: 1,
              },
              ...prev.locations,
            ],
    }))
  }

  // --- Shared Customer -> Vendor -> Org Order Flow ---
  function placeCustomerOrder({ cartItems, location }) {
    if (!cartItems || cartItems.length === 0) {
      return { ok: false, error: 'Cannot place an empty order. Add at least one item.' }
    }

    const customerName = state.currentUser?.fullName || 'Guest Diner'
    const customerEmail = state.currentUser?.email || 'guest@foodsync.io'
    const organization = state.orgProfile.name

    // Group cart items by vendor so each vendor receives its own order
    const byVendor = cartItems.reduce((acc, item) => {
      const vName = item.vendor || 'Verdant Kitchen'
      if (!acc[vName]) acc[vName] = []
      acc[vName].push(item)
      return acc
    }, {})

    const createdOrders = Object.entries(byVendor).map(([vendorName, items], idx) => {
      const total = items.reduce((sum, i) => sum + i.price * i.qty, 0)
      return {
        id: `FS-${Math.floor(4100 + Math.random() * 5800) + idx}`,
        customerName,
        customerEmail,
        vendor: vendorName,
        organization,
        location,
        items: items.map((i) => ({
          id: i.id,
          name: i.name,
          qty: i.qty,
          price: i.price,
        })),
        total,
        status: 'Pending',
        createdAt: new Date().toISOString(),
        timeLabel: 'Just now',
      }
    })

    setState((prev) => ({
      ...prev,
      orders: [...createdOrders, ...prev.orders],
    }))

    return { ok: true, orders: createdOrders }
  }

  function updateOrderStatus(orderId, nextStatus) {
    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) => (o.id === orderId ? { ...o, status: nextStatus } : o)),
    }))
  }

  // --- Shared Menu CRUD ---
  function addMenuItem(payload) {
    const vendorName = state.currentUser?.vendorName || 'Verdant Kitchen'
    setState((prev) => ({
      ...prev,
      menuItems: [
        {
          ...payload,
          id: `v-item-${Date.now()}`,
          vendor: vendorName,
          calories: 480,
          protein: '28g',
          rating: 5.0,
          ordersToday: 0,
        },
        ...prev.menuItems,
      ],
    }))
  }

  function updateMenuItem(id, payload) {
    setState((prev) => ({
      ...prev,
      menuItems: prev.menuItems.map((item) => (item.id === id ? { ...item, ...payload } : item)),
    }))
  }

  function deleteMenuItem(id) {
    setState((prev) => ({
      ...prev,
      menuItems: prev.menuItems.filter((item) => item.id !== id),
    }))
  }

  function toggleMenuAvailability(id) {
    setState((prev) => ({
      ...prev,
      menuItems: prev.menuItems.map((item) =>
        item.id === id ? { ...item, available: !item.available } : item
      ),
    }))
  }

  // --- Vendor Offers & Store Settings ---
  function addVendorOffer(payload) {
    setState((prev) => ({
      ...prev,
      vendorOffers: [{ ...payload, id: `vo-${Date.now()}`, active: true }, ...prev.vendorOffers],
    }))
  }

  function toggleVendorOffer(id) {
    setState((prev) => ({
      ...prev,
      vendorOffers: prev.vendorOffers.map((o) =>
        o.id === id ? { ...o, active: !o.active } : o
      ),
    }))
  }

  function deleteVendorOffer(id) {
    setState((prev) => ({
      ...prev,
      vendorOffers: prev.vendorOffers.filter((o) => o.id !== id),
    }))
  }

  function saveStoreSettings(nextSettings) {
    setState((prev) => ({ ...prev, storeSettings: nextSettings }))
  }

  // --- Organization Admin Actions (Locations, Members, Vendors & Approvals, Services, Settings) ---
  function saveOrgProfile(nextProfile) {
    setState((prev) => ({ ...prev, orgProfile: nextProfile }))
  }

  function addLocation(payload) {
    setState((prev) => ({
      ...prev,
      locations: [
        { ...payload, id: `loc-${Date.now()}`, dailyOrders: 0, membersCount: 0 },
        ...prev.locations,
      ],
    }))
  }

  function updateLocation(id, payload) {
    setState((prev) => ({
      ...prev,
      locations: prev.locations.map((loc) => (loc.id === id ? { ...loc, ...payload } : loc)),
    }))
  }

  function deleteLocation(id) {
    setState((prev) => ({
      ...prev,
      locations: prev.locations.filter((loc) => loc.id !== id),
    }))
  }

  function toggleLocationStatus(id) {
    setState((prev) => ({
      ...prev,
      locations: prev.locations.map((loc) =>
        loc.id === id ? { ...loc, active: !loc.active } : loc
      ),
    }))
  }

  function changeMemberRole(id, nextRole) {
    setState((prev) => ({
      ...prev,
      members: prev.members.map((m) => (m.id === id ? { ...m, role: nextRole } : m)),
    }))
  }

  function toggleMemberStatus(id) {
    setState((prev) => ({
      ...prev,
      members: prev.members.map((m) => (m.id === id ? { ...m, active: !m.active } : m)),
    }))
  }

  function approveVendor(id) {
    setState((prev) => ({
      ...prev,
      vendors: prev.vendors.map((v) =>
        v.id === id
          ? { ...v, approvalStatus: 'Approved', active: true, onTimeRate: '98.0%' }
          : v
      ),
    }))
  }

  function rejectVendor(id) {
    setState((prev) => ({
      ...prev,
      vendors: prev.vendors.map((v) =>
        v.id === id ? { ...v, approvalStatus: 'Rejected', active: false } : v
      ),
    }))
  }

  function toggleVendorActive(id) {
    setState((prev) => ({
      ...prev,
      vendors: prev.vendors.map((v) => (v.id === id ? { ...v, active: !v.active } : v)),
    }))
  }

  function assignVendorLocations(vendorId, assignedLocations) {
    setState((prev) => {
      const targetVendor = prev.vendors.find((v) => v.id === vendorId)
      const vendorName = targetVendor?.name

      return {
        ...prev,
        vendors: prev.vendors.map((v) =>
          v.id === vendorId ? { ...v, assignedLocations } : v
        ),
        locations: vendorName
          ? prev.locations.map((loc) => {
              const shouldInclude = assignedLocations.includes(loc.name)
              const hasVendor = loc.assignedVendors.includes(vendorName)
              if (shouldInclude && !hasVendor) {
                return { ...loc, assignedVendors: [...loc.assignedVendors, vendorName] }
              }
              if (!shouldInclude && hasVendor) {
                return {
                  ...loc,
                  assignedVendors: loc.assignedVendors.filter((n) => n !== vendorName),
                }
              }
              return loc
            })
          : prev.locations,
      }
    })
  }

  function toggleFoodService(id) {
    setState((prev) => ({
      ...prev,
      services: prev.services.map((s) => (s.id === id ? { ...s, active: !s.active } : s)),
    }))
  }

  function saveOrgSettings(nextSettings) {
    setState((prev) => ({ ...prev, orgSettings: nextSettings }))
  }

  const value = {
    ...state,
    login,
    register,
    logout,
    completeOrganizationSetup,
    placeCustomerOrder,
    updateOrderStatus,
    addMenuItem,
    updateMenuItem,
    deleteMenuItem,
    toggleMenuAvailability,
    addVendorOffer,
    toggleVendorOffer,
    deleteVendorOffer,
    saveStoreSettings,
    saveOrgProfile,
    addLocation,
    updateLocation,
    deleteLocation,
    toggleLocationStatus,
    changeMemberRole,
    toggleMemberStatus,
    approveVendor,
    rejectVendor,
    toggleVendorActive,
    assignVendorLocations,
    toggleFoodService,
    saveOrgSettings,
  }

  return <FoodSyncContext.Provider value={value}>{children}</FoodSyncContext.Provider>
}

export function useFoodSync() {
  const ctx = useContext(FoodSyncContext)
  if (!ctx) {
    throw new Error('useFoodSync must be used within a FoodSyncProvider')
  }
  return ctx
}
