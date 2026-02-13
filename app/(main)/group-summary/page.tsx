'use client'

import { createClient } from '@/lib/supabase/client'
import { useQuery } from '@tanstack/react-query'
import { Blueprint, UserBlueprint, Profile } from '@/lib/types'
import SummaryTables from '@/components/SummaryTables'

export default function GroupSummaryPage() {
    const supabase = createClient()

    // 1. Fetch User & Profile
    const { data: user } = useQuery({
        queryKey: ['user'],
        queryFn: async () => {
            const { data: { user } } = await supabase.auth.getUser()
            return user
        }
    })

    const { data: profile } = useQuery({
        queryKey: ['profile', user?.id],
        enabled: !!user?.id,
        queryFn: async () => {
            const { data } = await supabase.from('profiles').select('*').eq('id', user!.id).single()
            return data as Profile
        }
    })

    // 2. Fetch Catalog
    const { data: blueprints = [] } = useQuery({
        queryKey: ['blueprints'],
        queryFn: async () => {
            const { data } = await supabase.from('blueprints').select('*').order('sort_index')
            return data as Blueprint[]
        },
        staleTime: Infinity,
    })

    // 3. Fetch Members
    const { data: members = [] } = useQuery({
        queryKey: ['group_members', profile?.group_id],
        enabled: !!profile?.group_id,
        queryFn: async () => {
            const { data } = await supabase.from('profiles').select('*').eq('group_id', profile!.group_id!)
            return data as Profile[]
        }
    })

    // 4. Fetch ALL Blueprints for ALL Members
    // RLS allows reading group members' data.
    // We can select user_blueprints where user_id in members.
    const { data: allUserBlueprints = [] } = useQuery({
        queryKey: ['all_group_blueprints', profile?.group_id],
        enabled: members.length > 0,
        queryFn: async () => {
            const memberIds = members.map(m => m.id)
            const { data, error } = await supabase
                .from('user_blueprints')
                .select('*')
                .in('user_id', memberIds)

            if (error) throw error
            return data as UserBlueprint[]
        }
    })

    if (!profile || members.length === 0) return <div className="text-center p-8">Loading group data...</div>

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-foreground">Trade Intelligence</h2>
            <SummaryTables
                blueprints={blueprints}
                members={members}
                allUserBlueprints={allUserBlueprints}
                currentUserProfile={profile}
            />
        </div>
    )
}
