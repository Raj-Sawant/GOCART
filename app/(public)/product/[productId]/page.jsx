'use client'
import ProductDescription from "@/components/ProductDescription"
import ProductDetails from "@/components/ProductDetails"
import ProductDetailSkeleton from "@/components/ProductDetailSkeleton"
import CartLoader from "@/components/CartLoader"
import { useParams } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { useSelector } from "react-redux"
import Link from "next/link"

export default function Product() {
    const { productId } = useParams()
    const products = useSelector(state => state.product.list)
    const product = products.find(p => p.id === productId)

    // 'cart'   — animated cart shown immediately on card click
    // 'skeleton' — shimmer placeholder once catalog is known to have loaded
    // 'ready'  — real content cross-fades in
    const [phase, setPhase] = useState('cart')
    const prevId = useRef(productId)

    useEffect(() => {
        if (productId !== prevId.current) {
            setPhase('cart')
            prevId.current = productId
        }
        scrollTo({ top: 0, behavior: 'smooth' })
    }, [productId])

    useEffect(() => {
        if (phase === 'cart') {
            // Show cart loader for 500 ms, then switch to skeleton
            const t = setTimeout(() => setPhase('skeleton'), 500)
            return () => clearTimeout(t)
        }
        if (phase === 'skeleton' && product) {
            // Brief pause so the shimmer is visible, then reveal content
            const t = setTimeout(() => setPhase('ready'), 220)
            return () => clearTimeout(t)
        }
    }, [phase, product])

    return (
        <div className="mx-4 sm:mx-6">
            <div className="max-w-7xl mx-auto">

                {/* Breadcrumb — always visible */}
                <nav aria-label="Breadcrumb" className="text-xs text-[var(--text-3)] mt-6 mb-5 flex items-center gap-1.5 flex-wrap">
                    <Link href="/" className="hover:text-[var(--text-2)] transition-colors">Home</Link>
                    <span aria-hidden="true">/</span>
                    <Link href="/shop" className="hover:text-[var(--text-2)] transition-colors">Products</Link>
                    {product?.category && (
                        <>
                            <span aria-hidden="true">/</span>
                            <Link href={`/shop?category=${encodeURIComponent(product.category)}`} className="hover:text-[var(--text-2)] transition-colors">{product.category}</Link>
                        </>
                    )}
                    {product?.name && (
                        <>
                            <span aria-hidden="true">/</span>
                            <span className="text-[var(--text-2)] truncate max-w-44">{product.name}</span>
                        </>
                    )}
                </nav>

                {/* Phase: cart loader */}
                {phase === 'cart' && (
                    <div className="flex items-center justify-center min-h-[60vh]">
                        <CartLoader size={56} label="Loading product" />
                    </div>
                )}

                {/* Phase: skeleton shimmer */}
                {phase === 'skeleton' && <ProductDetailSkeleton />}

                {/* Phase: real content */}
                <div
                    style={{
                        opacity:        phase === 'ready' ? 1 : 0,
                        transform:      phase === 'ready' ? 'translateY(0)' : 'translateY(8px)',
                        transition:     'opacity 300ms var(--out), transform 300ms var(--out)',
                        pointerEvents:  phase === 'ready' ? 'auto' : 'none',
                    }}
                >
                    {product && <ProductDetails product={product} />}
                    {product && <ProductDescription product={product} />}
                </div>

            </div>
        </div>
    )
}
