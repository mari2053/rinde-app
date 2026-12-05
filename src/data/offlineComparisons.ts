import type { ProductInput } from '../schemas/rinde.schemas'

/**
 * Respaldo offline: casos precargados para que la demo nunca se congele.
 * DATOS DE EJEMPLO FICTICIOS (marcas y precios inventados con fines de demostración).
 * María puede reemplazarlos con mockComparisons.ts basados en investigación real con fuente.
 */
export interface OfflineCase {
  id: string
  title: string
  category: 'limpieza' | 'despensa' | 'ferreteria' | 'cuidado_personal'
  productA: ProductInput
  productB: ProductInput
}

export const offlineComparisons: OfflineCase[] = [
  {
    id: 'demo-detergente',
    title: 'Detergente: normal vs "formato ahorro"',
    category: 'limpieza',
    productA: { product_name: 'Detergente Demo 1 kg (20 lavadas)', price: 4.5, quantity: 20, unit: 'usos' },
    productB: { product_name: 'Detergente Demo Ahorro 2 kg (35 lavadas)', price: 8.75, quantity: 35, unit: 'usos' },
  },
  {
    id: 'demo-arroz',
    title: 'Arroz: funda 2 kg vs 5 kg',
    category: 'despensa',
    productA: { product_name: 'Arroz Demo 2 kg', price: 2.4, quantity: 2000, unit: 'g' },
    productB: { product_name: 'Arroz Demo 5 kg', price: 5.6, quantity: 5000, unit: 'g' },
  },
  {
    id: 'demo-aceite',
    title: 'Aceite: 900 ml en "oferta" vs 1 L regular',
    category: 'despensa',
    productA: { product_name: 'Aceite Demo 900 ml (OFERTA)', price: 2.79, quantity: 900, unit: 'ml' },
    productB: { product_name: 'Aceite Demo 1 L', price: 2.99, quantity: 1000, unit: 'ml' },
  },
]
