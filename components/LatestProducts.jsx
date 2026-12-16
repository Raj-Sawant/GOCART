'use client'
import React from 'react'
import Title from './Title'
import ProductCard from './ProductCard'
import { ProductGridSkeleton } from './Skeletons'
import { useSelector } from 'react-redux'

const LatestProducts = () => {

    const displayQuantity = 4
    const products = useSelector(state => state.product.list)

    if (products.length === 0) {
        return (
            <div className='px-6 my-20 max-w-6xl mx-auto'>
                <Title title='Latest Products' description='Loading products…' href='/shop' />
                <div className='mt-10'><ProductGridSkeleton count={4} /></div>
            </div>
        )
    }

    return (
        <div className='px-6 my-20 max-w-6xl mx-auto'>
            <Title title='Latest Products' description={`Showing ${Math.min(products.length, displayQuantity)} of ${products.length} products`} href='/shop' />
            <div className='mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 xl:gap-7'>
                {products.slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, displayQuantity).map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    )
}

export default LatestProducts