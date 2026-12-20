'use client'
import { Heart, Menu, Search, ShoppingCart, X } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { logoutUser } from "@/lib/features/user/userSlice"
import { createClient } from "@/lib/supabase/client"

const NAV_LINKS = [
    { label: 'Home',    href: '/' },
    { label: 'Shop',    href: '/shop' },
    { label: 'About',   href: '/about' },
    { label: 'Contact', href: '/contact' },
]

const MOBILE_LINKS = [
    ...NAV_LINKS,
    { label: 'Wishlist',  href: '/wishlist' },
    { label: 'My Orders', href: '/orders' },
    { label: 'Pricing',   href: '/pricing' },
]

export default function Navbar() {
    const router   = useRouter()
    const dispatch = useDispatch()

    const [search, setSearch]     = useState('')
    const [menuOpen, setMenuOpen] = useState(false)
    const [badgeAnim, setBadge]   = useState(false)

    const cartCount     = useSelector(s => s.cart.total)
    const wishlistCount = useSelector(s => s.wishlist.ids.length)
    const user          = useSelector(s => s.user.user)
    const isPlusMember  = useSelector(s => s.user.isPlusMember)
    const prevCount     = useRef(cartCount)

    useEffect(() => {
        if (cartCount > prevCount.current) {
            setBadge(false)
            requestAnimationFrame(() => requestAnimationFrame(() => setBadge(true)))
        }
        prevCount.current = cartCount
    }, [cartCount])

    useEffect(() => {
        const onVisible = () => {
            if (document.visibilityState === 'visible' && cartCount > 0) {
                setBadge(false)
                requestAnimationFrame(() => requestAnimationFrame(() => setBadge(true)))
            }
        }
        document.addEventListener('visibilitychange', onVisible)
        return () => document.removeEventListener('visibilitychange', onVisible)
    }, [cartCount])

    const handleLogout = async () => {
        const supabase = createClient()
        if (supabase) await supabase.auth.signOut()
        dispatch(logoutUser())
        router.push('/')
    }

    const submitSearch = (e) => {
        e.preventDefault()
        if (!search.trim()) return
        setMenuOpen(false)
        router.push(`/shop?search=${encodeURIComponent(search)}`)
    }

    const badge = (count, color = 'var(--brand)') => count > 0 && (
        <span
            aria-hidden="true"
            className="absolute -top-1.5 -right-1 text-[8px] font-bold text-white min-w-[15px] h-[15px] flex items-center justify-center rounded-full px-0.5 tabular-nums"
            style={{
                background: color,
                ...(badgeAnim ? { animation: 'badgePop 0.3s var(--spring) forwards' } : {}),
            }}
            onAnimationEnd={() => setBadge(false)}
        >
            {count}
        </span>
    )

    return (
        <nav aria-label="Main" className="sticky top-0 z-40 bg-[var(--surface)]/95 backdrop-blur-sm border-b border-[var(--border)]">
            <div className="mx-4 sm:mx-6">
                <div className="flex items-center justify-between max-w-7xl mx-auto h-14 sm:h-16">

                    {/* Logo */}
                    <Link href="/" aria-label="GoCart home" className="relative shrink-0">
                        <span className="text-[1.75rem] sm:text-[2rem] font-bold tracking-tight text-[var(--text)]">
                            <span className="text-[var(--brand)]">go</span>cart<span className="text-[var(--brand)]">.</span>
                        </span>
                        {isPlusMember && (
                            <span className="absolute text-[8px] font-bold -top-0.5 -right-9 px-2 py-0.5 rounded-full text-[var(--brand-on)] bg-[var(--brand)] tracking-widest uppercase">plus</span>
                        )}
                    </Link>

                    {/* Desktop nav */}
                    <div className="hidden sm:flex items-center gap-5 lg:gap-6 text-sm text-[var(--text-2)]">
                        {NAV_LINKS.map(l => (
                            <Link key={l.href} href={l.href} prefetch={true}
                                className="hover:text-[var(--text)] transition-colors duration-150">
                                {l.label}
                            </Link>
                        ))}

                        {/* Search */}
                        <form onSubmit={submitSearch} role="search" aria-label="Products"
                            className="hidden xl:flex items-center w-48 gap-2 bg-[var(--surface-2)] border border-[var(--border)] px-3.5 py-2 rounded-full">
                            <Search size={13} className="text-[var(--text-3)] shrink-0" aria-hidden="true" />
                            <input
                                aria-label="Search products"
                                className="w-full bg-transparent outline-none text-xs text-[var(--text)] placeholder-[var(--text-3)]"
                                type="text" placeholder="Search products…"
                                value={search} onChange={e => setSearch(e.target.value)}
                            />
                        </form>

                        {/* Wishlist */}
                        <Link href="/wishlist" prefetch={true} aria-label={`Wishlist, ${wishlistCount} saved`}
                            className="relative text-[var(--text-2)] hover:text-[var(--red)] transition-colors duration-150">
                            <Heart size={18} aria-hidden="true" />
                            {badge(wishlistCount, 'var(--red)')}
                        </Link>

                        {/* Cart */}
                        <Link href="/cart" prefetch={true} aria-label={`Cart, ${cartCount} items`}
                            className="relative flex items-center gap-1.5 text-[var(--text-2)] hover:text-[var(--text)] transition-colors duration-150">
                            <ShoppingCart size={18} aria-hidden="true" />
                            <span>Cart</span>
                            {badge(cartCount)}
                        </Link>

                        {/* Auth */}
                        {user ? (
                            <div className="flex items-center gap-3">
                                <span className="text-[var(--text-2)] max-w-20 truncate text-[13px]">
                                    Hi, {user.name.split(' ')[0]}
                                </span>
                                <button onClick={handleLogout} type="button"
                                    className="gc-btn text-[13px] px-4 py-1.5 rounded-full border border-[var(--border)] text-[var(--text-2)] hover:border-[var(--text)] hover:text-[var(--text)] transition-colors">
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <Link href="/login"
                                className="gc-btn text-[13px] px-5 py-2 bg-[var(--text)] text-white rounded-full hover:bg-[var(--brand)] transition-colors duration-200">
                                Login
                            </Link>
                        )}
                    </div>

                    {/* Mobile icons */}
                    <div className="sm:hidden flex items-center gap-4">
                        <Link href="/wishlist" prefetch={true} aria-label={`Wishlist, ${wishlistCount} saved`}
                            className="relative text-[var(--text-2)]">
                            <Heart size={19} aria-hidden="true" />
                            {badge(wishlistCount, 'var(--red)')}
                        </Link>
                        <Link href="/cart" prefetch={true} aria-label={`Cart, ${cartCount} items`}
                            className="relative text-[var(--text-2)]">
                            <ShoppingCart size={19} aria-hidden="true" />
                            {badge(cartCount)}
                        </Link>
                        {user ? (
                            <button onClick={handleLogout} type="button"
                                className="text-[13px] px-3.5 py-1.5 border border-[var(--border)] text-[var(--text-2)] rounded-full">
                                Logout
                            </button>
                        ) : (
                            <Link href="/login"
                                className="text-[13px] px-4 py-1.5 bg-[var(--text)] text-white rounded-full">
                                Login
                            </Link>
                        )}
                        <button onClick={() => setMenuOpen(o => !o)} type="button"
                            aria-expanded={menuOpen}
                            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                            className="text-[var(--text-2)] p-1 -mr-1">
                            {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile drawer */}
            {menuOpen && (
                <div className="sm:hidden absolute left-0 right-0 top-full bg-[var(--surface)] border-b border-[var(--border)] shadow-lg px-5 py-4 flex flex-col gap-0.5"
                    style={{ animation: 'fadeUp 0.18s var(--out) both' }}>
                    <form onSubmit={submitSearch} role="search" aria-label="Products"
                        className="flex items-center gap-2 bg-[var(--surface-2)] border border-[var(--border)] px-4 py-2.5 rounded-full mb-3">
                        <Search size={13} className="text-[var(--text-3)] shrink-0" aria-hidden="true" />
                        <input
                            aria-label="Search products"
                            className="w-full bg-transparent outline-none text-sm text-[var(--text)] placeholder-[var(--text-3)]"
                            type="text" placeholder="Search products…"
                            value={search} onChange={e => setSearch(e.target.value)}
                        />
                    </form>
                    {MOBILE_LINKS.map(l => (
                        <Link key={l.href} href={l.href} prefetch={true} onClick={() => setMenuOpen(false)}
                            className="text-sm text-[var(--text-2)] hover:text-[var(--text)] hover:bg-[var(--surface-2)] rounded-[var(--r-sm)] px-3 py-2.5 transition-colors">
                            {l.label}
                        </Link>
                    ))}
                    {!user && (
                        <Link href="/login" onClick={() => setMenuOpen(false)}
                            className="mt-2 text-sm font-semibold text-[var(--brand-on)] bg-[var(--text)] hover:bg-[var(--brand)] rounded-[var(--r-sm)] px-3 py-2.5 text-center transition-colors">
                            Login / Sign up
                        </Link>
                    )}
                </div>
            )}
        </nav>
    )
}
