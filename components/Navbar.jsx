'use client'
import { Heart, Menu, Search, ShoppingCart, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import LoginModal from "./LoginModal";
import { logoutUser } from "@/lib/features/user/userSlice";

const MOBILE_LINKS = [
    { label: 'Home', href: '/' },
    { label: 'Shop', href: '/shop' },
    { label: 'Wishlist', href: '/wishlist' },
    { label: 'My Orders', href: '/orders' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Pricing', href: '/pricing' },
]

const Navbar = () => {

    const router = useRouter();
    const dispatch = useDispatch();

    const [search, setSearch] = useState('')
    const [showLoginModal, setShowLoginModal] = useState(false)
    const [showMobileMenu, setShowMobileMenu] = useState(false)
    const [badgeAnim, setBadgeAnim] = useState(false)

    const cartCount = useSelector(state => state.cart.total)
    const wishlistCount = useSelector(state => state.wishlist.ids.length)
    const user = useSelector(state => state.user.user)
    const isPlusMember = useSelector(state => state.user.isPlusMember)

    // Trigger the pop animation whenever the cart count goes up
    const prevCount = useRef(cartCount)
    useEffect(() => {
        if (cartCount > prevCount.current) {
            setBadgeAnim(false)
            requestAnimationFrame(() => {
                requestAnimationFrame(() => setBadgeAnim(true))
            })
        }
        prevCount.current = cartCount
    }, [cartCount])

    const submitSearch = (e) => {
        e.preventDefault()
        if (!search.trim()) return
        setShowMobileMenu(false)
        router.push(`/shop?search=${encodeURIComponent(search)}`)
    }

    const badgeStyle = badgeAnim ? { animation: 'badgePop 0.35s ease forwards' } : {}

    return (
        <nav aria-label="Main" className="relative bg-white z-40">
            {showLoginModal && <LoginModal setShowLoginModal={setShowLoginModal} />}

            <div className="mx-4 sm:mx-6">
                <div className="flex items-center justify-between max-w-7xl mx-auto py-3 sm:py-4 transition-all">

                    <Link href="/" aria-label="GoCart home" className="relative text-3xl sm:text-4xl font-semibold text-slate-700 shrink-0">
                        <span className="text-green-600">go</span>cart<span className="text-green-600 text-4xl sm:text-5xl leading-0">.</span>
                        {isPlusMember && (
                            <p className="absolute text-xs font-semibold -top-1 -right-8 px-3 p-0.5 rounded-full flex items-center gap-2 text-white bg-green-500">
                                plus
                            </p>
                        )}
                    </Link>

                    {/* Desktop */}
                    <div className="hidden sm:flex items-center gap-4 lg:gap-7 text-slate-600">
                        <Link href="/" className="hover:text-slate-900 transition text-sm">Home</Link>
                        <Link href="/shop" className="hover:text-slate-900 transition text-sm">Shop</Link>
                        <Link href="/about" className="hover:text-slate-900 transition text-sm">About</Link>
                        <Link href="/contact" className="hover:text-slate-900 transition text-sm">Contact</Link>

                        <form onSubmit={submitSearch} role="search" aria-label="Products" className="hidden xl:flex items-center w-56 text-sm gap-2 bg-slate-100 px-4 py-2.5 rounded-full">
                            <Search size={16} className="text-slate-500 shrink-0" aria-hidden="true" />
                            <input aria-label="Search products" className="w-full bg-transparent outline-none placeholder-slate-500 text-sm" type="text" placeholder="Search…" value={search} onChange={(e) => setSearch(e.target.value)} />
                        </form>

                        {/* Wishlist */}
                        <Link href="/wishlist" aria-label={`Wishlist, ${wishlistCount} saved`} className="relative text-slate-600 hover:text-red-500 transition">
                            <Heart size={20} aria-hidden="true" />
                            {wishlistCount > 0 && (
                                <span aria-hidden="true" className="absolute -top-1.5 -right-1.5 text-[8px] text-white bg-red-500 min-w-[14px] h-[14px] flex items-center justify-center rounded-full px-0.5">
                                    {wishlistCount}
                                </span>
                            )}
                        </Link>

                        {/* Cart with animated badge */}
                        <Link href="/cart" aria-label={`Cart, ${cartCount} items`} className="relative flex items-center gap-1.5 text-slate-600 hover:text-slate-900 transition">
                            <ShoppingCart size={20} aria-hidden="true" />
                            <span className="text-sm">Cart</span>
                            <span
                                aria-hidden="true"
                                style={badgeStyle}
                                onAnimationEnd={() => setBadgeAnim(false)}
                                className="absolute -top-2 left-3 text-[8px] text-white bg-green-600 min-w-[16px] h-4 flex items-center justify-center rounded-full px-0.5"
                            >
                                {cartCount}
                            </span>
                        </Link>

                        {user ? (
                            <div className="flex items-center gap-3 text-sm">
                                <span className="text-slate-500 max-w-24 truncate">Hi, {user.name.split(' ')[0]}</span>
                                <button onClick={() => { dispatch(logoutUser()); router.push('/') }} type="button" className="px-5 py-2 border border-slate-300 hover:border-slate-400 transition text-slate-600 rounded-full text-sm">
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <button onClick={() => setShowLoginModal(true)} type="button" className="px-6 py-2 bg-indigo-500 hover:bg-indigo-600 transition text-white rounded-full text-sm">
                                Login
                            </button>
                        )}
                    </div>

                    {/* Mobile */}
                    <div className="sm:hidden flex items-center gap-4">
                        <Link href="/wishlist" aria-label={`Wishlist, ${wishlistCount} saved`} className="relative text-slate-600">
                            <Heart size={20} aria-hidden="true" />
                            {wishlistCount > 0 && (
                                <span aria-hidden="true" className="absolute -top-1.5 -right-1.5 text-[8px] text-white bg-red-500 min-w-[14px] h-[14px] flex items-center justify-center rounded-full px-0.5">
                                    {wishlistCount}
                                </span>
                            )}
                        </Link>
                        <Link href="/cart" aria-label={`Cart, ${cartCount} items`} className="relative text-slate-600">
                            <ShoppingCart size={20} aria-hidden="true" />
                            <span aria-hidden="true" style={badgeStyle} onAnimationEnd={() => setBadgeAnim(false)} className="absolute -top-2 -right-1.5 text-[8px] text-white bg-green-600 min-w-[14px] h-[14px] flex items-center justify-center rounded-full px-0.5">
                                {cartCount}
                            </span>
                        </Link>
                        {user ? (
                            <button onClick={() => { dispatch(logoutUser()); router.push('/') }} type="button" aria-label="Logout" className="px-4 py-1.5 border border-slate-300 text-sm text-slate-600 rounded-full">
                                Logout
                            </button>
                        ) : (
                            <button onClick={() => setShowLoginModal(true)} type="button" className="px-5 py-1.5 bg-indigo-500 hover:bg-indigo-600 text-sm text-white rounded-full">
                                Login
                            </button>
                        )}
                        <button onClick={() => setShowMobileMenu((open) => !open)} type="button" aria-expanded={showMobileMenu} aria-label={showMobileMenu ? 'Close menu' : 'Open menu'} className="text-slate-600 p-1 -mr-1">
                            {showMobileMenu ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu panel */}
            {showMobileMenu && (
                <div className="sm:hidden absolute left-0 right-0 top-full bg-white border-b border-slate-200 shadow-lg px-4 py-4 flex flex-col gap-1" style={{ animation: 'rowIn 0.2s ease forwards' }}>
                    <form onSubmit={submitSearch} role="search" aria-label="Products" className="flex items-center gap-2 bg-slate-100 px-4 py-2.5 rounded-full mb-2">
                        <Search size={16} className="text-slate-500 shrink-0" aria-hidden="true" />
                        <input aria-label="Search products" className="w-full bg-transparent outline-none placeholder-slate-500 text-sm" type="text" placeholder="Search products…" value={search} onChange={(e) => setSearch(e.target.value)} />
                    </form>
                    {MOBILE_LINKS.map((link) => (
                        <Link key={link.href} href={link.href} onClick={() => setShowMobileMenu(false)} className="text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-lg px-3 py-2.5 transition">
                            {link.label}
                        </Link>
                    ))}
                </div>
            )}

            <hr className="border-gray-200" />
        </nav>
    )
}

export default Navbar
