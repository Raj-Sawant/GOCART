'use client'
import { useRef, useState } from 'react'

/**
 * Hold-to-confirm button (animation #2).
 * Hold for `holdMs` ms to confirm; releasing early cancels.
 */
export default function HoldButton({
    children,
    onConfirm,
    holdMs = 1400,
    className = '',
    ...props
}) {
    const [holding, setHolding] = useState(false)
    const timer = useRef(null)

    const start = () => {
        setHolding(true)
        timer.current = setTimeout(() => {
            setHolding(false)
            onConfirm?.()
        }, holdMs)
    }

    const cancel = () => {
        setHolding(false)
        clearTimeout(timer.current)
    }

    return (
        <button
            type="button"
            onPointerDown={start}
            onPointerUp={cancel}
            onPointerLeave={cancel}
            className={`btn btn-hold select-none ${holding ? 'holding' : ''} ${className}`}
            {...props}
        >
            <div className="bar" aria-hidden="true" />
            {children}
        </button>
    )
}
