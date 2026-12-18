const S = ({ className = '' }) => (
    <div aria-hidden="true" className={`skeleton rounded-xl ${className}`} />
)

export default function ProductDetailSkeleton() {
    return (
        <div aria-label="Loading product" role="status" className="flex max-lg:flex-col gap-10 mt-8 animate-pulse">
            {/* Gallery */}
            <div className="flex max-sm:flex-col-reverse gap-3">
                <div className="flex sm:flex-col gap-3">
                    {[...Array(4)].map((_, i) => <S key={i} className="size-20" />)}
                </div>
                <S className="w-full sm:size-100 rounded-2xl" />
            </div>

            {/* Info */}
            <div className="flex-1 space-y-5">
                <S className="h-8 w-3/4" />
                <S className="h-4 w-1/4" />
                <S className="h-10 w-1/3" />
                <S className="h-4 w-1/2" />
                <S className="h-4 w-2/5" />
                <S className="h-12 w-40 rounded-xl" />
                <div className="pt-4 space-y-3">
                    <S className="h-4 w-56" />
                    <S className="h-4 w-48" />
                    <S className="h-4 w-52" />
                </div>
            </div>
        </div>
    )
}
