import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useFoodSync } from '../context/FoodSyncContext'
import { CustomerSidebar } from '../components/dashboard/CustomerSidebar'
import { CustomerNavbar } from '../components/dashboard/CustomerNavbar'
import { CartDrawer } from '../components/dashboard/CartDrawer'
import { OverviewView } from './dashboard/OverviewView'
import { ExploreFoodView } from './dashboard/ExploreFoodView'
import { AiAssistantView } from './dashboard/AiAssistantView'
import { GroupPlannerView } from './dashboard/GroupPlannerView'
import {
  OrdersView,
  FavoritesView,
  OffersView,
  ProfileView,
} from './dashboard/CustomerSecondaryViews'

export function CustomerDashboardPage() {
  const { locations, placeCustomerOrder } = useFoodSync()
  const activeLocations = locations.filter((l) => l.active)

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedLocation, setSelectedLocation] = useState(
    activeLocations[0]?.name || 'TechPark Building 4'
  )
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [cartItems, setCartItems] = useState([])
  const [cartOpen, setCartOpen] = useState(false)

  function handleAddToCart(item) {
    setCartItems((prev) => {
      const existing = prev.find((c) => c.id === item.id)
      if (existing) {
        return prev.map((c) => (c.id === item.id ? { ...c, qty: c.qty + 1 } : c))
      }
      return [...prev, { ...item, qty: 1 }]
    })
  }

  function handleUpdateQty(id, nextQty) {
    if (nextQty <= 0) {
      setCartItems((prev) => prev.filter((c) => c.id !== id))
      return
    }
    setCartItems((prev) => prev.map((c) => (c.id === id ? { ...c, qty: nextQty } : c)))
  }

  function handleRemoveItem(id) {
    setCartItems((prev) => prev.filter((c) => c.id !== id))
  }

  function handlePlaceOrder() {
    const result = placeCustomerOrder({
      cartItems,
      location: selectedLocation,
    })
    if (result.ok) {
      setCartItems([])
    }
    return result
  }

  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0)
  const addedIds = cartItems.map((item) => item.id)

  return (
    <div className="min-h-screen flex bg-[#FAFAF9]">
      <CustomerSidebar
        mobileOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      <div className="flex flex-1 flex-col min-w-0">
        <CustomerNavbar
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedLocation={selectedLocation}
          onLocationChange={setSelectedLocation}
          cartCount={cartCount}
          onOpenCart={() => setCartOpen(true)}
        />

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 max-w-7xl w-full mx-auto">
          <Routes>
            <Route
              index
              element={
                <OverviewView
                  selectedLocation={selectedLocation}
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  onAddToCart={handleAddToCart}
                  addedIds={addedIds}
                  onSelectCategory={setSelectedCategory}
                />
              }
            />
            <Route
              path="explore"
              element={
                <ExploreFoodView
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  selectedCategory={selectedCategory}
                  onSelectCategory={setSelectedCategory}
                  onAddToCart={handleAddToCart}
                  addedIds={addedIds}
                />
              }
            />
            <Route
              path="assistant"
              element={<AiAssistantView onAddToCart={handleAddToCart} />}
            />
            <Route path="group-planner" element={<GroupPlannerView />} />
            <Route
              path="orders"
              element={
                <OrdersView
                  onOpenCart={() => setCartOpen(true)}
                  cartCount={cartCount}
                />
              }
            />
            <Route
              path="favorites"
              element={
                <FavoritesView onAddToCart={handleAddToCart} addedIds={addedIds} />
              }
            />
            <Route path="offers" element={<OffersView />} />
            <Route
              path="profile"
              element={<ProfileView selectedLocation={selectedLocation} />}
            />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
      </div>

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClear={() => setCartItems([])}
        onPlaceOrder={handlePlaceOrder}
        selectedLocation={selectedLocation}
      />
    </div>
  )
}
