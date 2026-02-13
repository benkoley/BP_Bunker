'use client'

import { createClient } from '@/lib/supabase/client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Profile } from '@/lib/types'

export default function OnboardingPage() {
    const [displayName, setDisplayName] = useState('')

    const [arcRaidersName, setArcRaidersName] = useState('')
    const [groupName, setGroupName] = useState('')
    const [inviteCode, setInviteCode] = useState('')
    const [mode, setMode] = useState<'create' | 'join'>('create')
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState('')

    const router = useRouter()
    const supabase = createClient()

    useEffect(() => {
        // Check if already in a group
        async function checkProfile() {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) return router.push('/login')

            const { data: profile } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', user.id)
                .single()

            if (profile?.group_id) {
                router.push('/blueprints')
            }
        }
        checkProfile()
    }, [router, supabase])

    const generateCode = () => {
        return Math.random().toString(36).substring(2, 8).toUpperCase()
    }



    const handleCreateGroup = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setMessage('')

        try {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) throw new Error('Not authenticated')

            const code = generateCode()

            // 1. Create Group
            const { data: group, error: groupError } = await supabase
                .from('groups')
                .insert({ name: groupName, invite_code: code })
                .select()
                .single()

            if (groupError) throw groupError

            // 2. Update Profile
            const { error: profileError } = await supabase
                .from('profiles')
                .upsert({
                    id: user.id,
                    display_name: displayName,
                    arc_raiders_name: arcRaidersName || null,
                    group_id: group.id
                })

            if (profileError) throw profileError

            router.push('/blueprints')
        } catch (err: any) {
            setMessage(err.message)
        } finally {
            setLoading(false)
        }
    }

    const handleJoinGroup = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setMessage('')

        try {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) throw new Error('Not authenticated')

            // 1. Find Group
            const { data: group, error: groupError } = await supabase
                .from('groups')
                .select('id')
                .eq('invite_code', inviteCode.toUpperCase().trim())
                .single()

            if (groupError || !group) throw new Error('Invalid invite code')

            // 2. Update Profile
            const { error: profileError } = await supabase
                .from('profiles')
                .upsert({
                    id: user.id,
                    display_name: displayName,
                    arc_raiders_name: arcRaidersName || null,
                    group_id: group.id
                })

            if (profileError) throw profileError

            router.push('/blueprints')
        } catch (err: any) {
            setMessage(err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-background p-4">
            <div className="w-full max-w-md space-y-8 rounded-xl border border-border bg-card p-8 shadow-2xl">
                <h1 className="text-3xl font-bold text-primary text-center">Setup Profile</h1>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-foreground">Display Name</label>
                        <input
                            type="text"
                            required
                            value={displayName}
                            onChange={(e) => setDisplayName(e.target.value)}
                            className="mt-1 block w-full rounded-md border border-input bg-secondary px-3 py-2 text-white"
                            placeholder="RaiderName"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-foreground">
                            ARC Raiders Name <span className="text-muted-foreground text-xs">(Optional)</span>
                        </label>
                        <input
                            type="text"
                            value={arcRaidersName}
                            onChange={(e) => setArcRaidersName(e.target.value)}
                            className="mt-1 block w-full rounded-md border border-input bg-secondary px-3 py-2 text-white placeholder-muted-foreground"
                            placeholder="GameName#1234"
                        />
                    </div>

                    <div className="flex space-x-4 border-b border-border pb-4">
                        <button
                            onClick={() => setMode('create')}
                            className={`flex-1 pb-2 text-sm font-medium ${mode === 'create' ? 'border-b-2 border-primary text-primary' : 'text-muted-foreground'}`}
                        >
                            Create Group
                        </button>
                        <button
                            onClick={() => setMode('join')}
                            className={`flex-1 pb-2 text-sm font-medium ${mode === 'join' ? 'border-b-2 border-primary text-primary' : 'text-muted-foreground'}`}
                        >
                            Join Group
                        </button>
                    </div>

                    {mode === 'create' ? (
                        <form onSubmit={handleCreateGroup} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-foreground">Group Name</label>
                                <input
                                    type="text"
                                    required
                                    value={groupName}
                                    onChange={(e) => setGroupName(e.target.value)}
                                    className="mt-1 block w-full rounded-md border border-input bg-secondary px-3 py-2 text-white"
                                    placeholder="My Squad"
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={loading || !displayName || !groupName}
                                className="w-full rounded-md bg-primary py-2 font-bold text-white hover:bg-orange-600 disabled:opacity-50"
                            >
                                {loading ? 'Creating...' : 'Create & Start'}
                            </button>
                        </form>
                    ) : (
                        <form onSubmit={handleJoinGroup} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-foreground">Invite Code</label>
                                <input
                                    type="text"
                                    required
                                    value={inviteCode}
                                    onChange={(e) => setInviteCode(e.target.value)}
                                    className="mt-1 block w-full rounded-md border border-input bg-secondary px-3 py-2 text-white"
                                    placeholder="ABC1234"
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={loading || !displayName || !inviteCode}
                                className="w-full rounded-md bg-primary py-2 font-bold text-white hover:bg-orange-600 disabled:opacity-50"
                            >
                                {loading ? 'Joining...' : 'Join & Start'}
                            </button>
                        </form>
                    )}

                    {message && <p className="text-center text-red-400">{message}</p>}
                </div>
            </div>
        </div>
    )
}
