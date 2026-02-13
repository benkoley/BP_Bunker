'use client'

import { useState } from 'react'

interface ExtrasPickerProps {
    currentExtras: number
    onSave: (count: number) => void
    onClose: () => void
    blueprintName: string
}

export default function ExtrasPicker({ currentExtras, onSave, onClose, blueprintName }: ExtrasPickerProps) {
    const [value, setValue] = useState(currentExtras.toString())

    const handleSave = (val: number) => {
        onSave(val)
        onClose()
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4" onClick={onClose}>
            <div
                className="w-full max-w-sm rounded-xl border border-primary/50 bg-card p-6 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                <h3 className="mb-4 text-center text-lg font-bold text-foreground">
                    Extras: <span className="text-primary">{blueprintName}</span>
                </h3>

                <div className="grid grid-cols-4 gap-2 mb-4">
                    {[0, 1, 2, 3, 4, 5, 10].map((num) => (
                        <button
                            key={num}
                            onClick={() => handleSave(num)}
                            className={`rounded border p-2 font-mono font-bold transition-colors
                ${parseInt(value) === num
                                    ? 'border-primary bg-primary text-white'
                                    : 'border-border bg-secondary hover:border-primary/50'
                                }`}
                        >
                            +{num}
                        </button>
                    ))}
                </div>

                <div className="flex gap-2">
                    <input
                        type="number"
                        min="0"
                        value={value}
                        onChange={(e) => setValue(e.target.value)}
                        className="flex-1 rounded border border-input bg-background px-3 py-2 text-center font-mono text-lg outline-none focus:border-primary"
                    />
                    <button
                        onClick={() => handleSave(parseInt(value) || 0)}
                        className="rounded bg-primary px-4 py-2 font-bold text-white hover:bg-orange-600"
                    >
                        Set
                    </button>
                </div>
            </div>
        </div>
    )
}
