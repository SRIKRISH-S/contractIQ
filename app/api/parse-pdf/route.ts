import { NextRequest, NextResponse } from 'next/server'

export const maxDuration = 30

export async function POST(req: NextRequest) {
    try {
        const formData = await req.formData()
        const file = formData.get('file') as File | null

        if (!file) {
            return NextResponse.json({ error: 'No file provided' }, { status: 400 })
        }

        const buffer = Buffer.from(await file.arrayBuffer())

        // Dynamically import pdf-parse to avoid build issues
        const pdfParse = (await import('pdf-parse')).default
        const data = await pdfParse(buffer)

        return NextResponse.json({
            text: data.text,
            pages: data.numpages,
            info: data.info,
        })
    } catch (error: unknown) {
        console.error('PDF parse error:', error)
        // If pdf-parse fails, return empty text so the upload still works
        return NextResponse.json({ text: '', pages: 0 }, { status: 200 })
    }
}