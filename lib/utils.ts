import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { RiskLevel } from './types'

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

export function getRiskColor(score: number): string {
    if (score >= 8) return 'text-red-400'
    if (score >= 6) return 'text-orange-400'
    if (score >= 4) return 'text-amber-400'
    return 'text-emerald-400'
}

export function getRiskBgColor(score: number): string {
    if (score >= 8) return 'bg-red-500/10 border-red-500/30'
    if (score >= 6) return 'bg-orange-500/10 border-orange-500/30'
    if (score >= 4) return 'bg-amber-500/10 border-amber-500/30'
    return 'bg-emerald-500/10 border-emerald-500/30'
}

export function getRiskLabel(score: number): string {
    if (score >= 8) return 'Critical'
    if (score >= 6) return 'High'
    if (score >= 4) return 'Medium'
    return 'Low'
}

export function getSeverityColor(severity: RiskLevel): string {
    switch (severity) {
        case 'critical': return 'text-red-400 bg-red-500/10 border-red-500/30'
        case 'high': return 'text-orange-400 bg-orange-500/10 border-orange-500/30'
        case 'medium': return 'text-amber-400 bg-amber-500/10 border-amber-500/30'
        case 'low': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30'
    }
}

export function getClauseTypeColor(type: string): string {
    const map: Record<string, string> = {
        liability: 'text-red-400 bg-red-500/10 border-red-500/20',
        termination: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
        ip: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
        payment: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
        confidentiality: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
        dispute: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20',
        indemnification: 'text-pink-400 bg-pink-500/10 border-pink-500/20',
        warranty: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
        other: 'text-slate-400 bg-slate-500/10 border-slate-500/20',
    }
    return map[type] || map.other
}

export function formatDate(date: Date | string): string {
    if (!date) return 'N/A'
    const d = typeof date === 'string' ? new Date(date) : date
    if (isNaN(d.getTime())) return String(date)
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export function formatFileSize(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export function truncateText(text: string, maxLength: number): string {
    if (text.length <= maxLength) return text
    return text.slice(0, maxLength) + '...'
}

export function generateId(): string {
    return Math.random().toString(36).substr(2, 9) + Date.now().toString(36)
}

export function saveToStorage<T>(key: string, value: T): void {
    try { localStorage.setItem(key, JSON.stringify(value)) } catch { }
}

export function loadFromStorage<T>(key: string, defaultValue: T): T {
    try {
        const item = localStorage.getItem(key)
        if (!item) return defaultValue
        return JSON.parse(item) as T
    } catch { return defaultValue }
}

export function removeFromStorage(key: string): void {
    try { localStorage.removeItem(key) } catch { }
}

// ── Sample contract for demo mode ───────────────────────────────────────────
export const SAMPLE_CONTRACT_TEXT = `SERVICE AGREEMENT

This Service Agreement ("Agreement") is entered into as of January 1, 2024 ("Effective Date"), by and between:

TechCorp Solutions Inc., a Delaware corporation with its principal place of business at 123 Innovation Drive, San Francisco, CA 94105 ("Service Provider")

and

Global Enterprises LLC, a New York limited liability company with its principal place of business at 456 Business Avenue, New York, NY 10001 ("Client").

1. SERVICES
Service Provider agrees to provide software development and consulting services as described in Exhibit A attached hereto ("Services"). Service Provider shall have sole discretion in determining the manner and means of providing the Services.

2. COMPENSATION
Client shall pay Service Provider a monthly retainer of $50,000 USD, due on the first of each month. Late payments shall accrue interest at 18% per annum. Client shall also reimburse all expenses without cap or pre-approval requirement.

3. TERM AND TERMINATION
This Agreement shall commence on the Effective Date and continue for a period of 24 months. Either party may terminate this Agreement with 30 days written notice. Upon termination for any reason, Client shall pay all fees due through the end of the current month PLUS a termination penalty equal to 3 months of the monthly retainer ($150,000).

4. INTELLECTUAL PROPERTY
All work product, inventions, discoveries, and improvements created by Service Provider under this Agreement shall remain the exclusive property of Service Provider. Client receives only a limited, non-exclusive, non-transferable license to use deliverables for internal business purposes only. Service Provider retains all rights to use work product in other client engagements.

5. LIMITATION OF LIABILITY
IN NO EVENT SHALL SERVICE PROVIDER BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES. SERVICE PROVIDER'S TOTAL CUMULATIVE LIABILITY SHALL NOT EXCEED $5,000 USD under any circumstances, regardless of the nature or basis of the claim.

6. INDEMNIFICATION
Client shall indemnify, defend, and hold harmless Service Provider and its officers, directors, employees, and agents from any and all claims, damages, losses, costs, and expenses (including reasonable attorneys' fees) arising out of or related to: (a) Client's use of the Services; (b) any breach of this Agreement by Client; or (c) any third-party claims related to Client's business.

7. CONFIDENTIALITY
Client agrees to maintain strict confidentiality regarding Service Provider's proprietary methods, pricing, and processes. However, Service Provider may freely share information about the engagement, including deliverables and outcomes, in marketing materials, case studies, and portfolio presentations without requiring Client's prior consent.

8. GOVERNING LAW AND DISPUTE RESOLUTION
This Agreement shall be governed by the laws of the State of Delaware. Any disputes shall be resolved through binding arbitration administered by AAA, conducted in San Francisco, California. All arbitration costs and filing fees shall be borne solely by Client, regardless of outcome.

9. MODIFICATION AND ENTIRE AGREEMENT
This Agreement constitutes the entire agreement between the parties. Service Provider reserves the right to modify these terms with 7 days written notice to Client. Continued use of Services constitutes Client's acceptance of modified terms.

IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first written above.

TECHCORP SOLUTIONS INC.
By: ________________________
Name: John Smith
Title: CEO

GLOBAL ENTERPRISES LLC
By: ________________________
Name: Jane Doe
Title: President`