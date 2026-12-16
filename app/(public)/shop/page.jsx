'use client'
import { Suspense } from "react"
import ProductCard from "@/components/ProductCard"
import { MoveLeftIcon, SlidersHorizontalIcon } from "lucide-react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { useSelector } from "react-redux"
import { categories } from "@/assets/assets"
import { ProductGridSkeleton } from "@/components/Skeletons"

const SORT_OPTIONS = [
    { label: 'Relevance', value: 'default' },
    { label: 'Price: Low to High', value: 'price_asc' },
    { label: 'Price: High to Low', value: 'price_desc' },
    { label: 'Most Reviewed', value: 'rating' },
    { label: 'Newest', value: 'newest' },
]

function ShopContent() {

    const searchParams = useSearchParams()
    const search = searchParams.get('search')
    const category = searchParams.get('category')
    const sort = searchParams.get('sort') || 'default'

    const products = useSelector(state => state.product.list)

    // Skeleton while catalog loads
    if (products.length === 0) {
        return (
            <div className="min-h-[70vh] mx-6">
                <div className="max-w-7xl mx-auto pt-10">
                    <ProductGridSkeleton count={12} />
                </div>
            </div>
        )
    }

    let filtered = products.filter((p) => {
        const matchSearch = search
            ? p.name.toLowerCase().includes(search.toLowerCase()) ||
              p.category.toLowerCase().includes(search.toLowerCase())
            : true
        const matchCat = category
            ? p.category.toLowerCase() === category.toLowerCase()
            : true
        return matchSearch && matchCat
    })

    if (sort === 'price_asc') filtered = [...filtered].sort((a, b) => a.price - b.price)
    else if (sort === 'price_desc') filtered = [...filtered].sort((a, b) => b.price - a.price)
    else if (sort === 'rating') filtered = [...filtered].sort((a, b) => b.rating.length - a.rating.length)
    else if (sort === 'newest') filtered = [...filtered].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))

    const buildHref = (params) => {
        const p = new URLSearchParams()
        if (search) p.set('search', search)
        if (params.category !== undefined) { if (params.category) p.set('category', params.category) }
        else if (category) p.set('category', category)
        if (params.sort !== undefined) { if (params.sort && params.sort !== 'default') p.set('sort', params.sort) }
        else if (sort !== 'default') p.set('sort', sort)
        const q = p.toString()
        return q ? `/shop?${q}` : '/shop'
    }

    return (
        <div className="min-h-[70vh] mx-6 mb-20">
            <div className="max-w-7xl mx-auto">

                {/* Header row */}
                <div className="flex flex-wrap items-center justify-between gap-3 my-6">
                    <h1 className="text-2xl text-slate-500 flex items-center gap-2">
                        <Link href="/shop" className="flex items-center gap-2 hover:text-slate-700 transition">
                            {(search || category) && <MoveLeftIcon aria-hidden="true" size={20} />}
                            All <span className="text-slate-800 font-medium">Products</span>
                        </Link>
                    </h1>
                    <div className="flex items-center gap-2 text-sm">
                        <SlidersHorizontalIcon size={15} aria-hidden="true" className="text-slate-400" />
                        <select
                            aria-label="Sort products"
                            value={sort}
                            onChange={(e) => window.location.href = buildHref({ sort: e.target.value })}
                            className="border border-slate-200 rounded-lg px-3 py-1.5 outline-none text-slate-600 text-sm"
                        >
                            {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                        </select>
                    </div>
                </div>

                {/* Category chips */}
                <div className="flex flex-wrap gap-2 mb-6 text-sm">
                    <Link href={buildHref({ category: null })} className={`px-4 py-1.5 rounded-full border transition ${!category ? 'bg-green-500 border-green-500 text-white' : 'border-slate-200 text-slate-600 hover:border-slate-400'}`}>All</Link>
                    {categories.map((item) => (
                        <Link key={item} href={buildHref({ category: item })} aria-current={category === item ? 'page' : undefined}
                            className={`px-4 py-1.5 rounded-full border transition ${category === item ? 'bg-green-500 border-green-500 text-white' : 'border-slate-200 text-slate-600 hover:border-slate-400'}`}>
                            {item}
                        </Link>
                    ))}
                </div>

                <p className="text-xs text-slate-400 mb-5">
                    {filtered.length} {filtered.length === 1 ? 'product' : 'products'}
                    {category ? ` in ${category}` : ''}
                    {search ? ` matching "${search}"` : ''}
                </p>

                {filtered.length > 0 ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 xl:gap-7">
                        {filtered.map((product) => <ProductCard key={product.id} product={product} />)}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center h-64 text-slate-400 gap-3">
                        <p className="text-lg">No products found</p>
                        <Link href="/shop" className="text-sm text-green-600 hover:underline">Clear filters</Link>
                    </div>
                )}
            </div>
        </div>
    )
}

export default function Shop() {
    return (
        <Suspense fallback={
            <div className="min-h-[70vh] mx-6">
                <div className="max-w-7xl mx-auto pt-10">
                    <ProductGridSkeleton count={12} />
                </div>
            </div>
        }>
            <ShopContent />
        </Suspense>
    )
}
