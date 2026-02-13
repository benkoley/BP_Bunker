'use client'

import { createClient } from '@/lib/supabase/client'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Blueprint } from '@/lib/types'
import { useState, useCallback } from 'react'
import { processImage } from '@/lib/ocr'
import { findMatches, MatchResult } from '@/lib/fuzzyMatch'
import { Upload, Check, AlertCircle, Loader2 } from 'lucide-react'

export default function ImportPage() {
    const supabase = createClient()
    const queryClient = useQueryClient()
    const [images, setImages] = useState<File[]>([])
    const [results, setResults] = useState<MatchResult[]>([])
    const [processing, setProcessing] = useState(false)
    const [logs, setLogs] = useState<string[]>([])

    // Fetch Catalog
    const { data: blueprints = [] } = useQuery({
        queryKey: ['blueprints'],
        queryFn: async () => {
            const { data } = await supabase.from('blueprints').select('*')
            return data as Blueprint[]
        },
        staleTime: Infinity,
    })

    // Fetch Current User
    const { data: user } = useQuery({
        queryKey: ['user'],
        queryFn: async () => {
            const { data: { user } } = await supabase.auth.getUser()
            return user
        }
    })

    // Mutation
    const applyMutation = useMutation({
        mutationFn: async (selectedResults: MatchResult[]) => {
            if (!user) throw new Error('Not logged in')

            const updates = selectedResults.map(r => ({
                user_id: user.id,
                blueprint_id: r.blueprint.id,
                owned: true,
                updated_at: new Date().toISOString()
            }))

            const { error } = await supabase.from('user_blueprints').upsert(updates)
            if (error) throw error
        },
        onSuccess: () => {
            setResults([])
            setImages([])
            setLogs(['Successfully updated collection!'])
            queryClient.invalidateQueries({ queryKey: ['user_blueprints'] })
        }
    })

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            setImages(Array.from(e.target.files))
            setResults([])
            setLogs([])
        }
    }

    const runOCR = async () => {
        if (images.length === 0) return
        setProcessing(true)
        setLogs(['Initializing OCR...', 'Processing images...'])

        try {
            let combinedText = ''
            for (const img of images) {
                setLogs(prev => [...prev, `Reading ${img.name}...`])
                const text = await processImage(img)
                combinedText += '\n' + text
            }

            setLogs(prev => [...prev, 'Matching textual data to catalog...'])
            const matches = findMatches(combinedText, blueprints)
            setResults(matches)
            setLogs(prev => [...prev, `Found ${matches.length} candidates.`])
        } catch (err: any) {
            console.error(err)
            setLogs(prev => [...prev, `Error: ${err.message}`])
        } finally {
            setProcessing(false)
        }
    }

    const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set())

    // Auto-select high confidence matches
    useCallback(() => {
        const highConf = results.filter(r => r.confidence > 0.8).map(r => r.blueprint.id)
        setSelectedIds(new Set(highConf))
    }, [results])

    const toggleSelection = (id: number) => {
        const newSet = new Set(selectedIds)
        if (newSet.has(id)) newSet.delete(id)
        else newSet.add(id)
        setSelectedIds(newSet)
    }

    return (
        <div className="space-y-8 max-w-3xl mx-auto">
            <div className="text-center">
                <h2 className="text-3xl font-bold text-foreground">Import Selection</h2>
                <p className="text-muted-foreground mt-2">Upload screenshots of your blueprint grid to auto-detect items.</p>
            </div>

            {/* Upload Area */}
            <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:bg-white/5 transition-colors">
                <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                    id="file-upload"
                />
                <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center gap-4">
                    <Upload className="h-12 w-12 text-primary" />
                    <div className="text-lg font-medium">
                        {images.length > 0 ? `${images.length} images selected` : 'Drop images here or click to upload'}
                    </div>
                    <p className="text-sm text-muted-foreground">High contrast, clear text works best.</p>
                </label>
            </div>

            {/* Action Button */}
            {images.length > 0 && !processing && results.length === 0 && (
                <button
                    onClick={runOCR}
                    className="w-full py-3 bg-primary text-white font-bold rounded-lg hover:bg-orange-600"
                >
                    Run Scanner
                </button>
            )}

            {/* Processing Logs */}
            {processing && (
                <div className="bg-card p-4 rounded-lg border border-border">
                    <div className="flex items-center gap-2 mb-2">
                        <Loader2 className="h-5 w-5 animate-spin text-primary" />
                        <span className="font-bold">Processing...</span>
                    </div>
                    <div className="text-sm font-mono text-muted-foreground space-y-1">
                        {logs.map((log, i) => <div key={i}>{log}</div>)}
                    </div>
                </div>
            )}

            {/* Results */}
            {results.length > 0 && (
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="text-xl font-bold">Results ({results.length})</h3>
                        <button
                            onClick={() => applyMutation.mutate(results.filter(r => selectedIds.has(r.blueprint.id)))}
                            className="px-6 py-2 bg-green-600 text-white font-bold rounded hover:bg-green-700 disabled:opacity-50"
                            disabled={selectedIds.size === 0 || applyMutation.isPending}
                        >
                            {applyMutation.isPending ? 'Saving...' : `Import ${selectedIds.size} Items`}
                        </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {results.map((r) => {
                            const isSelected = selectedIds.has(r.blueprint.id)
                            const confidenceColor = r.confidence > 0.8 ? 'text-green-500' : r.confidence > 0.6 ? 'text-yellow-500' : 'text-red-500'

                            return (
                                <div
                                    key={r.blueprint.id}
                                    onClick={() => toggleSelection(r.blueprint.id)}
                                    className={`
                        flex items-center gap-3 p-3 rounded border cursor-pointer select-none
                        ${isSelected ? 'border-primary bg-primary/10' : 'border-border bg-card'}
                      `}
                                >
                                    <div className={`h-5 w-5 flex items-center justify-center rounded border ${isSelected ? 'bg-primary border-primary' : 'border-muted-foreground'}`}>
                                        {isSelected && <Check className="h-4 w-4 text-white" />}
                                    </div>

                                    <div className="flex-1">
                                        <div className="font-bold text-sm">{r.blueprint.name}</div>
                                        <div className="text-xs text-muted-foreground flex items-center gap-2">
                                            Match Score: <span className={confidenceColor}>{Math.round(r.confidence * 100)}%</span>
                                            {r.confidence < 0.7 && <AlertCircle className="h-3 w-3 text-yellow-500" />}
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            )}
        </div>
    )
}
