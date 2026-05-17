import { NextResponse } from 'next/server'
import { GoogleGenerativeAI } from '@google/generative-ai'

export async function POST(req: Request) {
    try {
        const { message } = await req.json()
        if (!message) {
            return NextResponse.json({ error: 'Message is required' }, { status: 400 })
        }

        const apiKey = process.env.GEMINI_API_KEY
        if (!apiKey) {
            return NextResponse.json({ error: 'GEMINI_API_KEY is not set' }, { status: 500 })
        }

        const genAI = new GoogleGenerativeAI(apiKey)
        const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' })

        const prompt = `You are the ContractIQ AI Support Assistant.
Your job is to answer questions about the ContractIQ platform, provide general contract advice, or explain legal concepts in simple terms.
You are helpful, concise, and professional. You do NOT give formal legal advice, but you can explain what standard contract terms mean (e.g., Indemnification, Limitation of Liability, Force Majeure).
Keep answers under 150 words.

User: ${message}

Assistant:`

        const result = await model.generateContent(prompt)
        const text = result.response.text().trim()

        return NextResponse.json({ reply: text })
    } catch (error) {
        console.error('Help Chat API Error:', error)
        return NextResponse.json({ error: 'Failed to process chat message' }, { status: 500 })
    }
}
