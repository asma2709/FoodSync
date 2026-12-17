import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { ToastContainer } from '../components/common/ToastContainer'
import {
  INITIAL_ORG_PROFILE,
  INITIAL_ORG_LOCATIONS,
  INITIAL_ORG_VENDORS,
  INITIAL_ORG_MEMBERS,
  INITIAL_FOOD_SERVICES,
  INITIAL_ORG_SETTINGS,
} from '../data/orgDashboardData'
import { INITIAL_VENDOR_OFFERS, INITIAL_STORE_SETTINGS } from '../data/vendorDashboardData'
import {
  authApi,
  foodsApi,
  ordersApi,
  vendorsApi,
  setStoredToken,
  getStoredToken,
} from '../services/api'

const STORAGE_KEY = 'foodsync_prototype_store_v1'
const CART_STORAGE_KEY = 'foodsync_cart_v1'

function normalizeRole(role) {
  if (role === 'organization_admin') return 'org_admin'
  return role
}

function toBackendRole(role) {
  if (role === 'org_admin') return 'organization_admin'
  return role
}

export function normalizeFoodFromApi(item) {
  return {
    id: item.id,
    vendorId: item.vendor_id,
    vendorUserId: item.vendor_user_id,
    vendor: item.vendor_name,
    name: item.name,
    description: item.description || '',
    price: Number(item.price),
    category: item.category,
    isVeg: Boolean(item.is_veg),
    prepTime: item.prep_time || '12 min',
    calories: item.calories ?? 450,
    protein: item.protein || '24g',
    dietaryTags: item.dietary_tags || [],
    stockQuantity: item.stock_quantity ?? 25,
    available: Boolean(item.is_available),
    image: item.image_url || '/images/hero-meals.jpg',
    rating: item.rating ?? 4.8,
    ordersToday: 0,
  }
}

export function normalizeOrderFromApi(order) {
  const created = order.created_at ? new Date(order.created_at) : new Date()
  return {
    id: order.id,
    orderNumber: order.order_number,
    customerUserId: order.customer_user_id,
    customerName: order.customer_name,
    customerEmail: order.customer_email,
    vendorId: order.vendor_id,
    vendor: order.vendor_name,
    organization: order.organization_name,
    location: order.location,
    deliveryNotes: order.delivery_notes || '',
    items: (order.items || []).map((i) => ({
      id: i.food_id,
      name: i.name,
      qty: i.quantity,
      price: Number(i.unit_price),
      lineTotal: Number(i.line_total),
      image: i.image_url || '/images/hero-meals.jpg',
    })),
    total: Number(order.total_amount),
    status: order.status,
    paymentStatus: order.payment_status || 'pending_integration',
    createdAt: order.created_at,
    timeLabel: created.toLocaleString([], {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }),
  }
}

function normalizeUserFromApi(user) {
  if (!user) return null
  return {
    id: user.id,
    fullName: user.full_name,
    email: user.email,
    phone: user.phone,
    role: normalizeRole(user.role),
    vendorName: user.vendor_name || null,
    organizationName: user.organization_name || INITIAL_ORG_PROFILE.name,
  }
}

function getInitialCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function sanitizeLocationText(value, fallback = 'Coimbatore, Tamil Nadu') {
  if (typeof value !== 'string') return fallback
  if (/techpark/i.test(value) || /building\s*4/i.test(value)) {
    return fallback
  }
  return value
}

