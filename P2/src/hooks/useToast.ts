import { useEffect, useRef, useState } from "react"

/** Toast state. `isSuppressed` lets the caller silence toasts (e.g. during a study task). */
export function useToast(isSuppressed: () => boolean = () => false) {
  const [toastMessage, setToastMessage] = useState("")
  const [toastKey, setToastKey] = useState(0)
  const timer = useRef<number | null>(null)
  const suppressRef = useRef(isSuppressed)
  suppressRef.current = isSuppressed

  useEffect(() => {
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current)
    }
  }, [])

  const dismissToast = () => {
    setToastMessage("")
    if (timer.current !== null) {
      window.clearTimeout(timer.current)
      timer.current = null
    }
  }

  const showToast = (message: string) => {
    if (suppressRef.current()) return
    setToastKey((k) => k + 1)
    setToastMessage(message)
    if (timer.current !== null) window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      setToastMessage("")
      timer.current = null
    }, 3000)
  }

  return { toastMessage, toastKey, showToast, dismissToast }
}
