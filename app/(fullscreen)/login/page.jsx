'use client'
import { useState } from 'react'
import { X, Loader2, Mail, Lock, User, LogIn, ArrowLeft } from 'lucide-react'
import { toast } from 'react-hot-toast'
import { useDispatch } from 'react-redux'
import { loginUser } from '@/lib/features/user/userSlice'
import { createClient, isSupabaseConfigured } from '@/lib/supabase/client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

/* ── reusable field ─────────────────────────────────────────────────────── */
const Field = ({ id, label, icon: Icon, ...props }) => (
    <div className="flex flex-col gap-2">
        <label htmlFor={id} className="text-xs font-semibold text-[var(--text-2)] uppercase tracking-widest">
            {label}
        </label>
        <div className="relative">
            <Icon size={16} aria-hidden="true"
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-3)] pointer-events-none" />
            <input
                id={id}
                {...props}
                className="w-full bg-[var(--surface-2)] border border-[var(--border)]
                    rounded-[var(--r-md)] pl-11 pr-4 py-3.5
                    text-sm text-[var(--text)] placeholder-[var(--text-3)]
                    outline-none focus:border-[var(--brand)] transition-colors"
            />
        </div>
    </div>
)

const SubmitBtn = ({ loading, children }) => (
    <button type="submit" disabled={loading}
        className="gc-btn w-full py-3.5 rounded-[var(--r-md)]
            bg-[var(--text)] text-white text-sm font-bold
            hover:bg-[var(--brand)] disabled:opacity-60
            transition-colors duration-150 mt-2">
        {loading
            ? <Loader2 size={18} className="animate-spin" aria-hidden="true" />
            : children}
    </button>
)

const TABS = [
    { id: 'sign-in', label: 'Sign in' },
    { id: 'sign-up', label: 'Sign up' },
    { id: 'magic',   label: 'Magic link' },
]

