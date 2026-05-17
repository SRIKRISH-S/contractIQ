export type RiskLevel = 'low' | 'medium' | 'high' | 'critical'
export type ClauseType = 'liability' | 'termination' | 'ip' | 'payment' | 'confidentiality' | 'dispute' | 'indemnification' | 'warranty' | 'other'
export type ImportanceLevel = 'critical' | 'important' | 'informational'
export type ObligationType = 'payment' | 'delivery' | 'performance' | 'compliance' | 'reporting' | 'other'

export interface ContractParty { name: string; role: string }

export interface ContractRisk {
    title: string
    description: string
    severity: RiskLevel
    clause_reference: string
    mitigation?: string
}

export interface KeyObligation {
    party: string
    obligation: string
    deadline: string
    type: ObligationType
}

export interface KeyClause {
    title: string
    type: ClauseType
    summary: string
    favorable: boolean
    text_excerpt: string
}

export interface ImportantDate {
    event: string
    date: string
    importance: ImportanceLevel
}

export interface FinancialTerms {
    total_value: string
    payment_terms: string
    penalties: string
    currency?: string
}

export interface ContractAnalysis {
    summary: string
    contract_type: string
    parties: ContractParty[]
    effective_date: string
    expiration_date: string
    governing_law: string
    risk_score: number
    risk_summary: string
    risks: ContractRisk[]
    key_obligations: KeyObligation[]
    key_clauses: KeyClause[]
    important_dates: ImportantDate[]
    financial_terms: FinancialTerms
    red_flags: string[]
    recommendations: string[]
}

export interface ChatMessage {
    id: string
    role: 'user' | 'assistant'
    content: string
    timestamp: Date
}

export interface Contract {
    id: string
    name: string
    file_name: string
    raw_text: string
    analysis: ContractAnalysis | null
    status: 'pending' | 'analyzing' | 'analyzed' | 'error'
    created_at: Date
    updated_at: Date
    file_size?: number
    page_count?: number
    chat_history: ChatMessage[]
    tags?: string[]
}

export interface DashboardStats {
    total_contracts: number
    high_risk: number
    pending_review: number
    avg_risk_score: number
}

export interface AnalyzeRequest { text: string; file_name: string }
export interface AnalyzeResponse { analysis: ContractAnalysis; error?: string }
export interface ChatRequest {
    message: string
    contract_text: string
    history: Array<{ role: 'user' | 'assistant'; content: string }>
}
export interface ChatResponse { reply: string; error?: string }