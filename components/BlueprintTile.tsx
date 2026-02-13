'use client'

import { Blueprint } from '@/lib/types'
import { useRef, useState } from 'react'
import ExtrasPicker from './ExtrasPicker'
import { Check, Info } from 'lucide-react'

interface BlueprintTileProps {
    blueprint: Blueprint
    owned: boolean
    extras: number
    onToggle: () => void
    onUpdateExtras: (count: number) => void
    readOnly?: boolean
    onSelect?: (id: number) => void
}

export default function BlueprintTile({
    blueprint,
    owned,
    extras,
    onToggle,
    onUpdateExtras,
    readOnly = false,
}: BlueprintTileProps) {
    const [showPicker, setShowPicker] = useState(false)
    const [showTooltip, setShowTooltip] = useState(false)
    const timerRef = useRef<NodeJS.Timeout | null>(null)
    const hoverTimerRef = useRef<NodeJS.Timeout | null>(null)

    // handleContextMenu is defined below, removing duplicate or conflicting declaration if any.
    // Actually, looking at the previous REPLACE, I might have pasted it in a way that caused duplication if it wasn't replaced correctly.
    // The previous replace targeted lines 33-45 (TouchStart/End).
    // I inserted handleContextMenu there.
    // But handleContextMenu was ALREADY defined at line 28 in the original file (which I didn't see in the context, but I should have checked).
    // Let's remove the ONE instances to be safe or just consolidate.

    // START FIX
    // I will replace the block from 28 to 40 with just the single handler

    const handleContextMenu = (e: React.MouseEvent) => {
        e.preventDefault()
        if (!readOnly) setShowPicker(true)
    }

    const handleClick = (e: React.MouseEvent) => {
        if (!showPicker) {
            onToggle()
        }
    }

    const handleMouseEnter = () => {
        hoverTimerRef.current = setTimeout(() => setShowTooltip(true), 500)
    }

    const handleMouseLeave = () => {
        if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current)
        setShowTooltip(false)
    }

    return (
        <>
            <div
                className={`relative aspect-square cursor-pointer select-none rounded-lg border-2 transition-all active:scale-95 group
          ${owned
                        ? 'border-primary bg-primary/20 shadow-[0_0_10px_rgba(255,100,0,0.3)]'
                        : 'border-white/10 bg-white/5 hover:border-white/20'
                    }
        `}
                onClick={handleClick}
                onContextMenu={handleContextMenu}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
            >
                {/* ID */}
                <div className="absolute left-1 top-1 text-[10px] sm:text-xs font-mono text-muted-foreground opacity-50">
                    {blueprint.id}
                </div>

                {/* Content */}
                <div className="flex h-full flex-col items-center justify-center p-1 text-center">
                    <div className={`text-[9px] sm:text-[10px] md:text-xs font-bold leading-tight ${owned ? 'text-foreground' : 'text-muted-foreground'}`}>
                        {/* Show full name, removing generic prefix if still present from old seed, otherwise show enriched name */}
                        {blueprint.name.replace('Blueprint ', '')}
                    </div>
                </div>

                {/* Owned Badge */}
                {owned && (
                    <div className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] text-white">
                        <Check className="h-3 w-3" />
                    </div>
                )}

                {/* Extras Badge */}
                {extras > 0 && (
                    <div className="absolute bottom-1 right-1 flex h-5 w-5 items-center justify-center rounded bg-white text-xs font-bold text-black border border-primary shadow-sm">
                        +{extras}
                    </div>
                )}

                {/* Tooltip (Desktop Only) */}
                {showTooltip && (
                    <div className="absolute left-1/2 bottom-full mb-2 -translate-x-1/2 w-64 z-50 pointer-events-none">
                        <div className="bg-card border border-border rounded-lg shadow-xl p-3 text-left animate-in fade-in zoom-in-95 duration-200">
                            <div className="flex justify-between items-start mb-2">
                                <h4 className="font-bold text-primary text-sm">{blueprint.name}</h4>
                                <span className="text-[10px] bg-secondary px-1.5 py-0.5 rounded text-muted-foreground uppercase">{blueprint.item_type || 'Unknown'}</span>
                            </div>

                            {blueprint.description && (
                                <p className="text-xs text-muted-foreground mb-3 italic leading-relaxed">
                                    "{blueprint.description}"
                                </p>
                            )}

                            {blueprint.recipe_materials && blueprint.recipe_materials.length > 0 && (
                                <div className="mb-2">
                                    <div className="text-[10px] font-bold text-foreground mb-1 uppercase tracking-wider">Recipe</div>
                                    <ul className="space-y-0.5 text-xs text-muted-foreground">
                                        {blueprint.recipe_materials.map((mat, i) => (
                                            <li key={i} className="flex justify-between">
                                                <span>{mat.name}</span>
                                                <span className="font-mono text-foreground">x{mat.count}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {blueprint.drop_location && (
                                <div className="mt-2 pt-2 border-t border-border">
                                    <div className="flex items-start gap-1 text-[10px] text-muted-foreground">
                                        <Info className="h-3 w-3 shrink-0 mt-0.5" />
                                        <span>{blueprint.drop_location}</span>
                                    </div>
                                </div>
                            )}

                            {/* Arrow */}
                            <div className="absolute left-1/2 -bottom-1 -translate-x-1/2 w-2 h-2 bg-card border-b border-r border-border rotate-45 transform translate-y-1/2"></div>
                        </div>
                    </div>
                )}
            </div>

            {showPicker && (
                <ExtrasPicker
                    currentExtras={extras}
                    blueprintName={blueprint.name}
                    onClose={() => setShowPicker(false)}
                    onSave={onUpdateExtras}
                />
            )}
        </>
    )
}
