import { useEffect, useState } from 'react'

import { styled } from '../../theme'

interface Props {
  code: string
}

const Container = styled('div', {
  maxWidth: '100%',

  backgroundColor: '$gray3 !important',
  lineHeight: 1.1,
  fontSize: '$size80',
  borderRadius: '$radius200',
  '& pre': {
    overflowX: 'auto',
    backgroundColor: 'transparent !important',
    padding: '$space100',
  },
})

import {
  BundledLanguage,
  BundledTheme,
  createHighlighter,
  HighlighterGeneric,
} from 'shiki/bundle/web'

let singleton: HighlighterGeneric<BundledLanguage, BundledTheme> | undefined

const getHighlighter = async () => {
  if (!singleton) {
    singleton = await createHighlighter({
      langs: ['bash'],
      themes: ['github-light'],
    })
  }
  return singleton
}

export const CodeBlock = ({ code }: Props) => {
  const [preview, setPreview] = useState('')

  useEffect(() => {
    getHighlighter().then(highlighter => {
      setPreview(
        highlighter.codeToHtml(code, { lang: 'bash', theme: 'github-light' }),
      )
    })
  }, [])

  return <Container dangerouslySetInnerHTML={{ __html: preview }} />
}
