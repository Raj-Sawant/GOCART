import Image from "next/image";
import Link from "next/link";
import happyStore from "@/assets/happy_store.webp";

export const metadata = {
    title: "GoCart. - About",
    description: "About GoCart",
};

export default function AboutPage() {
    return (
        <div className='mx-6 mb-24'>
            <div className='max-w-5xl mx-auto'>
                <div className='flex flex-col md:flex-row items-center gap-10 my-14'>
                    <div className='flex-1'>
                        <h1 className='text-3xl sm:text-4xl font-semibold text-slate-800'>Shopping that feels <span className='text-green-600'>effortless</span></h1>
                        <p className='text-sm text-slate-500 mt-5 leading-6'>
                            GoCart is a multi-seller marketplace for gadgets and home essentials. Independent stores list their products, we take care of discovery, payments and delivery tracking, and you get one clean cart across every store on the platform.
                        </p>
                        <p className='text-sm text-slate-500 mt-4 leading-6'>
                            Every store is verified by our team before it goes live, every listing shows real ratings from verified buyers, and returns stay simple with a 7-day no-questions window.
                        </p>
                        <Link href="/shop" className="inline-block bg-slate-800 text-white text-sm px-7 py-3 rounded-md hover:bg-slate-900 mt-8 transition">Browse the catalog</Link>
                    </div>
                    <Image src={happyStore} alt="A GoCart partner store" className="flex-1 w-full md:max-w-sm rounded-2xl object-cover max-h-72 md:max-h-80" width={400} height={300} />
                </div>

                <div className='grid sm:grid-cols-3 gap-6 text-sm'>
                    {[
                        { title: '2,400+ products', text: 'Curated listings across electronics, home and kitchen, and daily essentials.' },
                        { title: '60+ verified stores', text: 'Sellers approved by our onboarding team, with active-status monitoring.' },
                        { title: '7-day returns', text: 'Return any item within a week of delivery, straight from your orders page.' },
                    ].map((item) => (
                        <div key={item.title} className='border border-slate-200 rounded-xl p-6'>
                            <h2 className='text-lg font-semibold text-slate-800'>{item.title}</h2>
                            <p className='text-slate-500 mt-2'>{item.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
