'use client'
import { useState } from "react"
import { XIcon } from "lucide-react"
import { toast } from "react-hot-toast"
import { useDispatch } from "react-redux"
import { loginUser } from "@/lib/features/user/userSlice"

const LoginModal = ({ setShowLoginModal }) => {

    const dispatch = useDispatch();

    const [credentials, setCredentials] = useState({ name: '', email: '', password: '' })

    const handleChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        await new Promise((resolve) => setTimeout(resolve, 600))

        dispatch(loginUser({
            name: credentials.name.trim() || credentials.email.split('@')[0],
            email: credentials.email,
        }))
        setShowLoginModal(false)
        return toast.success(`Welcome back, ${credentials.name.trim() || 'shopper'}!`)
    }

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label="Login"
            onKeyDown={(e) => e.key === 'Escape' && setShowLoginModal(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-xs px-6"
        >
            <form onSubmit={(e) => toast.promise(handleSubmit(e), { loading: 'Signing you in...' })} className="bg-white w-full max-w-sm rounded-xl shadow-lg p-8 relative flex flex-col gap-4 text-slate-700">
                <button onClick={() => setShowLoginModal(false)} type="button" aria-label="Close login dialog" className="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
                    <XIcon size={20} aria-hidden="true" />
                </button>

                <div className="text-center">
                    <h2 className="text-2xl font-semibold text-slate-800">Welcome back</h2>
                    <p className="text-sm text-slate-500 mt-1">Sign in to continue shopping on GoCart</p>
                </div>

                <label htmlFor="login-name" className="flex flex-col gap-1 text-sm">
                    Name
                    <input id="login-name" name="name" onChange={handleChange} value={credentials.name} type="text" placeholder="Enter your name" className="border border-slate-200 rounded p-2 px-4 outline-none focus:ring-2 focus:ring-green-200" />
                </label>
                <label htmlFor="login-email" className="flex flex-col gap-1 text-sm">
                    Email
                    <input id="login-email" name="email" onChange={handleChange} value={credentials.email} type="email" placeholder="you@example.com" required className="border border-slate-200 rounded p-2 px-4 outline-none focus:ring-2 focus:ring-green-200" />
                </label>
                <label htmlFor="login-password" className="flex flex-col gap-1 text-sm">
                    Password
                    <input id="login-password" name="password" onChange={handleChange} value={credentials.password} type="password" placeholder="Enter your password" minLength={6} required className="border border-slate-200 rounded p-2 px-4 outline-none focus:ring-2 focus:ring-green-200" />
                </label>

                <button type="submit" className="bg-indigo-500 hover:bg-indigo-600 transition text-white text-sm font-medium py-2.5 rounded-full mt-2">Login</button>
                <p className="text-center text-xs text-slate-400">Demo mode — any name, email and a 6+ character password will sign you in.</p>
            </form>
        </div>
    )
}

export default LoginModal
