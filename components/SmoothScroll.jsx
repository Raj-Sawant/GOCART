'use client'
/**
 * Lenis smooth scroll — Next.js App Router integration.
 * https://github.com/darkroomengineering/lenis
 *
 * Performance notes:
 * - Uses a single RAF loop, cancelled on unmount
 * - `syncTouch: false` keeps native scroll on touch devices (no jitter)
 * - `prevent` callback stops Lenis intercepting scroll inside modals /
 *   fixed overlays so they don't jitter when the main page scrolls
 */
import { useEffect } from 'react'
import Lenis from 'lenis'

export default function SmoothScroll({ children }) {
    useEffect(() => {
        const lenis = new Lenis({
            duration:    0.9,                                    // slightly snappier
            easing:      t => 1 - Math.pow(1 - t, 4),          // ease-out-quart
            smoothWheel: true,
            syncTouch:   false,
            overscroll:  false,
            // Don't intercept scroll events inside modals / overlays
            prevent: node =>
                node.closest('[role="dialog"]') !== null ||
                node.closest('.no-lenis') !== null,
        })

        let raf
        const loop = time => { lenis.raf(time); raf = requestAnimationFrame(loop) }
        raf = requestAnimationFrame(loop)

        return () => { cancelAnimationFrame(raf); lenis.destroy() }
    }, [])

    return <>{children}</>
}
