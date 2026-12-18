'use client'
import { useRef } from 'react'

/**
 * Velocity tilt card (#9). Wraps any content with a 3-D tilt
 * that follows the pointer.
 */
export default function TiltCard({ children, className = '', maxDeg = 8 }) {
    const ref = useRef(null)

    const handleMove = (e) => {
        const el = ref.current
        if (!el) return
        const { left, top, width, height } = el.getBoundingClientRect()
        const ry =  ((e.clientX - left) / width  - 0.5) * maxDeg * 2
        const rx = -((e.clientY - top)  / height - 0.5) * maxDeg * 2
        el.style.setProperty('--rx', `${rx}deg`)
        el.style.setProperty('--ry', `${ry}deg`)
    }

    const handleLeave = () => {
        const el = ref.current
        if (!el) return
        el.style.setProperty('--rx', '0deg')
        el.style.setProperty('--ry', '0deg')
    }

    return (
        <div
            ref={ref}
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
            className={`tilt-card ${className}`}
        >
            {children}
        </div>
    )
}
