'use client'
import { assets } from '@/assets/assets'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import CategoriesMarquee from './CategoriesMarquee'

export default function Hero() {
    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '₹'

    return (
        <section aria-label="Featured promotions" className="mx-4 sm:mx-6">
            <div className="flex max-xl:flex-col gap-5 max-w-7xl mx-auto mt-8 mb-4">

                {/* Main hero card */}
                <div className="relative flex-1 flex flex-col rounded-[var(--r-xl)] overflow-hidden min-h-80 xl:min-h-[420px]"
                    style={{ background: 'linear-gradient(135deg,#E6F4EA 0%,#D1FAE5 60%,#C6F6D5 100%)' }}>
                    <div className="relative z-10 p-7 sm:p-12 flex flex-col h-full">
                        <Link href="/shop"
                            className="self-start inline-flex items-center gap-2 bg-white/70 backdrop-blur-sm text-[var(--brand)] px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide border border-green-200 hover:bg-white transition-colors duration-150">
                            Free shipping above {currency}499
                            <ArrowRight size={12} aria-hidden="true" />
                        </Link>

                        <h1 className="text-3xl sm:text-[2.6rem] font-bold leading-[1.15] mt-5 text-[var(--text)] max-w-sm">
                            Gadgets you will love.<br />
                            <span className="text-[var(--brand)]">Prices</span> you will trust.
                        </h1>

                        <p className="mt-3 text-[var(--text-2)] text-sm max-w-xs">
                            From smartwatches to home automation — 30 curated products, all in one cart.
                        </p>

                        <div className="mt-5">
                            <p className="text-xs text-[var(--text-3)] uppercase tracking-widest">Starting from</p>
                            <p className="text-3xl font-bold text-[var(--text)] mt-0.5">{currency}499</p>
                        </div>

                        <Link href="/shop"
                            className="gc-btn self-start mt-6 bg-[var(--text)] text-white px-7 py-3 rounded-[var(--r-md)] text-sm font-semibold hover:bg-[var(--brand)] transition-colors duration-200">
                            Shop now
                        </Link>
                    </div>
                    <Image
                        className="absolute bottom-0 right-0 sm:right-4 w-48 sm:w-64 xl:w-72 pointer-events-none select-none"
                        src={assets.hero_model_img}
                        alt=""
                        priority
                    />
                </div>

                {/* Two promo tiles */}
                <div className="flex flex-row xl:flex-col gap-5 xl:w-72">
                    <Link href="/shop?category=Audio"
                        className="gc-btn flex-1 flex items-center justify-between rounded-[var(--r-xl)] p-5 group overflow-hidden relative"
                        style={{ background: 'linear-gradient(135deg,#FEF3C7,#FDE68A)' }}>
                        <div>
                            <p className="text-xs text-[var(--amber)] font-semibold uppercase tracking-widest">Best sellers</p>
                            <p className="text-xl font-bold text-[var(--text)] mt-1 leading-tight">Top Audio<br />Picks</p>
                            <p className="mt-3 text-xs text-[var(--text-2)] flex items-center gap-1">
                                View collection <ArrowRight size={11} aria-hidden="true" className="group-hover:translate-x-0.5 transition-transform" />
                            </p>
                        </div>
                        <Image className="w-20 object-contain" src={assets.hero_product_img1} alt="" />
                    </Link>

                    <Link href="/shop"
                        className="gc-btn flex-1 flex items-center justify-between rounded-[var(--r-xl)] p-5 group overflow-hidden"
                        style={{ background: 'linear-gradient(135deg,#DBEAFE,#BFDBFE)' }}>
                        <div>
                            <p className="text-xs text-[var(--blue)] font-semibold uppercase tracking-widest">Limited offer</p>
                            <p className="text-xl font-bold text-[var(--text)] mt-1 leading-tight">Up to<br />20% off</p>
                            <p className="mt-3 text-xs text-[var(--text-2)] flex items-center gap-1">
                                Shop deals <ArrowRight size={11} aria-hidden="true" className="group-hover:translate-x-0.5 transition-transform" />
                            </p>
                        </div>
                        <Image className="w-20 object-contain" src={assets.hero_product_img2} alt="" />
                    </Link>
                </div>
            </div>

            <CategoriesMarquee />
        </section>
    )
}
