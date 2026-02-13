'use client'

import { createClient } from '@/lib/supabase/client'
import { useRouter, usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { LogOut, Grid, Users, Upload, RefreshCw } from 'lucide-react'
import { Profile, Group } from '@/lib/types'

export default function MainLayout({ children }: { children: React.ReactNode }) {
    const [profile, setProfile] = useState<Profile | null>(null)
    const [group, setGroup] = useState<Group | null>(null)
    const [loading, setLoading] = useState(true)
    const router = useRouter()
    const pathname = usePathname()
    const supabase = createClient()

    useEffect(() => {
        async function fetchUser() {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) return router.push('/login')

            const { data: profile } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', user.id)
                .single()

            if (!profile) return router.push('/login')

            setProfile(profile)

            if (profile.group_id) {
                const { data: group } = await supabase
                    .from('groups')
                    .select('*')
                    .eq('id', profile.group_id)
                    .single()
                setGroup(group)
            } else {
                router.push('/onboarding')
            }
            setLoading(false)
        }
        fetchUser()
    }, [router, supabase])

    const handleSignOut = async () => {
        await supabase.auth.signOut()
        router.push('/login')
    }

    if (loading) return <div className="flex h-screen items-center justify-center text-primary">Loading...</div>

    return (
        <div className="min-h-screen bg-background text-foreground pb-20 md:pb-0">
            <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
                <div className="container flex h-16 items-center justify-between px-4">
                    <div className="flex items-center gap-4">
                        <Link href="/blueprints" className="text-xl font-bold text-primary tracking-tighter">
                            ARC<span className="text-foreground">COMPANION</span>
                        </Link>
                        {group && (
                            <div className="hidden sm:block">
                                <span className="text-sm font-medium text-muted-foreground mr-2">|</span>
                                <span className="text-sm font-medium">{group.name}</span>
                                <span className="ml-2 rounded bg-secondary px-2 py-0.5 text-xs text-muted-foreground font-mono">
                                    {group.invite_code}
                                </span>
                            </div>
                        )}
                    </div>

                    <div className="flex items-center gap-4">
                        <span className="hidden sm:block text-sm text-foreground">{profile?.display_name}</span>
                        <button onClick={handleSignOut} className="text-muted-foreground hover:text-accent-foreground">
                            <LogOut className="h-5 w-5" />
                        </button>
                    </div>
                </div>
            </header>

            <main className="container px-2 py-4 md:px-4 md:py-8">
                {children}
            </main>

            {/* Mobile Bottom Nav */}
            <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card p-2 md:hidden">
                <div className="flex justify-around">
                    <Link href="/blueprints" className={`flex flex-col items-center p-2 rounded-lg ${pathname === '/blueprints' ? 'text-primary' : 'text-muted-foreground'}`}>
                        <Grid className="h-6 w-6" />
                        <span className="text-xs">Grid</span>
                    </Link>
                    <Link href="/friends" className={`flex flex-col items-center p-2 rounded-lg ${pathname === '/friends' ? 'text-primary' : 'text-muted-foreground'}`}>
                        <Users className="h-6 w-6" />
                        <span className="text-xs">Friends</span>
                    </Link>
                    <Link href="/trading" className={`flex flex-col items-center p-2 rounded-lg ${pathname === '/trading' ? 'text-primary' : 'text-muted-foreground'}`}>
                        <RefreshCw className="h-6 w-6" />
                        <span className="text-xs">Trading</span>
                    </Link>
                    <Link href="/import" className={`flex flex-col items-center p-2 rounded-lg ${pathname === '/import' ? 'text-primary' : 'text-muted-foreground'}`}>
                        <Upload className="h-6 w-6" />
                        <span className="text-xs">Import</span>
                    </Link>
                </div>
            </div>
        </div>
    )
}
