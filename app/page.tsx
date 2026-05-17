'use client'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import {
    ShieldCheck, Zap, FileSearch, BarChart3, ArrowRight,
    CheckCircle2, ChevronRight, Star, Upload, Brain, ClipboardList, Loader2, X, FileText, Check
} from 'lucide-react'

const FEATURES = [
    {
        icon: Brain,
        title: 'AI Risk Analysis',
        desc: 'Gemini AI scores contract risk 1–10 and flags dangerous clauses instantly.',
        color: 'text-blue-400',
        bg: 'bg-blue-500/10 border-blue-500/20',
    },
    {
        icon: FileSearch,
        title: 'Clause Extraction',
        desc: 'Auto-extracts liability, termination, IP, payment, and confidentiality clauses.',
        color: 'text-amber-400',
        bg: 'bg-amber-500/10 border-amber-500/20',
    },
    {
        icon: ShieldCheck,
        title: 'Red Flag Detection',
        desc: 'Instantly surfaces unfair terms, hidden penalties, and one-sided obligations.',
        color: 'text-red-400',
        bg: 'bg-red-500/10 border-red-500/20',
    },
    {
        icon: BarChart3,
        title: 'Executive Dashboard',
        desc: 'Portfolio view of all contracts with risk scores, deadlines, and KPIs.',
        color: 'text-emerald-400',
        bg: 'bg-emerald-500/10 border-emerald-500/20',
    },
    {
        icon: Zap,
        title: 'Chat With Contract',
        desc: 'Ask any question in plain English. Get attorney-quality answers instantly.',
        color: 'text-purple-400',
        bg: 'bg-purple-500/10 border-purple-500/20',
    },
    {
        icon: ClipboardList,
        title: 'Obligation Tracker',
        desc: 'Never miss a deadline. All obligations extracted with dates and parties.',
        color: 'text-cyan-400',
        bg: 'bg-cyan-500/10 border-cyan-500/20',
    },
]

const STEPS = [
    { number: '01', title: 'Upload Contract', desc: 'Drag & drop your PDF or paste text. We support all contract formats.' },
    { number: '02', title: 'AI Analyzes', desc: 'Gemini AI reviews every clause in seconds — like having a lawyer on call.' },
    { number: '03', title: 'Get Insights', desc: 'Receive risk score, red flags, key clauses, and actionable recommendations.' },
]

const STATS = [
    { value: '2,400+', label: 'Contracts Analyzed' },
    { value: '94%', label: 'Risk Detection Rate' },
    { value: '< 30s', label: 'Analysis Time' },
    { value: '$0', label: 'Legal Fees Saved Per Review' },
]

