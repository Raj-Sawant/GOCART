'use client'
import { useState } from 'react'
import { X, Loader2, Mail, Lock, User, LogIn } from 'lucide-react'
import { toast } from 'react-hot-toast'
import { useDispatch } from 'react-redux'
import { loginUser } from '@/lib/features/user/userSlice'
import { createClient, isSupabaseConfigured } from '@/lib/supabase/client'

/* ── small helpers ──────────────────────────────────────────────────────── */

const Field = ({ id, label, icon: Icon, ...props }) => (
    <div className="flex flex-col gap-1.5">
        <label htmlFor={id} className="text-xs font-semibold text-[var(--text-2)] uppercase tracking-widest">
            {label}
        </label>
        <div className="relative">
            <Icon size={15} aria-hidden="true"
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-3)] pointer-events-none" />
            <input
                id={id}
                {...props}
                className="w-full bg-[var(--surface-2)] border border-[var(--border)]
                    rounded-[var(--r-md)] pl-9 pr-4 py-3
                    text-sm text-[var(--text)] placeholder-[var(--text-3)]
                    outline-none focus:border-[var(--brand)] transition-colors"
            />
        </div>
    </div>
)

const Btn = ({ loading, children, ...props }) => (
    <button
        type="submit"
        disabled={loading}
        {...props}
        className="gc-btn w-full py-3 rounded-[var(--r-md)]
            bg-[var(--text)] text-white text-sm font-semibold
            hover:bg-[var(--brand)] disabled:opacity-60
            transition-colors duration-150 mt-1"
    >
        {loading
            ? <Loader2 size={16} className="animate-spin" aria-hidden="true" />
            : children}
    </button>
)

const TABS = [
    { id: 'sign-in', label: 'Sign in' },
    { id: 'sign-up', label: 'Sign up' },
    { id: 'magic',   label: 'Magic link' },
]

/* ── component ──────────────────────────────────────────────────────────── */

