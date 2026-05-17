'use client'
import { useState, useEffect, useRef } from 'react'
import { useParams, useRouter } from 'next/navigation'
import ReactMarkdown from 'react-markdown'
import {
    ArrowLeft, AlertTriangle, CheckCircle2, Clock, DollarSign,
    FileText, Shield, Users, Calendar, ChevronDown, ChevronUp,
    Send, Loader2, Star, TriangleAlert, Lightbulb, Scale,
    ThumbsUp, ThumbsDown, Copy, Flag, RefreshCw, Wand2
} from 'lucide-react'
import type { Contract, ChatMessage, KeyClause, ContractRisk } from '@/lib/types'
import {
    loadFromStorage, saveToStorage, generateId,
    getRiskColor, getRiskLabel, getRiskBgColor,
    getSeverityColor, getClauseTypeColor, formatDate, cn
} from '@/lib/utils'

// ── Sub-components ──────────────────────────────────

function RiskMeter({ score }: { score: number }) {
    const pct = (score / 10) * 100
    const color = score >= 8 ? '#EF4444' : score >= 6 ? '#F97316' : score >= 4 ? '#F59E0B' : '#10B981'
    return (
        <div className="flex flex-col items-center">
            <div className="relative w-24 h-24">
                <svg viewBox="0 0 100 60" className="w-full">
                    <path d="M10 55 A45 45 0 0 1 90 55" fill="none" stroke="#1E3054" strokeWidth="10" strokeLinecap="round" />
                    <path
                        d="M10 55 A45 45 0 0 1 90 55"
                        fill="none"
                        stroke={color}
                        strokeWidth="10"
                        strokeLinecap="round"
                        strokeDasharray={`${(pct / 100) * 141.4} 141.4`}
                        style={{ filter: `drop-shadow(0 0 6px ${color}80)` }}
                    />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-end pb-1">
                    <span className="font-display text-2xl font-bold text-white">{score}</span>
                    <span className="text-xs text-slate-400">/ 10</span>
                </div>
            </div>
            <span className={`text-sm font-semibold mt-1 ${getRiskColor(score)}`}>{getRiskLabel(score)} Risk</span>
        </div>
    )
}

