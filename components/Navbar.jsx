'use client'
import { Search, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import LoginModal from "./LoginModal";
import { logoutUser } from "@/lib/features/user/userSlice";

const Navbar = () => {

    const router = useRouter();
    const dispatch = useDispatch();

    const [search, setSearch] = useState('')
    const [showLoginModal, setShowLoginModal] = useState(false)
    const cartCount = useSelector(state => state.cart.total)
    const user = useSelector(state => state.user.user)
    const isPlusMember = useSelector(state => state.user.isPlusMember)

    const handleSearch = (e) => {
        e.preventDefault()
        router.push(`/shop?search=${encodeURIComponent(search)}`)
    }

    return (
        <nav aria-label="Main" className="relative bg-white">
            {showLoginModal && <LoginModal setShowLoginModal={setShowLoginModal} />}
            <div className="mx-6">
                <div className="flex items-center justify-between max-w-7xl mx-auto py-4  transition-all">

                    <Link href="/" aria-label="GoCart home" className="relative text-4xl font-semibold text-slate-700">
                        <span className="text-green-600">go</span>cart<span className="text-green-600 text-5xl leading-0">.</span>
                        {isPlusMember && (
                            <p className="absolute text-xs font-semibold -top-1 -right-8 px-3 p-0.5 rounded-full flex items-center gap-2 text-white bg-green-500">
                                plus
                            </p>
                        )}
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden sm:flex items-center gap-4 lg:gap-8 text-slate-600">
                        <Link href="/">Home</Link>
                        <Link href="/shop">Shop</Link>
                        <Link href="/about">About</Link>
                        <Link href="/contact">Contact</Link>

                        <form onSubmit={handleSearch} role="search" aria-label="Products" className="hidden xl:flex items-center w-xs text-sm gap-2 bg-slate-100 px-4 py-3 rounded-full">
                            <Search size={18} className="text-slate-600" aria-hidden="true" />
                            <input aria-label="Search products" className="w-full bg-transparent outline-none placeholder-slate-600" type="text" placeholder="Search products" value={search} onChange={(e) => setSearch(e.target.value)} required />
                        </form>

                        <Link href="/cart" aria-label={`Cart, ${cartCount} items`} className="relative flex items-center gap-2 text-slate-600">
                            <ShoppingCart size={18} aria-hidden="true" />
                            Cart
                            <span aria-hidden="true" className="absolute -top-1 left-3 text-[8px] text-white bg-slate-600 size-3.5 rounded-full">{cartCount}</span>
                        </Link>

                        {user ? (
                            <div className="flex items-center gap-3 text-sm">
                                <span className="text-slate-500">Hi, {user.name}</span>
                                <button onClick={() => { dispatch(logoutUser()); router.push('/') }} type="button" className="px-6 py-2 border border-slate-300 hover:border-slate-400 transition text-slate-600 rounded-full">
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <button onClick={() => setShowLoginModal(true)} type="button" className="px-8 py-2 bg-indigo-500 hover:bg-indigo-600 transition text-white rounded-full">
                                Login
                            </button>
                        )}

                    </div>

                    {/* Mobile User Button  */}
                    <div className="sm:hidden flex items-center gap-3">
                        {user ? (
                            <button onClick={() => { dispatch(logoutUser()); router.push('/') }} type="button" className="px-5 py-1.5 border border-slate-300 text-sm transition text-slate-600 rounded-full">
                                Logout
                            </button>
                        ) : (
                            <button onClick={() => setShowLoginModal(true)} type="button" className="px-7 py-1.5 bg-indigo-500 hover:bg-indigo-600 text-sm transition text-white rounded-full">
                                Login
                            </button>
                        )}
                    </div>
                </div>
            </div>
            <hr className="border-gray-300" />
        </nav>
    )
}

export default Navbar