export default function LoginModal({ setShowLoginModal }) {
    const dispatch = useDispatch()
    const supabase = createClient()   // null when not configured

    const [tab,       setTab]       = useState('sign-in')
    const [loading,   setLoading]   = useState(false)
    const [form,      setForm]      = useState({ name: '', email: '', password: '' })
    const [magicSent, setMagicSent] = useState(false)

    const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }))

    /* shared: sign the user into Redux after Supabase success */
    const syncUser = (user, name) => {
        dispatch(loginUser({
            id:    user?.id ?? 'demo',
            email: user?.email ?? form.email,
            name:  name || user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'User',
        }))
    }

    /* ── demo fallback (no Supabase) ──────────────────────────────────── */
    const demoLogin = (name) => {
        dispatch(loginUser({ id: 'demo', email: form.email || 'demo@gocart.example', name: name || 'Demo User' }))
        setShowLoginModal(false)
        toast.success(`Welcome, ${name || 'Demo User'}!`)
    }

    /* ── Google OAuth ─────────────────────────────────────────────────── */
    const handleGoogle = async () => {
        if (!supabase) return toast('Add Supabase credentials in .env.local for Google sign-in.')
        setLoading(true)
        const { error } = await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: { redirectTo: `${window.location.origin}/` },
        })
        if (error) { setLoading(false); toast.error(error.message) }
    }

    /* ── sign in ──────────────────────────────────────────────────────── */
    const handleSignIn = async e => {
        e.preventDefault()
        if (!form.email) return toast.error('Enter your email.')
        if (!form.password) return toast.error('Enter your password.')

        if (!supabase) {
            // demo mode — accept any credentials
            return demoLogin(form.email.split('@')[0])
        }

        setLoading(true)
        const { data, error } = await supabase.auth.signInWithPassword({
            email: form.email, password: form.password,
        })
        setLoading(false)
        if (error) return toast.error(error.message)
        syncUser(data.user)
        toast.success('Signed in!')
        setShowLoginModal(false)
    }

    /* ── sign up ──────────────────────────────────────────────────────── */
    const handleSignUp = async e => {
        e.preventDefault()
        if (!form.name)  return toast.error('Enter your name.')
        if (!form.email) return toast.error('Enter your email.')
        if (form.password.length < 6) return toast.error('Password must be at least 6 characters.')

        if (!supabase) {
            return demoLogin(form.name)
        }

        setLoading(true)
        const { data, error } = await supabase.auth.signUp({
            email: form.email,
            password: form.password,
            options: { data: { full_name: form.name } },
        })
        setLoading(false)
        if (error) return toast.error(error.message)
        syncUser(data.user, form.name)
        toast.success('Account created! Check your email to confirm.')
        setShowLoginModal(false)
    }

    /* ── magic link ───────────────────────────────────────────────────── */
    const handleMagic = async e => {
        e.preventDefault()
        if (!form.email) return toast.error('Enter your email.')

        if (!supabase) {
            return demoLogin(form.email.split('@')[0])
        }

        setLoading(true)
        const { error } = await supabase.auth.signInWithOtp({
            email: form.email,
            options: { emailRedirectTo: `${window.location.origin}/` },
        })
        setLoading(false)
        if (error) return toast.error(error.message)
        setMagicSent(true)
    }

    /* ── render ───────────────────────────────────────────────────────── */
    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label="Sign in to GoCart"
            onKeyDown={e => e.key === 'Escape' && setShowLoginModal(false)}
            onClick={() => setShowLoginModal(false)}
            className="fixed inset-0 z-[300] flex items-center justify-center bg-black/60 backdrop-blur-sm px-4 py-8"
            style={{ animation: 'fadeIn 0.15s var(--out) both' }}
        >
            <div
                onClick={e => e.stopPropagation()}
                className="relative bg-[var(--surface)] w-full max-w-sm rounded-[var(--r-xl)] shadow-2xl max-h-[90dvh] overflow-y-auto overscroll-contain"
                style={{ animation: 'fadeUp 0.2s var(--out) both' }}
            >
                {/* Close */}
                <button
                    onClick={() => setShowLoginModal(false)}
                    type="button"
                    aria-label="Close"
                    className="absolute top-4 right-4 z-10 text-[var(--text-3)] hover:text-[var(--text)]
                        p-1.5 rounded-full hover:bg-[var(--surface-2)] transition-colors"
                >
                    <X size={18} aria-hidden="true" />
                </button>

                {/* Supabase setup notice — shown when credentials are not configured */}
                {!isSupabaseConfigured && (
                    <div className="mx-6 mt-6 mb-0 p-3.5 bg-amber-50 border border-amber-200 rounded-[var(--r-md)] text-xs text-amber-800">
                        <p className="font-semibold mb-1">Auth is running in demo mode</p>
                        <p className="leading-relaxed">
                            To enable real login, add these two lines to <code className="bg-amber-100 px-1 rounded font-mono">.env.local</code>:
                        </p>
                        <pre className="mt-2 bg-amber-100 rounded p-2 font-mono text-[11px] leading-relaxed whitespace-pre-wrap break-all">
{`NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...`}</pre>
                        <p className="mt-1.5 text-amber-700">
                            Get these from{' '}
                            <a href="https://supabase.com/dashboard" target="_blank" rel="noreferrer" className="underline font-medium">
                                supabase.com/dashboard
                            </a>
                            {' '}→ your project → Settings → API.
                        </p>
                    </div>
                )}

                {/* Header */}
                <div className="px-6 pt-6 pb-4 border-b border-[var(--border)]">
                    <h2 className="text-lg font-bold text-[var(--text)]">
                        {tab === 'sign-in' ? 'Welcome back' : tab === 'sign-up' ? 'Create account' : 'Magic link'}
                    </h2>
                    <p className="text-xs text-[var(--text-3)] mt-0.5">
                        {!isSupabaseConfigured && (
                            <span className="text-[var(--amber)]">Demo mode · </span>
                        )}
                        GoCart — shop smarter
                    </p>
                </div>

                {/* Tab switcher */}
                <div className="flex gap-1 mx-6 mt-5 p-1 bg-[var(--surface-2)] rounded-[var(--r-md)]">
                    {TABS.map(t => (
                        <button key={t.id} type="button" onClick={() => setTab(t.id)}
                            className={`flex-1 py-2 text-sm font-semibold rounded-[calc(var(--r-md)-4px)] transition-colors duration-150
                                ${tab === t.id
                                    ? 'bg-[var(--surface)] text-[var(--text)] shadow-sm'
                                    : 'text-[var(--text-3)] hover:text-[var(--text-2)]'}`}>
                            {t.label}
                        </button>
                    ))}
                </div>

                <div className="px-6 py-5 flex flex-col gap-4">

                    {/* Google */}
                    <button onClick={handleGoogle} type="button" disabled={loading}
                        className="gc-btn w-full py-2.5 rounded-[var(--r-md)] border border-[var(--border)]
                            text-sm font-medium text-[var(--text)]
                            hover:bg-[var(--surface-2)] active:bg-[var(--border)]
                            disabled:opacity-50 transition-colors gap-2.5">
                        <svg width="16" height="16" viewBox="0 0 48 48" aria-hidden="true">
                            <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.3 9 3.4l6.7-6.7C35.8 2.4 30.2 0 24 0 14.7 0 6.8 5.4 3 13.3l7.8 6C12.7 13.4 17.9 9.5 24 9.5z"/>
                            <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v8.6h12.7c-.6 3-2.3 5.6-4.9 7.3l7.6 5.9c4.4-4.1 7.1-10.2 7.1-17.3z"/>
                            <path fill="#FBBC05" d="M10.8 28.7A14.8 14.8 0 0 1 9.5 24c0-1.7.3-3.3.8-4.8L2.5 13c-1.6 3.4-2.5 7.2-2.5 11s.9 7.6 2.5 11l8.3-6.3z"/>
                            <path fill="#34A853" d="M24 48c6.5 0 12-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.2-8.3 2.2-6.1 0-11.3-3.9-13.2-9.3l-8 6.2C6.8 42.7 14.7 48 24 48z"/>
                        </svg>
                        Continue with Google
                    </button>

                    <div className="flex items-center gap-3">
                        <div className="flex-1 h-px bg-[var(--border)]" />
                        <span className="text-[11px] text-[var(--text-3)]">or</span>
                        <div className="flex-1 h-px bg-[var(--border)]" />
                    </div>

                    {/* Sign in */}
                    {tab === 'sign-in' && (
                        <form onSubmit={handleSignIn} className="flex flex-col gap-3">
                            <Field id="si-email" label="Email" icon={Mail} type="email" placeholder="you@example.com" value={form.email} onChange={set('email')} autoComplete="email" />
                            <Field id="si-pw" label="Password" icon={Lock} type="password" placeholder="••••••••" value={form.password} onChange={set('password')} autoComplete="current-password" />
                            <Btn loading={loading}>Sign in <LogIn size={14} aria-hidden="true" /></Btn>
                        </form>
                    )}

                    {/* Sign up */}
                    {tab === 'sign-up' && (
                        <form onSubmit={handleSignUp} className="flex flex-col gap-3">
                            <Field id="su-name" label="Name" icon={User} type="text" placeholder="Your name" value={form.name} onChange={set('name')} autoComplete="name" />
                            <Field id="su-email" label="Email" icon={Mail} type="email" placeholder="you@example.com" value={form.email} onChange={set('email')} autoComplete="email" />
                            <Field id="su-pw" label="Password" icon={Lock} type="password" placeholder="6+ characters" value={form.password} onChange={set('password')} autoComplete="new-password" minLength={6} />
                            <Btn loading={loading}>Create account</Btn>
                        </form>
                    )}

                    {/* Magic link */}
                    {tab === 'magic' && (
                        magicSent ? (
                            <div className="text-center py-5 space-y-2">
                                <div className="size-10 rounded-full bg-[var(--brand-lt)] text-[var(--brand)] flex items-center justify-center mx-auto">
                                    <Mail size={18} aria-hidden="true" />
                                </div>
                                <p className="text-sm font-semibold text-[var(--text)]">Link sent!</p>
                                <p className="text-xs text-[var(--text-3)] max-w-xs mx-auto">
                                    Check <span className="font-medium text-[var(--text-2)]">{form.email}</span> and click the link to sign in.
                                </p>
                            </div>
                        ) : (
                            <form onSubmit={handleMagic} className="flex flex-col gap-3">
                                <Field id="ml-email" label="Email" icon={Mail} type="email" placeholder="you@example.com" value={form.email} onChange={set('email')} autoComplete="email" />
                                <Btn loading={loading}>Send magic link</Btn>
                            </form>
                        )
                    )}

                    {/* Demo shortcut */}
                    {!isSupabaseConfigured && (
                        <button
                            type="button"
                            onClick={() => demoLogin('Demo User')}
                            className="text-xs text-[var(--text-3)] hover:text-[var(--text)] transition-colors text-center pt-1"
                        >
                            Continue as demo user (no account needed)
                        </button>
                    )}
                </div>
            </div>
        </div>
    )
}
