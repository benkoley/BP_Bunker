'use client'

import { createClient } from '@/lib/supabase/client'
import { useQuery } from '@tanstack/react-query'
import BlueprintGrid from '@/components/BlueprintGrid'
import { Blueprint, UserBlueprint, Profile } from '@/lib/types'
import { useState } from 'react'
import { ArrowLeft, Copy, Check } from 'lucide-react'
import Link from 'next/link'
import { useParams } from 'next/navigation'

export default function FriendProfilePage() {
    const params = useParams()
    const friendId = params.id as string
    const supabase = createClient()
    const [selectedItem, setSelectedItem] = useState<Blueprint | null>(null)
    const [copied, setCopied] = useState(false)

    // 1. Fetch Blueprints
    const { data: blueprints = [] } = useQuery({
        queryKey: ['blueprints'],
        queryFn: async () => {
            const { data } = await supabase.from('blueprints').select('*').order('sort_index')
            return data as Blueprint[]
        },
        staleTime: Infinity,
    })

    // 2. Fetch Friend Profile
    const { data: friend } = useQuery({
        queryKey: ['profile', friendId],
        enabled: !!friendId,
        queryFn: async () => {
            const { data } = await supabase.from('profiles').select('*').eq('id', friendId).single()
            return data as Profile
        }
    })

    // 3. Fetch Friend's Blueprints
    const { data: friendBlueprints = [] } = useQuery({
        queryKey: ['user_blueprints', friendId],
        enabled: !!friendId,
        queryFn: async () => {
            const { data } = await supabase.from('user_blueprints').select('*').eq('user_id', friendId)
            return data as UserBlueprint[]
        },
    })

    const ownedCount = friendBlueprints.filter(ub => ub.owned).length

    const handleCopyRequest = () => {
        if (!selectedItem || !friend) return
        const text = `Hey ${friend.display_name}, do you have an extra ${selectedItem.name}? I'm missing it.`
        navigator.clipboard.writeText(text)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link href="/friends" className="p-2 rounded-full hover:bg-secondary">
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                    <div>
                        <h2 className="text-2xl font-bold text-foreground">{friend?.display_name || 'Loading...'}</h2>
                        <p className="text-sm text-muted-foreground">Collection: {ownedCount} / {blueprints.length}</p>
                    </div>
                </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-4">
                <h3 className="text-sm font-bold text-muted-foreground mb-2">Request Helper</h3>
                <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                    <div className="flex-1 text-sm">
                        {selectedItem
                            ? <span className="text-foreground">Selected: <span className="font-bold text-primary">{selectedItem.name}</span></span>
                            : <span className="text-muted-foreground italic">Tap a blueprint below to generate a request message.</span>
                        }
                    </div>
                    {selectedItem && (
                        <button
                            onClick={handleCopyRequest}
                            className="flex items-center gap-2 bg-primary text-white px-3 py-1.5 rounded text-sm font-bold hover:bg-orange-600 transition-colors"
                        >
                            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                            {copied ? 'Copied!' : 'Copy Request'}
                        </button>
                    )}
                </div>
            </div>

            <BlueprintGrid
                blueprints={blueprints}
                userBlueprints={friendBlueprints}
                onToggle={() => { }}
                onUpdateExtras={() => { }}
                readOnly={true}
                onSelect={(id) => {
                    const bp = blueprints.find(b => b.id === id)
                    if (bp) setSelectedItem(bp)
                }}
            />
            {/*
         Correction: BlueprintGrid won't fire onToggle if readOnly=true.
         I should update BlueprintGrid to support onSelect for readOnly mode or handle it differently.
         Let's update BlueprintGrid to allow interaction even in readOnly if onSelect is present?
         OR just pass readOnly=false but provide dummy handlers that do selecting?
         Pass readOnly={false} but onToggle just sets state?
         Yes, that's cleaner. Visuals might be interactive (cursor pointer), which is what we want for selection.
         But prevent mutation.
      */}
        </div>
    )
}
