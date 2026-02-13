'use client'

import { createClient } from '@/lib/supabase/client'
import { useQuery } from '@tanstack/react-query'
import { Profile } from '@/lib/types'
import Link from 'next/link'
import { User } from 'lucide-react'

export default function FriendsPage() {
    const supabase = createClient()

    // 1. Fetch User (for group_id)
    const { data: user } = useQuery({
        queryKey: ['user'],
        queryFn: async () => {
            const { data: { user } } = await supabase.auth.getUser()
            return user
        }
    })

    // 2. Fetch User Profile (for group_id)
    const { data: profile } = useQuery({
        queryKey: ['profile', user?.id],
        enabled: !!user?.id,
        queryFn: async () => {
            const { data } = await supabase.from('profiles').select('*').eq('id', user!.id).single()
            return data
        }
    })

    // 3. Fetch Group Members
    const { data: members = [] } = useQuery({
        queryKey: ['group_members', profile?.group_id],
        enabled: !!profile?.group_id,
        queryFn: async () => {
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('group_id', profile!.group_id!)
                .neq('id', user!.id) // Exclude self

            if (error) throw error
            return data as Profile[]
        }
    })

    // 4. Fetch Group Details (for invite code)
    const { data: group } = useQuery({
        queryKey: ['group', profile?.group_id],
        enabled: !!profile?.group_id,
        queryFn: async () => {
            const { data } = await supabase.from('groups').select('*').eq('id', profile!.group_id!).single()
            return data
        }
    })

    return (
        <div className="space-y-6" >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <h2 className="text-2xl font-bold text-foreground">Squad Members</h2>
                {group?.invite_code && (
                    <div className="flex items-center gap-2 bg-card border border-border px-3 py-2 rounded-lg">
                        <span className="text-sm text-muted-foreground">Invite Code:</span>
                        <code className="font-mono font-bold text-primary text-lg">{group.invite_code}</code>
                        <button
                            onClick={() => navigator.clipboard.writeText(group.invite_code)}
                            className="text-xs text-muted-foreground hover:text-foreground underline ml-2"
                        >
                            Copy
                        </button>
                    </div>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {members.length === 0 ? (
                    <div className="col-span-full text-center py-12 text-muted-foreground">
                        <p>No other members yet.</p>
                        <p className="mt-2">Share your invite code <span className="font-mono font-bold text-foreground">{group?.invite_code}</span> to grow your squad!</p>
                    </div>
                ) : (
                    members.map((member) => (
                        <Link
                            key={member.id}
                            href="/blueprints"
                            className="block p-6 rounded-lg border border-border bg-card hover:border-primary/50 transition-colors group"
                            onClick={() => {
                                // In a real app we'd set a query param or context. 
                                // For now just navigating to the grid.
                            }}
                        >
                            <div className="flex items-center gap-4">
                                <div className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                    <User className="h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">{member.display_name}</h3>
                                    <p className="text-sm text-muted-foreground">View Collection →</p>
                                </div>
                            </div>
                        </Link>
                    ))
                )}
            </div>
        </div >
    )
}
