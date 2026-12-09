import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useFoodSync } from '../context/FoodSyncContext'
import { OrgSidebar } from '../components/organization/OrgSidebar'
import { OrgNavbar } from '../components/organization/OrgNavbar'
import { OrgOverviewView } from './organization/OrgOverviewView'
import { OrgProfileView } from './organization/OrgProfileView'
import { OrgLocationsView } from './organization/OrgLocationsView'
import { OrgMembersView } from './organization/OrgMembersView'
import { OrgVendorsView } from './organization/OrgVendorsView'
import { OrgFoodServicesView } from './organization/OrgFoodServicesView'
import { OrgOrdersView } from './organization/OrgOrdersView'
import { OrgReportsView } from './organization/OrgReportsView'
import { OrgSettingsView } from './organization/OrgSettingsView'

export function OrganizationDashboardPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const {
    orgProfile,
    locations,
    vendors,
    members,
    services,
    orders,
    orgSettings,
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
  } = useFoodSync()

  const pendingApprovalsCount = vendors.filter(
    (v) => v.approvalStatus === 'Pending'
  ).length

  return (
    <div className="min-h-screen flex bg-[#FAFAF9]">
      <OrgSidebar
        mobileOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        pendingApprovalsCount={pendingApprovalsCount}
      />

      <div className="flex flex-1 flex-col min-w-0">
        <OrgNavbar
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          orgName={orgProfile.name}
          sector={orgProfile.sector}
        />

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 max-w-7xl w-full mx-auto">
          <Routes>
            <Route
              index
              element={
                <OrgOverviewView
                  locations={locations}
                  vendors={vendors}
                  members={members}
                  services={services}
                  orders={orders}
                />
              }
            />
            <Route
              path="profile"
              element={
                <OrgProfileView
                  profile={orgProfile}
                  onSaveProfile={saveOrgProfile}
                />
              }
            />
            <Route
              path="locations"
              element={
                <OrgLocationsView
                  locations={locations}
                  vendors={vendors}
                  onAddLocation={addLocation}
                  onUpdateLocation={updateLocation}
                  onDeleteLocation={deleteLocation}
                  onToggleLocationStatus={toggleLocationStatus}
                />
              }
            />
            <Route
              path="members"
              element={
                <OrgMembersView
                  members={members}
                  onChangeRole={changeMemberRole}
                  onToggleMemberStatus={toggleMemberStatus}
                />
              }
            />
            <Route
              path="vendors"
              element={
                <OrgVendorsView
                  mode="all"
                  vendors={vendors}
                  locations={locations}
                  onApproveVendor={approveVendor}
                  onRejectVendor={rejectVendor}
                  onToggleVendorActive={toggleVendorActive}
                  onAssignVendorLocations={assignVendorLocations}
                />
              }
            />
            <Route
              path="approvals"
              element={
                <OrgVendorsView
                  mode="approvals"
                  vendors={vendors}
                  locations={locations}
                  onApproveVendor={approveVendor}
                  onRejectVendor={rejectVendor}
                  onToggleVendorActive={toggleVendorActive}
                  onAssignVendorLocations={assignVendorLocations}
                />
              }
            />
            <Route
              path="services"
              element={
                <OrgFoodServicesView
                  services={services}
                  onToggleService={toggleFoodService}
                />
              }
            />
            <Route
              path="orders"
              element={
                <OrgOrdersView
                  orders={orders}
                  locations={locations}
                  vendors={vendors}
                />
              }
            />
            <Route
              path="reports"
              element={<OrgReportsView locations={locations} vendors={vendors} />}
            />
            <Route
              path="settings"
              element={
                <OrgSettingsView
                  settings={orgSettings}
                  onSaveSettings={saveOrgSettings}
                />
              }
            />
            <Route path="*" element={<Navigate to="/organization/dashboard" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
