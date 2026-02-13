'use client'

import { Blueprint, UserBlueprint } from '@/lib/types'
import BlueprintTile from './BlueprintTile'

interface BlueprintGridProps {
    blueprints: Blueprint[]
    userBlueprints: UserBlueprint[]
    onToggle: (id: number, currentOwned: boolean) => void
    onUpdateExtras: (id: number, count: number) => void
    readOnly?: boolean
    onSelect?: (id: number) => void
}

export default function BlueprintGrid({
    blueprints,
    userBlueprints,
    onToggle,
    onUpdateExtras,
    readOnly = false,
    onSelect
}: BlueprintGridProps) {

    // Sort by grid position (should already be sorted but safe to ensure)
    // Grid rules: 77 items.
    // Row 1-7: 10 cols.
    // Row 8: 7 cols.

    // Actually the grid system handles wrapping automatically if we just use flex-wrap or grid with correct breakpoints,
    // BUT the prompt asks for "EXACT layout" mimicking the game.
    // The game has valid slots.

    // We can render a grid with 10 columns.
    // And just render the items. The last row will just stop at 7 items.
    // 7 rows * 10 = 70.
    // 8th row has 7.
    // So a CSS Grid with 10 columns works perfectly.

    return (
        <div className="mx-auto max-w-5xl">
            <div className="grid grid-cols-5 gap-2 sm:grid-cols-10 sm:gap-1.5 md:gap-2">
                {blueprints.map((bp) => {
                    const userBp = userBlueprints.find((ub) => ub.blueprint_id === bp.id)
                    const owned = userBp?.owned || false
                    const extras = userBp?.extras || 0

                    return (
                        <BlueprintTile
                            key={bp.id}
                            blueprint={bp}
                            owned={owned}
                            extras={extras}
                            onToggle={() => {
                                if (!readOnly) onToggle(bp.id, owned)
                                else onSelect?.(bp.id)
                            }}
                            onUpdateExtras={(count) => !readOnly && onUpdateExtras(bp.id, count)}
                            readOnly={readOnly && !onSelect}
                        />
                    )
                })}
            </div>
        </div>
    )
}
