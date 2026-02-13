'use client'

import { Blueprint, Profile, UserBlueprint } from '@/lib/types'

interface SummaryTablesProps {
    blueprints: Blueprint[]
    members: Profile[]
    allUserBlueprints: UserBlueprint[]
    currentUserProfile: Profile
}

export default function SummaryTables({
    blueprints,
    members,
    allUserBlueprints,
    currentUserProfile
}: SummaryTablesProps) {

    const myBlueprints = allUserBlueprints.filter(ub => ub.user_id === currentUserProfile.id)

    // 1. MissingButAvailable: Things I don't own, but others have extras of.
    const missingButAvailable = blueprints.filter(bp => {
        const iOwn = myBlueprints.find(ub => ub.blueprint_id === bp.id)?.owned
        if (iOwn) return false

        const othersHaveExtras = allUserBlueprints.some(ub =>
            ub.blueprint_id === bp.id && ub.user_id !== currentUserProfile.id && ub.extras > 0
        )
        return othersHaveExtras
    })

    // 2. ExtrasForMissing: Things I have extras of, that others are missing.
    const extrasForMissing = blueprints.filter(bp => {
        const myExtras = myBlueprints.find(ub => ub.blueprint_id === bp.id)?.extras || 0
        if (myExtras === 0) return false

        // Check if anyone in group is missing it
        // We need to know who is missing it.
        // If a user has NO record, they are missing it.
        // If a user has a record with owned=false, they are missing it.

        // Iterate all members (exclude self)
        const someMemberMissing = members.some(m => {
            if (m.id === currentUserProfile.id) return false
            const ub = allUserBlueprints.find(x => x.user_id === m.id && x.blueprint_id === bp.id)
            return !ub || !ub.owned
        })

        return someMemberMissing
    })

    return (
        <div className="space-y-8">

            {/* Table 1: Request Opportunities */}
            <div className="rounded-lg border border-border bg-card p-4">
                <h3 className="text-lg font-bold text-primary mb-2">Trade Offers (Avg. Request)</h3>
                <p className="text-sm text-muted-foreground mb-4">Items you are missing that friends have extras of.</p>

                {missingButAvailable.length === 0 ? (
                    <p className="text-sm italic text-muted-foreground">No matches found.</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="text-xs uppercase bg-secondary text-muted-foreground">
                                <tr>
                                    <th className="px-4 py-2">Blueprint</th>
                                    <th className="px-4 py-2">Who has extras?</th>
                                </tr>
                            </thead>
                            <tbody>
                                {missingButAvailable.map(bp => {
                                    const providers = members.filter(m => {
                                        if (m.id === currentUserProfile.id) return false
                                        const ub = allUserBlueprints.find(x => x.user_id === m.id && x.blueprint_id === bp.id)
                                        return ub && ub.extras > 0
                                    })

                                    return (
                                        <tr key={bp.id} className="border-b border-border">
                                            <td className="px-4 py-3 font-medium text-foreground">{bp.name}</td>
                                            <td className="px-4 py-3">
                                                {providers.map(p => {
                                                    const ub = allUserBlueprints.find(x => x.user_id === p.id && x.blueprint_id === bp.id)
                                                    return (
                                                        <span key={p.id} className="inline-block mr-2 mb-1 px-2 py-0.5 rounded bg-primary/20 text-primary border border-primary/30 text-xs">
                                                            {p.display_name} (+{ub?.extras})
                                                        </span>
                                                    )
                                                })}
                                            </td>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Table 2: Donation Opportunities */}
            <div className="rounded-lg border border-border bg-card p-4">
                <h3 className="text-lg font-bold text-accent mb-2">Donation Opportunities</h3>
                <p className="text-sm text-muted-foreground mb-4">Items you have extras of that friends need.</p>

                {extrasForMissing.length === 0 ? (
                    <p className="text-sm italic text-muted-foreground">No matches found.</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="text-xs uppercase bg-secondary text-muted-foreground">
                                <tr>
                                    <th className="px-4 py-2">Blueprint (My Extras)</th>
                                    <th className="px-4 py-2">Who needs it?</th>
                                </tr>
                            </thead>
                            <tbody>
                                {extrasForMissing.map(bp => {
                                    const myUb = myBlueprints.find(ub => ub.blueprint_id === bp.id)
                                    const needy = members.filter(m => {
                                        if (m.id === currentUserProfile.id) return false
                                        const ub = allUserBlueprints.find(x => x.user_id === m.id && x.blueprint_id === bp.id)
                                        return !ub || !ub.owned
                                    })

                                    return (
                                        <tr key={bp.id} className="border-b border-border">
                                            <td className="px-4 py-3 font-medium text-foreground">
                                                {bp.name} <span className="text-accent font-bold">(+{myUb?.extras})</span>
                                            </td>
                                            <td className="px-4 py-3">
                                                {needy.map(p => (
                                                    <span key={p.id} className="inline-block mr-2 mb-1 px-2 py-0.5 rounded bg-secondary text-muted-foreground border border-border text-xs">
                                                        {p.display_name}
                                                    </span>
                                                ))}
                                            </td>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

        </div>
    )
}
