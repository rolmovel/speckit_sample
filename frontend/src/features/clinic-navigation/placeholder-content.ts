import type { PlaceholderKind, PlaceholderState } from './types'

export const placeholderContent: Record<PlaceholderKind, PlaceholderState> = {
  dashboard: {
    id: 'dashboard',
    title: 'Clinic day ready to review',
    message: 'The dashboard is prepared for schedule, patient movement, and follow-up work as soon as real clinic records are connected.',
    sampleItems: ['Morning consults', 'Client arrivals', 'Clinical follow-ups'],
    nextStepLabel: 'Review daily flow',
  },
  'client-list': {
    id: 'client-list',
    title: 'Client workspace prepared',
    message: 'Client search, contact details, and household context will appear here while keeping reception work one step away.',
    sampleItems: ['Maria Gomez and family', 'Roberto Silva contact card', 'Very Long Client Name For Layout Review Partners'],
    nextStepLabel: 'Find or add client',
  },
  'patient-registry': {
    id: 'patient-registry',
    title: 'Animal registry prepared',
    message: 'Patient profiles will bring owner, species, age, and care notes into a scan-friendly registry.',
    sampleItems: ['Luna, canine, annual review', 'Milo, feline, vaccine plan', 'Niebla Del Valle Senior Wellness Follow Up'],
    nextStepLabel: 'Register animal',
  },
  schedule: {
    id: 'schedule',
    title: 'Appointment board prepared',
    message: 'Bookings, cancellations, and day status will be organized here for reception and clinical teams.',
    sampleItems: ['09:00 Wellness consult', '11:30 Vaccination visit', '16:15 Follow-up examination'],
    nextStepLabel: 'Review schedule',
  },
  'clinical-records': {
    id: 'clinical-records',
    title: 'Clinical record area prepared',
    message: 'Veterinary notes, prescriptions, attachments, and follow-up context will be collected in this workspace.',
    sampleItems: ['Diagnosis notes', 'Treatment plan', 'Follow-up reminders'],
    nextStepLabel: 'Open records',
  },
  reports: {
    id: 'reports',
    title: 'Reports area prepared',
    message: 'Clinic activity, appointment trends, and operational exports will be reviewed from this administration area.',
    sampleItems: ['Appointment volume', 'Client growth', 'Service mix'],
    nextStepLabel: 'Plan report',
  },
  settings: {
    id: 'settings',
    title: 'Settings area prepared',
    message: 'Clinic preferences, team setup, and workflow defaults will be managed here in a later phase.',
    sampleItems: ['Team roles', 'Clinic hours', 'Reminder preferences'],
    nextStepLabel: 'Review setup',
  },
}
