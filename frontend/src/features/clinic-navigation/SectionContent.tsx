import { PlaceholderPanel } from '../../components/navigation/PlaceholderPanel'
import { RoleAreaBadge } from '../../components/navigation/RoleAreaBadge'
import { findNavigationSection } from './navigation-data'
import { placeholderContent } from './placeholder-content'
import type { NavigationSectionId } from './types'

interface SectionContentProps {
  activeSectionId: NavigationSectionId
}

export function SectionContent({ activeSectionId }: SectionContentProps) {
  const section = findNavigationSection(activeSectionId)
  const placeholder = placeholderContent[section.placeholderKind]

  return (
    <article className="section-content" aria-labelledby={`${section.id}-heading`}>
      <header className="section-content__header">
        <div className="section-content__meta">
          <p className="eyebrow">{section.group === 'clinic-operations' ? 'Clinic operations' : 'Administration'}</p>
          <RoleAreaBadge role={section.roleAffinity} />
        </div>
        <h1 id={`${section.id}-heading`}>{section.label}</h1>
        <p>{section.description}</p>
      </header>
      <PlaceholderPanel placeholder={placeholder} />
    </article>
  )
}
