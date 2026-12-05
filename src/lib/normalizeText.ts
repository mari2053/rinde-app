/** Normaliza para búsqueda sin tildes ni mayúsculas: "Detergénte LÍQUIDO" -> "detergente liquido". */
export function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim()
}

export function matchesSearch(haystack: string, query: string): boolean {
  const q = normalizeText(query)
  return q === '' || normalizeText(haystack).includes(q)
}
