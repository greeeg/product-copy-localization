import { FC, forwardRef, useImperativeHandle, useRef, useState } from 'react'

import {
  Box,
  Modal,
  ModalContent,
  ModalRef,
  SelectField,
  toast,
} from 'design-system'
import { useChangeWorkspaceAccountRole } from '../../../../../generated/reactQuery'
import { Components } from '../../../../../generated/typeDefinitions'
import {
  workspaceAccountRoleLabels,
  workspaceAccountRoles,
} from '../../../../../utils/workspace'

export interface UpdateMemberRoleModalRef {
  open: (account: Components.Schemas.WorkspaceAccount) => void
}

interface ContentProps {
  account: Components.Schemas.WorkspaceAccount
  onUpdate: () => void
}

const Content: FC<ContentProps> = ({ onUpdate, account }) => {
  const [role, setRole] = useState(account.role)
  const { mutateAsync, isPending } = useChangeWorkspaceAccountRole({
    onSuccess: onUpdate,
  })

  const onSubmit = () => {
    mutateAsync({
      body: {
        id: account.id,
        role,
      },
    })
      .then(() => {
        toast('success', {
          title: 'Role updated',
        })
        onUpdate()
      })
      .catch(() => {
        toast('error', {
          title: 'Could not update role',
        })
      })
  }

  return (
    <ModalContent
      asForm
      title="Edit role"
      contextTitle={
        account.user
          ? `${account.user.firstName} ${account.user.lastName}`
          : account.service?.name
      }
      primaryAction={{
        label: 'Save changes',
        onAction: onSubmit,
        isLoading: isPending,
      }}
    >
      <Box paddingBottom="$space300">
        <SelectField
          width="100%"
          label="Role"
          value={role}
          options={workspaceAccountRoles.map(role => ({
            label: workspaceAccountRoleLabels[role],
            value: role,
          }))}
          onChange={option => {
            if (!option) {
              return
            }
            setRole(option.value as Components.Schemas.WorkspaceAccountRole)
          }}
        />
      </Box>
    </ModalContent>
  )
}

interface UpdateMemberRoleModalProps {
  onUpdate: () => void
}

export const UpdateMemberRoleModal = forwardRef<
  UpdateMemberRoleModalRef,
  UpdateMemberRoleModalProps
>(({ onUpdate }, ref) => {
  const modalRef = useRef<ModalRef>(null!)
  const [account, setAccount] =
    useState<Components.Schemas.WorkspaceAccount | null>(null)

  useImperativeHandle(ref, () => ({
    open: account => {
      setAccount(account)
      modalRef.current.open()
    },
  }))

  return (
    <Modal ref={modalRef}>
      {account && (
        <Content
          account={account}
          onUpdate={() => {
            onUpdate()
            modalRef.current.close()
          }}
        />
      )}
    </Modal>
  )
})
