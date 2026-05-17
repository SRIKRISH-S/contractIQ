import { NextRequest, NextResponse } from 'next/server'
import { rewriteClause } from '@/lib/gemini'

export const maxDuration = 30

export async function POST(req: NextRequest) {
    try {
        const body = await req.json()
        const { clause_text, contract_context } = body as {
            clause_text: string
            contract_context: string
        }

        if (!clause_text || !contract_context) {
            return NextResponse.json({ error: 'Missing parameters' }, { status: 400 })
        }

        if (!process.env.GEMINI_API_KEY) {
            return NextResponse.json(
                { error: 'GEMINI_API_KEY not configured. Add it to your .env.local file.' },
                { status: 500 }
            )
        }

        const rewritten = await rewriteClause(clause_text, contract_context)
        return NextResponse.json({ rewritten })
    } catch (error: unknown) {
        console.error('Rewrite error:', error)
        const message = error instanceof Error ? error.message : 'Rewrite failed'
        return NextResponse.json({ error: message }, { status: 500 })
    }
}
