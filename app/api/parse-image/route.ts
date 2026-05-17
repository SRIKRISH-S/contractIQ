import { NextRequest, NextResponse } from 'next/server'
import { extractTextFromImage } from '@/lib/gemini'

export const maxDuration = 30

export async function POST(req: NextRequest) {
    try {
        const formData = await req.formData()
        const file = formData.get('file') as File | null

        if (!file) {
            return NextResponse.json({ error: 'No file provided' }, { status: 400 })
        }

        const buffer = Buffer.from(await file.arrayBuffer())
        const base64Data = buffer.toString('base64')
        const mimeType = file.type

        const text = await extractTextFromImage(base64Data, mimeType)

        return NextResponse.json({
            text: text,
            pages: 1, // Images are generally 1 page
        })
    } catch (error: unknown) {
        console.error('Image parse error:', error)
        return NextResponse.json({ error: 'Failed to parse image' }, { status: 500 })
    }
}
