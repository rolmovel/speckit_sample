import { dashboardQuickActions, dashboardSummaries } from './dashboard-data'
import { QuickActions } from './QuickActions'
import type { NavigationSectionId, QuickAction } from '../clinic-navigation/types'

interface DashboardViewProps {
  onSelectSection: (sectionId: NavigationSectionId) => void
}

export function DashboardView({ onSelectSection }: DashboardViewProps) {
  const handleSelectAction = (action: QuickAction) => {
    if (action.enabled) {
      onSelectSection(action.targetSectionId)
    }
  }

  return (
    <article className="dashboard-view" aria-labelledby="dashboard-heading">
      <header className="section-content__header dashboard-view__header">
        <p className="eyebrow">Clinic operations</p>
        <h1 id="dashboard-heading">Dashboard</h1>
        <p>Reception-ready overview for appointments, client movement, patient activity, and clinical follow-up.</p>
      </header>

      <section className="dashboard-summary-grid" aria-label="Clinic workflow summaries">
        {dashboardSummaries.map((summary) => (
          <button
            key={summary.id}
            type="button"
            className="dashboard-summary"
            onClick={() => onSelectSection(summary.sectionTarget)}
          >
            <span className="dashboard-summary__metric">{summary.metricValue}</span>
            <span className="dashboard-summary__label">{summary.metricLabel}</span>
            <strong>{summary.title}</strong>
            <span>{summary.supportingText}</span>
          </button>
        ))}
      </section>

      <section className="schedule-preview" aria-labelledby="schedule-preview-heading">
        <div className="dashboard-section-heading">
          <p className="eyebrow">Today's schedule</p>
          <h2 id="schedule-preview-heading">Upcoming clinic flow</h2>
        </div>
        <ol className="schedule-preview__list">
          <li><time>09:00</time><span>Wellness consult prepared for room 1</span></li>
          <li><time>11:30</time><span>Vaccination visit queued for reception</span></li>
          <li><time>16:15</time><span>Follow-up examination ready for clinical notes</span></li>
        </ol>
      </section>

      <QuickActions actions={dashboardQuickActions} onSelectAction={handleSelectAction} />
    </article>
  )
}
