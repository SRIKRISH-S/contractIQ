'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { FileText, Search, Loader2, Eye, Trash2, ArrowRight } from 'lucide-react'
import type { Contract } from '@/lib/types'
import { loadFromStorage, saveToStorage, getRiskColor, getRiskLabel, getRiskBgColor, formatDate, formatFileSize } from '@/lib/utils'

export default function ContractsPage() {
    const [contracts, setContracts] = useState<Contract[]>([])
    const [search, setSearch] = useState('')
    const [filter, setFilter] = useState<'all' | 'high' | 'medium' | 'low'>('all')
    const [loaded, setLoaded] = useState(false)

    useEffect(() => {
        const stored = loadFromStorage<Contract[]>('contractiq_contracts', [])
        setContracts(stored.map((c) => ({
            ...c,
            created_at: new Date(c.created_at),
            updated_at: new Date(c.updated_at),
            chat_history: (c.chat_history || []).map((m) => ({ ...m, timestamp: new Date(m.timestamp) })),
        })))
        setLoaded(true)
    }, [])

    const handleDelete = (id: string) => {
        const updated = contracts.filter((c) => c.id !== id)
        setContracts(updated)
        saveToStorage('contractiq_contracts', updated)
    }

    const filtered = contracts.filter((c) => {
        const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase()) ||
            c.analysis?.contract_type?.toLowerCase().includes(search.toLowerCase())
        if (!matchesSearch) return false
        if (filter === 'all') return true
        if (filter === 'high') return c.analysis && c.analysis.risk_score >= 7
        if (filter === 'medium') return c.analysis && c.analysis.risk_score >= 4 && c.analysis.risk_score < 7
        if (filter === 'low') return c.analysis && c.analysis.risk_score < 4
        return true
    })

    return (
        <div className="p-8">
            <div className="mb-8">
                <h1 className="font-display text-3xl font-bold text-white">All Contracts</h1>
                <p className="text-slate-400 mt-1">{contracts.length} contracts in your workspace</p>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search contracts..."
                        className="input-field !pl-9 text-sm"
                    />
                </div>
                <div className="flex gap-2">
                    {(['all', 'high', 'medium', 'low'] as const).map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-3 py-2 text-sm rounded-lg font-medium transition-colors ${filter === f
                                    ? 'bg-navy-600 text-white border border-navy-500'
                                    : 'text-slate-400 hover:text-slate-300 hover:bg-navy-700/50'
                                }`}
                        >
                            {f.charAt(0).toUpperCase() + f.slice(1)} Risk
                        </button>
                    ))}
                </div>
            </div>

            {!loaded ? (
                <div className="flex justify-center py-20">
                    <Loader2 className="w-8 h-8 text-slate-500 animate-spin" />
                </div>
            ) : filtered.length === 0 ? (
                <div className="surface-card py-20 text-center">
                    <FileText className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                    <p className="text-slate-400">No contracts found</p>
                    <Link href="/dashboard" className="mt-4 btn-primary inline-flex items-center gap-2">
                        Go to Dashboard <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            ) : (
                <div className="grid gap-4">
                    {filtered.map((c) => (
                        <div key={c.id} className="surface-card p-5 flex items-center gap-4 hover:border-navy-500/60 transition-all group">
                            <div className="w-10 h-10 rounded-xl bg-navy-700 border border-navy-600 flex items-center justify-center flex-shrink-0">
                                <FileText className="w-5 h-5 text-slate-400" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-white font-medium">{c.name}</p>
                                <div className="flex items-center gap-3 mt-1 flex-wrap">
                                    <span className="text-slate-500 text-xs">{c.analysis?.contract_type || 'Analyzing...'}</span>
                                    <span className="text-slate-700 text-xs">·</span>
                                    <span className="text-slate-500 text-xs">{formatDate(c.created_at)}</span>
                                    {c.file_size && (
                                        <>
                                            <span className="text-slate-700 text-xs">·</span>
                                            <span className="text-slate-500 text-xs">{formatFileSize(c.file_size)}</span>
                                        </>
                                    )}
                                </div>
                            </div>
                            {c.analysis && (
                                <div className="text-right hidden sm:block">
                                    <span className={`text-lg font-bold font-display ${getRiskColor(c.analysis.risk_score)}`}>
                                        {c.analysis.risk_score}/10
                                    </span>
                                    <p className={`text-xs mt-0.5 ${getRiskColor(c.analysis.risk_score)}`}>
                                        {getRiskLabel(c.analysis.risk_score)} Risk
                                    </p>
                                </div>
                            )}
                            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <Link href={`/contracts/${c.id}`} className="btn-secondary !px-3 !py-2 text-xs flex items-center gap-1.5">
                                    <Eye className="w-3.5 h-3.5" /> View
                                </Link>
                                <button
                                    onClick={() => handleDelete(c.id)}
                                    className="p-2 rounded-lg hover:bg-red-500/10 text-slate-500 hover:text-red-400 transition-colors"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}