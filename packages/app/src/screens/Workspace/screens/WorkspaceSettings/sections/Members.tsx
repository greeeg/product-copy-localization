import { FC, useMemo, useRef } from 'react'

import {
  ConfirmationModal,
  ConfirmationModalRef,
  DropdownButton,
  Heading,
  Stack,
  Table,
  toast,
} from 'design-system'
import {
  useBlockWorkspaceAccount,
  useListWorkspaceInvitations,
  useUnblockWorkspaceAccount,
} from '../../../../../generated/reactQuery'
import { useCurrentWorkspace } from '../../../../../hooks/workspace'
import { formatRelative } from '../../../../../utils/dates'
import { capitalizeFirstLetter } from '../../../../../utils/text'
import { useReferenceableAccounts } from '../../../hooks/referenceable'
import { InvitationForm } from '../components/InvitationForm'
import {
  UpdateMemberRoleModal,
  UpdateMemberRoleModalRef,
} from '../components/UpdateMemberRoleModal'
import { useInfiniteListWorkspaceAccounts } from '../hooks'

export const Members: FC = () => {
  const confirmationModalRef = useRef<ConfirmationModalRef>(null!)
  const updateMemberRoleModalRef = useRef<UpdateMemberRoleModalRef>(null!)
  const { id: workspaceId } = useCurrentWorkspace()
  const { getName } = useReferenceableAccounts()
  const {
    isPending: areMembersLoading,
    data: membersData,
    hasNextPage,
    fetchNextPage,
    refetch: refetchMembers,
  } = useInfiniteListWorkspaceAccounts({
    workspaceId,
    type: 'human',
    includingBlocked: true,
  })
  const {
    data,
    isPending: areInvitationsLoading,
    refetch,
  } = useListWorkspaceInvitations({
    queryParams: {
      workspaceId,
      page: 1,
      pageSize: 50,
    },
  })
  const { mutateAsync: blockAccount } = useBlockWorkspaceAccount({
    onSuccess: () => {
      toast('success', {
        title: 'User has been blocked',
      })
      refetchMembers()
    },
  })
  const { mutateAsync: unblockAccount } = useUnblockWorkspaceAccount({
    onSuccess: () => {
      toast('success', {
        title: 'User has been unblocked',
      })
      refetchMembers()
    },
  })

  const members = useMemo(
    () => membersData?.pages.flatMap(page => page.items) ?? [],
    [membersData],
  )

  return (
    <Stack width="100%" direction="column" spacing="$space400">
      <Stack direction="column" spacing="$space80">
        <Heading renderAs="h2" size="$size100">
          Members
        </Heading>
        <Table
          items={members}
          isLoading={areMembersLoading}
          footerLoadMore={hasNextPage ? fetchNextPage : undefined}
          columns={[
            {
              headerCell: 'Name',
              key: 'name',
              width: 300,
              bodyCell: member => (
                <p
                  style={{
                    textDecoration: member.blockedAt
                      ? 'line-through'
                      : undefined,
                  }}
                >
                  {member.user?.firstName} {member.user?.lastName}
                </p>
              ),
            },
            {
              headerCell: 'Email address',
              key: 'email',
              bodyCell: member => member.user?.email,
            },
            {
              headerCell: 'Role',
              key: 'role',
              width: 100,
              bodyCell: member => (
                <p>
                  {member.blockedAt
                    ? 'No access'
                    : capitalizeFirstLetter(member.role)}
                </p>
              ),
            },
            {
              headerCell: 'Joined on',
              key: 'created_at',
              bodyCell: member => formatRelative(new Date(member.createdAt)),
            },
            {
              headerCell: 'Actions',
              key: 'actions',
              width: 100,
              bodyCell: account => (
                <DropdownButton
                  variation="minimal"
                  icon="more"
                  usePortal={false}
                  items={[
                    {
                      label: 'Update role',
                      icon: 'edit',
                      onSelect: () => {
                        updateMemberRoleModalRef.current.open(account)
                      },
                    },
                    {
                      label: account.blockedAt
                        ? 'Unblock access'
                        : 'Block access',
                      icon: account.blockedAt ? 'check' : 'block',
                      variation: account.blockedAt ? undefined : 'danger',
                      onSelect: () => {
                        if (account.blockedAt) {
                          unblockAccount({
                            body: {
                              id: account.id,
                            },
                          })
                          return
                        }

                        confirmationModalRef.current.confirm().then(res => {
                          if (!res) {
                            return
                          }

                          blockAccount({
                            body: {
                              id: account.id,
                            },
                          })
                        })
                      },
                    },
                  ]}
                />
              ),
            },
          ]}
        />
      </Stack>

      <Stack direction="column" spacing="$space80">
        <Heading renderAs="h2" size="$size100">
          Pending invitations
        </Heading>
        <Table
          footerAdd={({ requestClose }) => (
            <InvitationForm
              onClose={() => {
                requestClose()
                refetch()
              }}
            />
          )}
          items={data?.items ?? []}
          isLoading={areInvitationsLoading}
          columns={[
            {
              headerCell: 'Invited email address',
              key: 'for',
              width: 300,
              bodyCell: invitation => invitation.email,
            },
            {
              headerCell: 'Expiration date',
              key: 'expired_at',
              bodyCell: invitation => (
                <p>{formatRelative(new Date(invitation.expiredAt))}</p>
              ),
            },
            {
              headerCell: 'Invited by',
              key: 'created_by',
              bodyCell: invitation => getName(invitation.createdBy),
            },
            {
              headerCell: 'Creation date',
              key: 'created_at',
              bodyCell: invitation =>
                formatRelative(new Date(invitation.createdAt)),
            },
          ]}
        />
      </Stack>

      <UpdateMemberRoleModal
        onUpdate={refetchMembers}
        ref={updateMemberRoleModalRef}
      />

      <ConfirmationModal
        variation="danger"
        ref={confirmationModalRef}
        title="Are you sure about blocking this user?"
        description="This user will lose access to this workspace. You can always restore access later if needed."
      />
    </Stack>
  )
}