function ClauseCard({ clause }: { clause: KeyClause }) {
    const [open, setOpen] = useState(false)
    return (
        <div className="border border-navy-600/50 rounded-xl overflow-hidden hover:border-navy-500/70 transition-colors">
            <button
                onClick={() => setOpen(!open)}
                className="w-full flex items-center gap-3 p-4 text-left hover:bg-navy-800/30 transition-colors"
            >
                <div className={`px-2 py-0.5 rounded-full text-xs font-medium border ${getClauseTypeColor(clause.type)}`}>
                    {clause.type}
                </div>
                <span className="flex-1 text-slate-200 font-medium text-sm">{clause.title}</span>
                <div className="flex items-center gap-2">
                    {clause.favorable ? (
                        <ThumbsUp className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                        <ThumbsDown className="w-3.5 h-3.5 text-red-400" />
                    )}
                    {open ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
                </div>
            </button>
            {open && (
                <div className="px-4 pb-4 pt-1 border-t border-navy-700/50">
                    <p className="text-slate-400 text-sm leading-relaxed mb-3">{clause.summary}</p>
                    {clause.text_excerpt && (
                        <div className="bg-navy-800/50 rounded-lg p-3 border border-navy-700/50">
                            <p className="text-slate-500 text-xs italic">&quot;{clause.text_excerpt}&quot;</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}

function RiskCard({ risk, contractText }: { risk: ContractRisk, contractText: string }) {
    const [open, setOpen] = useState(false)
    const [rewriting, setRewriting] = useState(false)
    const [rewrittenText, setRewrittenText] = useState<string | null>(null)

    const handleRewrite = async (e: React.MouseEvent) => {
        e.stopPropagation()
        if (rewrittenText) return
        setRewriting(true)
        try {
            const res = await fetch('/api/rewrite', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ clause_text: risk.description, contract_context: contractText }),
            })
            const data = await res.json()
            if (data.rewritten) setRewrittenText(data.rewritten)
        } catch {
            console.error('Failed to rewrite clause')
        }
        setRewriting(false)
    }

    return (
        <div className={`rounded-xl border p-4 ${getSeverityColor(risk.severity)} cursor-pointer`} onClick={() => setOpen(!open)}>
            <div className="flex items-start gap-3">
                <TriangleAlert className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                        <p className="font-semibold text-sm">{risk.title}</p>
                        <span className="text-xs opacity-70">{risk.clause_reference}</span>
                    </div>
                    {open && (
                        <div className="animate-fade-in mt-2">
                            <p className="text-sm opacity-80 leading-relaxed mb-3">{risk.description}</p>
                            
                            {rewrittenText ? (
                                <div className="mt-3 p-3 bg-navy-900/50 rounded-lg border border-emerald-500/30">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Wand2 className="w-4 h-4 text-emerald-400" />
                                        <span className="text-xs font-semibold text-emerald-400">AI Rewritten Favorable Clause</span>
                                    </div>
                                    <p className="text-sm text-slate-200">{rewrittenText}</p>
                                </div>
                            ) : (
                                <button 
                                    onClick={handleRewrite}
                                    disabled={rewriting}
                                    className="mb-2 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-navy-800 border border-navy-600 hover:border-amber-500/50 text-xs text-amber-400 font-medium transition-colors disabled:opacity-50"
                                >
                                    {rewriting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Wand2 className="w-3.5 h-3.5" />}
                                    {rewriting ? 'Rewriting clause...' : 'AI Rewrite to be Favorable'}
                                </button>
                            )}

                            {risk.mitigation && (
                                <div className="mt-2 flex items-start gap-2 bg-black/20 rounded-lg p-2">
                                    <Lightbulb className="w-3.5 h-3.5 flex-shrink-0 mt-0.5 text-amber-400" />
                                    <p className="text-xs opacity-80">{risk.mitigation}</p>
                                </div>
                            )}
                        </div>
                    )}
                </div>
                {open ? <ChevronUp className="w-4 h-4 flex-shrink-0 opacity-50" /> : <ChevronDown className="w-4 h-4 flex-shrink-0 opacity-50" />}
            </div>
        </div>
    )
}

function ChatPanel({ contract, onHistoryUpdate }: { contract: Contract; onHistoryUpdate: (msgs: ChatMessage[]) => void }) {
    const [messages, setMessages] = useState<ChatMessage[]>(contract.chat_history || [])
    const [input, setInput] = useState('')
    const [loading, setLoading] = useState(false)
    const bottomRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [messages])

    const send = async () => {
        if (!input.trim() || loading) return
        const userMsg: ChatMessage = { id: generateId(), role: 'user', content: input.trim(), timestamp: new Date() }
        const newMsgs = [...messages, userMsg]
        setMessages(newMsgs)
        setInput('')
        setLoading(true)

        try {
            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: userMsg.content,
                    contract_text: contract.raw_text,
                    history: newMsgs.slice(-8).map((m) => ({ role: m.role, content: m.content })),
                }),
            })
            const data = await res.json()
            const aiMsg: ChatMessage = { id: generateId(), role: 'assistant', content: data.reply || data.error || 'Error', timestamp: new Date() }
            const done = [...newMsgs, aiMsg]
            setMessages(done)
            onHistoryUpdate(done)
        } catch {
            const errMsg: ChatMessage = { id: generateId(), role: 'assistant', content: 'Failed to get response. Please try again.', timestamp: new Date() }
            const done = [...newMsgs, errMsg]
            setMessages(done)
            onHistoryUpdate(done)
        }
        setLoading(false)
    }

    const SUGGESTED = [
        'What are the biggest risks in this contract?',
        'Summarize the payment terms',
        'What are my termination rights?',
        'Is the liability clause fair?',
    ]

    return (
        <div className="flex flex-col h-[500px]">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.length === 0 && (
                    <div className="text-center py-8">
                        <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mx-auto mb-3">
                            <Scale className="w-6 h-6 text-blue-400" />
                        </div>
                        <p className="text-white font-semibold mb-1">Ask anything about this contract</p>
                        <p className="text-slate-400 text-sm mb-5">AI-powered answers with attorney-level precision</p>
                        <div className="flex flex-col gap-2">
                            {SUGGESTED.map((q) => (
                                <button
                                    key={q}
                                    onClick={() => { setInput(q); }}
                                    className="text-sm text-slate-300 hover:text-white bg-navy-700/50 hover:bg-navy-700 border border-navy-600 rounded-xl px-4 py-2.5 text-left transition-all"
                                >
                                    {q}
                                </button>
                            ))}
                        </div>
                    </div>
                )}
                {messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        {msg.role === 'assistant' && (
                            <div className="w-7 h-7 rounded-lg bg-blue-500/20 border border-blue-500/30 flex items-center justify-center flex-shrink-0 mt-1 mr-2">
                                <Scale className="w-3.5 h-3.5 text-blue-400" />
                            </div>
                        )}
                        <div
                            className={cn(
                                'max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed',
                                msg.role === 'user'
                                    ? 'bg-blue-600 text-white rounded-br-none'
                                    : 'bg-navy-700 text-slate-200 border border-navy-600 rounded-bl-none prose-dark'
                            )}
                        >
                            {msg.role === 'assistant' ? (
                                <ReactMarkdown className="prose-dark">{msg.content}</ReactMarkdown>
                            ) : (
                                msg.content
                            )}
                        </div>
                    </div>
                ))}
                {loading && (
                    <div className="flex justify-start">
                        <div className="w-7 h-7 rounded-lg bg-blue-500/20 border border-blue-500/30 flex items-center justify-center mr-2 mt-1">
                            <Scale className="w-3.5 h-3.5 text-blue-400" />
                        </div>
                        <div className="bg-navy-700 border border-navy-600 rounded-2xl rounded-bl-none px-4 py-3">
                            <div className="loading-dots flex gap-1">
                                <span /><span /><span />
                            </div>
                        </div>
                    </div>
                )}
                <div ref={bottomRef} />
            </div>
            {/* Input */}
            <div className="border-t border-navy-700/50 p-4">
                <div className="flex gap-2">
                    <input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && send()}
                        placeholder="Ask about this contract..."
                        className="input-field text-sm"
                    />
                    <button
                        onClick={send}
                        disabled={!input.trim() || loading}
                        className="btn-primary !px-4 disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0"
                    >
                        <Send className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    )
}

