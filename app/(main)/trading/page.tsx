'use client'

import { createClient } from '@/lib/supabase/client'
import { useQuery } from '@tanstack/react-query'
import { Blueprint, Profile, UserBlueprint } from '@/lib/types'
import { Repeat, User, ArrowRight } from 'lucide-react'

export default function TradingPage() {
    const supabase = createClient()

    // 1. Fetch Current User
    const { data: user } = useQuery({
        queryKey: ['user'],
        queryFn: async () => (await supabase.auth.getUser()).data.user
    })

    // 2. Fetch User Profile
    const { data: profile } = useQuery({
        queryKey: ['profile', user?.id],
        enabled: !!user?.id,
        queryFn: async () => (await supabase.from('profiles').select('*').eq('id', user!.id).single()).data as Profile
    })

    // 3. Fetch All Blueprints
    const { data: blueprints = [] } = useQuery({
        queryKey: ['blueprints'],
        queryFn: async () => (await supabase.from('blueprints').select('*').order('sort_index')).data as Blueprint[]
    })

    // 4. Fetch Group Members
    const { data: members = [] } = useQuery({
        queryKey: ['members', profile?.group_id],
        enabled: !!profile?.group_id,
        queryFn: async () => (await supabase.from('profiles').select('*').eq('group_id', profile!.group_id!)).data as Profile[]
    })

    // 5. Fetch ALL User Blueprints for the Group
    const { data: groupBlueprints = [] } = useQuery({
        queryKey: ['group_blueprints', profile?.group_id],
        enabled: !!profile?.group_id && members.length > 0,
        queryFn: async () => {
            const memberIds = members.map(m => m.id)
            const { data } = await supabase
                .from('user_blueprints')
                .select('*')
                .in('user_id', memberIds)
            return data as UserBlueprint[]
        }
    })

    // Logic: Recommended (I need it, Friend has Extra)
    const myId = user?.id
    const myBlueprints = groupBlueprints.filter(ub => ub.user_id === myId)
    const friendsBlueprints = groupBlueprints.filter(ub => ub.user_id !== myId)

    const recommendedTrades = blueprints.filter(bp => {
        // I don't own it OR I have it marked as not owned
        const myRecord = myBlueprints.find(ub => ub.blueprint_id === bp.id)
        const iNeedIt = !myRecord || !myRecord.owned

        if (!iNeedIt) return false

        // A friend has extras (>0)
        const friendHasExtras = friendsBlueprints.some(ub => ub.blueprint_id === bp.id && ub.extras > 0)
        return friendHasExtras
    }).map(bp => {
        // Find which friends have it
        const providers = friendsBlueprints
            .filter(ub => ub.blueprint_id === bp.id && ub.extras > 0)
            .map(ub => {
                const friend = members.find(m => m.id === ub.user_id)
                return {
                    name: friend?.display_name || 'Unknown',
                    extras: ub.extras
                }
            })
        return { blueprint: bp, providers }
    })

    // Logic: Global Exchange (All Extras)
    const allExtras = blueprints.filter(bp => {
        return friendsBlueprints.some(ub => ub.blueprint_id === bp.id && ub.extras > 0)
    }).map(bp => {
        const providers = friendsBlueprints
            .filter(ub => ub.blueprint_id === bp.id && ub.extras > 0)
            .map(ub => {
                const friend = members.find(m => m.id === ub.user_id)
                return {
                    name: friend?.display_name || 'Unknown',
                    extras: ub.extras,
                    isMe: false
                }
            })

        // Add myself if I have extras (for the global list)
        const myExtras = myBlueprints.find(ub => ub.blueprint_id === bp.id && ub.extras > 0)
        if (myExtras) {
            providers.push({
                name: 'You',
                extras: myExtras.extras,
                isMe: true
            })
        }

        return { blueprint: bp, providers }
    }).filter(item => item.providers.length > 0)


    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div>
                <h1 className="text-3xl font-bold text-primary mb-2">Trading Center</h1>
                <p className="text-muted-foreground">Coordinate trades with your squad to complete your collection.</p>
            </div>

            {/* Recommended Trades */}
            <section className="space-y-4">
                <div className="flex items-center gap-2">
                    <Repeat className="h-5 w-5 text-accent" />
                    <h2 className="text-xl font-bold text-foreground">Recommended for You</h2>
                </div>

                {recommendedTrades.length === 0 ? (
                    <div className="p-8 border border-dashed border-border rounded-lg text-center text-muted-foreground">
                        {members.length < 2 ? "Invite friends to see trading recommendations!" : "You have everything your friends have extras of! Good job."}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {recommendedTrades.map(({ blueprint, providers }) => (
                            <div key={blueprint.id} className="bg-card border border-border rounded-lg p-4 flex flex-col gap-3 shadow-sm hover:border-primary/50 transition-colors">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="font-bold text-lg">{blueprint.name.replace('Blueprint ', '')}</h3>
                                        <span className="text-xs bg-secondary px-1.5 py-0.5 rounded text-muted-foreground">{blueprint.item_type || 'Item'}</span>
                                    </div>
                                    <div className="h-8 w-8 rounded bg-primary/20 flex items-center justify-center text-primary font-bold text-xs ring-1 ring-primary/50">
                                        Need
                                    </div>
                                </div>

                                <div className="space-y-2 pt-2 border-t border-border/50">
                                    <p className="text-xs text-muted-foreground uppercase font-bold">Ask:</p>
                                    {providers.map((p, i) => (
                                        <div key={i} className="flex items-center justify-between text-sm bg-secondary/30 p-2 rounded">
                                            <div className="flex items-center gap-2">
                                                <User className="h-3 w-3 text-muted-foreground" />
                                                <span>{p.name}</span>
                                            </div>
                                            <span className="font-mono font-bold text-foreground">+{p.extras}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {/* Global Exchange */}
            <section className="space-y-4 pt-8 border-t border-border">
                <h2 className="text-xl font-bold text-foreground">Global Exchange</h2>
                <p className="text-sm text-muted-foreground mb-4">All available extras in your squad.</p>

                <div className="bg-card border border-border rounded-lg overflow-hidden">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-secondary text-muted-foreground">
                            <tr>
                                <th className="p-3 font-medium">Item</th>
                                <th className="p-3 font-medium">Available From</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {allExtras.map(({ blueprint, providers }) => (
                                <tr key={blueprint.id} className="hover:bg-white/5">
                                    <td className="p-3 font-medium">{blueprint.name.replace('Blueprint ', '')}</td>
                                    <td className="p-3">
                                        <div className="flex flex-wrap gap-2">
                                            {providers.map((p, i) => (
                                                <span key={i} className={`inline-flex items-center gap-1.5 px-2 py-1 rounded text-xs border ${p.isMe ? 'bg-primary/10 border-primary/30 text-primary' : 'bg-secondary border-secondary text-foreground'}`}>
                                                    <User className="h-3 w-3" />
                                                    {p.name}
                                                    <span className="font-bold opacity-70">+{p.extras}</span>
                                                </span>
                                            ))}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {allExtras.length === 0 && (
                                <tr>
                                    <td colSpan={2} className="p-8 text-center text-muted-foreground">
                                        No active extras listed in the group yet.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    )
}
