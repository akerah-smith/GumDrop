import { useEffect, useState } from 'react'
import BuildTimer from './components/BuildTimer'
import { useTimer } from './state/TimerContext'
import Complete from './screens/Complete'

// "checking" while the request is in flight, then "connected" or "disconnected".
type BackendStatus = 'checking' | 'connected' | 'disconnected'

function App() {
  const [status, setStatus] = useState<BackendStatus>('checking')
  const { startTimer, stopTimer, resetTimer, finishedAt } = useTimer()
  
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
  // TEMPORARY: once generation is "done", show the completion screen.
  // Later this becomes: if (screen === 'complete')
  if (finishedAt !== null) {
    return (
      <>
        <BuildTimer />
        <Complete
          category="Game"
          projectName="Space Dodger"
          onPreview={() => alert('Preview comes in #5')}
          onGetTag={resetTimer}
        />
      </>
    )
  }
  return (
    <main>
      <h1>GumDrop</h1>
      <BuildTimer />
      {/* TEMPORARY test buttons until the category (#2) and generation (#9) screens exist */}
      <button onClick={startTimer}>Pick category (test)</button>
      <button onClick={stopTimer}>Generation done (test)</button>
      <button onClick={resetTimer}>New visitor (test)</button>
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
