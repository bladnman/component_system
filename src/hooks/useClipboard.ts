import { useState, useCallback } from 'react'

export function useClipboard(timeout = 2000) {
  const [hasCopied, setHasCopied] = useState(false)

  const copy = useCallback(
    async (text: string) => {
      try {
        await navigator.clipboard.writeText(text)
        setHasCopied(true)
        setTimeout(() => setHasCopied(false), timeout)
        return true
      } catch (error) {
        console.error('Failed to copy to clipboard:', error)
        return false
      }
    },
    [timeout]
  )

  return { hasCopied, copy }
}
