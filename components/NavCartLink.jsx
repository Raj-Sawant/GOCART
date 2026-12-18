'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import CartLoader from './CartLoader'

/**
 * NavCartLink — shows the cart animation briefly before navigating.
 * Prefetches the target route on mount so navigation is instant.
 */
export default function NavCartLink({ href, children, className = '', ariaLabel }) {
    const router = useRouter()
    const [loading, setLoading] = useState(false)

    // Prefetch the route so it's ready before the user clicks
    useEffect(() => {
        router.prefetch(href)
    }, [href, router])

    const handleClick = (e) => {
        e.preventDefault()
        if (loading) return
        setLoading(true)
        setTimeout(() => {
            setLoading(false)
            router.push(href)
        }, 200)   // just long enough to see the animation — not felt as lag
    }

    return (
        <>
            {loading && (
                <div
                    aria-hidden="true"
                    className="fixed inset-0 z-[200] flex items-center justify-center
                        bg-[var(--bg)]/90 backdrop-blur-[2px] pointer-events-none"
                    style={{ animation: 'fadeIn 0.08s var(--out) both' }}
                >
                    <CartLoader size={52} label="Loading…" />
                </div>
            )}
            <a
                href={href}
                aria-label={ariaLabel}
                onClick={handleClick}
                className={`relative ${className}`}
            >
                {children}
            </a>
        </>
    )
}
