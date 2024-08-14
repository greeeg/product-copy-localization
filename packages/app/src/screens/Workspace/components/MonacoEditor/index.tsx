import { Suspense, forwardRef, lazy } from 'react'
import { MonacoEditorProps, MonacoEditorRef } from './types'

const InnerMonacoEditor = lazy(
  () => import(/* webpackChunkName: "MonacoEditor" */ './MonacoEditor'),
)

export const MonacoEditor = forwardRef<MonacoEditorRef, MonacoEditorProps>(
  (props, ref) => {
    return (
      <Suspense fallback={props.loadingState}>
        <InnerMonacoEditor {...props} ref={ref} />
      </Suspense>
    )
  },
)

export * from './types'
