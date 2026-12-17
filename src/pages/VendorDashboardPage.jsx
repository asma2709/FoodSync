import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { Clock, AlertCircle } from 'lucide-react'
import { useFoodSync } from '../context/FoodSyncContext'
import { VendorSidebar } from '../components/vendor/VendorSidebar'
import { VendorNavbar } from '../components/vendor/VendorNavbar'
import { VendorOverviewView } from './vendor/VendorOverviewView'
import { VendorMenuView } from './vendor/VendorMenuView'
import { VendorOrdersView } from './vendor/VendorOrdersView'
import { VendorInventoryView } from './vendor/VendorInventoryView'
import { VendorOffersView } from './vendor/VendorOffersView'
import { VendorReviewsView } from './vendor/VendorReviewsView'
import { VendorAnalyticsView } from './vendor/VendorAnalyticsView'
import { VendorSettingsView } from './vendor/VendorSettingsView'

export function VendorDashboardPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const {
    currentUser,
    vendors,
    vendorMenuItems,
    vendorMenuLoading,
    vendorMenuError,
    orders,
    ordersLoading,
    ordersError,
    fetchVendorOrders,
    vendorOffers,
    storeSettings,
    addMenuItem,
    updateMenuItem,
    deleteMenuItem,
    toggleMenuAvailability,
    updateOrderStatus,
    addVendorOffer,
    toggleVendorOffer,
    deleteVendorOffer,
    saveStoreSettings,
  } = useFoodSync()

  const activeVendorName = currentUser?.vendorName || storeSettings.storeName || 'Kovai Spice Kitchen'
  const vendorRecord = vendors.find(
    (v) => v.name === activeVendorName || v.email === currentUser?.email
  )

  const vendorOrders = orders.filter((o) => o.vendor === activeVendorName)

  const pendingOrdersCount = vendorOrders.filter((o) =>
    ['Pending', 'Accepted', 'Preparing', 'Ready'].includes(o.status)
  ).length

  return (
    <div className="min-h-screen flex bg-[#F8F8F8]">
      <VendorSidebar
        mobileOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        pendingCount={pendingOrdersCount}
      />

      <div className="flex flex-1 flex-col min-w-0">
        <VendorNavbar
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          storeName={activeVendorName}
        />

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 max-w-7xl w-full mx-auto space-y-5">
          {vendorRecord?.approvalStatus === 'Pending' && (
            <div className="flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-xs text-amber-900">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
              <span>
                <strong>Approval Pending:</strong> Your vendor application ({vendorRecord.name}) is
                awaiting Organization Admin review under{' '}
                <span className="font-semibold">/organization/dashboard/approvals</span>.
              </span>
            </div>
          )}

          {vendorRecord?.approvalStatus === 'Rejected' && (
            <div className="flex items-start gap-2.5 rounded-2xl border border-rose-200 bg-rose-50/80 p-4 text-xs text-rose-900">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
              <span>
                <strong>Application Rejected:</strong> Your vendor application was declined by the
                Organization Admin.
              </span>
            </div>
          )}

          <Routes>
            <Route
              index
              element={
                <VendorOverviewView orders={vendorOrders} menuItems={vendorMenuItems} />
              }
            />
            <Route
              path="menu"
              element={
                <VendorMenuView
                  menuItems={vendorMenuItems}
                  loading={vendorMenuLoading}
                  apiError={vendorMenuError}
                  onAddMenuItem={addMenuItem}
                  onUpdateMenuItem={updateMenuItem}
                  onDeleteMenuItem={deleteMenuItem}
                  onToggleAvailability={toggleMenuAvailability}
                />
              }
            />
            <Route
              path="orders"
              element={
                <VendorOrdersView
                  mode="active"
                  orders={vendorOrders}
                  loading={ordersLoading}
                  apiError={ordersError}
                  onRefresh={fetchVendorOrders}
                  onUpdateOrderStatus={updateOrderStatus}
                />
              }
            />
            <Route
              path="history"
              element={
                <VendorOrdersView
                  mode="history"
                  orders={vendorOrders}
                  loading={ordersLoading}
                  apiError={ordersError}
                  onRefresh={fetchVendorOrders}
                  onUpdateOrderStatus={updateOrderStatus}
                />
              }
            />
            <Route
              path="inventory"
              element={
                <VendorInventoryView
                  menuItems={vendorMenuItems}
                  onToggleAvailability={toggleMenuAvailability}
                />
              }
            />
            <Route
              path="offers"
              element={
                <VendorOffersView
                  offers={vendorOffers}
                  onAddOffer={addVendorOffer}
                  onToggleOffer={toggleVendorOffer}
                  onDeleteOffer={deleteVendorOffer}
                />
              }
            />
            <Route path="reviews" element={<VendorReviewsView />} />
            <Route
              path="analytics"
              element={<VendorAnalyticsView menuItems={vendorMenuItems} />}
            />
            <Route
              path="settings"
              element={
                <VendorSettingsView
                  settings={storeSettings}
                  onSaveSettings={saveStoreSettings}
                />
              }
            />
            <Route path="*" element={<Navigate to="/vendor/dashboard" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
