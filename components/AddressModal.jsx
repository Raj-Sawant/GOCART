'use client'
import { XIcon } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { toast } from "react-hot-toast"
import { useDispatch } from "react-redux"
import { addAddress } from "@/lib/features/address/addressSlice"

const AddressModal = ({ setShowAddressModal, onSaved }) => {

    const [address, setAddress] = useState({
        name: '',
        email: '',
        street: '',
        city: '',
        state: '',
        zip: '',
        country: '',
        phone: ''
    })

    const firstFieldRef = useRef(null)

    const handleAddressChange = (e) => {
        setAddress({
            ...address,
            [e.target.name]: e.target.value
        })
    }

    const dispatch = useDispatch();

    const handleSubmit = async (e) => {
        e.preventDefault()

        const savedAddress = { ...address, id: `addr_${Date.now()}`, createdAt: new Date().toISOString() }
        dispatch(addAddress(savedAddress))
        onSaved?.(savedAddress)
        setShowAddressModal(false)
    }

    useEffect(() => {
        firstFieldRef.current?.focus()
    }, [])

    return (
        <form
            onSubmit={e => toast.promise(handleSubmit(e), { loading: 'Adding Address...' })}
            role="dialog"
            aria-modal="true"
            aria-labelledby="address-modal-title"
            onKeyDown={(e) => e.key === 'Escape' && setShowAddressModal(false)}
            className="fixed inset-0 z-50 bg-white/60 backdrop-blur h-screen overflow-y-auto py-8 flex items-center justify-center px-4"
        >
            <div className="flex flex-col gap-5 text-slate-700 w-full max-w-sm mx-6">
                <h2 id="address-modal-title" className="text-3xl ">Add New <span className="font-semibold">Address</span></h2>
                <input ref={firstFieldRef} name="name" onChange={handleAddressChange} value={address.name} aria-label="Name" className="p-2 px-4 outline-none border border-slate-200 rounded w-full" type="text" placeholder="Enter your name" required />
                <input name="email" onChange={handleAddressChange} value={address.email} aria-label="Email address" className="p-2 px-4 outline-none border border-slate-200 rounded w-full" type="email" placeholder="Email address" required />
                <input name="street" onChange={handleAddressChange} value={address.street} aria-label="Street" className="p-2 px-4 outline-none border border-slate-200 rounded w-full" type="text" placeholder="Street" required />
                <div className="flex gap-4">
                    <input name="city" onChange={handleAddressChange} value={address.city} aria-label="City" className="p-2 px-4 outline-none border border-slate-200 rounded w-full" type="text" placeholder="City" required />
                    <input name="state" onChange={handleAddressChange} value={address.state} aria-label="State" className="p-2 px-4 outline-none border border-slate-200 rounded w-full" type="text" placeholder="State" required />
                </div>
                <div className="flex gap-4">
                    <input name="zip" onChange={handleAddressChange} value={address.zip} aria-label="Zip code" inputMode="numeric" className="p-2 px-4 outline-none border border-slate-200 rounded w-full" type="number" placeholder="Zip code" required />
                    <input name="country" onChange={handleAddressChange} value={address.country} aria-label="Country" className="p-2 px-4 outline-none border border-slate-200 rounded w-full" type="text" placeholder="Country" required />
                </div>
                <input name="phone" onChange={handleAddressChange} value={address.phone} aria-label="Phone number" inputMode="tel" className="p-2 px-4 outline-none border border-slate-200 rounded w-full" type="tel" placeholder="Phone" required />
                <button type="submit" className="bg-slate-800 text-white text-sm font-medium py-2.5 rounded-md hover:bg-slate-900 active:scale-95 transition-all">SAVE ADDRESS</button>
            </div>
            <button onClick={() => setShowAddressModal(false)} type="button" aria-label="Close dialog" className="absolute top-5 right-5 text-slate-500 hover:text-slate-700">
                <XIcon size={30} aria-hidden="true" />
            </button>
        </form>
    )
}

export default AddressModal
