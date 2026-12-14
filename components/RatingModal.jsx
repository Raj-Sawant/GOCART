'use client'

import { Star } from 'lucide-react';
import React, { useState } from 'react'
import { XIcon } from 'lucide-react';
import toast from 'react-hot-toast';

const RatingModal = ({ ratingModal, setRatingModal }) => {

    const [rating, setRating] = useState(0);
    const [review, setReview] = useState('');

    const handleSubmit = async () => {
        if (rating <= 0) {
            return toast('Please select a rating');
        }
        if (review.length < 5) {
            return toast('write a short review');
        }

        setRatingModal(null);
    }

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label="Rate product"
            onKeyDown={(e) => e.key === 'Escape' && setRatingModal(null)}
            className='fixed inset-0 z-120 flex items-center justify-center bg-black/10'
        >
            <div className='bg-white p-8 rounded-lg shadow-lg w-96 relative'>
                <button onClick={() => setRatingModal(null)} type="button" aria-label="Close rating dialog" className='absolute top-3 right-3 text-gray-500 hover:text-gray-700'>
                    <XIcon size={20} aria-hidden="true" />
                </button>
                <h2 className='text-xl font-medium text-slate-600 mb-4'>Rate Product</h2>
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
                    placeholder='Write your review (optional)'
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