function sanitizeLegacyPrototypeState(parsed) {
  const rawLocations = Array.isArray(parsed.locations) ? parsed.locations : INITIAL_ORG_LOCATIONS
  const hasLegacyLocation = rawLocations.some(
    (loc) => /techpark/i.test(loc?.name || '') || /techpark/i.test(loc?.address || '')
  )
  const locations = hasLegacyLocation ? INITIAL_ORG_LOCATIONS : rawLocations

  const orgProfile = parsed.orgProfile
    ? {
        ...parsed.orgProfile,
        headquarters: sanitizeLocationText(
          parsed.orgProfile.headquarters,
          INITIAL_ORG_PROFILE.headquarters
        ),
      }
    : INITIAL_ORG_PROFILE

  const storeSettings = parsed.storeSettings
    ? {
        ...parsed.storeSettings,
        location: sanitizeLocationText(
          parsed.storeSettings.location,
          INITIAL_STORE_SETTINGS.location
        ),
      }
    : INITIAL_STORE_SETTINGS

  const vendors = Array.isArray(parsed.vendors)
    ? parsed.vendors.map((v) => ({
        ...v,
        assignedLocations: Array.isArray(v.assignedLocations)
          ? v.assignedLocations.map((loc) =>
              sanitizeLocationText(loc, 'RS Puram, Coimbatore, Tamil Nadu')
            )
          : v.assignedLocations,
      }))
    : INITIAL_ORG_VENDORS

  const members = Array.isArray(parsed.members)
    ? parsed.members.map((m) => ({
        ...m,
        location: sanitizeLocationText(m.location, 'RS Puram, Coimbatore, Tamil Nadu'),
      }))
    : INITIAL_ORG_MEMBERS

  const currentUser = parsed.currentUser
    ? {
        ...parsed.currentUser,
        organizationName: sanitizeLocationText(
          parsed.currentUser.organizationName,
          INITIAL_ORG_PROFILE.name
        ),
      }
    : null

  return {
    currentUser,
    orgProfile,
    locations,
    vendors,
    members,
    services: parsed.services || INITIAL_FOOD_SERVICES,
    orgSettings: parsed.orgSettings || INITIAL_ORG_SETTINGS,
    vendorOffers: parsed.vendorOffers || INITIAL_VENDOR_OFFERS,
    storeSettings,
  }
}

function getInitialPrototypeState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (parsed && typeof parsed === 'object') {
        return sanitizeLegacyPrototypeState(parsed)
      }
    }
  } catch {
    // Fallback
  }

  return {
    currentUser: null,
    orgProfile: INITIAL_ORG_PROFILE,
    locations: INITIAL_ORG_LOCATIONS,
    vendors: INITIAL_ORG_VENDORS,
    members: INITIAL_ORG_MEMBERS,
    services: INITIAL_FOOD_SERVICES,
    orgSettings: INITIAL_ORG_SETTINGS,
    vendorOffers: INITIAL_VENDOR_OFFERS,
    storeSettings: INITIAL_STORE_SETTINGS,
  }
}

const FoodSyncContext = createContext(null)

