import { NextRequest, NextResponse } from 'next/server'
import { analyzeContract } from '@/lib/gemini'

export const maxDuration = 60 // Vercel timeout

export async function POST(req: NextRequest) {
    try {
        const body = await req.json()
        const { text, file_name } = body as { text: string; file_name: string }

        if (!text || typeof text !== 'string') {
            return NextResponse.json({ error: 'Contract text is required' }, { status: 400 })
        }

        if (!process.env.GEMINI_API_KEY) {
            return NextResponse.json(
                { error: 'GEMINI_API_KEY not configured. Add it to your .env.local file.' },
                { status: 500 }
            )
        }

        const analysis = await analyzeContract(text)
        return NextResponse.json({ analysis })
    } catch (error: unknown) {
        console.error('Analysis error:', error)
        const message = error instanceof Error ? error.message : 'Analysis failed'
        return NextResponse.json({ error: message }, { status: 500 })
    }
}