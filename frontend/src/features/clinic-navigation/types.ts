export type NavigationSectionId =
  | 'dashboard'
  | 'clients'
  | 'animals'
  | 'appointments'
  | 'medical-records'
  | 'reports'
  | 'settings'

export type NavigationGroup = 'clinic-operations' | 'administration'

export type RoleAffinity = 'reception' | 'vet' | 'admin' | 'shared'

export type PlaceholderKind =
  | 'dashboard'
  | 'client-list'
  | 'patient-registry'
  | 'schedule'
  | 'clinical-records'
  | 'reports'
  | 'settings'

export interface NavigationSection {
  id: NavigationSectionId
  label: string
  group: NavigationGroup
  description: string
  priority: number
  roleAffinity: RoleAffinity
  placeholderKind: PlaceholderKind
}

export interface DashboardSummary {
  id: string
  title: string
  metricLabel: string
  metricValue: string
  supportingText: string
  sectionTarget: NavigationSectionId
}

export interface QuickAction {
  id: string
  label: string
  intent: 'find-client' | 'register-animal' | 'review-schedule' | 'open-records'
  targetSectionId: NavigationSectionId
  enabled: boolean
}

export interface PlaceholderState {
  id: PlaceholderKind
  title: string
  message: string
  sampleItems: string[]
  nextStepLabel?: string
}

export interface ViewportState {
  mode: 'wide' | 'compact'
  navigationVisible: boolean
  activeSectionId: NavigationSectionId
}