export default function LandingPage() {
    const [scrolled, setScrolled] = useState(false)
    const [showSignIn, setShowSignIn] = useState(false)
    const [isAuthenticating, setIsAuthenticating] = useState(false)
    const router = useRouter()

    useEffect(() => {
        const handler = () => setScrolled(window.scrollY > 40)
        window.addEventListener('scroll', handler)
        return () => window.removeEventListener('scroll', handler)
    }, [])

    const handleSignIn = (e: React.FormEvent) => {
        e.preventDefault()
        setIsAuthenticating(true)
        setTimeout(() => {
            router.push('/dashboard')
        }, 1500)
    }

    return (
        <div className="min-h-screen bg-[#070D1F] text-slate-100 overflow-x-hidden">
            {/* ── NAV ── */}
            <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#070D1F]/95 backdrop-blur border-b border-navy-700/50' : ''}`}>
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-amber-500 flex items-center justify-center">
                            <ShieldCheck className="w-5 h-5 text-navy-950" />
                        </div>
                        <span className="font-display font-bold text-xl text-white">ContractIQ</span>
                    </div>
                    <div className="hidden md:flex items-center gap-8 text-sm text-slate-400">
                        <a href="#features" className="hover:text-white transition-colors">Features</a>
                        <a href="#how" className="hover:text-white transition-colors">How It Works</a>
                        <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
                    </div>
                    <div className="flex items-center gap-3">
                        <button onClick={() => setShowSignIn(true)} className="text-sm text-slate-400 hover:text-white transition-colors hidden md:block">Sign In</button>
                        <button onClick={() => setShowSignIn(true)} className="btn-amber text-sm !px-4 !py-2">
                            Start Free →
                        </button>
                    </div>
                </div>
            </nav>

            {/* ── HERO ── */}
            <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
                {/* Grid background */}
                <div className="absolute inset-0 bg-grid-pattern opacity-30" />
                {/* Glow orbs */}
                <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute top-1/2 left-1/4 w-[300px] h-[300px] bg-amber-500/8 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-navy-700/60 border border-navy-600/60 text-amber-400 text-xs font-medium mb-8 animate-fade-up">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        Powered by Google Gemini AI
                    </div>

                    {/* Headline */}
                    <h1 className="font-display text-5xl md:text-7xl font-bold text-white leading-[1.08] mb-6 animate-fade-up-delay-1">
                        Your contracts.
                        <br />
                        <span className="italic text-amber-400">Analyzed in seconds.</span>
                    </h1>

                    {/* Sub */}
                    <p className="text-slate-400 text-xl md:text-2xl font-light leading-relaxed max-w-3xl mx-auto mb-10 animate-fade-up-delay-2">
                        ContractIQ uses AI to extract risks, obligations, red flags, and key clauses from any contract — so your team never signs blind again.
                    </p>

                    {/* CTAs */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-up-delay-3">
                        <button onClick={() => setShowSignIn(true)} className="btn-amber text-base !px-8 !py-3.5 flex items-center gap-2 w-full sm:w-auto justify-center">
                            <Upload className="w-5 h-5" />
                            Analyze Your First Contract
                        </button>
                        <a href="#demo" className="btn-secondary text-base !px-8 !py-3.5 flex items-center gap-2 w-full sm:w-auto justify-center">
                            View Demo
                            <ArrowRight className="w-4 h-4" />
                        </a>
                    </div>

                    {/* Live Demo Visualization */}
                    <div id="demo" className="relative max-w-4xl mx-auto mb-20 animate-fade-up-delay-4">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-amber-500/20 to-purple-500/20 blur-3xl -z-10" />
                        <div className="glass-card p-2 border border-navy-500/50 rounded-2xl overflow-hidden shadow-2xl relative">
                            {/* Scanning beam animation */}
                            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-transparent via-amber-500/20 to-transparent animate-float pointer-events-none z-20" />
                            
                            <div className="bg-[#0a1122] rounded-xl flex flex-col md:flex-row overflow-hidden border border-navy-600/50">
                                {/* Document Side */}
                                <div className="flex-1 p-6 border-b md:border-b-0 md:border-r border-navy-600/50 relative overflow-hidden bg-[#0D1629]">
                                    <div className="flex items-center gap-3 mb-6 border-b border-navy-700 pb-4">
                                        <div className="w-8 h-8 rounded bg-navy-700 flex items-center justify-center">
                                            <FileText className="w-4 h-4 text-slate-400" />
                                        </div>
                                        <div className="flex-1 text-left">
                                            <div className="text-sm font-medium text-slate-200">Enterprise_SaaS_Agreement.pdf</div>
                                            <div className="text-xs text-slate-500">Processing clause 4.2 (Liability)</div>
                                        </div>
                                    </div>
                                    {/* Mock Document Text */}
                                    <div className="space-y-3 font-mono text-[10px] text-slate-500 leading-relaxed text-left h-48 overflow-hidden relative">
                                        <div className="w-3/4 h-2 bg-slate-700/50 rounded" />
                                        <div className="w-full h-2 bg-slate-700/50 rounded" />
                                        <div className="w-5/6 h-2 bg-slate-700/50 rounded" />
                                        <div className="py-2">
                                            <div className="bg-red-500/20 text-red-300 p-2 rounded border border-red-500/30">
                                                4.2 Limitation of Liability. IN NO EVENT SHALL VENDOR&apos;S AGGREGATE LIABILITY ARISING OUT OF OR RELATED TO THIS AGREEMENT EXCEED THE TOTAL AMOUNT PAID BY CUSTOMER HEREUNDER IN THE 12 MONTHS PRECEDING THE CLAIM.
                                            </div>
                                        </div>
                                        <div className="w-full h-2 bg-slate-700/50 rounded" />
                                        <div className="w-4/5 h-2 bg-slate-700/50 rounded" />
                                        <div className="w-full h-2 bg-slate-700/50 rounded" />
                                    </div>
                                </div>
                                
                                {/* AI Insights Side */}
                                <div className="w-full md:w-80 bg-[#070D1F] p-6 text-left flex flex-col justify-center">
                                    <div className="flex items-center gap-2 mb-4">
                                        <Brain className="w-5 h-5 text-amber-500" />
                                        <span className="font-semibold text-white">AI Analysis</span>
                                    </div>
                                    
                                    <div className="space-y-4">
                                        <div className="bg-navy-800/80 p-3 rounded-lg border border-navy-600">
                                            <div className="flex items-center justify-between mb-1">
                                                <span className="text-xs text-slate-400 font-medium">Risk Score</span>
                                                <span className="text-xs font-bold text-red-400">8/10</span>
                                            </div>
                                            <div className="w-full h-1.5 bg-navy-900 rounded-full overflow-hidden">
                                                <div className="w-[80%] h-full bg-red-500 rounded-full" />
                                            </div>
                                        </div>
                                        
                                        <div className="bg-red-500/10 p-3 rounded-lg border border-red-500/20">
                                            <div className="flex items-start gap-2">
                                                <ShieldCheck className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                                                <div>
                                                    <div className="text-xs font-semibold text-red-200 mb-0.5">Critical Liability Cap</div>
                                                    <div className="text-[10px] text-red-300/80 leading-tight">Vendor liability is capped at 12 months fees. Standard enterprise requirement is 24 months or uncapped for data breach.</div>
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div className="flex gap-2">
                                            <div className="h-2 flex-1 bg-emerald-500/20 rounded animate-pulse" />
                                            <div className="h-2 flex-1 bg-amber-500/20 rounded animate-pulse delay-75" />
                                            <div className="h-2 flex-1 bg-blue-500/20 rounded animate-pulse delay-150" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Stats row */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto animate-fade-up" style={{ animationDelay: '0.6s' }}>
                        {STATS.map((s) => (
                            <div key={s.label} className="text-center">
                                <div className="text-2xl font-bold text-white font-display">{s.value}</div>
                                <div className="text-xs text-slate-500 mt-1">{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Scroll indicator */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600 text-xs animate-bounce">
                    <div className="w-px h-8 bg-gradient-to-b from-transparent to-slate-600" />
                    Scroll
                </div>
            </section>

            {/* ── FEATURES ── */}
            <section id="features" className="py-24 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="section-title mb-4">Everything your legal team needs</h2>
                        <p className="section-subtitle max-w-2xl mx-auto">
                            From NDA to enterprise SaaS agreements — ContractIQ handles every contract type with the precision of a senior attorney.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {FEATURES.map((f, i) => (
                            <div
                                key={f.title}
                                className={`surface-card p-6 hover:border-navy-500/60 transition-all duration-300 animate-fade-up`}
                                style={{ animationDelay: `${i * 0.07}s` }}
                            >
                                <div className={`w-11 h-11 rounded-xl border flex items-center justify-center mb-4 ${f.bg}`}>
                                    <f.icon className={`w-5 h-5 ${f.color}`} />
                                </div>
                                <h3 className="font-semibold text-white mb-2">{f.title}</h3>
                                <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── HOW IT WORKS ── */}
            <section id="how" className="py-24 px-6 bg-navy-800/30">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="section-title mb-4">From upload to insights in 30 seconds</h2>
                        <p className="section-subtitle">No training required. No legal expertise needed. Just results.</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        {STEPS.map((step, i) => (
                            <div key={step.number} className="relative text-center">
                                {i < STEPS.length - 1 && (
                                    <div className="hidden md:block absolute top-8 left-[calc(50%+40px)] right-0 h-px bg-gradient-to-r from-navy-600 to-transparent" />
                                )}
                                <div className="w-16 h-16 rounded-2xl bg-navy-700 border border-navy-600 flex items-center justify-center mx-auto mb-5">
                                    <span className="font-display text-xl font-bold text-amber-400">{step.number}</span>
                                </div>
                                <h3 className="font-semibold text-white text-lg mb-2">{step.title}</h3>
                                <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── PRICING ── */}
            <section id="pricing" className="py-24 px-6">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="section-title mb-4">Simple, transparent pricing</h2>
                        <p className="section-subtitle">Start free. Scale as you grow.</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            {
                                name: 'Starter', price: 'Free', per: 'forever',
                                features: ['5 contracts/month', 'Risk scoring', 'Clause extraction', 'PDF & text upload'],
                                cta: 'Get Started', highlight: false,
                            },
                            {
                                name: 'Professional', price: '$49', per: '/month',
                                features: ['Unlimited contracts', 'AI chat per contract', 'Red flag alerts', 'Priority support', 'Export reports'],
                                cta: 'Start Free Trial', highlight: true,
                            },
                            {
                                name: 'Enterprise', price: 'Custom', per: 'pricing',
                                features: ['Everything in Pro', 'SSO / SAML', 'Custom AI models', 'Audit logs', 'Dedicated CSM'],
                                cta: 'Contact Sales', highlight: false,
                            },
                        ].map((plan) => (
                            <div
                                key={plan.name}
                                className={`surface-card p-8 relative ${plan.highlight ? 'border-amber-500/40 ring-1 ring-amber-500/20' : ''}`}
                            >
                                {plan.highlight && (
                                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-500 text-navy-950 text-xs font-bold px-3 py-1 rounded-full">
                                        MOST POPULAR
                                    </div>
                                )}
                                <div className="mb-6">
                                    <p className="text-slate-400 text-sm font-medium mb-2">{plan.name}</p>
                                    <div className="flex items-baseline gap-1">
                                        <span className="font-display text-4xl font-bold text-white">{plan.price}</span>
                                        <span className="text-slate-500 text-sm">{plan.per}</span>
                                    </div>
                                </div>
                                <ul className="space-y-3 mb-8">
                                    {plan.features.map((f) => (
                                        <li key={f} className="flex items-center gap-2.5 text-slate-300 text-sm">
                                            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                                            {f}
                                        </li>
                                    ))}
                                </ul>
                                <Link
                                    href="/dashboard"
                                    className={`block text-center py-2.5 rounded-lg font-medium text-sm transition-all ${plan.highlight ? 'btn-amber !px-0 !py-2.5 w-full block text-center' : 'btn-secondary w-full text-center'
                                        }`}
                                >
                                    {plan.cta}
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CTA BANNER ── */}
            <section className="py-20 px-6">
                <div className="max-w-4xl mx-auto">
                    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-navy-700 to-navy-800 border border-navy-600 p-12 text-center">
                        <div className="absolute inset-0 bg-glow-amber opacity-40" />
                        <div className="relative z-10">
                            <h2 className="font-display text-4xl font-bold text-white mb-4">
                                Stop signing contracts blind.
                            </h2>
                            <p className="text-slate-300 text-lg mb-8 max-w-xl mx-auto">
                                Join companies saving thousands in legal fees with AI-powered contract intelligence.
                            </p>
                            <Link href="/dashboard" className="btn-amber text-base !px-10 !py-4 inline-flex items-center gap-2">
                                Analyze Your First Contract Free
                                <ChevronRight className="w-5 h-5" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── FOOTER ── */}
            <footer className="border-t border-navy-700/50 py-12 px-6">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-amber-500 flex items-center justify-center">
                            <ShieldCheck className="w-4 h-4 text-navy-950" />
                        </div>
                        <span className="font-display font-bold text-lg text-white">ContractIQ</span>
                    </div>
                    <p className="text-slate-500 text-sm">© 2024 ContractIQ. AI-powered contract intelligence.</p>
                    <div className="flex gap-6 text-sm text-slate-500">
                        <a href="#" className="hover:text-slate-300 transition-colors">Privacy</a>
                        <a href="#" className="hover:text-slate-300 transition-colors">Terms</a>
                        <a href="#" className="hover:text-slate-300 transition-colors">Contact</a>
                    </div>
                </div>
            </footer>

            {/* ── SIGN IN MODAL (DEMO) ── */}
            {showSignIn && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-navy-950/80 backdrop-blur-sm" onClick={() => !isAuthenticating && setShowSignIn(false)} />
                    <div className="relative w-full max-w-md bg-surface border border-navy-600 rounded-2xl p-8 shadow-2xl animate-fade-up">
                        <button 
                            onClick={() => setShowSignIn(false)} 
                            className="absolute top-4 right-4 text-slate-500 hover:text-white transition-colors"
                            disabled={isAuthenticating}
                        >
                            <X className="w-5 h-5" />
                        </button>
                        
                        <div className="text-center mb-8">
                            <div className="w-12 h-12 rounded-xl bg-amber-500 flex items-center justify-center mx-auto mb-4">
                                <ShieldCheck className="w-6 h-6 text-navy-950" />
                            </div>
                            <h2 className="font-display text-2xl font-bold text-white mb-2">Welcome Back</h2>
                            <p className="text-slate-400 text-sm">Sign in to ContractIQ to continue.</p>
                        </div>

                        {isAuthenticating ? (
                            <div className="py-8 text-center flex flex-col items-center">
                                <Loader2 className="w-10 h-10 text-amber-500 animate-spin mb-4" />
                                <p className="text-white font-medium">Authenticating...</p>
                                <p className="text-slate-400 text-sm mt-2">Securing your connection</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSignIn} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Email Address</label>
                                    <input 
                                        type="email" 
                                        defaultValue="demo@company.com"
                                        className="input-field"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Password</label>
                                    <input 
                                        type="password" 
                                        defaultValue="••••••••"
                                        className="input-field"
                                        required
                                    />
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                    <label className="flex items-center gap-2 text-slate-300 cursor-pointer">
                                        <input type="checkbox" className="rounded border-navy-600 bg-navy-800 text-amber-500 focus:ring-amber-500/30" defaultChecked />
                                        Remember me
                                    </label>
                                    <a href="#" className="text-amber-400 hover:text-amber-300 transition-colors">Forgot password?</a>
                                </div>
                                <button type="submit" className="btn-amber w-full mt-2 !py-3">
                                    Sign In
                                </button>
                                
                                <div className="mt-6 text-center text-sm text-slate-500">
                                    Don&apos;t have an account? <a href="#" className="text-amber-400 hover:text-amber-300">Start for free</a>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}