const Block = ({ className = '' }) => (
    <div aria-hidden="true" className={`bg-slate-200 animate-pulse rounded ${className}`} />
)

export const ProductCardSkeleton = () => (
    <div aria-hidden="true" className="w-full sm:w-60">
        <div className="bg-[#F5F5F5] h-40 sm:h-68 rounded-lg flex items-center justify-center">
            <Block className="size-20 rounded-full" />
        </div>
        <div className="pt-2 space-y-2">
            <Block className="h-3.5 w-4/5" />
            <Block className="h-3 w-2/5" />
        </div>
        <div className="flex justify-between gap-3 pt-3">
            <Block className="h-3 w-1/3" />
            <Block className="h-3 w-1/4" />
        </div>
    </div>
)

export const ProductGridSkeleton = ({ count = 8 }) => (
    <div aria-label="Loading products" role="status" className="grid grid-cols-2 sm:flex flex-wrap gap-6 xl:gap-12">
        {Array.from({ length: count }, (_, i) => (
            <ProductCardSkeleton key={i} />
        ))}
    </div>
)

export default Skeletons
