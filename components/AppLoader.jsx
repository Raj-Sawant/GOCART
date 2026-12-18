'use client'
/**
 * AppLoader — shown at startup while the catalog loads from the simulated
 * async fetch (900 ms in StoreProvider). Fades out once the product list
 * is non-empty, revealing the page behind it without a layout shift.
 */
import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import CartLoader from './CartLoader'

export default function AppLoader({ children }) {
    const products = useSelector(s => s.product.list)
    // start visible; hide once catalog has arrived
    const [visible, setVisible] = useState(true)
    const [unmount, setUnmount] = useState(false)

    useEffect(() => {
        if (products.length > 0 && visible) {
            setVisible(false)
            const t = setTimeout(() => setUnmount(true), 250)  // faster fade
            return () => clearTimeout(t)
        }
    }, [products.length])  // eslint-disable-line

    return (
        <>
            {!unmount && (
                <div
                    aria-hidden={!visible}
                    className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[var(--bg)] pointer-events-none"
                    style={{
                        transition: 'opacity 220ms var(--out)',
                        opacity: visible ? 1 : 0,
                    }}
                >
                    <CartLoader size={64} label="Loading GoCart…" />
                    <p className="mt-5 text-sm font-semibold text-[var(--brand)] tracking-widest uppercase">
                        gocart<span className="text-[var(--text)]">.</span>
                    </p>
                </div>
            )}
            {children}
        </>
    )
}