// ── Main Page ──────────────────────────────────────

const TABS = ['Summary', 'Risks', 'Clauses', 'Obligations', 'Dates', 'Chat']

export default function ContractDetailPage() {
    const params = useParams()
    const router = useRouter()
    const [contract, setContract] = useState<Contract | null>(null)
    const [tab, setTab] = useState('Summary')

    useEffect(() => {
        const all = loadFromStorage<Contract[]>('contractiq_contracts', [])
        const found = all.find((c) => c.id === params.id)
        if (!found) { router.push('/dashboard'); return }
        setContract({
            ...found,
            created_at: new Date(found.created_at),
            updated_at: new Date(found.updated_at),
            chat_history: (found.chat_history || []).map((m) => ({ ...m, timestamp: new Date(m.timestamp) })),
        })
    }, [params.id, router])

    const updateChatHistory = (msgs: ChatMessage[]) => {
        if (!contract) return
        const updated = { ...contract, chat_history: msgs }
        setContract(updated)
        const all = loadFromStorage<Contract[]>('contractiq_contracts', [])
        saveToStorage('contractiq_contracts', all.map((c) => c.id === contract.id ? { ...c, chat_history: msgs } : c))
    }

    const handleRetry = async () => {
        if (!contract) return
        
        const updatedToAnalyzing = { ...contract, status: 'analyzing' as const }
        setContract(updatedToAnalyzing)
        const all = loadFromStorage<Contract[]>('contractiq_contracts', [])
        saveToStorage('contractiq_contracts', all.map((c) => c.id === contract.id ? updatedToAnalyzing : c))
        
        try {
            const res = await fetch('/api/analyze', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text: contract.raw_text, file_name: contract.file_name }),
            })
            const data = await res.json()
            if (data.error) throw new Error(data.error)

            const done = { ...contract, analysis: data.analysis, status: 'analyzed' as const, updated_at: new Date() }
            setContract(done)
            const updatedAll = loadFromStorage<Contract[]>('contractiq_contracts', [])
            saveToStorage('contractiq_contracts', updatedAll.map((c) => c.id === contract.id ? done : c))
        } catch (err) {
            const errored = { ...contract, status: 'error' as const }
            setContract(errored)
            const updatedAll = loadFromStorage<Contract[]>('contractiq_contracts', [])
            saveToStorage('contractiq_contracts', updatedAll.map((c) => c.id === contract.id ? errored : c))
        }
    }

    if (!contract) return (
        <div className="flex items-center justify-center h-full">
            <Loader2 className="w-8 h-8 text-slate-500 animate-spin" />
        </div>
    )

    const a = contract.analysis

    return (
        <div className="h-full overflow-auto">
            {/* Header */}
            <div className="border-b border-navy-700/50 bg-navy-800/30 px-8 py-5">
                <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                        <button onClick={() => router.push('/dashboard')} className="mt-1 text-slate-400 hover:text-white transition-colors">
                            <ArrowLeft className="w-5 h-5" />
                        </button>
                        <div>
                            <h1 className="font-display text-2xl font-bold text-white">{contract.name}</h1>
                            <div className="flex items-center gap-3 mt-1.5 flex-wrap">
                                <span className="text-slate-400 text-sm">{a?.contract_type || contract.file_name}</span>
                                {a && <span className="text-slate-600">·</span>}
                                {a && <span className="text-slate-400 text-sm">{a.governing_law}</span>}
                                <span className="text-slate-600">·</span>
                                <span className="text-slate-500 text-xs">Uploaded {formatDate(contract.created_at)}</span>
                            </div>
                        </div>
                    </div>
                    {a && <RiskMeter score={a.risk_score} />}
                </div>

                {/* Tabs */}
                <div className="flex gap-1 mt-5 overflow-x-auto">
                    {TABS.map((t) => (
                        <button key={t} onClick={() => setTab(t)} className={`tab-button ${tab === t ? 'active' : ''} whitespace-nowrap`}>
                            {t}
                            {t === 'Chat' && contract.chat_history.length > 0 && (
                                <span className="ml-1.5 bg-blue-500/20 text-blue-400 text-xs px-1.5 py-0.5 rounded-full">
                                    {contract.chat_history.length}
                                </span>
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* Content */}
            {contract.status === 'analyzing' && (
                <div className="flex flex-col items-center justify-center py-24 gap-4">
                    <Loader2 className="w-12 h-12 text-blue-400 animate-spin" />
                    <p className="text-white font-semibold text-lg">Analyzing your contract...</p>
                    <p className="text-slate-400 text-sm">Gemini AI is reviewing every clause. This takes about 20 seconds.</p>
                </div>
            )}

            {contract.status === 'error' && (
                <div className="flex flex-col items-center justify-center py-24 gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                        <AlertTriangle className="w-7 h-7 text-red-400" />
                    </div>
                    <p className="text-white font-semibold">Analysis failed</p>
                    <p className="text-slate-400 text-sm text-center max-w-md">Check your GEMINI_API_KEY in .env.local and try again.</p>
                    <button onClick={handleRetry} className="btn-secondary mt-2 flex items-center gap-2">
                        <RefreshCw className="w-4 h-4" /> Retry Analysis
                    </button>
                </div>
            )}

            {contract.status === 'analyzed' && a && (
                <div className="p-8">
                    {/* ── Summary ── */}
                    {tab === 'Summary' && (
                        <div className="space-y-6 animate-fade-in">
                            {/* Summary card */}
                            <div className="surface-card p-6">
                                <h2 className="text-white font-semibold mb-3 flex items-center gap-2">
                                    <FileText className="w-4 h-4 text-blue-400" /> Executive Summary
                                </h2>
                                <p className="text-slate-300 leading-relaxed">{a.summary}</p>
                            </div>

                            <div className="grid md:grid-cols-2 gap-4">
                                {/* Parties */}
                                <div className="surface-card p-5">
                                    <h3 className="text-slate-300 font-semibold text-sm mb-4 flex items-center gap-2">
                                        <Users className="w-4 h-4 text-blue-400" /> Parties
                                    </h3>
                                    <div className="space-y-3">
                                        {a.parties.map((p, i) => (
                                            <div key={i} className="flex items-center justify-between">
                                                <span className="text-white text-sm font-medium">{p.name}</span>
                                                <span className="text-xs text-slate-400 bg-navy-700 px-2 py-1 rounded-lg">{p.role}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Key dates */}
                                <div className="surface-card p-5">
                                    <h3 className="text-slate-300 font-semibold text-sm mb-4 flex items-center gap-2">
                                        <Calendar className="w-4 h-4 text-amber-400" /> Key Dates
                                    </h3>
                                    <div className="space-y-3">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-slate-400">Effective</span>
                                            <span className="text-white">{a.effective_date}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-slate-400">Expiration</span>
                                            <span className="text-white">{a.expiration_date}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-slate-400">Governing Law</span>
                                            <span className="text-white">{a.governing_law}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Financial terms */}
                            <div className="surface-card p-5">
                                <h3 className="text-slate-300 font-semibold text-sm mb-4 flex items-center gap-2">
                                    <DollarSign className="w-4 h-4 text-emerald-400" /> Financial Terms
                                </h3>
                                <div className="grid sm:grid-cols-3 gap-4">
                                    {[
                                        { label: 'Total Value', value: a.financial_terms.total_value },
                                        { label: 'Payment Terms', value: a.financial_terms.payment_terms },
                                        { label: 'Penalties', value: a.financial_terms.penalties },
                                    ].map((item) => (
                                        <div key={item.label} className="bg-navy-800/50 rounded-xl p-3 border border-navy-700/50">
                                            <p className="text-slate-500 text-xs mb-1">{item.label}</p>
                                            <p className="text-slate-200 text-sm font-medium">{item.value || 'N/A'}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Red flags & Recommendations */}
                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="surface-card p-5">
                                    <h3 className="text-slate-300 font-semibold text-sm mb-4 flex items-center gap-2">
                                        <Flag className="w-4 h-4 text-red-400" /> Red Flags
                                    </h3>
                                    {a.red_flags.length === 0 ? (
                                        <p className="text-slate-500 text-sm">No major red flags detected.</p>
                                    ) : (
                                        <ul className="space-y-2">
                                            {a.red_flags.map((f, i) => (
                                                <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                                                    <span className="text-red-400 mt-0.5 flex-shrink-0">⚠</span>
                                                    {f}
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                                <div className="surface-card p-5">
                                    <h3 className="text-slate-300 font-semibold text-sm mb-4 flex items-center gap-2">
                                        <Lightbulb className="w-4 h-4 text-amber-400" /> Recommendations
                                    </h3>
                                    {a.recommendations.length === 0 ? (
                                        <p className="text-slate-500 text-sm">No specific recommendations.</p>
                                    ) : (
                                        <ul className="space-y-2">
                                            {a.recommendations.map((r, i) => (
                                                <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                                                    <span className="text-amber-400 mt-0.5 flex-shrink-0">→</span>
                                                    {r}
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ── Risks ── */}
                    {tab === 'Risks' && (
                        <div className="space-y-4 animate-fade-in">
                            <div className="surface-card p-5">
                                <p className="text-slate-300 text-sm leading-relaxed">{a.risk_summary}</p>
                            </div>
                            {a.risks.map((r, i) => <RiskCard key={i} risk={r} contractText={contract.raw_text} />)}
                        </div>
                    )}

                    {/* ── Clauses ── */}
                    {tab === 'Clauses' && (
                        <div className="space-y-3 animate-fade-in">
                            {a.key_clauses.map((c, i) => <ClauseCard key={i} clause={c} />)}
                        </div>
                    )}

                    {/* ── Obligations ── */}
                    {tab === 'Obligations' && (
                        <div className="space-y-3 animate-fade-in">
                            {a.key_obligations.map((o, i) => (
                                <div key={i} className="surface-card p-4 flex items-start gap-4">
                                    <div className={`px-2.5 py-1 rounded-lg text-xs font-medium border flex-shrink-0 ${o.type === 'payment' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' :
                                        o.type === 'delivery' ? 'bg-blue-500/10 border-blue-500/20 text-blue-400' :
                                            o.type === 'compliance' ? 'bg-purple-500/10 border-purple-500/20 text-purple-400' :
                                                'bg-slate-500/10 border-slate-500/20 text-slate-400'
                                        }`}>{o.type}</div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-slate-200 text-sm">{o.obligation}</p>
                                        <div className="flex items-center gap-3 mt-1.5">
                                            <span className="text-slate-500 text-xs font-medium">{o.party}</span>
                                            {o.deadline && o.deadline !== 'Ongoing' && (
                                                <>
                                                    <span className="text-slate-700">·</span>
                                                    <span className="text-amber-400 text-xs flex items-center gap-1">
                                                        <Clock className="w-3 h-3" /> {o.deadline}
                                                    </span>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* ── Dates ── */}
                    {tab === 'Dates' && (
                        <div className="space-y-3 animate-fade-in">
                            {a.important_dates.map((d, i) => (
                                <div key={i} className="surface-card p-4 flex items-center gap-4">
                                    <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${d.importance === 'critical' ? 'bg-red-400' :
                                        d.importance === 'important' ? 'bg-amber-400' : 'bg-slate-500'
                                        }`} />
                                    <div className="flex-1">
                                        <p className="text-slate-200 text-sm font-medium">{d.event}</p>
                                        <p className={`text-xs mt-0.5 ${d.importance === 'critical' ? 'text-red-400' :
                                            d.importance === 'important' ? 'text-amber-400' : 'text-slate-500'
                                            }`}>{d.importance}</p>
                                    </div>
                                    <span className="text-slate-300 text-sm font-mono">{d.date}</span>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* ── Chat ── */}
                    {tab === 'Chat' && (
                        <div className="surface-card overflow-hidden animate-fade-in">
                            <ChatPanel contract={contract} onHistoryUpdate={updateChatHistory} />
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}