import type { RoleAffinity } from '../../features/clinic-navigation/types'

const roleLabels: Record<RoleAffinity, string> = {
  reception: 'Reception',
  vet: 'Veterinary',
  admin: 'Administration',
  shared: 'Shared team',
}

interface RoleAreaBadgeProps {
  role: RoleAffinity
}

export function RoleAreaBadge({ role }: RoleAreaBadgeProps) {
  return <span className="role-area-badge">{roleLabels[role]}</span>
}
