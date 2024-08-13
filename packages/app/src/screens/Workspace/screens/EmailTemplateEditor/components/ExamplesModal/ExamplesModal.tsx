import { forwardRef, useImperativeHandle, useRef } from 'react'

import { Box, Modal, ModalContent, ModalRef, Stack, Text } from 'design-system'
import { styled } from '../../../../../../theme'
import templates from './email-templates-examples.json'

export interface ExamplesModalRef {
  open: () => void
  close: () => void
}

interface Props {
  onSelect: (template: string) => void
}

const Item = styled('li', {
  width: 'calc(33% - 16px)',
})

const Container = styled('button', {
  position: 'relative',
  width: '100%',
  cursor: 'pointer',
  textAlign: 'left',
  backgroundColor: '$white',
  border: '1px solid $gray7',
  borderRadius: '$radius200',
  boxShadow: '$shadow100',
  transition: 'all 0.2s ease-in-out',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  '&:hover': {
    boxShadow: '$shadow200',
  },
  '&::after': {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    content: '',
    display: 'block',
    width: '100%',
    height: 3,
    backgroundColor: '$blue900',
    borderTopRightRadius: '$radius200',
    borderTopLeftRadius: '$radius200',
  },
})

const Thumbnail = styled('img', {
  width: '100%',
  height: 140,
  objectFit: 'cover',
  objectPosition: 'top',
  borderBottom: '1px solid $gray7',
  backgroundColor: '$gray2',
})

export const ExamplesModal = forwardRef<ExamplesModalRef, Props>(
  ({ onSelect }, ref) => {
    const modalRef = useRef<ModalRef>(null!)

    useImperativeHandle(ref, () => ({
      open: () => {
        modalRef.current.open()
      },
      close: () => {
        modalRef.current.close()
      },
    }))

    return (
      <Modal ref={modalRef}>
        <ModalContent title="Explore examples">
          <Box width="100%" paddingBottom="$space200" minHeight={280}>
            <Stack width="100%" direction="column" spacing="$space80">
              <Stack
                renderAs="ul"
                width="100%"
                direction="row"
                spacing="$space80"
                flexWrap="wrap"
              >
                {templates.map((template, index) => (
                  <Item key={index}>
                    <Container
                      onClick={() => {
                        onSelect(template.content)
                        modalRef.current.close()
                      }}
                    >
                      <Thumbnail src={template.preview} />

                      <Stack
                        direction="column"
                        paddingX="$space80"
                        paddingTop="$space60"
                        paddingBottom="$space80"
                        spacing="$space20"
                      >
                        <Text size="$size60" variation="bold" color="$gray14">
                          {template.title}
                        </Text>

                        <Text size="$size40" color="$purple800">
                          {template.tags.map(t => `#${t}`).join(', ')}
                        </Text>
                      </Stack>
                    </Container>
                  </Item>
                ))}
              </Stack>
            </Stack>
          </Box>
        </ModalContent>
      </Modal>
    )
  },
)
