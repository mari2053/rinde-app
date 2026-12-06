import { verdictText, type ComparisonResult } from '../lib/calculateRealCost'

const cost = new Intl.NumberFormat('es-EC', {
  style: 'currency', currency: 'USD', maximumSignificantDigits: 4,
})

export function ComparisonCard({ result }: { result: ComparisonResult }) {
  return (
    <section className="rounded-xl border border-green-200 bg-green-50 p-4" aria-label="Resultado">
      <h3 className="font-semibold text-rinde-win">{verdictText(result)}</h3>
      <dl className="mt-3 space-y-2 text-sm">
        {([['A', result.a], ['B', result.b]] as const).map(([label, product]) => (
          <div key={label} className="flex justify-between gap-3">
            <dt>{label} · {product.product_name}</dt>
            <dd className="shrink-0">{cost.format(product.unitCost)} / {product.unit}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
