import { describe, expect, it } from 'vitest'
import { calculateRealCost, verdictText } from './calculateRealCost'
import { normalizeText, matchesSearch } from './normalizeText'
import { aiScanResponseSchema, manualCompareSchema, priceAlertSchema } from '../schemas/rinde.schemas'

describe('calculateRealCost', () => {
  it('elige el producto con menor costo por unidad', () => {
    const r = calculateRealCost(
      { product_name: 'A', price: 10, quantity: 1000, unit: 'g' },
      { product_name: 'B', price: 6, quantity: 500, unit: 'g' },
    )
    expect(r.ok).toBe(true)
    if (!r.ok) return
    expect(r.a.unitCost).toBeCloseTo(0.01)
    expect(r.b.unitCost).toBeCloseTo(0.012)
    expect(r.winner).toBe('A')
    expect(r.savingsPercent).toBeCloseTo(16.6667, 3)
    expect(r.savingsPerUnit).toBeCloseTo(0.002)
  })

  it('compara por usos (lavadas)', () => {
    const r = calculateRealCost(
      { product_name: 'Normal', price: 5, quantity: 20, unit: 'usos' },
      { product_name: 'Ahorro', price: 7, quantity: 35, unit: 'usos' },
    )
    expect(r.ok && r.winner).toBe('B')
    if (!r.ok) return
    expect(r.savingsPercent).toBeCloseTo(20)
    expect(verdictText(r)).toBe('Compra B: te ahorras 20% real por cada uso')
  })

  it('detecta empate', () => {
    const r = calculateRealCost(
      { product_name: 'A', price: 2, quantity: 100, unit: 'ml' },
      { product_name: 'B', price: 4, quantity: 200, unit: 'ml' },
    )
    expect(r.ok && r.winner).toBe('empate')
    expect(r.ok && r.savingsPercent).toBe(0)
  })

  it('rechaza unidades distintas', () => {
    const r = calculateRealCost(
      { product_name: 'A', price: 2, quantity: 100, unit: 'ml' },
      { product_name: 'B', price: 4, quantity: 200, unit: 'g' },
    )
    expect(r).toMatchObject({ ok: false, reason: 'unidades_distintas' })
  })

  it('rechaza cantidades cero, negativas o no finitas', () => {
    for (const bad of [0, -1, Number.NaN, Number.POSITIVE_INFINITY]) {
      const r = calculateRealCost(
        { product_name: 'A', price: 2, quantity: bad, unit: 'g' },
        { product_name: 'B', price: 4, quantity: 200, unit: 'g' },
      )
      expect(r).toMatchObject({ ok: false, reason: 'datos_invalidos' })
    }
  })
})

describe('normalizeText', () => {
  it('quita tildes, mayúsculas y espacios extra', () => {
    expect(normalizeText('  Detergénte   LÍQUIDO ')).toBe('detergente liquido')
    expect(matchesSearch('Jabón en polvo', 'jabon')).toBe(true)
    expect(matchesSearch('Arroz', '')).toBe(true)
    expect(matchesSearch('Arroz', 'aceite')).toBe(false)
  })
})

describe('esquemas Zod', () => {
  it('manualCompareSchema exige la misma unidad', () => {
    const res = manualCompareSchema.safeParse({
      productA: { product_name: 'A', price: 1, quantity: 1, unit: 'g' },
      productB: { product_name: 'B', price: 1, quantity: 1, unit: 'ml' },
    })
    expect(res.success).toBe(false)
  })

  it('aiScanResponseSchema rechaza precios en texto y acepta 1–2 productos', () => {
    const base = { product_name: 'X', quantity: 500, unit: 'g', is_fake_offer_suspect: false, ai_notes: '' }
    expect(aiScanResponseSchema.safeParse({ products: [{ ...base, price: '2.50' }] }).success).toBe(false)
    expect(aiScanResponseSchema.safeParse({ products: [{ ...base, price: 2.5 }] }).success).toBe(true)
    expect(aiScanResponseSchema.safeParse({ products: [] }).success).toBe(false)
  })

  it('priceAlertSchema exige cantidades coherentes para reduflación', () => {
    const base = {
      product_name: 'Galletas',
      category: 'despensa',
      alert_type: 'reduflacion',
      description: 'Mismo precio pero menos gramos',
      unit: 'g',
    }
    expect(priceAlertSchema.safeParse(base).success).toBe(false)
    expect(priceAlertSchema.safeParse({ ...base, previous_quantity: 400, current_quantity: 450 }).success).toBe(false)
    expect(priceAlertSchema.safeParse({ ...base, previous_quantity: 450, current_quantity: 400 }).success).toBe(true)
  })
})
