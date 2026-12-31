import { StrictMode } from 'react'
import { App } from './App'

export function Root({ serverPath }: { serverPath?: string }) {
  return (
    <StrictMode>
      <App serverPath={serverPath} />
    </StrictMode>
  )
}
