import { Components } from '../generated/typeDefinitions'

export const workspaceAccountRoles: Components.Schemas.WorkspaceAccountRole[] =
  ['owner', 'biller', 'member']

export const workspaceAccountRoleLabels: Record<
  Components.Schemas.WorkspaceAccountRole,
  string
> = {
  owner: 'Owner',
  biller: 'Biller',
  member: 'Member',
  guest: 'Guest',
}
