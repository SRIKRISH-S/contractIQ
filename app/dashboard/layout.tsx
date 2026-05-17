'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { ShieldCheck, LayoutDashboard, FileText, Settings, HelpCircle, LogOut, ChevronLeft } from 'lucide-react'
import { UpgradeModal, SettingsModal, HelpModal } from '@/components/ui/DashboardModals'

const NAV_ITEMS = [
    { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { href: '/dashboard/contracts', icon: FileText, label: 'All Contracts' },
]

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname()
    const [activeModal, setActiveModal] = useState<'settings' | 'help' | 'upgrade' | null>(null)

    return (
        <div className="flex h-screen bg-[#070D1F] overflow-hidden">
            {/* Sidebar */}
            <aside className="w-60 flex-shrink-0 bg-[#0D1629] border-r border-[#1E3054] flex flex-col">
                {/* Logo */}
                <div className="px-5 py-5 border-b border-[#1E3054]">
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="w-8 h-8 rounded-lg bg-amber-500 flex items-center justify-center">
                            <ShieldCheck className="w-5 h-5 text-[#070D1F]" />
                        </div>
                        <span className="font-display font-bold text-lg text-white">ContractIQ</span>
                    </Link>
                </div>

                {/* Nav */}
                <nav className="flex-1 px-3 py-4 space-y-1">
                    {NAV_ITEMS.map((item) => {
                        const active = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href))
                        return (
                            <Link key={item.href} href={item.href} className={`nav-item ${active ? 'active' : ''}`}>
                                <item.icon className="w-4 h-4" />
                                {item.label}
                            </Link>
                        )
                    })}
                </nav>

                {/* Bottom nav */}
                <div className="px-3 py-4 border-t border-[#1E3054] space-y-1">
                    <button onClick={() => setActiveModal('settings')} className="nav-item w-full justify-start text-left">
                        <Settings className="w-4 h-4" />
                        Settings
                    </button>
                    <button onClick={() => setActiveModal('help')} className="nav-item w-full justify-start text-left">
                        <HelpCircle className="w-4 h-4" />
                        Help
                    </button>
                    <Link href="/" className="nav-item text-slate-500">
                        <LogOut className="w-4 h-4" />
                        Back to Home
                    </Link>
                </div>

                {/* Upgrade nudge */}
                <div className="mx-3 mb-4 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20">
                    <p className="text-amber-400 text-xs font-semibold mb-1">Upgrade to Pro</p>
                    <p className="text-slate-400 text-xs">Unlimited contracts + AI chat</p>
                    <button 
                        onClick={() => setActiveModal('upgrade')} 
                        className="mt-2 w-full text-xs bg-amber-500 text-[#070D1F] font-semibold py-1.5 rounded-lg hover:bg-amber-400 transition-colors"
                    >
                        Upgrade Now
                    </button>
                </div>
            </aside>

            {/* Main content */}
            <main className="flex-1 overflow-auto">
                {children}
            </main>

            {/* Modals */}
            {activeModal === 'upgrade' && <UpgradeModal onClose={() => setActiveModal(null)} />}
            {activeModal === 'settings' && <SettingsModal onClose={() => setActiveModal(null)} />}
            {activeModal === 'help' && <HelpModal onClose={() => setActiveModal(null)} />}
        </div>
    )
}