import type { ReactNode } from 'react'
import { verdictText, type ComparisonResult } from '../lib/calculateRealCost'
import { UNIDAD_SINGULAR } from '../lib/etiquetas'

const cost = new Intl.NumberFormat('es-EC', {
  style: 'currency', currency: 'USD', maximumSignificantDigits: 4,
})

export function ComparisonVerdict({ result, children }: { result: ComparisonResult; children?: ReactNode }) {
  const tie = result.winner === 'empate'

  return (
    <section className={`rounded-2xl border-l-[6px] bg-white p-4 ${tie ? 'border-tinta' : 'border-rinde'}`} aria-label="Resultado">
      <h3 className={`precio text-2xl ${tie ? 'text-tinta' : 'text-rinde'}`}>{verdictText(result)}</h3>
      {children}
    </section>
  )
}

export function ComparisonCard({ result }: { result: ComparisonResult }) {
  return (
    <ComparisonVerdict result={result}>
      <dl className="mt-3 space-y-2 text-sm">
        {([['A', result.a], ['B', result.b]] as const).map(([label, product]) => (
          <div key={label} className="flex justify-between gap-3">
            <dt className="min-w-0 wrap-break-word">{label} · {product.product_name}</dt>
            <dd className="precio shrink-0">{cost.format(product.unitCost)} / {UNIDAD_SINGULAR[product.unit]}</dd>
          </div>
        ))}
      </dl>
    </ComparisonVerdict>
  )
}