export function FoodSyncProvider({ children }) {
  const [state, setState] = useState(getInitialPrototypeState)
  const [cartItems, setCartItems] = useState(getInitialCart)
  const [menuItems, setMenuItems] = useState([])
  const [foodsLoading, setFoodsLoading] = useState(false)
  const [foodsError, setFoodsError] = useState('')
  const [vendorMenuItems, setVendorMenuItems] = useState([])
  const [vendorMenuLoading, setVendorMenuLoading] = useState(false)
  const [vendorMenuError, setVendorMenuError] = useState('')
  const [vendorProfile, setVendorProfile] = useState(null)
  const [orders, setOrders] = useState([])
  const [ordersLoading, setOrdersLoading] = useState(false)
  const [ordersError, setOrdersError] = useState('')
  const [toasts, setToasts] = useState([])

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const showToast = useCallback((message, type = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    setToasts((prev) => [...prev.slice(-3), { id, message, type }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 3500)
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // Ignore storage quota errors
    }
  }, [state])

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems))
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems])

  // --- Cart Actions ---
  function addToCart(item, qtyToAdd = 1) {
    setCartItems((prev) => {
      const existing = prev.find((c) => c.id === item.id)
      if (existing) {
        return prev.map((c) => (c.id === item.id ? { ...c, qty: c.qty + qtyToAdd } : c))
      }
      return [...prev, { ...item, qty: qtyToAdd }]
    })
    showToast(`Added "${item.name}" to your cart`)
  }

  function updateCartQty(id, nextQty) {
    if (nextQty <= 0) {
      setCartItems((prev) => prev.filter((c) => c.id !== id))
      return
    }
    setCartItems((prev) => prev.map((c) => (c.id === id ? { ...c, qty: nextQty } : c)))
  }

  function removeFromCart(id) {
    setCartItems((prev) => prev.filter((c) => c.id !== id))
  }

  function clearCart() {
    setCartItems([])
  }

  // --- API Data Fetchers ---
  const fetchFoods = useCallback(async (params = {}) => {
    setFoodsLoading(true)
    setFoodsError('')
    try {
      const data = await foodsApi.browse(params)
      setMenuItems(data.map(normalizeFoodFromApi))
    } catch (err) {
      setFoodsError(err.message || 'Failed to load food items from API.')
    } finally {
      setFoodsLoading(false)
    }
  }, [])

  const fetchVendorMenu = useCallback(async (params = {}) => {
    if (!getStoredToken()) return
    setVendorMenuLoading(true)
    setVendorMenuError('')
    try {
      const data = await foodsApi.getVendorMenu(params)
      setVendorMenuItems(data.map(normalizeFoodFromApi))
    } catch (err) {
      setVendorMenuError(err.message || 'Failed to load vendor menu.')
    } finally {
      setVendorMenuLoading(false)
    }
  }, [])

  const fetchVendorProfile = useCallback(async () => {
    if (!getStoredToken()) return
    try {
      const profile = await vendorsApi.getMine()
      setVendorProfile(profile)
      setState((prev) => ({
        ...prev,
        storeSettings: {
          ownerName: profile.owner_name || prev.storeSettings.ownerName,
          storeName: profile.store_name || prev.storeSettings.storeName,
          description: profile.description || prev.storeSettings.description,
          email: profile.contact_email || prev.storeSettings.email,
          phone: profile.contact_phone || prev.storeSettings.phone,
          hours: profile.operating_hours || prev.storeSettings.hours,
          location: profile.location || prev.storeSettings.location,
        },
      }))
    } catch {
      // Ignore if backend unavailable
    }
  }, [])

  const fetchCustomerOrders = useCallback(async () => {
    if (!getStoredToken()) return
    setOrdersLoading(true)
    setOrdersError('')
    try {
      const data = await ordersApi.getMyOrders()
      setOrders(data.map(normalizeOrderFromApi))
    } catch (err) {
      setOrdersError(err.message || 'Failed to load orders.')
    } finally {
      setOrdersLoading(false)
    }
  }, [])

  const fetchVendorOrders = useCallback(async () => {
    if (!getStoredToken()) return
    setOrdersLoading(true)
    setOrdersError('')
    try {
      const data = await ordersApi.getVendorOrders()
      setOrders(data.map(normalizeOrderFromApi))
    } catch (err) {
      setOrdersError(err.message || 'Failed to load vendor orders.')
    } finally {
      setOrdersLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchFoods({ available_only: false })
  }, [fetchFoods])

  useEffect(() => {
    if (!getStoredToken()) return
    if (state.currentUser?.role === 'customer') {
      fetchCustomerOrders()
    } else if (state.currentUser?.role === 'vendor') {
      fetchVendorProfile()
      fetchVendorMenu()
      fetchVendorOrders()
    }
  }, [
    state.currentUser?.role,
    fetchCustomerOrders,
    fetchVendorProfile,
    fetchVendorMenu,
    fetchVendorOrders,
  ])

  // --- Real JWT Auth Actions ---
  async function login({ email, password }) {
    try {
      const res = await authApi.login(email, password)
      setStoredToken(res.access_token)
      const sessionUser = normalizeUserFromApi(res.user)
      setState((prev) => ({ ...prev, currentUser: sessionUser }))
      return { ok: true, user: sessionUser }
    } catch (err) {
      return {
        ok: false,
        error: err.message || 'Unable to sign in. Check credentials and backend server.',
      }
    }
  }

  async function register({ fullName, email, phone, password, accountType }) {
    try {
      const res = await authApi.register({
        full_name: fullName.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        password,
        role: toBackendRole(accountType),
      })
      setStoredToken(res.access_token)
      const sessionUser = normalizeUserFromApi(res.user)

      setState((prev) => {
        const nextVendors =
          sessionUser.role === 'vendor'
            ? [
                {
                  id: `ov-${Date.now()}`,
                  name: sessionUser.vendorName || `${sessionUser.fullName}'s Kitchen`,
                  cuisine: 'Fresh Multi-Sector Kitchen (New Applicant)',
                  email: sessionUser.email,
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

        return {
          ...prev,
          currentUser: sessionUser,
          vendors: nextVendors,
        }
      })

      return { ok: true, user: sessionUser }
    } catch (err) {
      return {
        ok: false,
        error: err.message || 'Registration failed.',
      }
    }
  }

  function logout() {
    setStoredToken('')
    setVendorMenuItems([])
    setVendorProfile(null)
    setOrders([])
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
        logoInitials:
          orgName
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map((w) => w[0]?.toUpperCase() || '')
            .join('') || 'FS',
      },
      currentUser: prev.currentUser
        ? { ...prev.currentUser, organizationName: orgName.trim() }
        : prev.currentUser,
      locations: prev.locations.some(
        (l) => l.name.toLowerCase() === location.trim().toLowerCase()
      )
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

  // --- Real MongoDB-backed Customer Checkout & Vendor Order Status ---
  async function placeCustomerOrder({ location, deliveryNotes = '' }) {
    if (!cartItems || cartItems.length === 0) {
      return { ok: false, error: 'Cannot place an empty order. Add at least one item.' }
    }

    try {
      const created = await ordersApi.create({
        items: cartItems.map((i) => ({
          food_id: i.id,
          quantity: Number(i.qty),
        })),
        location,
        organization_name: state.orgProfile.name,
        delivery_notes: deliveryNotes,
      })

      const normalized = created.map(normalizeOrderFromApi)
      setOrders((prev) => [...normalized, ...prev])
      setCartItems([])
      fetchFoods({ available_only: false })
      return { ok: true, orders: normalized }
    } catch (err) {
      return { ok: false, error: err.message || 'Failed to place order.' }
    }
  }

  async function updateOrderStatus(orderId, nextStatus) {
    const updated = await ordersApi.updateStatus(orderId, nextStatus)
    const normalized = normalizeOrderFromApi(updated)
    setOrders((prev) => prev.map((o) => (o.id === orderId ? normalized : o)))
    return normalized
  }

  // --- Real MongoDB-backed Vendor Menu CRUD ---
  async function addMenuItem(payload) {
    const created = await foodsApi.create({
      name: payload.name,
      description: payload.description,
      price: Number(payload.price),
      category: payload.category,
      is_veg: Boolean(payload.isVeg),
      prep_time: payload.prepTime || '12 min',
      stock_quantity: Number(payload.stockQuantity ?? 25),
      is_available: Boolean(payload.available),
      image_url: payload.image || '/images/hero-meals.jpg',
    })
    const normalized = normalizeFoodFromApi(created)
    setVendorMenuItems((prev) => [normalized, ...prev])
    setMenuItems((prev) => [normalized, ...prev])
    return normalized
  }

  async function updateMenuItem(id, payload) {
    const updated = await foodsApi.update(id, {
      name: payload.name,
      description: payload.description,
      price: Number(payload.price),
      category: payload.category,
      is_veg: Boolean(payload.isVeg),
      prep_time: payload.prepTime,
      stock_quantity:
        payload.stockQuantity !== undefined ? Number(payload.stockQuantity) : undefined,
      is_available: payload.available,
      image_url: payload.image,
    })
    const normalized = normalizeFoodFromApi(updated)
    setVendorMenuItems((prev) => prev.map((item) => (item.id === id ? normalized : item)))
    setMenuItems((prev) => prev.map((item) => (item.id === id ? normalized : item)))
    return normalized
  }

  async function deleteMenuItem(id) {
    await foodsApi.remove(id)
    setVendorMenuItems((prev) => prev.filter((item) => item.id !== id))
    setMenuItems((prev) => prev.filter((item) => item.id !== id))
  }

  async function toggleMenuAvailability(id, stockQuantity) {
    const payload = stockQuantity !== undefined ? { stock_quantity: Number(stockQuantity) } : {}
    const updated = await foodsApi.toggleAvailability(id, payload)
    const normalized = normalizeFoodFromApi(updated)
    setVendorMenuItems((prev) => prev.map((item) => (item.id === id ? normalized : item)))
    setMenuItems((prev) => prev.map((item) => (item.id === id ? normalized : item)))
    return normalized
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

  async function saveStoreSettings(nextSettings) {
    const updated = await vendorsApi.updateMine({
      owner_name: nextSettings.ownerName,
      store_name: nextSettings.storeName,
      description: nextSettings.description,
      contact_email: nextSettings.email,
      contact_phone: nextSettings.phone,
      operating_hours: nextSettings.hours,
      location: nextSettings.location,
    })
    setVendorProfile(updated)
    setState((prev) => ({
      ...prev,
      storeSettings: nextSettings,
      currentUser: prev.currentUser
        ? { ...prev.currentUser, vendorName: updated.store_name }
        : prev.currentUser,
    }))
    fetchFoods({ available_only: false })
    fetchVendorMenu()
  }

  // --- Organization Admin Actions ---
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
    cartItems,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    menuItems,
    foodsLoading,
    foodsError,
    vendorMenuItems,
    vendorMenuLoading,
    vendorMenuError,
    vendorProfile,
    orders,
    ordersLoading,
    ordersError,
    fetchFoods,
    fetchVendorMenu,
    fetchVendorProfile,
    fetchCustomerOrders,
    fetchVendorOrders,
    showToast,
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

  return (
    <FoodSyncContext.Provider value={value}>
      {children}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </FoodSyncContext.Provider>
  )
}

export function useFoodSync() {
  const ctx = useContext(FoodSyncContext)
  if (!ctx) {
    throw new Error('useFoodSync must be used within a FoodSyncProvider')
  }
  return ctx
}
