import { forwardRef, useImperativeHandle, useRef } from 'react'

import {
  Box,
  ExternalLink,
  LinkWrapper,
  Modal,
  ModalContent,
  ModalRef,
  Stack,
  Text,
} from 'design-system'
import { Link } from 'react-router-dom'
import { CodeBlock } from '../../../../../components/CodeBlock/CodeBlock'
import { useCurrentWorkspace } from '../../../../../hooks/workspace'
import routes from '../../../../../routing'

export interface ExportModalRef {
  open: () => void
  close: () => void
}

interface Props {
  projectId: string
  revisionId: string
  languageId: string
}

export const ExportModal = forwardRef<ExportModalRef, Props>(
  ({ projectId, revisionId, languageId }, ref) => {
    const modalRef = useRef<ModalRef>(null!)
    const { key: workspaceKey } = useCurrentWorkspace()

    useImperativeHandle(ref, () => ({
      open: () => {
        modalRef.current.open()
      },
      close: () => {
        modalRef.current.close()
      },
    }))

    const curlCode = `curl -L \\
  -X POST \\
  -H 'Content-Type: application/json' \\
  -H 'Authorization: Bearer API_TOKEN' \\
  'https://api.recontent.app/public/phrases-exports' \\
  -d '{"revisionId":"${revisionId}","languageId":"${languageId}"}'`

    const cliCode = `npm install -g @recontentapp/cli

export RECONTENT_API_KEY=API_TOKEN

recontentapp export phrases -p ${projectId} -f json -o './translations/{{ languageName }}{{ fileExtension }}'`

    return (
      <Modal ref={modalRef}>
        <ModalContent title="Export phrases">
          <Box width="100%" paddingBottom="$space200" minHeight={280}>
            <Stack direction="column" width="100%" spacing="$space100">
              <Text size="$size80" color="$gray14" lineHeight="$lineHeight200">
                Phrases & their translations can be exported to other solutions
                or your codebase. Make sure to generate your API_TOKEN from your{' '}
                <LinkWrapper size="$size80">
                  <Link
                    to={routes.workspaceSettingsIntegrations.url({
                      pathParams: { workspaceKey },
                    })}
                  >
                    workspace settings
                  </Link>
                </LinkWrapper>{' '}
                to use our API & CLI.
              </Text>

              <Stack width="100%" direction="column" spacing="$space60">
                <Text
                  size="$size80"
                  color="$gray14"
                  lineHeight="$lineHeight200"
                >
                  Using our{' '}
                  <ExternalLink
                    fontSize="$fontSize80"
                    icon={false}
                    href="https://docs.recontent.app/developers/rest-api"
                    title="REST API documentation"
                  >
                    public REST API:
                  </ExternalLink>
                </Text>
                <CodeBlock code={curlCode} />
              </Stack>

              <Stack width="100%" direction="column" spacing="$space60">
                <Text
                  size="$size80"
                  color="$gray14"
                  lineHeight="$lineHeight200"
                >
                  Using our{' '}
                  <ExternalLink
                    fontSize="$fontSize80"
                    icon={false}
                    href="https://docs.recontent.app/developers/command-line-interface-cli"
                    title="CLI documentation"
                  >
                    CLI
                  </ExternalLink>
                  , available on NPM:
                </Text>
                <CodeBlock code={cliCode} />
              </Stack>
            </Stack>
          </Box>
        </ModalContent>
      </Modal>
    )
  },
)
