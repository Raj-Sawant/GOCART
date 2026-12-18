'use client'
/**
 * AuthProvider
 * When Supabase is configured: subscribes to auth state changes and syncs
 * the session into the Redux user slice.
 * When Supabase is NOT configured (placeholder creds): does nothing —
 * the demo login path in LoginModal handles Redux directly.
 */
import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { loginUser, logoutUser } from '@/lib/features/user/userSlice'
import { createClient, isSupabaseConfigured } from '@/lib/supabase/client'

export default function AuthProvider({ children }) {
    const dispatch = useDispatch()

    useEffect(() => {
        if (!isSupabaseConfigured) return   // demo mode — nothing to subscribe to

        const supabase = createClient()
        if (!supabase) return

        supabase.auth.getSession().then(({ data: { session } }) => {
            if (session?.user) {
                dispatch(loginUser({
                    id:    session.user.id,
                    email: session.user.email,
                    name:  session.user.user_metadata?.full_name
                        || session.user.email.split('@')[0],
                    avatar: session.user.user_metadata?.avatar_url || null,
                }))
            }
        })

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            if (session?.user) {
                dispatch(loginUser({
                    id:    session.user.id,
                    email: session.user.email,
                    name:  session.user.user_metadata?.full_name
                        || session.user.email.split('@')[0],
                    avatar: session.user.user_metadata?.avatar_url || null,
                }))
            } else {
                dispatch(logoutUser())
            }
        })

        return () => subscription.unsubscribe()
    }, [dispatch])

    return <>{children}</>
}
