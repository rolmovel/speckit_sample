interface CompactNavToggleProps {
  isOpen: boolean
  onToggle: () => void
}

export function CompactNavToggle({ isOpen, onToggle }: CompactNavToggleProps) {
  return (
    <button
      type="button"
      className="compact-nav-toggle"
      aria-controls="primary-navigation"
      aria-expanded={isOpen}
      onClick={onToggle}
    >
      <span aria-hidden="true">{isOpen ? 'Close' : 'Menu'}</span>
      <span className="sr-only">{isOpen ? 'Close navigation' : 'Open navigation'}</span>
    </button>
  )
}
