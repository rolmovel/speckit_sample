import type { NavigationSection } from './types'

export const navigationSections: NavigationSection[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    group: 'clinic-operations',
    description: "Today's clinic overview with schedule, patient activity, and quick actions.",
    priority: 1,
    roleAffinity: 'shared',
    placeholderKind: 'dashboard',
  },
  {
    id: 'clients',
    label: 'Clients',
    group: 'clinic-operations',
    description: 'Client lookup, contact context, and future account management.',
    priority: 2,
    roleAffinity: 'reception',
    placeholderKind: 'client-list',
  },
  {
    id: 'animals',
    label: 'Animals',
    group: 'clinic-operations',
    description: 'Patient registry prepared for species, owner, and care context.',
    priority: 3,
    roleAffinity: 'reception',
    placeholderKind: 'patient-registry',
  },
  {
    id: 'appointments',
    label: 'Appointments',
    group: 'clinic-operations',
    description: 'Daily schedule, booking status, and future calendar planning.',
    priority: 4,
    roleAffinity: 'shared',
    placeholderKind: 'schedule',
  },
  {
    id: 'medical-records',
    label: 'Medical Records',
    group: 'clinic-operations',
    description: 'Clinical notes, treatments, and follow-up history prepared for veterinarians.',
    priority: 5,
    roleAffinity: 'vet',
    placeholderKind: 'clinical-records',
  },
  {
    id: 'reports',
    label: 'Reports',
    group: 'administration',
    description: 'Operational reporting area for clinic trends and activity review.',
    priority: 1,
    roleAffinity: 'admin',
    placeholderKind: 'reports',
  },
  {
    id: 'settings',
    label: 'Settings',
    group: 'administration',
    description: 'Clinic configuration, team setup, and workflow preferences.',
    priority: 2,
    roleAffinity: 'admin',
    placeholderKind: 'settings',
  },
]

export const groupedNavigationSections = {
  clinicOperations: navigationSections
    .filter((section) => section.group === 'clinic-operations')
    .sort((first, second) => first.priority - second.priority),
  administration: navigationSections
    .filter((section) => section.group === 'administration')
    .sort((first, second) => first.priority - second.priority),
}

export function findNavigationSection(sectionId: NavigationSection['id']): NavigationSection {
  return navigationSections.find((section) => section.id === sectionId) ?? navigationSections[0]
}
