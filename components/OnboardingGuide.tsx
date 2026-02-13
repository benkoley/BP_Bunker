'use client'

import { useEffect, useState } from 'react'
import { X, Info } from 'lucide-react'

export default function OnboardingGuide() {
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        const hasSeen = localStorage.getItem('has_seen_blueprint_guide')
        if (!hasSeen) {
            // Small delay for entrance animation check
            setTimeout(() => setIsVisible(true), 1000)
        }
    }, [])

    const handleDismiss = () => {
        setIsVisible(false)
        localStorage.setItem('has_seen_blueprint_guide', 'true')
    }

    if (!isVisible) return null

    return (
        <div className="fixed bottom-4 right-4 z-50 max-w-sm animate-in slide-in-from-bottom-5 fade-in duration-300">
            <div className="relative rounded-lg border border-primary bg-card p-4 shadow-xl">
                <button
                    onClick={handleDismiss}
                    className="absolute right-2 top-2 rounded-full p-1 text-muted-foreground hover:bg-secondary hover:text-foreground"
                >
                    <X className="h-4 w-4" />
                </button>

                <div className="flex items-start gap-3">
                    <div className="rounded-full bg-primary/10 p-2 text-primary">
                        <Info className="h-5 w-5" />
                    </div>
                    <div className="space-y-1">
                        <h4 className="font-semibold text-foreground">Getting Started</h4>
                        <ul className="text-sm text-muted-foreground list-disc pl-4 space-y-1">
                            <li>Tap a blueprint to mark as <span className="text-primary font-bold">Owned</span>.</li>
                            <li><span className="text-foreground font-bold">Long Press</span> (or hold click) to set the <span className="text-primary font-bold">Quantity</span>.</li>
                            <li>Use the filters above to find what you're looking for.</li>
                        </ul>
                        <button
                            onClick={handleDismiss}
                            className="mt-2 text-xs font-bold text-primary hover:underline"
                        >
                            Got it, thanks!
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
