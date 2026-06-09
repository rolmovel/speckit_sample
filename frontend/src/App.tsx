import { AppShell } from './components/navigation/AppShell'
import { SidebarNav } from './components/navigation/SidebarNav'
import { navigationSections } from './features/clinic-navigation/navigation-data'
import { SectionContent } from './features/clinic-navigation/SectionContent'
import { useClinicNavigation } from './features/clinic-navigation/useClinicNavigation'
import { DashboardView } from './features/dashboard/DashboardView'

export default function App() {
  const {
    activeSectionId,
    isCompactNavigationOpen,
    selectSection,
    closeCompactNavigation,
    toggleCompactNavigation,
  } = useClinicNavigation()

  return (
    <AppShell
      isCompactNavigationOpen={isCompactNavigationOpen}
      onToggleCompactNavigation={toggleCompactNavigation}
      onCloseCompactNavigation={closeCompactNavigation}
      navigation={
        <SidebarNav
          sections={navigationSections}
          activeSectionId={activeSectionId}
          onSelectSection={selectSection}
        />
      }
    >
      {activeSectionId === 'dashboard' ? (
        <DashboardView onSelectSection={selectSection} />
      ) : (
        <SectionContent activeSectionId={activeSectionId} />
      )}
    </AppShell>
  )
}
