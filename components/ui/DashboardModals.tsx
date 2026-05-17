'use client'
import { useState, useRef, useEffect } from 'react'
import { X, Sparkles, CheckCircle2, Bot, Send, Loader2, Key, Moon, Bell, ShieldCheck, Zap } from 'lucide-react'

export function UpgradeModal({ onClose }: { onClose: () => void }) {
    const [isUpgrading, setIsUpgrading] = useState(false)
    const [upgraded, setUpgraded] = useState(false)

    const handleUpgrade = () => {
        setIsUpgrading(true)
        setTimeout(() => {
            setIsUpgrading(false)
            setUpgraded(true)
            setTimeout(onClose, 2000)
        }, 1500)
    }

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-navy-950/80 backdrop-blur-sm" onClick={() => !isUpgrading && onClose()} />
            <div className="relative w-full max-w-lg bg-[#0D1629] border border-amber-500/30 rounded-2xl overflow-hidden shadow-[0_0_50px_-12px_rgba(245,158,11,0.2)] animate-fade-up">
                <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-amber-500 to-transparent" />
                <button onClick={onClose} disabled={isUpgrading} className="absolute top-4 right-4 text-slate-500 hover:text-white transition-colors z-10">
                    <X className="w-5 h-5" />
                </button>
                
                {upgraded ? (
                    <div className="p-12 text-center flex flex-col items-center">
                        <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mb-4 border border-emerald-500/30">
                            <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                        </div>
                        <h2 className="text-2xl font-bold text-white mb-2 font-display">Upgrade Successful!</h2>
                        <p className="text-slate-400">Welcome to ContractIQ Pro. All features unlocked.</p>
                    </div>
                ) : (
                    <div className="p-8">
                        <div className="text-center mb-8">
                            <div className="inline-flex items-center justify-center p-3 bg-amber-500/10 rounded-2xl border border-amber-500/20 mb-4">
                                <Sparkles className="w-8 h-8 text-amber-500" />
                            </div>
                            <h2 className="text-3xl font-bold text-white mb-3 font-display">Upgrade to Pro</h2>
                            <p className="text-slate-400 text-sm max-w-sm mx-auto">Get unlimited contract analysis, advanced AI chat, and enterprise-grade security.</p>
                        </div>

                        <div className="space-y-4 mb-8">
                            {[
                                'Unlimited Contract Uploads & Processing',
                                'Priority Gemini AI Model Access',
                                'Interactive Clause Editing',
                                'Export to PDF/Word with Annotations'
                            ].map((feature, i) => (
                                <div key={i} className="flex items-center gap-3 text-slate-200 text-sm bg-navy-800/50 p-3 rounded-lg border border-navy-700/50">
                                    <CheckCircle2 className="w-5 h-5 text-amber-500 flex-shrink-0" />
                                    {feature}
                                </div>
                            ))}
                        </div>

                        <button 
                            onClick={handleUpgrade}
                            disabled={isUpgrading}
                            className="btn-amber w-full !py-3.5 text-base flex items-center justify-center gap-2 relative overflow-hidden group"
                        >
                            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                            {isUpgrading ? (
                                <><Loader2 className="w-5 h-5 animate-spin" /> Processing...</>
                            ) : (
                                <><Zap className="w-5 h-5" /> Upgrade Now - $49/mo</>
                            )}
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
}

export function SettingsModal({ onClose }: { onClose: () => void }) {
    const [activeTab, setActiveTab] = useState('general')
    
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-navy-950/80 backdrop-blur-sm" onClick={onClose} />
            <div className="relative w-full max-w-2xl h-[600px] bg-surface border border-navy-600 rounded-2xl shadow-2xl animate-fade-up flex overflow-hidden">
                {/* Sidebar */}
                <div className="w-48 bg-navy-800/50 border-r border-navy-700 p-4 flex flex-col gap-2">
                    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 px-2">Settings</h3>
                    <button onClick={() => setActiveTab('general')} className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'general' ? 'bg-navy-700 text-white' : 'text-slate-400 hover:text-white hover:bg-navy-700/50'}`}>
                        <Moon className="w-4 h-4" /> General
                    </button>
                    <button onClick={() => setActiveTab('notifications')} className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'notifications' ? 'bg-navy-700 text-white' : 'text-slate-400 hover:text-white hover:bg-navy-700/50'}`}>
                        <Bell className="w-4 h-4" /> Notifications
                    </button>
                    <button onClick={() => setActiveTab('api')} className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'api' ? 'bg-navy-700 text-white' : 'text-slate-400 hover:text-white hover:bg-navy-700/50'}`}>
                        <Key className="w-4 h-4" /> API Keys
                    </button>
                </div>
                
                {/* Content */}
                <div className="flex-1 p-8 overflow-y-auto">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-bold text-white font-display capitalize">{activeTab} Settings</h2>
                        <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {activeTab === 'general' && (
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">Display Name</label>
                                <input type="text" defaultValue="Demo User" className="input-field" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
                                <input type="email" defaultValue="demo@contractiq.com" className="input-field" disabled />
                                <p className="text-xs text-slate-500 mt-1">Contact support to change email.</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">Theme</label>
                                <select className="input-field appearance-none">
                                    <option>System Default</option>
                                    <option>Dark Mode</option>
                                    <option>Light Mode</option>
                                </select>
                            </div>
                        </div>
                    )}

                    {activeTab === 'notifications' && (
                        <div className="space-y-4">
                            {[
                                { title: 'Contract Analysis Complete', desc: 'Get notified when an upload finishes processing.' },
                                { title: 'High Risk Alert', desc: 'Email me immediately if a critical risk is found.' },
                                { title: 'Weekly Digest', desc: 'Summary of contracts processed and risks identified.' }
                            ].map((n, i) => (
                                <div key={i} className="flex items-start justify-between p-4 bg-navy-800/30 rounded-lg border border-navy-700">
                                    <div>
                                        <p className="font-medium text-slate-200 text-sm">{n.title}</p>
                                        <p className="text-xs text-slate-500 mt-1">{n.desc}</p>
                                    </div>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input type="checkbox" className="sr-only peer" defaultChecked={i < 2} />
                                        <div className="w-9 h-5 bg-navy-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-amber-500"></div>
                                    </label>
                                </div>
                            ))}
                        </div>
                    )}

                    {activeTab === 'api' && (
                        <div className="space-y-6">
                            <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg text-sm text-blue-300">
                                Use these keys to authenticate API requests. Keep them secret.
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">Secret Key</label>
                                <div className="flex gap-2">
                                    <input type="password" value="sk_test_1234567890abcdef" className="input-field font-mono text-sm" readOnly />
                                    <button className="btn-secondary whitespace-nowrap">Copy</button>
                                </div>
                            </div>
                            <button className="btn-secondary text-red-400 border-red-500/30 hover:bg-red-500/10">Revoke Key</button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export function HelpModal({ onClose }: { onClose: () => void }) {
    const [query, setQuery] = useState('')
    const [messages, setMessages] = useState<{ role: 'user' | 'assistant', content: string }[]>([
        { role: 'assistant', content: 'Hi! I am ContractIQ Support AI. How can I help you today?' }
    ])
    const [isLoading, setIsLoading] = useState(false)
    const scrollRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight
        }
    }, [messages])

    const handleSend = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!query.trim() || isLoading) return
        
        const text = query.trim()
        setQuery('')
        setMessages(prev => [...prev, { role: 'user', content: text }])
        setIsLoading(true)

        try {
            const res = await fetch('/api/help-chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: text })
            })
            const data = await res.json()
            setMessages(prev => [...prev, { role: 'assistant', content: data.reply || 'I am sorry, I am unable to process that right now.' }])
        } catch (e) {
            setMessages(prev => [...prev, { role: 'assistant', content: 'Connection error. Please try again later.' }])
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="fixed inset-0 z-[100] flex justify-end">
            <div className="absolute inset-0 bg-navy-950/60 backdrop-blur-sm" onClick={onClose} />
            <div className="relative w-full max-w-md bg-surface border-l border-navy-600 shadow-2xl flex flex-col animate-fade-in">
                <div className="flex items-center justify-between p-4 border-b border-navy-700">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                            <Bot className="w-5 h-5 text-blue-400" />
                        </div>
                        <div>
                            <h2 className="font-semibold text-white text-sm">ContractIQ Support</h2>
                            <p className="text-xs text-emerald-400 flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Online
                            </p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-navy-800 transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
                    {messages.map((m, i) => (
                        <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${m.role === 'user' ? 'bg-amber-500 text-navy-950 font-medium rounded-tr-sm' : 'bg-navy-800 border border-navy-700 text-slate-200 rounded-tl-sm'}`}>
                                {m.content}
                            </div>
                        </div>
                    ))}
                    {isLoading && (
                        <div className="flex justify-start">
                            <div className="bg-navy-800 border border-navy-700 rounded-2xl rounded-tl-sm px-4 py-3 flex gap-1">
                                <div className="w-2 h-2 rounded-full bg-slate-500 animate-bounce"></div>
                                <div className="w-2 h-2 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                                <div className="w-2 h-2 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                            </div>
                        </div>
                    )}
                </div>

                <div className="p-4 border-t border-navy-700 bg-navy-900">
                    <form onSubmit={handleSend} className="relative">
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Ask me anything..."
                            className="w-full bg-navy-800 border border-navy-600 rounded-xl pl-4 pr-12 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500/50"
                        />
                        <button 
                            type="submit" 
                            disabled={!query.trim() || isLoading}
                            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-amber-500 text-navy-950 rounded-lg hover:bg-amber-400 disabled:opacity-50 disabled:hover:bg-amber-500 transition-colors"
                        >
                            <Send className="w-4 h-4" />
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}