/* ── page ───────────────────────────────────────────────────────────────── */
export default function LoginPage() {
    const dispatch = useDispatch()
    const router   = useRouter()
    const supabase = createClient()

    const [tab,       setTab]       = useState('sign-in')
    const [loading,   setLoading]   = useState(false)
    const [form,      setForm]      = useState({ name: '', email: '', password: '' })
    const [magicSent, setMagicSent] = useState(false)

    const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }))

    const done = (name, email) => {
        dispatch(loginUser({ id: 'demo', email, name }))
        router.push('/')
    }

    const demoLogin = () => done('Demo User', form.email || 'demo@gocart.example')

    const syncUser = (user, name) => done(
        name || user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'User',
        user?.email ?? form.email
    )

    const handleGoogle = async () => {
        if (!supabase) return toast('Add Supabase credentials in .env.local for Google sign-in.')
        const { error } = await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: { redirectTo: `${window.location.origin}/` },
        })
        if (error) toast.error(error.message)
    }

    const handleSignIn = async e => {
        e.preventDefault()
        if (!form.email)    return toast.error('Enter your email.')
        if (!form.password) return toast.error('Enter your password.')
        if (!supabase)      return done(form.email.split('@')[0], form.email)
        setLoading(true)
        const { data, error } = await supabase.auth.signInWithPassword({ email: form.email, password: form.password })
        setLoading(false)
        if (error) return toast.error(error.message)
        syncUser(data.user)
        toast.success('Signed in!')
    }

    const handleSignUp = async e => {
        e.preventDefault()
        if (!form.name)             return toast.error('Enter your name.')
        if (!form.email)            return toast.error('Enter your email.')
        if (form.password.length < 6) return toast.error('Password must be 6+ characters.')
        if (!supabase)              return done(form.name, form.email)
        setLoading(true)
        const { data, error } = await supabase.auth.signUp({
            email: form.email, password: form.password,
            options: { data: { full_name: form.name } },
        })
        setLoading(false)
        if (error) return toast.error(error.message)
        syncUser(data.user, form.name)
        toast.success('Account created! Check your email.')
    }

    const handleMagic = async e => {
        e.preventDefault()
        if (!form.email) return toast.error('Enter your email.')
        if (!supabase)   return done(form.email.split('@')[0], form.email)
        setLoading(true)
        const { error } = await supabase.auth.signInWithOtp({
            email: form.email,
            options: { emailRedirectTo: `${window.location.origin}/` },
        })
        setLoading(false)
        if (error) return toast.error(error.message)
        setMagicSent(true)
    }

    return (
        <div className="h-screen overflow-hidden flex" style={{ animation: 'fadeIn 0.2s var(--out) both' }}>

            {/* ── Left panel — decorative (desktop only) ───────────────── */}
            <div className="hidden lg:flex flex-col justify-between w-[42%] bg-[var(--text)] p-12 shrink-0">
                <Link href="/" className="text-2xl font-bold text-white tracking-tight">
                    <span className="text-[var(--brand)]">go</span>cart<span className="text-[var(--brand)]">.</span>
                </Link>
                <div>
                    <p className="text-5xl font-bold text-white leading-tight mb-4">
                        Shop smarter,<br />
                        <span className="text-[var(--brand)]">every time.</span>
                    </p>
                    <p className="text-sm text-zinc-400 max-w-xs leading-relaxed">
                        Sign in to track orders, save wishlists, and get personalised deals across 40+ products in 10 categories.
                    </p>
                </div>
                <p className="text-xs text-zinc-600">GoCart © {new Date().getFullYear()}</p>
            </div>

            {/* ── Right panel — form ───────────────────────────────────── */}
            <div className="flex-1 h-full flex flex-col bg-[var(--bg)] overflow-hidden">

                {/* Top bar */}
                <div className="flex items-center justify-between px-6 sm:px-10 py-5 border-b border-[var(--border)] bg-[var(--surface)]">
                    <Link href="/" aria-label="Back to home"
                        className="flex items-center gap-2 text-sm text-[var(--text-2)] hover:text-[var(--text)] transition-colors">
                        <ArrowLeft size={16} aria-hidden="true" />
                        Back to GoCart
                    </Link>
                    {/* Mobile logo */}
                    <span className="lg:hidden text-xl font-bold text-[var(--text)] tracking-tight">
                        <span className="text-[var(--brand)]">go</span>cart<span className="text-[var(--brand)]">.</span>
                    </span>
                    <div className="w-20" aria-hidden="true" /> {/* spacer */}
                </div>

                {/* Form container — vertically centred, no overflow */}
                <div className="flex-1 overflow-y-auto flex flex-col items-center justify-center px-6 sm:px-10">
                    <div className="w-full max-w-md py-8">

                        {/* Heading */}
                        <div className="mb-6">
                            <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text)]">
                                {tab === 'sign-in' ? 'Welcome back' : tab === 'sign-up' ? 'Create account' : 'Sign in with email'}
                            </h1>
                            <p className="text-sm text-[var(--text-2)] mt-1.5">
                                {tab === 'sign-in' ? 'Sign in to continue shopping' : tab === 'sign-up' ? 'Join thousands of smart shoppers' : "We'll send a secure link to your inbox"}
                            </p>
                        </div>

                        {/* Tab switcher */}
                        <div className="flex gap-1 p-1 bg-[var(--surface-2)] border border-[var(--border)] rounded-[var(--r-md)] mb-6">
                            {TABS.map(t => (
                                <button key={t.id} type="button" onClick={() => setTab(t.id)}
                                    className={`flex-1 py-2.5 text-sm font-semibold rounded-[calc(var(--r-md)-4px)] transition-colors duration-150
                                        ${tab === t.id
                                            ? 'bg-[var(--surface)] text-[var(--text)] shadow-sm'
                                            : 'text-[var(--text-3)] hover:text-[var(--text-2)]'}`}>
                                    {t.label}
                                </button>
                            ))}
                        </div>

                        {/* Google OAuth */}
                        <button onClick={handleGoogle} type="button" disabled={loading}
                            className="gc-btn w-full py-3 rounded-[var(--r-md)] border border-[var(--border)] bg-[var(--surface)]
                                text-sm font-medium text-[var(--text)]
                                hover:bg-[var(--surface-2)] active:bg-[var(--border)]
                                disabled:opacity-50 transition-colors gap-3 mb-5">
                            <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
                                <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.3 9 3.4l6.7-6.7C35.8 2.4 30.2 0 24 0 14.7 0 6.8 5.4 3 13.3l7.8 6C12.7 13.4 17.9 9.5 24 9.5z"/>
                                <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v8.6h12.7c-.6 3-2.3 5.6-4.9 7.3l7.6 5.9c4.4-4.1 7.1-10.2 7.1-17.3z"/>
                                <path fill="#FBBC05" d="M10.8 28.7A14.8 14.8 0 0 1 9.5 24c0-1.7.3-3.3.8-4.8L2.5 13c-1.6 3.4-2.5 7.2-2.5 11s.9 7.6 2.5 11l8.3-6.3z"/>
                                <path fill="#34A853" d="M24 48c6.5 0 12-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.2-8.3 2.2-6.1 0-11.3-3.9-13.2-9.3l-8 6.2C6.8 42.7 14.7 48 24 48z"/>
                            </svg>
                            Continue with Google
                        </button>

                        <div className="flex items-center gap-4 mb-5">
                            <div className="flex-1 h-px bg-[var(--border)]" />
                            <span className="text-xs text-[var(--text-3)]">or</span>
                            <div className="flex-1 h-px bg-[var(--border)]" />
                        </div>

                        {/* Sign in */}
                        {tab === 'sign-in' && (
                            <form onSubmit={handleSignIn} className="flex flex-col gap-4">
                                <Field id="si-email" label="Email" icon={Mail} type="email" placeholder="you@example.com" value={form.email} onChange={set('email')} autoComplete="email" />
                                <Field id="si-pw" label="Password" icon={Lock} type="password" placeholder="••••••••" value={form.password} onChange={set('password')} autoComplete="current-password" />
                                <SubmitBtn loading={loading}>Sign in <LogIn size={15} aria-hidden="true" /></SubmitBtn>
                            </form>
                        )}

                        {/* Sign up */}
                        {tab === 'sign-up' && (
                            <form onSubmit={handleSignUp} className="flex flex-col gap-4">
                                <Field id="su-name" label="Name" icon={User} type="text" placeholder="Your name" value={form.name} onChange={set('name')} autoComplete="name" />
                                <Field id="su-email" label="Email" icon={Mail} type="email" placeholder="you@example.com" value={form.email} onChange={set('email')} autoComplete="email" />
                                <Field id="su-pw" label="Password" icon={Lock} type="password" placeholder="6+ characters" value={form.password} onChange={set('password')} autoComplete="new-password" minLength={6} />
                                <SubmitBtn loading={loading}>Create account</SubmitBtn>
                            </form>
                        )}

                        {/* Magic link */}
                        {tab === 'magic' && (
                            magicSent ? (
                                <div className="text-center py-8 space-y-3">
                                    <div className="size-14 rounded-full bg-[var(--brand-lt)] text-[var(--brand)] flex items-center justify-center mx-auto">
                                        <Mail size={24} aria-hidden="true" />
                                    </div>
                                    <p className="text-lg font-bold text-[var(--text)]">Link sent!</p>
                                    <p className="text-sm text-[var(--text-2)] max-w-xs mx-auto">
                                        Check <span className="font-semibold text-[var(--text)]">{form.email}</span> and click the link to sign in.
                                    </p>
                                    <button onClick={() => setMagicSent(false)} type="button"
                                        className="text-sm text-[var(--text-3)] hover:text-[var(--text)] transition-colors mt-2">
                                        Use a different email
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleMagic} className="flex flex-col gap-4">
                                    <Field id="ml-email" label="Email" icon={Mail} type="email" placeholder="you@example.com" value={form.email} onChange={set('email')} autoComplete="email" />
                                    <SubmitBtn loading={loading}>Send magic link</SubmitBtn>
                                </form>
                            )
                        )}

                        {/* Demo shortcut */}
                        {!isSupabaseConfigured && (
                            <button type="button" onClick={demoLogin}
                                className="mt-4 w-full text-xs text-[var(--text-3)] hover:text-[var(--text)] transition-colors text-center py-2">
                                Continue as demo user (no account needed)
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
