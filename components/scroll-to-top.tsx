"use client"

import { useEffect } from "react"

export function ScrollToTop() {
  useEffect(() => {
    // Always open at the top instead of restoring a stale/bottom scroll position
    if ("scrollRestoration" in history) history.scrollRestoration = "manual"
    if (!window.location.hash) window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior })
  }, [])

  return null
}
