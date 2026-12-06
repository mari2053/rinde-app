import { useState } from 'react'
import type { SupabaseClient, User } from '@supabase/supabase-js'
import { AccountNotice } from '../components/AccountNotice'
import { AuthForm } from '../components/AuthForm'

interface Props {
  client: SupabaseClient | null
  user: User | null
  online: boolean
  iaLista: boolean
}

export function AccountPage({ client, user, online, iaLista }: Props) {
  const [signOutError, setSignOutError] = useState(false)
  const [signingOut, setSigningOut] = useState(false)
  const estadoIa = iaLista ? (online ? 'Disponible' : 'Sin conexión') : 'Solo manual'
  const services = [
    ['Conexión', online ? 'En línea' : 'Sin conexión'],
    ['Supabase', client ? 'Configurado' : 'Modo demo'],
    ['Lectura con IA', estadoIa],
  ]

  async function signOut() {
    if (!client) return
    setSigningOut(true)
    setSignOutError(false)
    try {
      const { error } = await client.auth.signOut()
      if (error) throw error
    } catch {
      setSignOutError(true)
    } finally {
      setSigningOut(false)
    }
  }

  return (
    <div className="space-y-5">
      {!client ? (
        <section className="panel-rinde space-y-3">
          <h2 className="titular text-2xl">Cuenta</h2>
          <AccountNotice>El inicio de sesión está desactivado en modo demo. Puedes comparar y guardar productos en este dispositivo.</AccountNotice>
        </section>
      ) : user ? (
        <section className="panel-rinde space-y-3">
          <h2 className="titular text-2xl">Cuenta</h2>
          <p className="wrap-break-word">{user.email ?? 'Sesión activa'}</p>
          <button className="boton-rinde" type="button" disabled={signingOut} onClick={signOut}>
            {signingOut ? 'Cerrando sesión…' : 'Cerrar sesión'}
          </button>
          {signOutError && <AccountNotice error>No se pudo cerrar la sesión. Intenta de nuevo.</AccountNotice>}
        </section>
      ) : (
        <div className="space-y-3">
          {!online && <AccountNotice>Sin conexión. Puedes comparar a mano mientras vuelve la red.</AccountNotice>}
          <AuthForm
            signIn={async (credentials) => {
              const { error } = await client.auth.signInWithPassword(credentials)
              if (error) throw error
            }}
            signUp={async (credentials) => {
              const { data, error } = await client.auth.signUp(credentials)
              if (error) throw error
              return { confirmationRequired: !data.session }
            }}
          />
        </div>
      )}
      <section className="panel-rinde space-y-3" aria-labelledby="estado-servicio">
        <h2 id="estado-servicio" className="titular text-lg">Estado del servicio</h2>
        <dl className="space-y-2 text-sm">
          {services.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-3">
              <dt>{label}</dt><dd className="text-right">{value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  )
}
