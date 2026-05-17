'use client'
import { useState, useEffect, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import Link from 'next/link'
import {
    Upload, FileText, AlertTriangle, CheckCircle2, Clock,
    Plus, Search, MoreHorizontal, Trash2, Eye, BarChart3,
    TrendingUp, ShieldAlert, Loader2, X, FileUp, ChevronRight
} from 'lucide-react'
import type { Contract, DashboardStats } from '@/lib/types'
import { generateId, saveToStorage, loadFromStorage, getRiskColor, getRiskLabel, getRiskBgColor, formatDate, formatFileSize, SAMPLE_CONTRACT_TEXT } from '@/lib/utils'
import { ToastContainer, ToastMessage } from '@/components/ui/Toast'

function StatCard({ icon: Icon, label, value, sub, color }: {
    icon: React.ElementType, label: string, value: string | number, sub?: string, color: string
}) {
    return (
        <div className="surface-card p-5">
            <div className="flex items-start justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
                    <Icon className="w-5 h-5" />
                </div>
            </div>
            <p className="text-slate-400 text-xs font-medium mb-1">{label}</p>
            <p className="text-white text-2xl font-bold font-display">{value}</p>
            {sub && <p className="text-slate-500 text-xs mt-1">{sub}</p>}
        </div>
    )
}

function RiskBar({ score }: { score: number }) {
    const pct = (score / 10) * 100
    const color = score >= 8 ? 'bg-red-500' : score >= 6 ? 'bg-orange-500' : score >= 4 ? 'bg-amber-500' : 'bg-emerald-500'
    return (
        <div className="flex items-center gap-2">
            <div className="flex-1 h-1.5 bg-navy-700 rounded-full overflow-hidden">
                <div className={`h-full rounded-full ${color} transition-all duration-500`} style={{ width: `${pct}%` }} />
            </div>
            <span className={`text-xs font-bold ${getRiskColor(score)}`}>{score}/10</span>
        </div>
    )
}

function ContractRow({ contract, onDelete }: { contract: Contract; onDelete: (id: string) => void }) {
    const [menuOpen, setMenuOpen] = useState(false)
    return (
        <div className="flex items-center gap-4 px-5 py-4 hover:bg-navy-800/40 transition-colors group border-b border-navy-700/30 last:border-0">
            {/* Icon */}
            <div className="w-9 h-9 rounded-lg bg-navy-700 border border-navy-600 flex items-center justify-center flex-shrink-0">
                <FileText className="w-4 h-4 text-slate-400" />
            </div>

            {/* Name */}
            <div className="flex-1 min-w-0">
                <p className="text-slate-200 text-sm font-medium truncate">{contract.name}</p>
                <p className="text-slate-500 text-xs mt-0.5">{contract.analysis?.contract_type || 'Unknown type'} · {formatDate(contract.created_at)}</p>
            </div>

            {/* Risk */}
            <div className="w-36 hidden md:block">
                {contract.analysis ? (
                    <RiskBar score={contract.analysis.risk_score} />
                ) : (
                    <span className="text-slate-500 text-xs">{contract.status === 'analyzing' ? 'Analyzing...' : 'Pending'}</span>
                )}
            </div>

            {/* Status badge */}
            <div className="hidden sm:flex">
                {contract.status === 'analyzed' && contract.analysis ? (
                    <span className={`badge ${getRiskBgColor(contract.analysis.risk_score)} text-xs`}>
                        {getRiskLabel(contract.analysis.risk_score)} Risk
                    </span>
                ) : contract.status === 'analyzing' ? (
                    <span className="badge bg-blue-500/10 border-blue-500/30 text-blue-400">
                        <Loader2 className="w-3 h-3 animate-spin" /> Analyzing
                    </span>
                ) : contract.status === 'error' ? (
                    <span className="badge bg-red-500/10 border-red-500/30 text-red-400">Error</span>
                ) : (
                    <span className="badge bg-slate-500/10 border-slate-500/30 text-slate-400">Pending</span>
                )}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Link
                    href={`/contracts/${contract.id}`}
                    className="p-1.5 rounded-lg hover:bg-navy-600 text-slate-400 hover:text-slate-200 transition-colors"
                >
                    <Eye className="w-4 h-4" />
                </Link>
                <button
                    onClick={() => onDelete(contract.id)}
                    className="p-1.5 rounded-lg hover:bg-red-500/10 text-slate-500 hover:text-red-400 transition-colors"
                >
                    <Trash2 className="w-4 h-4" />
                </button>
            </div>
        </div>
    )
}

function UploadModal({ onClose, onUpload, onError }: { onClose: () => void; onUpload: (text: string, name: string, size: number) => void; onError: (msg: string) => void }) {
    const [tab, setTab] = useState<'file' | 'paste'>('file')
    const [text, setText] = useState('')
    const [isUploading, setIsUploading] = useState(false)

    const onDrop = useCallback(async (files: File[]) => {
        const file = files[0]
        if (!file) return

        setIsUploading(true)

        if (file.type === 'application/pdf') {
            const formData = new FormData()
            formData.append('file', file)
            try {
                const res = await fetch('/api/parse-pdf', { method: 'POST', body: formData })
                if (res.ok) {
                    const data = await res.json()
                    if (data.text && data.text.trim().length > 10) {
                        onUpload(data.text, file.name, file.size)
                    } else {
                        onError('Could not extract text from this PDF. It might be scanned or image-based.')
                    }
                } else {
                    onError('Failed to parse PDF. Please try a different file.')
                }
            } catch {
                onError('Network error while processing PDF.')
            } finally {
                setIsUploading(false)
            }
        } else if (file.type.startsWith('image/')) {
            const formData = new FormData()
            formData.append('file', file)
            try {
                const res = await fetch('/api/parse-image', { method: 'POST', body: formData })
                if (res.ok) {
                    const data = await res.json()
                    if (data.text && data.text.trim().length > 10) {
                        onUpload(data.text, file.name, file.size)
                    } else {
                        onError('Could not extract text from this image. Please ensure it is clear and legible.')
                    }
                } else {
                    onError('Failed to parse image. Please try a different file.')
                }
            } catch {
                onError('Network error while processing image.')
            } finally {
                setIsUploading(false)
            }
        } else {
            const t = await file.text()
            onUpload(t, file.name, file.size)
            setIsUploading(false)
        }
    }, [onUpload, onError])

    const { getRootProps, getInputProps, isDragActive, acceptedFiles } = useDropzone({
        onDrop,
        accept: { 
            'application/pdf': ['.pdf'], 
            'text/plain': ['.txt'], 
            'application/msword': ['.doc'], 
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
            'image/png': ['.png'],
            'image/jpeg': ['.jpg', '.jpeg'],
            'image/webp': ['.webp']
        },
        maxFiles: 1,
    })

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
            <div className="relative bg-[#0D1629] border border-[#1E3054] rounded-2xl w-full max-w-xl p-6 shadow-2xl animate-fade-up">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="text-white font-semibold text-lg">Upload Contract</h2>
                        <p className="text-slate-400 text-sm mt-0.5">PDF, DOC, TXT, or Image supported</p>
                    </div>
                    <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex gap-2 mb-5 bg-navy-800 rounded-xl p-1">
                    {(['file', 'paste'] as const).map((t) => (
                        <button key={t} onClick={() => setTab(t)} className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors ${tab === t ? 'bg-navy-600 text-white' : 'text-slate-400 hover:text-slate-300'}`}>
                            {t === 'file' ? '📁 Upload File' : '📝 Paste Text'}
                        </button>
                    ))}
                </div>

                {tab === 'file' ? (
                    <div
                        {...getRootProps()}
                        className={`border-2 border-dashed rounded-xl p-10 text-center transition-all ${isUploading ? 'opacity-70 cursor-not-allowed pointer-events-none' : 'cursor-pointer'} ${isDragActive ? 'border-blue-500 bg-blue-500/5' : 'border-navy-600 hover:border-navy-500 bg-navy-800/30 hover:bg-navy-800/50'}`}
                    >
                        <input {...getInputProps()} />
                        {isUploading ? (
                            <Loader2 className="w-10 h-10 text-blue-500 mx-auto mb-3 animate-spin" />
                        ) : (
                            <FileUp className="w-10 h-10 text-slate-500 mx-auto mb-3" />
                        )}
                        
                        {isUploading ? (
                            <>
                                <p className="text-blue-400 font-medium mb-1">Reading Document...</p>
                                <p className="text-slate-500 text-sm">Extracting text (OCR may take up to 10s for images)</p>
                            </>
                        ) : acceptedFiles.length > 0 ? (
                            <p className="text-emerald-400 font-medium">{acceptedFiles[0].name}</p>
                        ) : isDragActive ? (
                            <p className="text-blue-400 font-medium">Drop your contract here</p>
                        ) : (
                            <>
                                <p className="text-slate-300 font-medium mb-1">Drag & drop or click to browse</p>
                                <p className="text-slate-500 text-sm">PDF, DOC, TXT, PNG, JPG up to 10MB</p>
                            </>
                        )}
                    </div>
                ) : (
                    <textarea
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Paste your contract text here..."
                        className="w-full h-48 input-field resize-none text-sm font-mono"
                    />
                )}

                {/* Demo */}
                <div className="mt-4 p-3 rounded-xl bg-amber-500/5 border border-amber-500/20">
                    <div className="flex items-center justify-between">
                        <p className="text-amber-400 text-xs font-medium">🎯 Try a demo contract</p>
                        <button
                            onClick={() => onUpload(SAMPLE_CONTRACT_TEXT, 'Demo-Service-Agreement.txt', SAMPLE_CONTRACT_TEXT.length)}
                            className="text-xs bg-amber-500/20 hover:bg-amber-500/30 text-amber-400 px-3 py-1 rounded-lg transition-colors font-medium"
                        >
                            Load Demo →
                        </button>
                    </div>
                </div>

                <div className="flex gap-3 mt-5">
                    <button onClick={onClose} className="btn-secondary flex-1">Cancel</button>
                    <button
                        onClick={() => tab === 'paste' && text.trim() && onUpload(text, 'Pasted Contract.txt', text.length)}
                        disabled={tab === 'paste' && !text.trim()}
                        className="btn-primary flex-1 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                        Analyze Contract
                    </button>
                </div>
            </div>
        </div>
    )
}

export default function DashboardPage() {
    const [contracts, setContracts] = useState<Contract[]>([])
    const [search, setSearch] = useState('')
    const [showUpload, setShowUpload] = useState(false)
    const [isLoaded, setIsLoaded] = useState(false)
    const [toasts, setToasts] = useState<ToastMessage[]>([])

    const addToast = (message: string, type: 'success' | 'error' | 'info') => {
        const id = Math.random().toString(36).substring(7)
        setToasts(prev => [...prev, { id, message, type }])
        setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 5000)
    }

    const removeToast = (id: string) => {
        setToasts(prev => prev.filter(t => t.id !== id))
    }

    useEffect(() => {
        const stored = loadFromStorage<Contract[]>('contractiq_contracts', [])
        // Revive dates
        const revived = stored.map((c) => ({
            ...c,
            created_at: new Date(c.created_at),
            updated_at: new Date(c.updated_at),
            chat_history: (c.chat_history || []).map((m) => ({ ...m, timestamp: new Date(m.timestamp) })),
        }))
        setContracts(revived)
        setIsLoaded(true)
    }, [])

    const saveContracts = (list: Contract[]) => {
        setContracts(list)
        saveToStorage('contractiq_contracts', list)
    }

    const handleRetryAnalysis = async (id: string, text: string, name: string) => {
        const updated = contracts.map((c) =>
            c.id === id ? { ...c, status: 'analyzing' as const } : c
        )
        saveContracts(updated)
        addToast('Retrying analysis for ' + name, 'info')

        try {
            const res = await fetch('/api/analyze', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text, file_name: name }),
            })
            const data = await res.json()
            if (data.error) throw new Error(data.error)

            const done = updated.map((c) =>
                c.id === id ? { ...c, analysis: data.analysis, status: 'analyzed' as const, updated_at: new Date() } : c
            )
            saveContracts(done)
            addToast('Analysis completed successfully!', 'success')
        } catch (err) {
            const errored = updated.map((c) =>
                c.id === id ? { ...c, status: 'error' as const } : c
            )
            saveContracts(errored)
            addToast(err instanceof Error ? err.message : 'Analysis failed again', 'error')
        }
    }

    const handleUpload = async (text: string, name: string, size: number) => {
        setShowUpload(false)
        const id = generateId()
        const now = new Date()
        const newContract: Contract = {
            id,
            name: name.replace(/\.[^/.]+$/, ''),
            file_name: name,
            raw_text: text,
            analysis: null,
            status: 'analyzing',
            created_at: now,
            updated_at: now,
            file_size: size,
            chat_history: [],
        }

        const updated = [newContract, ...contracts]
        saveContracts(updated)

        // Analyze
        try {
            const res = await fetch('/api/analyze', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text, file_name: name }),
            })
            const data = await res.json()
            if (data.error) throw new Error(data.error)

            const done = updated.map((c) =>
                c.id === id ? { ...c, analysis: data.analysis, status: 'analyzed' as const, updated_at: new Date() } : c
            )
            saveContracts(done)
            addToast('Contract analyzed successfully!', 'success')
        } catch (err) {
            const errored = updated.map((c) =>
                c.id === id ? { ...c, status: 'error' as const } : c
            )
            saveContracts(errored)
            addToast(err instanceof Error ? err.message : 'Analysis failed', 'error')
        }
    }

    const handleDelete = (id: string) => {
        const updated = contracts.filter((c) => c.id !== id)
        saveContracts(updated)
    }

    const filtered = contracts.filter((c) =>
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.analysis?.contract_type?.toLowerCase().includes(search.toLowerCase())
    )

    const stats: DashboardStats = {
        total_contracts: contracts.length,
        high_risk: contracts.filter((c) => c.analysis && c.analysis.risk_score >= 7).length,
        pending_review: contracts.filter((c) => c.status === 'analyzing' || c.status === 'pending').length,
        avg_risk_score: contracts.filter((c) => c.analysis).length > 0
            ? Math.round(contracts.filter((c) => c.analysis).reduce((a, c) => a + (c.analysis?.risk_score || 0), 0) / contracts.filter((c) => c.analysis).length * 10) / 10
            : 0,
    }

    if (!isLoaded) return (
        <div className="flex items-center justify-center h-full">
            <Loader2 className="w-8 h-8 text-slate-500 animate-spin" />
        </div>
    )

    return (
        <div className="p-8 relative">
            <ToastContainer toasts={toasts} removeToast={removeToast} />
            {/* Header */}
            <div className="flex items-start justify-between mb-8">
                <div>
                    <h1 className="font-display text-3xl font-bold text-white">Contract Dashboard</h1>
                    <p className="text-slate-400 mt-1">Analyze, monitor, and manage your contracts</p>
                </div>
                <button onClick={() => setShowUpload(true)} className="btn-amber flex items-center gap-2">
                    <Plus className="w-4 h-4" />
                    New Contract
                </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <StatCard icon={FileText} label="Total Contracts" value={stats.total_contracts} color="bg-blue-500/10 border border-blue-500/20 text-blue-400" />
                <StatCard icon={ShieldAlert} label="High Risk" value={stats.high_risk} sub="Needs attention" color="bg-red-500/10 border border-red-500/20 text-red-400" />
                <StatCard icon={Clock} label="Pending Analysis" value={stats.pending_review} color="bg-amber-500/10 border border-amber-500/20 text-amber-400" />
                <StatCard icon={BarChart3} label="Avg Risk Score" value={stats.avg_risk_score || '—'} sub="Out of 10" color="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400" />
            </div>

            {/* Contract list */}
            <div className="surface-card overflow-hidden">
                {/* Toolbar */}
                <div className="flex items-center justify-between p-5 border-b border-navy-700/50">
                    <h2 className="font-semibold text-white">All Contracts</h2>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                        <input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search contracts..."
                            className="input-field !pl-9 !py-2 text-sm w-56"
                        />
                    </div>
                </div>

                {/* Empty state */}
                {filtered.length === 0 ? (
                    <div className="py-20 text-center">
                        <div className="w-16 h-16 rounded-2xl bg-navy-700 border border-navy-600 flex items-center justify-center mx-auto mb-4">
                            <FileText className="w-8 h-8 text-slate-500" />
                        </div>
                        <h3 className="text-white font-semibold mb-2">No contracts yet</h3>
                        <p className="text-slate-400 text-sm mb-6">Upload your first contract to get started with AI analysis</p>
                        <button onClick={() => setShowUpload(true)} className="btn-primary flex items-center gap-2 mx-auto">
                            <Upload className="w-4 h-4" />
                            Upload Contract
                        </button>
                    </div>
                ) : (
                    <div>
                        {/* Column headers */}
                        <div className="flex items-center gap-4 px-5 py-2.5 text-xs font-medium text-slate-500 uppercase tracking-wider border-b border-navy-700/30">
                            <div className="w-9" />
                            <div className="flex-1">Contract</div>
                            <div className="w-36 hidden md:block">Risk Level</div>
                            <div className="w-24 hidden sm:block">Status</div>
                            <div className="w-16" />
                        </div>
                        {filtered.map((c) => (
                            <ContractRow key={c.id} contract={c} onDelete={handleDelete} />
                        ))}
                    </div>
                )}
            </div>

            {showUpload && (
                <UploadModal 
                    onClose={() => setShowUpload(false)} 
                    onUpload={handleUpload}
                    onError={(msg) => {
                        setShowUpload(false)
                        addToast(msg, 'error')
                    }}
                />
            )}
        </div>
    )
}