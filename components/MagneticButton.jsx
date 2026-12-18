'use client'
import { useRef } from 'react'

/**
 * Magnetic button (animation #3).
 * The element drifts toward the pointer within its bounding box.
 */
export default function MagneticButton({ children, strength = 0.35, className = '', ...props }) {
    const ref = useRef(null)

    const handleMove = (e) => {
        const el = ref.current
        if (!el) return
        const { left, top, width, height } = el.getBoundingClientRect()
        const x = ((e.clientX - left) / width  - 0.5) * 2 * strength * width  * 0.4
        const y = ((e.clientY - top)  / height - 0.5) * 2 * strength * height * 0.4
        el.style.setProperty('--mx', `${x}px`)
        el.style.setProperty('--my', `${y}px`)
    }

    const handleLeave = () => {
        const el = ref.current
        if (!el) return
        el.style.setProperty('--mx', '0px')
        el.style.setProperty('--my', '0px')
    }

    return (
        <button
            ref={ref}
            type="button"
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
            className={`btn btn-magnetic ${className}`}
            {...props}
        >
            {children}
        </button>
    )
}
