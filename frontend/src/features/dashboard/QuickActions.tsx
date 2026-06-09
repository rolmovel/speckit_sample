import type { QuickAction } from '../clinic-navigation/types'

interface QuickActionsProps {
  actions: QuickAction[]
  onSelectAction: (action: QuickAction) => void
}

export function QuickActions({ actions, onSelectAction }: QuickActionsProps) {
  return (
    <section className="quick-actions" aria-labelledby="quick-actions-heading">
      <div className="dashboard-section-heading">
        <p className="eyebrow">Front desk shortcuts</p>
        <h2 id="quick-actions-heading">Quick actions</h2>
      </div>
      <div className="quick-actions__grid">
        {actions.map((action) => (
          <button
            key={action.id}
            type="button"
            className="quick-action"
            disabled={!action.enabled}
            onClick={() => onSelectAction(action)}
          >
            <span>{action.label}</span>
            <small>{action.enabled ? 'Open workspace' : 'Planned'}</small>
          </button>
        ))}
      </div>
    </section>
  )
}
