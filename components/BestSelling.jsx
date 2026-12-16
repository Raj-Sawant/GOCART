'use client'
import Title from './Title'
import ProductCard from './ProductCard'
import { ProductGridSkeleton } from './Skeletons'
import { useSelector } from 'react-redux'

const BestSelling = () => {

    const displayQuantity = 8
    const products = useSelector(state => state.product.list)

    if (products.length === 0) {
        return (
            <div className='px-6 my-20 max-w-6xl mx-auto'>
                <Title title='Best Selling' description='Loading products…' href='/shop' />
                <div className='mt-10'><ProductGridSkeleton count={8} /></div>
            </div>
        )
    }

    return (
        <div className='px-6 my-20 max-w-6xl mx-auto'>
            <Title title='Best Selling' description={`Showing ${Math.min(products.length, displayQuantity)} of ${products.length} products`} href='/shop' />
            <div className='mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 xl:gap-7'>
                {products.slice().sort((a, b) => b.rating.length - a.rating.length).slice(0, displayQuantity).map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    )
}

export default BestSelling