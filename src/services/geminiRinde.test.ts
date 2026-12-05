import { describe, expect, it } from 'vitest'
import { parseAiOutput } from './geminiRinde'

const product = (over: Record<string, unknown>) => ({
  product_name: 'X',
  price: 2,
  quantity: 100,
  unit: 'g',
  is_fake_offer_suspect: false,
  ai_notes: '',
  ...over,
})

describe('parseAiOutput', () => {
  it('rechaza texto que no es JSON', () => {
    expect(parseAiOutput('no json').status).toBe('invalid_ai_output')
  })

  it('rechaza JSON que no cumple el contrato', () => {
    const r = parseAiOutput(JSON.stringify({ products: [product({ unit: 'kg' })] }))
    expect(r.status).toBe('invalid_ai_output')
  })

  it('con un producto no compara', () => {
    const r = parseAiOutput(JSON.stringify({ products: [product({})] }))
    expect(r.status === 'ok' && r.comparison).toBeNull()
  })

  it('con dos productos calcula en TypeScript, no con la IA', () => {
    const r = parseAiOutput(
      JSON.stringify({ products: [product({ price: 3, quantity: 100 }), product({ price: 5, quantity: 250 })] }),
    )
    expect(r.status).toBe('ok')
    if (r.status !== 'ok' || !r.comparison?.ok) throw new Error('esperaba comparación válida')
    expect(r.comparison.winner).toBe('B')
    expect(r.comparison.savingsPercent).toBeCloseTo(33.333, 2)
  })
})
