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
import { CheckoutView } from './dashboard/CheckoutView'
import {
  OrdersView,
  FavoritesView,
  OffersView,
  ProfileView,
} from './dashboard/CustomerSecondaryViews'

export function CustomerDashboardPage() {
  const {
    locations,
    cartItems,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    placeCustomerOrder,
  } = useFoodSync()
  const activeLocations = locations.filter((l) => l.active)

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedLocation, setSelectedLocation] = useState(
    activeLocations[0]?.name || 'RS Puram, Coimbatore, Tamil Nadu'
  )
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [cartOpen, setCartOpen] = useState(false)

  async function handlePlaceOrder() {
    return placeCustomerOrder({
      location: selectedLocation,
    })
  }

  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0)
  const addedIds = cartItems.map((item) => item.id)

  return (
    <div className="min-h-screen flex bg-[#F8F8F8]">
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
                  onAddToCart={addToCart}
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
                  onAddToCart={addToCart}
                  addedIds={addedIds}
                />
              }
            />
            <Route
              path="assistant"
              element={
                <AiAssistantView
                  onAddToCart={addToCart}
                  selectedLocation={selectedLocation}
                />
              }
            />
            <Route path="group-planner" element={<GroupPlannerView />} />
            <Route
              path="checkout"
              element={
                <CheckoutView
                  selectedLocation={selectedLocation}
                  onLocationChange={setSelectedLocation}
                />
              }
            />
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
                <FavoritesView onAddToCart={addToCart} addedIds={addedIds} />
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
        onUpdateQty={updateCartQty}
        onRemoveItem={removeFromCart}
        onClear={clearCart}
        onPlaceOrder={handlePlaceOrder}
        selectedLocation={selectedLocation}
      />
    </div>
  )
}
