import type { PlaceholderState } from '../../features/clinic-navigation/types'

interface PlaceholderPanelProps {
  placeholder: PlaceholderState
}

export function PlaceholderPanel({ placeholder }: PlaceholderPanelProps) {
  return (
    <section className="placeholder-panel" aria-labelledby={`${placeholder.id}-title`}>
      <div className="placeholder-panel__content">
        <p className="eyebrow">Prepared workspace</p>
        <h3 id={`${placeholder.id}-title`}>{placeholder.title}</h3>
        <p>{placeholder.message}</p>
      </div>
      <ul className="placeholder-panel__items" aria-label="Representative future content">
        {placeholder.sampleItems.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {placeholder.nextStepLabel ? (
        <span className="placeholder-panel__action">{placeholder.nextStepLabel}</span>
      ) : null}
    </section>
  )
}
