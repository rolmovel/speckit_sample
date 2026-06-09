import type { DashboardSummary, QuickAction } from '../clinic-navigation/types'

export const dashboardSummaries: DashboardSummary[] = [
  {
    id: 'today-schedule',
    title: "Today's Schedule",
    metricLabel: 'Prepared appointments',
    metricValue: '12',
    supportingText: 'Consults, vaccinations, and follow-ups are arranged for the daily board.',
    sectionTarget: 'appointments',
  },
  {
    id: 'client-patient-activity',
    title: 'Client and Patient Activity',
    metricLabel: 'Front desk queue',
    metricValue: '8',
    supportingText: 'Client lookup and patient registry work are ready to connect once records are available.',
    sectionTarget: 'clients',
  },
  {
    id: 'clinical-follow-up',
    title: 'Clinical Follow-up',
    metricLabel: 'Record reviews',
    metricValue: '5',
    supportingText: 'Medical record review and treatment follow-up have a dedicated clinical workspace.',
    sectionTarget: 'medical-records',
  },
]

export const dashboardQuickActions: QuickAction[] = [
  {
    id: 'find-client',
    label: 'Find client',
    intent: 'find-client',
    targetSectionId: 'clients',
    enabled: true,
  },
  {
    id: 'register-animal',
    label: 'Register animal',
    intent: 'register-animal',
    targetSectionId: 'animals',
    enabled: true,
  },
  {
    id: 'review-schedule',
    label: 'Review schedule',
    intent: 'review-schedule',
    targetSectionId: 'appointments',
    enabled: true,
  },
  {
    id: 'open-records',
    label: 'Open records',
    intent: 'open-records',
    targetSectionId: 'medical-records',
    enabled: true,
  },
]
