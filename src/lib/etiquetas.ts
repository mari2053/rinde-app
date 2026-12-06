import type { Category, Unit } from '../schemas/rinde.schemas'

/** Textos visibles de los valores internos (los valores en BD no cambian). */
export const CATEGORIA: Record<Category, string> = {
  limpieza: 'Limpieza',
  despensa: 'Despensa',
  ferreteria: 'Ferretería',
  cuidado_personal: 'Cuidado personal',
  otro: 'Otro',
}

/** Unidad en singular para «$0,225 por uso». */
export const UNIDAD_SINGULAR: Record<Unit, string> = { g: 'g', ml: 'ml', unidades: 'unidad', usos: 'uso' }

/** Nombre completo para un veredicto escrito. */
export const UNIDAD_NOMBRE: Record<Unit, string> = { ...UNIDAD_SINGULAR, g: 'gramo', ml: 'mililitro' }

/** Opción del selector de unidad. */
export const UNIDAD_OPCION: Record<Unit, string> = {
  g: 'Gramos (g)',
  ml: 'Mililitros (ml)',
  unidades: 'Unidades',
  usos: 'Usos / lavadas',
}
