import { ReactElement } from 'react'

export interface MonacoEditorRef {
  format: () => void
}

export interface EditorProps {
  initialValue: string
  onChange: (value: string) => void
  onSave: () => void
}

export interface MonacoEditorProps extends EditorProps {
  loadingState: ReactElement
}
