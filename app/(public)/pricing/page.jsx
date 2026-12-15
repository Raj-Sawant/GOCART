'use client'
import { CheckIcon } from "lucide-react"
import { toast } from "react-hot-toast"
import { useDispatch, useSelector } from "react-redux"
import { setPlusMember } from "@/lib/features/user/userSlice"

const plans = [
    {
        name: 'Free',
        price: 0,
        tagline: 'For casual shoppers',
        features: ['Shop across all stores', 'Free shipping above ₹499', '7-day returns', 'Order tracking'],
        cta: 'Current plan',
        highlight: false,
    },
    {
        name: 'Plus',
        price: 199,
        tagline: 'For smart regulars',
        features: ['Free shipping on every order', 'Member-only coupons (PLUS10)', 'Early access to sales', 'Priority support'],
        cta: 'Go Plus',
        highlight: true,
    },
    {
        name: 'Pro Seller',
        price: 499,
        tagline: 'For stores that scale',
        features: ['Everything in Plus', 'Zero platform fee for 30 days', 'Featured store placement', 'Dedicated account manager'],
        cta: 'Start selling',
        highlight: false,
    },
]

export default function PricingPage() {

    const dispatch = useDispatch();
    const isPlusMember = useSelector(state => state.user.isPlusMember)

    const handleChoose = (plan) => {
        if (plan.name === 'Plus') {
            dispatch(setPlusMember(!isPlusMember))
            toast.success(isPlusMember ? 'Plus membership cancelled.' : 'You are now a GoCart Plus member!')
            return
        }
        if (plan.name === 'Pro Seller') {
            toast('Opening the seller onboarding flow…')
            return
        }
        toast('You are already on the Free plan.')
    }

    return (
        <div className='mx-6 mb-24'>
            <div className='max-w-7xl mx-auto'>
                <div className='text-center my-14'>
                    <h1 className='text-3xl sm:text-4xl font-semibold text-slate-800'>GoCart <span className='text-green-600'>membership</span></h1>
                    <p className='text-sm text-slate-500 mt-3 max-w-xl mx-auto'>Pick the plan that fits how you shop. Upgrade or cancel any time — no hidden charges.</p>
                </div>

                <div className='grid md:grid-cols-3 gap-6 max-w-5xl mx-auto'>
                    {plans.map((plan) => (
                        <div key={plan.name} className={`border rounded-xl p-7 flex flex-col gap-4 text-sm ${plan.highlight ? 'border-green-500 bg-green-50/40 shadow-md' : 'border-slate-200'}`}>
                            <div className='flex items-center justify-between'>
                                <h2 className='text-lg font-semibold text-slate-800'>{plan.name}</h2>
                                {plan.highlight && <span className='text-xs bg-green-500 text-white px-2.5 py-1 rounded-full'>Most popular</span>}
                            </div>
                            <p className='text-slate-500'>{plan.tagline}</p>
                            <p className='text-3xl font-semibold text-slate-800'>
                                ₹{plan.price}
                                <span className='text-sm text-slate-400 font-normal'> /month</span>
                            </p>
                            <ul className='flex flex-col gap-2.5 text-slate-600'>
                                {plan.features.map((feature) => (
                                    <li key={feature} className='flex items-start gap-2'>
                                        <CheckIcon aria-hidden="true" size={16} className='text-green-500 mt-0.5 shrink-0' />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                            <button onClick={() => handleChoose(plan)} type="button" className={`mt-auto py-2.5 rounded-full transition ${plan.highlight
                                ? 'bg-green-500 hover:bg-green-600 text-white'
                                : 'border border-slate-300 hover:border-slate-400 text-slate-600'}`}>
                                {plan.name === 'Plus' && isPlusMember ? 'Cancel Plus' : plan.cta}
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
