import { useEffect, useState } from 'react'

// "checking" while the request is in flight, then "connected" or "disconnected".
type BackendStatus = 'checking' | 'connected' | 'disconnected'

function App() {
  const [status, setStatus] = useState<BackendStatus>('checking')

  useEffect(() => {
    // AbortController cancels the request if the component unmounts first.
    const controller = new AbortController()

    // "/api/health" is a relative URL. In development, Vite forwards anything
    // under /api to the backend (see vite.config.ts), so no CORS setup is needed.
    fetch('/api/health', { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((body: { ok?: boolean }) =>
        setStatus(body.ok === true ? 'connected' : 'disconnected'),
      )
      .catch(() => {
        if (!controller.signal.aborted) setStatus('disconnected')
      })

    return () => controller.abort()
  }, [])

  return (
    <main>
      <h1>GumDrop</h1>
      <p className={`status status-${status}`}>
        {status === 'checking' && 'Checking backend…'}
        {status === 'connected' && 'Connected to backend'}
        {status === 'disconnected' &&
          'Cannot reach backend. Is it running? (cd backend && npm run dev)'}
      </p>
    </main>
  )
}

export default App
