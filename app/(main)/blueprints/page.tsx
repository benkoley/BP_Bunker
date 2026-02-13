'use client'

import { createClient } from '@/lib/supabase/client'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import BlueprintGrid from '@/components/BlueprintGrid'
import OnboardingGuide from '@/components/OnboardingGuide'
import { Blueprint, UserBlueprint, Profile } from '@/lib/types'
import { useState, useMemo } from 'react'
import { Search, Users, ChevronDown, CheckSquare, Square, Check } from 'lucide-react'
import { Menu, Transition } from '@headlessui/react'
import { Fragment } from 'react'

export default function BlueprintsPage() {
    const supabase = createClient()
    const queryClient = useQueryClient()
    const [filter, setFilter] = useState<'all' | 'owned' | 'missing' | 'extras'>('all')
    const [search, setSearch] = useState('')
    const [viewingUserId, setViewingUserId] = useState<string | null>(null) // null means "me"

    // 1. Fetch Static Catalog (Client-side cache)
    const { data: blueprints = [] } = useQuery({
        queryKey: ['blueprints'],
        queryFn: async () => {
            const { data, error } = await supabase.from('blueprints').select('*').order('sort_index')
            if (error) throw error
            return data as Blueprint[]
        },
        staleTime: Infinity,
    })

    // 2. Fetch Current User
    const { data: user } = useQuery({
        queryKey: ['user'],
        queryFn: async () => {
            const { data: { user } } = await supabase.auth.getUser()
            return user
        }
    })

    // 3. Fetch Current User Profile (to get group_id)
    const { data: profile } = useQuery({
        queryKey: ['profile', user?.id],
        enabled: !!user?.id,
        queryFn: async () => {
            const { data } = await supabase.from('profiles').select('*').eq('id', user!.id).single()
            return data as Profile
        }
    })

    // 4. Fetch Group Members (for the dropdown)
    const { data: groupMembers = [] } = useQuery({
        queryKey: ['group_members', profile?.group_id],
        enabled: !!profile?.group_id,
        queryFn: async () => {
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('group_id', profile!.group_id!)
                .neq('id', user!.id)
            if (error) throw error
            return data as Profile[]
        }
    })

    const effectiveUserId = viewingUserId || user?.id
    const isReadOnly = viewingUserId !== null && viewingUserId !== user?.id

    // 5. Fetch User Blueprints (Dynamic based on selected user)
    const { data: userBlueprints = [] } = useQuery({
        queryKey: ['user_blueprints', effectiveUserId],
        enabled: !!effectiveUserId,
        queryFn: async () => {
            const { data, error } = await supabase
                .from('user_blueprints')
                .select('*')
                .eq('user_id', effectiveUserId!)
            if (error) throw error
            return data as UserBlueprint[]
        },
    })

    const selectedMemberName = viewingUserId
        ? groupMembers.find(m => m.id === viewingUserId)?.display_name || 'Friend'
        : 'My Collection'

    // Mutations
    const toggleMutation = useMutation({
        mutationFn: async ({ id, currentOwned }: { id: number; currentOwned: boolean }) => {
            if (isReadOnly) return;
            const newOwned = !currentOwned
            const updates = {
                user_id: user!.id,
                blueprint_id: id,
                owned: newOwned,
                extras: newOwned ? undefined : 0,
                updated_at: new Date().toISOString(),
            }
            const { error } = await supabase.from('user_blueprints').upsert(updates)
            if (error) throw error
            return { id, newOwned }
        },
        // ... Optimistic updates omitted for brevity, logic remains similar
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ['user_blueprints', user?.id] })
        }
    })

    const extrasMutation = useMutation({
        mutationFn: async ({ id, count }: { id: number; count: number }) => {
            if (isReadOnly) return;
            const updates = {
                user_id: user!.id,
                blueprint_id: id,
                owned: true,
                extras: count,
                updated_at: new Date().toISOString(),
            }
            const { error } = await supabase.from('user_blueprints').upsert(updates)
            if (error) throw error
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ['user_blueprints', user?.id] })
        }
    })

    const bulkMutation = useMutation({
        mutationFn: async (owned: boolean) => {
            if (isReadOnly) return;
            // Create updates for ALL filtered blueprints
            const updates = filteredBlueprints.map(bp => ({
                user_id: user!.id,
                blueprint_id: bp.id,
                owned: owned,
                extras: owned ? undefined : 0, // Keep extras if selecting all? Prompt implies simple toggle. Let's keep logic simple: Select All = Owned. Deselect All = Unowned & 0 extras.
                updated_at: new Date().toISOString(),
            }))

            const { error } = await supabase.from('user_blueprints').upsert(updates)
            if (error) throw error
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ['user_blueprints', user?.id] })
        }
    })

    // Filtering
    const filteredBlueprints = useMemo(() => {
        return blueprints.filter(bp => {
            const userBp = userBlueprints.find(ub => ub.blueprint_id === bp.id)
            const owned = userBp?.owned || false
            const extras = userBp?.extras || 0
            const matchesSearch = bp.name.toLowerCase().includes(search.toLowerCase())

            if (!matchesSearch) return false

            switch (filter) {
                case 'owned': return owned
                case 'missing': return !owned
                case 'extras': return extras > 0
                default: return true
            }
        })
    }, [blueprints, userBlueprints, search, filter])

    const ownedCount = userBlueprints.filter(ub => ub.owned).length
    const totalCount = blueprints.length

    return (
        <div className="space-y-6">
            <OnboardingGuide />

            {/* Controls */}
            <div className="flex flex-col gap-4 bg-card p-4 rounded-lg border border-border">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                    {/* View Switcher & Title */}
                    <div className="flex items-center gap-3">
                        <Menu as="div" className="relative inline-block text-left">
                            <div>
                                <Menu.Button className="inline-flex w-full justify-center items-center gap-2 rounded-md bg-secondary px-4 py-2 text-sm font-medium text-white hover:bg-secondary/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/75">
                                    <span className="flex items-center gap-2">
                                        {viewingUserId ? <Users className="h-4 w-4" /> : <div className="h-4 w-4 rounded-full bg-primary" />}
                                        {selectedMemberName}
                                    </span>
                                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                                </Menu.Button>
                            </div>
                            <Transition
                                as={Fragment}
                                enter="transition ease-out duration-100"
                                enterFrom="transform opacity-0 scale-95"
                                enterTo="transform opacity-100 scale-100"
                                leave="transition ease-in duration-75"
                                leaveFrom="transform opacity-100 scale-100"
                                leaveTo="transform opacity-0 scale-95"
                            >
                                <Menu.Items className="absolute left-0 mt-2 w-56 origin-top-left divide-y divide-gray-700 rounded-md bg-card border border-border shadow-lg ring-1 ring-black/5 focus:outline-none z-10">
                                    <div className="px-1 py-1">
                                        <Menu.Item>
                                            {({ active }) => (
                                                <button
                                                    onClick={() => setViewingUserId(null)}
                                                    className={`${active ? 'bg-primary text-white' : 'text-gray-200'} group flex w-full items-center rounded-md px-2 py-2 text-sm`}
                                                >
                                                    <div className="mr-2 h-2 w-2 rounded-full bg-primary" />
                                                    My Collection
                                                </button>
                                            )}
                                        </Menu.Item>
                                    </div>
                                    <div className="px-1 py-1">
                                        {groupMembers.map((member) => (
                                            <Menu.Item key={member.id}>
                                                {({ active }) => (
                                                    <button
                                                        onClick={() => setViewingUserId(member.id)}
                                                        className={`${active ? 'bg-primary text-white' : 'text-gray-200'} group flex w-full items-center rounded-md px-2 py-2 text-sm`}
                                                    >
                                                        <Users className="mr-2 h-4 w-4" />
                                                        {member.display_name}
                                                    </button>
                                                )}
                                            </Menu.Item>
                                        ))}
                                        {groupMembers.length === 0 && (
                                            <div className="px-2 py-2 text-xs text-muted-foreground">
                                                No group members yet.
                                            </div>
                                        )}
                                    </div>
                                </Menu.Items>
                            </Transition>
                        </Menu>

                        <div className="text-sm text-muted-foreground hidden sm:block">
                            Owned: <span className="text-primary font-bold">{ownedCount}</span> / {totalCount}
                        </div>
                    </div>

                    {/* Bulk Actions (Only for Owner) */}
                    {!isReadOnly && (
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => bulkMutation.mutate(true)}
                                className="px-4 py-2 text-sm font-bold rounded-md bg-secondary text-white hover:bg-secondary/80 border border-border"
                            >
                                Select All
                            </button>
                            <button
                                onClick={() => bulkMutation.mutate(false)}
                                className="px-4 py-2 text-sm font-bold rounded-md bg-transparent text-muted-foreground hover:text-white border border-border hover:bg-white/10"
                            >
                                Deselect All
                            </button>
                        </div>
                    )}
                </div>

                <div className="flex flex-col gap-2 sm:flex-row sm:items-center justify-between">
                    <div className="flex rounded-md border border-input p-1 bg-background overflow-x-auto">
                        {(['all', 'owned', 'missing', 'extras'] as const).map((f) => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`px-3 py-1.5 text-xs font-medium rounded-sm capitalize transition-colors whitespace-nowrap
                     ${filter === f ? 'bg-primary text-white' : 'text-muted-foreground hover:text-foreground hover:bg-secondary'}
                   `}
                            >
                                {f}
                            </button>
                        ))}
                    </div>

                    <div className="relative w-full sm:w-auto">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <input
                            placeholder="Search blueprints..."
                            className="h-9 w-full rounded-md border border-input bg-background pl-9 pr-4 text-sm outline-none focus:border-primary sm:w-48"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {/* Grid */}
            <BlueprintGrid
                blueprints={filteredBlueprints}
                userBlueprints={userBlueprints}
                onToggle={(id, currentOwned) => toggleMutation.mutate({ id, currentOwned })}
                onUpdateExtras={(id, count) => extrasMutation.mutate({ id, count })}
                readOnly={isReadOnly}
            />
        </div>
    )
}
