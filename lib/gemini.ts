import { GoogleGenerativeAI } from '@google/generative-ai'
import type { ContractAnalysis } from './types'

const MODEL_NAME = 'gemini-2.5-flash'

function getClient() {
    const apiKey = process.env.GEMINI_API_KEY
    if (!apiKey) throw new Error('GEMINI_API_KEY is not set in your .env.local file.')
    return new GoogleGenerativeAI(apiKey)
}

// ── Image Parsing ────────────────────────────────────────────────────────────
export async function extractTextFromImage(base64Data: string, mimeType: string): Promise<string> {
    const model = getClient().getGenerativeModel({ model: MODEL_NAME })

    const prompt = "You are an expert OCR system. Extract all text from this contract image exactly as it appears. Preserve the structure, paragraphs, and any legal phrasing. Do not add any extra explanation."
    
    const imagePart = {
        inlineData: {
            data: base64Data,
            mimeType
        }
    }

    const result = await model.generateContent([prompt, imagePart])
    return result.response.text().trim()
}

// ── Contract Analysis ────────────────────────────────────────────────────────
export async function analyzeContract(contractText: string): Promise<ContractAnalysis> {
    const model = getClient().getGenerativeModel({ model: MODEL_NAME })

    const prompt = `You are a senior corporate attorney and AI contract analysis expert. Carefully analyze the contract below and return ONLY a valid JSON object — no markdown fences, no explanation, no preamble.

Return exactly this structure:
{
  "summary": "2-3 sentence executive summary",
  "contract_type": "e.g. Service Agreement / NDA / Employment Contract",
  "parties": [{"name": "string", "role": "string"}],
  "effective_date": "string or Not specified",
  "expiration_date": "string or Not specified",
  "governing_law": "string or Not specified",
  "risk_score": 7,
  "risk_summary": "2 sentence overall risk explanation",
  "risks": [
    {
      "title": "string",
      "description": "string — detailed explanation",
      "severity": "low|medium|high|critical",
      "clause_reference": "Section X or Not referenced",
      "mitigation": "how to address this"
    }
  ],
  "key_obligations": [
    {
      "party": "string",
      "obligation": "string",
      "deadline": "string or Ongoing",
      "type": "payment|delivery|performance|compliance|reporting|other"
    }
  ],
  "key_clauses": [
    {
      "title": "string",
      "type": "liability|termination|ip|payment|confidentiality|dispute|indemnification|warranty|other",
      "summary": "string",
      "favorable": true,
      "text_excerpt": "short relevant excerpt max 150 chars"
    }
  ],
  "important_dates": [
    {
      "event": "string",
      "date": "string",
      "importance": "critical|important|informational"
    }
  ],
  "financial_terms": {
    "total_value": "string",
    "payment_terms": "string",
    "penalties": "string",
    "currency": "USD"
  },
  "red_flags": ["string"],
  "recommendations": ["string"]
}

Rules:
- risk_score: number 1–10 (10 = highest risk)
- Find at least 3–5 risks where they exist
- Cover liability, termination, IP, payment, and confidentiality clauses
- favorable = true means the clause benefits the receiving party; false = one-sided against them
- red_flags = truly problematic terms that need urgent attention
- recommendations = specific, actionable negotiation points

CONTRACT:
---
${contractText.slice(0, 30000)}
---`

    const result = await model.generateContent(prompt)
    const text = result.response.text()
    const cleaned = text.replace(/```json\s*/gi, '').replace(/```\s*/g, '').trim()

    try {
        const analysis = JSON.parse(cleaned) as ContractAnalysis
        analysis.risk_score = Number(analysis.risk_score) || 5
        return analysis
    } catch {
        const match = cleaned.match(/\{[\s\S]*\}/)
        if (match) return JSON.parse(match[0]) as ContractAnalysis
        throw new Error('Could not parse AI response as JSON. Try again.')
    }
}

// ── Contract Chat ────────────────────────────────────────────────────────────
export async function chatWithContract(
    message: string,
    contractText: string,
    history: Array<{ role: 'user' | 'assistant'; content: string }>
): Promise<string> {
    const model = getClient().getGenerativeModel({ model: MODEL_NAME })

    const historyBlock = history.slice(-6)
        .map((h) => `${h.role === 'user' ? 'User' : 'Attorney'}: ${h.content}`)
        .join('\n\n')

    const prompt = `You are a senior corporate attorney helping a client understand their contract.
You have the full contract below. Answer questions clearly, directly, and professionally.
Reference specific sections when relevant. If a term is risky or unfavorable, say so.
Keep answers under 300 words unless detail is required. Use bullet points for lists.

CONTRACT:
---
${contractText.slice(0, 25000)}
---

${historyBlock ? `Previous conversation:\n${historyBlock}\n\n` : ''}User: ${message}

Attorney:`

    const result = await model.generateContent(prompt)
    return result.response.text().trim()
}

// ── Clause Rewrite ───────────────────────────────────────────────────────────
export async function rewriteClause(
    clauseText: string,
    contractContext: string
): Promise<string> {
    const model = getClient().getGenerativeModel({ model: MODEL_NAME })

    const prompt = `You are an elite corporate lawyer negotiating on behalf of your client.
The following clause has been flagged as high risk or unfavorable.
Your task is to REWRITE the clause to be legally sound, fair, and highly favorable to your client, while remaining professional and acceptable to the counterparty.
Do not provide explanations or markdown fences, just the rewritten clause text.

CONTEXT (Contract Snippet):
---
${contractContext.slice(0, 5000)}
---

ORIGINAL RISKY CLAUSE:
"${clauseText}"

REWRITTEN FAVORABLE CLAUSE:`

    const result = await model.generateContent(prompt)
    return result.response.text().trim()
}