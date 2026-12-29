import { useState } from 'react'

/** Lance une action asynchrone et garde son état et son message d'erreur. */
export function useAction(action: () => Promise<void>) {
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')

  async function run() {
    setPending(true)
    setError('')
    try {
      await action()
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Une erreur est survenue.')
    } finally {
      setPending(false)
    }
  }

  return { pending, error, run }
}
