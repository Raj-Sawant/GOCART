'use client'
import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Top-of-page loading bar that fires on every route change.
 * Uses the CSS .page-loader class defined in globals.css.
 */
export default function PageProgress() {
    const pathname = usePathname()
    const [visible, setVisible] = useState(false)
    const prev = useRef(pathname)
    const timer = useRef(null)

    useEffect(() => {
        if (pathname !== prev.current) {
            prev.current = pathname
            setVisible(false)
            // remount on next frame so animation restarts
            requestAnimationFrame(() => setVisible(true))
            timer.current = setTimeout(() => setVisible(false), 650)
        }
        return () => clearTimeout(timer.current)
    }, [pathname])

    if (!visible) return null
    return <div aria-hidden="true" className="page-loader" />
}
