
import { useEffect, useState } from 'react'
import './App.css'

type HealthResponse = {
  message: string
  status: string
  application: string
  version: string
}

function App() {
  const [health, setHealth] = useState<HealthResponse | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('/api/health/')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Backend request failed')
        }
        return response.json()
      })
      .then((data: HealthResponse) => setHealth(data))
      .catch((err: Error) => setError(err.message))
  }, [])

  return (
    <main>
      <h1>FieldOps</h1>
      <h2>Backend Connection Test</h2>

      {health && (
        <div>
          <p>Message: {health.message}</p>
          <p>Status: {health.status}</p>
          <p>Application: {health.application}</p>
          <p>Version: {health.version}</p>
        </div>
      )}

      {error && <p>Connection error: {error}</p>}

      {!health && !error && <p>Connecting to backend...</p>}
    </main>
  )
}

export default App
