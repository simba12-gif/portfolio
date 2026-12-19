import { useEffect, useState } from 'react'

const key = 'portfolio:simba12-gif:harshita404'

function readSaved() {
  try {
    return JSON.parse(localStorage.getItem(key)) || {}
  } catch {
    return {}
  }
}

export default function useProfiles() {
  const [profiles, setProfiles] = useState(readSaved)
  useEffect(() => {
    let controller
    async function refresh() {
      if (document.hidden || controller) return
      controller = new AbortController()
      try {
        const response = await fetch('/api/stats', { signal: controller.signal })
        if (!response.ok) return
        const data = await response.json()
        if (controller.signal.aborted) return
        const saved = readSaved()
        for (const name of ['github', 'leetcode']) {
          if (data[name]?.checkedAt > (saved[name]?.checkedAt || 0)) saved[name] = data[name]
        }
        setProfiles(previous => ({ ...previous, ...saved }))
        localStorage.setItem(key, JSON.stringify(saved))
      } catch {
        // A static preview or offline tab can still use the last verified counts.
      } finally {
        controller = null
      }
    }
    refresh()
    const timer = setInterval(refresh, 90000)
    document.addEventListener('visibilitychange', refresh)
    window.addEventListener('focus', refresh)
    window.addEventListener('online', refresh)
    return () => {
      controller?.abort()
      clearInterval(timer)
      document.removeEventListener('visibilitychange', refresh)
      window.removeEventListener('focus', refresh)
      window.removeEventListener('online', refresh)
    }
  }, [])

  return profiles
}
