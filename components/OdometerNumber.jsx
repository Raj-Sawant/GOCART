'use client'
import { useEffect, useRef, useState } from 'react'

/**
 * Number odometer (#12). Digits animate up/down like a slot machine
 * whenever the value changes.
 */
export default function OdometerNumber({ value, className = '' }) {
    const prev = useRef(value)
    const [anim, setAnim] = useState(null)   // 'up' | 'down' | null
    const [display, setDisplay] = useState(value)
    const timer = useRef(null)

    useEffect(() => {
        if (value === prev.current) return
        const dir = value > prev.current ? 'up' : 'down'
        prev.current = value
        setAnim(dir)
        clearTimeout(timer.current)
        timer.current = setTimeout(() => {
            setDisplay(value)
            setAnim(null)
        }, 50)
        return () => clearTimeout(timer.current)
    }, [value])

    return (
        <span
            key={value}
            className={`inline-block overflow-hidden tabular-nums ${anim === 'up' ? 'odometer-up' : anim === 'down' ? 'odometer-down' : ''} ${className}`}
        >
            {display}
        </span>
    )
}
