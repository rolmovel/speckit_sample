import type { NavigationSection, NavigationSectionId } from '../../features/clinic-navigation/types'

interface SidebarNavProps {
  sections: NavigationSection[]
  activeSectionId: NavigationSectionId
  onSelectSection: (sectionId: NavigationSectionId) => void
}

export function SidebarNav({ sections, activeSectionId, onSelectSection }: SidebarNavProps) {
  const clinicSections = sections.filter((section) => section.group === 'clinic-operations')
  const administrationSections = sections.filter((section) => section.group === 'administration')

  const renderSectionButton = (section: NavigationSection) => {
    const isActive = section.id === activeSectionId

    return (
      <button
        className="sidebar-nav__item"
        data-active={isActive ? 'true' : 'false'}
        type="button"
        key={section.id}
        aria-current={isActive ? 'page' : undefined}
        onClick={() => onSelectSection(section.id)}
      >
        <span className="sidebar-nav__label">{section.label}</span>
        <span className="sidebar-nav__description">{section.description}</span>
      </button>
    )
  }

  return (
    <nav className="sidebar-nav" aria-label="VetClinic sections">
      <section className="sidebar-nav__group" aria-labelledby="clinic-operations-nav">
        <h2 id="clinic-operations-nav">Clinic operations</h2>
        {clinicSections.map(renderSectionButton)}
      </section>
      <section className="sidebar-nav__group" aria-labelledby="administration-nav">
        <h2 id="administration-nav">Administration</h2>
        {administrationSections.map(renderSectionButton)}
      </section>
    </nav>
  )
}
