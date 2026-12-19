import { useEffect, useRef, useState } from 'react'

/** Wall-clock countdown: stays right even if the tab sleeps. Calls the latest `onEnd` once at zero. */
export function useCountdown(running: boolean, total: number, onEnd: () => void) {
  const [left, setLeft] = useState(total)
  const startedAt = useRef(0)
  const end = useRef(onEnd)
  end.current = onEnd

  useEffect(() => {
    if (!running) return
    startedAt.current = Date.now()
    setLeft(total)
    const id = window.setInterval(() => {
      const remaining = total - Math.floor((Date.now() - startedAt.current) / 1000)
      setLeft(Math.max(0, remaining))
      if (remaining <= 0) {
        window.clearInterval(id)
        end.current()
      }
    }, 500)
    return () => window.clearInterval(id)
  }, [running, total])

  return { left, elapsed: () => Math.round((Date.now() - startedAt.current) / 1000) }
}
