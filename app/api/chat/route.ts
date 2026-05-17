import { NextRequest, NextResponse } from 'next/server'
import { chatWithContract } from '@/lib/gemini'

export const maxDuration = 30

export async function POST(req: NextRequest) {
    try {
        const body = await req.json()
        const { message, contract_text, history } = body as {
            message: string
            contract_text: string
            history: Array<{ role: 'user' | 'assistant'; content: string }>
        }

        if (!message || !contract_text) {
            return NextResponse.json({ error: 'Message and contract text are required' }, { status: 400 })
        }

        if (!process.env.GEMINI_API_KEY) {
            return NextResponse.json(
                { error: 'GEMINI_API_KEY not configured. Add it to your .env.local file.' },
                { status: 500 }
            )
        }

        const reply = await chatWithContract(message, contract_text, history || [])
        return NextResponse.json({ reply })
    } catch (error: unknown) {
        console.error('Chat error:', error)
        const message = error instanceof Error ? error.message : 'Chat failed'
        return NextResponse.json({ error: message }, { status: 500 })
    }
}