import type { ReactNode } from 'react'

export function AccountNotice({ children, error = false }: { children: ReactNode; error?: boolean }) {
  return (
    <p role={error ? 'alert' : 'status'}
      className={`rounded-xl border p-3 text-sm ${error ? 'border-oferta/30 bg-oferta/5 text-oferta' : 'border-aviso/20 bg-[#fff4d6] text-aviso'}`}>
      {children}
    </p>
  )
}
