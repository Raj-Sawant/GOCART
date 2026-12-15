'use client'
import { Suspense } from "react"
import ProductCard from "@/components/ProductCard"
import { MoveLeftIcon } from "lucide-react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { useSelector } from "react-redux"
import { categories } from "@/assets/assets"

function ShopContent() {

    // get query params ?search=abc&category=Audio
    const searchParams = useSearchParams()
    const search = searchParams.get('search')
    const category = searchParams.get('category')

    const products = useSelector(state => state.product.list)

    const filteredProducts = products.filter((product) => {
        const matchesSearch = search
            ? product.name.toLowerCase().includes(search.toLowerCase()) ||
              product.category.toLowerCase().includes(search.toLowerCase())
            : true
        const matchesCategory = category
            ? product.category.toLowerCase() === category.toLowerCase()
            : true
        return matchesSearch && matchesCategory
    })

    const activeFilter = category ?? (search ? `Search: "${search}"` : null)

    const buildHref = (nextCategory) => {
        const params = new URLSearchParams()
        if (search) params.set('search', search)
        if (nextCategory) params.set('category', nextCategory)
        const query = params.toString()
        return query ? `/shop?${query}` : '/shop'
    }

    return (
        <div className="min-h-[70vh] mx-6">
            <div className=" max-w-7xl mx-auto">
                <h1 className="text-2xl text-slate-500 my-6 flex items-center gap-2">
                    <Link href="/shop" className="flex items-center gap-2">
                        {search && <MoveLeftIcon aria-hidden="true" size={20} />} All <span className="text-slate-700 font-medium">Products</span>
                    </Link>
                </h1>

                {/* Category filters */}
                <div className="flex flex-wrap gap-2.5 mb-8 text-sm">
                    <Link
                        href={buildHref(null)}
                        className={`px-4 py-1.5 rounded-full border transition ${!category ? 'bg-green-500 border-green-500 text-white' : 'border-slate-300 text-slate-600 hover:border-slate-400'}`}
                    >
                        All
                    </Link>
                    {categories.map((item) => (
                        <Link
                            key={item}
                            href={buildHref(item)}
                            aria-current={category === item ? 'true' : undefined}
                            className={`px-4 py-1.5 rounded-full border transition ${category === item ? 'bg-green-500 border-green-500 text-white' : 'border-slate-300 text-slate-600 hover:border-slate-400'}`}
                        >
                            {item}
                        </Link>
                    ))}
                </div>

                {activeFilter && (
                    <p className="text-sm text-slate-500 mb-4">
                        Showing {filteredProducts.length} of {products.length} products for <span className="text-slate-700 font-medium">{activeFilter}</span>
                    </p>
                )}

                <div className="grid grid-cols-2 sm:flex flex-wrap gap-6 xl:gap-12 mx-auto mb-32">
                    {filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)}
                </div>
            </div>
        </div>
    )
}


export default function Shop() {
  return (
    <Suspense fallback={<div>Loading shop...</div>}>
      <ShopContent />
    </Suspense>
  );
}
