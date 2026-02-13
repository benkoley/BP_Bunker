import Fuse from 'fuse.js'
import { Blueprint } from './types'

export interface MatchResult {
    blueprint: Blueprint
    score: number // 0 is perfect match in Fuse.js usually, but we convert to confidence?
    // Fuse.js: 0 is perfect, 1 is no match.
    // We want confidence: 1 is perfect, 0 is no match.
    confidence: number
}

export function findMatches(ocrText: string, blueprints: Blueprint[]): MatchResult[] {
    // 1. Normalize Text
    // Split by newlines, remove garbage
    const lines = ocrText.split('\n')
        .map(l => l.trim().toLowerCase().replace(/[^a-z0-9 ]/g, ''))
        .filter(l => l.length > 3)

    // 2. Setup Fuse
    const fuse = new Fuse(blueprints, {
        keys: ['name'],
        includeScore: true,
        threshold: 0.4,
    })

    const matches: MatchResult[] = []

    lines.forEach(line => {
        // Search against catalog
        const results = fuse.search(line)
        if (results.length > 0) {
            const best = results[0]
            const confidence = 1 - (best.score || 1) // Invert score

            if (confidence > 0.6) {
                // Dedup: check if we already have this blueprint with higher confidence
                const existing = matches.find(m => m.blueprint.id === best.item.id)
                if (existing) {
                    if (confidence > existing.confidence) {
                        existing.confidence = confidence
                    }
                } else {
                    matches.push({ blueprint: best.item, score: best.score || 1, confidence })
                }
            }
        }
    })

    return matches.sort((a, b) => b.confidence - a.confidence)
}
