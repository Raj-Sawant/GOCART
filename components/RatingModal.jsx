'use client'

import { Star } from 'lucide-react';
import React, { useState } from 'react'
import { XIcon } from 'lucide-react';
import toast from 'react-hot-toast';
import { useDispatch, useSelector } from 'react-redux';
import { addRating } from '@/lib/features/rating/ratingSlice';
import { addProductRating } from '@/lib/features/product/productSlice';
import { assets } from '@/assets/assets';

const RatingModal = ({ ratingModal, setRatingModal }) => {

    const dispatch = useDispatch();
    const user = useSelector(state => state.user.user);

    const [rating, setRating] = useState(0);
    const [review, setReview] = useState('');

    const handleSubmit = async () => {
        if (rating <= 0) {
            return toast('Please select a rating');
        }
        if (review.length < 5) {
            return toast('Write a short review (at least 5 characters)');
        }

        const entry = {
            rating,
            review,
            user: { name: user?.name || 'You', image: assets.gs_logo },
            createdAt: new Date().toISOString(),
        };

        dispatch(addRating({ ...ratingModal, ...entry }));
        dispatch(addProductRating({ productId: ratingModal.productId, rating: entry }));

        setRatingModal(null);
        return toast.success('Thanks! Your review is now live on the product page.');
    }

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label="Rate product"
            onKeyDown={(e) => e.key === 'Escape' && setRatingModal(null)}
            className='fixed inset-0 z-120 flex items-center justify-center bg-black/40 px-6'
        >
            <div className='bg-white w-full max-w-sm rounded-lg shadow-lg p-6 sm:p-8 relative'>
                <button onClick={() => setRatingModal(null)} type="button" aria-label="Close rating dialog" className='absolute top-3 right-3 text-gray-500 hover:text-gray-700'>
                    <XIcon size={20} aria-hidden="true" />
                </button>
                <h2 className='text-xl font-medium text-slate-600 mb-1'>Rate Product</h2>
                {ratingModal.productName && <p className='text-sm text-slate-400 mb-3'>{ratingModal.productName}</p>}
                <div role="group" aria-label='Select a rating' className='flex items-center justify-center mb-4'>
                    {Array.from({ length: 5 }, (_, i) => (
                        <button
                            key={i}
                            type="button"
                            aria-label={`${i + 1} star${i > 0 ? 's' : ''}`}
                            aria-pressed={rating === i + 1}
                            onClick={() => setRating(i + 1)}
                            className='p-1'
                        >
                            <Star
                                aria-hidden="true"
                                className={`size-8 cursor-pointer ${rating > i ? "text-green-400 fill-current" : "text-gray-300"}`}
                            />
                        </button>
                    ))}
                </div>
                <textarea
                    aria-label='Review'
                    className='w-full p-2 border border-gray-300 rounded-md mb-4 focus:outline-none focus:ring-2 focus:ring-green-400'
                    placeholder='Write your review'
                    rows='4'
                    value={review}
                    onChange={(e) => setReview(e.target.value)}
                ></textarea>
                <button onClick={e => toast.promise(handleSubmit(), { loading: 'Submitting...' })} type="button" className='w-full bg-green-500 text-white py-2 rounded-md hover:bg-green-600 transition'>
                    Submit Rating
                </button>
            </div>
        </div>
    )
}

export default RatingModal
