import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, useWatch } from 'react-hook-form'
import { CATEGORIES, UNITS, priceAlertSchema, type PriceAlertInput } from '../schemas/rinde.schemas'

const input = 'block w-full rounded-lg border border-slate-300 bg-white px-3 py-2'
const optionalNumber = (value: string) => value === '' ? undefined : Number(value)

export function PriceAlertForm({ onReport }: { onReport: (data: PriceAlertInput) => Promise<void> }) {
  const { register, control, handleSubmit, reset, setError, formState } = useForm<PriceAlertInput>({
    resolver: zodResolver(priceAlertSchema),
    defaultValues: { category: 'otro', alert_type: 'oferta_falsa' },
    shouldUnregister: true,
  })
  const shrinkflation = useWatch({ control, name: 'alert_type' }) === 'reduflacion'
  const submit = handleSubmit(async (data) => {
    try {
      await onReport(data)
      reset()
    } catch (error) {
      setError('root', { message: error instanceof Error ? error.message : 'No se pudo enviar el reporte.' })
    }
  })

  return (
    <form className="space-y-3 rounded-xl border border-slate-200 bg-white p-4" onSubmit={submit} noValidate>
      <h3 className="font-semibold">Reportar una oferta</h3>
      <label className="block">Producto<input className={input} maxLength={120} {...register('product_name')} /></label>
      <label className="block">Tienda (opcional)<input className={input} maxLength={120} {...register('store_name')} /></label>
      <label className="block">Categoría
        <select className={input} {...register('category')}>
          {CATEGORIES.map((category) => <option key={category} value={category}>{category.replaceAll('_', ' ')}</option>)}
        </select>
      </label>
      <label className="block">Tipo de reporte
        <select className={input} {...register('alert_type')}>
          <option value="oferta_falsa">Oferta engañosa</option>
          <option value="reduflacion">Reduflación</option>
        </select>
      </label>
      <label className="block">Descripción<textarea className={input} maxLength={1000} {...register('description')} /></label>
      <label className="block">Precio (USD, opcional)
        <input className={input} type="number" step="any" {...register('price', { setValueAs: optionalNumber })} />
      </label>
      {shrinkflation && (
        <>
          {([['previous_quantity', 'Cantidad anterior'], ['current_quantity', 'Cantidad actual']] as const).map(([key, label]) => (
            <label className="block" key={key}>{label}
              <input className={input} type="number" step="any" {...register(key, { setValueAs: optionalNumber })} />
            </label>
          ))}
          <label className="block">Unidad
            <select className={input} aria-label="Unidad" {...register('unit', { setValueAs: (value: string) => value || undefined })}>
              <option value="">Elige una unidad</option>
              {UNITS.map((unit) => <option key={unit} value={unit}>{unit}</option>)}
            </select>
          </label>
        </>
      )}
      <div role="alert" className="text-sm text-rinde-warn">
        {Object.entries(formState.errors).map(([key, error]) => error.message && <p key={key}>{error.message}</p>)}
      </div>
      <button type="submit" disabled={formState.isSubmitting} className="rounded-lg bg-rinde-ink px-4 py-2 text-white">
        {formState.isSubmitting ? 'Enviando…' : 'Enviar reporte'}
      </button>
    </form>
  )
}
