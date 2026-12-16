'use client'
import ProductCard from "@/components/ProductCard"
import Link from "next/link"
import { Heart } from "lucide-react"
import { useSelector } from "react-redux"

export default function Wishlist() {

    const wishlistIds = useSelector(state => state.wishlist.ids)
    const products = useSelector(state => state.product.list)

    const wishlistProducts = products.filter((p) => wishlistIds.includes(p.id))

    return (
        <div className="min-h-[70vh] mx-6 mb-24">
            <div className="max-w-7xl mx-auto">
                <div className="my-10 flex items-center gap-3">
                    <Heart size={22} aria-hidden="true" className="text-red-500 fill-red-500" />
                    <h1 className="text-2xl font-semibold text-slate-800">My Wishlist</h1>
                    <span className="text-sm text-slate-400">({wishlistProducts.length} {wishlistProducts.length === 1 ? 'item' : 'items'})</span>
                </div>

                {wishlistProducts.length > 0 ? (
                    <div className="grid grid-cols-2 sm:flex flex-wrap gap-6 xl:gap-10">
                        {wishlistProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center h-64 text-slate-400 gap-4">
                        <Heart size={40} className="opacity-20" />
                        <p className="text-lg">No saved items yet</p>
                        <Link href="/shop" className="text-sm bg-slate-800 text-white px-6 py-2.5 rounded-full hover:bg-slate-900 transition">
                            Browse products
                        </Link>
                    </div>
                )}
            </div>
        </div>
    )
}
