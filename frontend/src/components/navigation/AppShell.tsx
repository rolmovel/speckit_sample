import type { ReactNode } from 'react'
import { CompactNavToggle } from './CompactNavToggle'

interface AppShellProps {
  navigation: ReactNode
  children: ReactNode
  isCompactNavigationOpen: boolean
  onToggleCompactNavigation: () => void
  onCloseCompactNavigation: () => void
}

export function AppShell({
  navigation,
  children,
  isCompactNavigationOpen,
  onToggleCompactNavigation,
  onCloseCompactNavigation,
}: AppShellProps) {
  return (
    <div className="app-shell" data-nav-open={isCompactNavigationOpen ? 'true' : 'false'}>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <header className="compact-header">
        <div className="brand-block">
          <span className="brand-block__mark" aria-hidden="true">VC</span>
          <div>
            <p className="brand-block__name">VetClinic</p>
            <p className="brand-block__context">Clinic workspace</p>
          </div>
        </div>
        <CompactNavToggle isOpen={isCompactNavigationOpen} onToggle={onToggleCompactNavigation} />
      </header>
      <aside className="app-shell__sidebar" id="primary-navigation" aria-label="Primary navigation">
        <div className="brand-block">
          <span className="brand-block__mark" aria-hidden="true">VC</span>
          <div>
            <p className="brand-block__name">VetClinic</p>
            <p className="brand-block__context">Clinic workspace</p>
          </div>
        </div>
        {navigation}
      </aside>
      <main className="app-shell__main" id="main-content">
        {children}
      </main>
      <button
        type="button"
        className="nav-scrim"
        aria-label="Close navigation"
        onClick={onCloseCompactNavigation}
      />
    </div>
  )
}
