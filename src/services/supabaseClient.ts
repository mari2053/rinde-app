import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

/**
 * Cliente único de Supabase. Es `null` si faltan las variables de entorno:
 * en ese caso la app funciona en modo offline/demo.
 */
export const supabase: SupabaseClient | null = url && anonKey ? createClient(url, anonKey) : null

export const isSupabaseConfigured = supabase !== null

export const LABEL_PHOTOS_BUCKET = 'label-photos'
