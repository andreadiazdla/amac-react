import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { AuthContext } from './AuthContext'

export function AuthProvider({ children }) {
  const [sesion, setSesion] = useState(undefined)
  const [resultadoPerfil, setResultadoPerfil] = useState(null)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSesion(data.session))
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_evento, nuevaSesion) => {
      setSesion(nuevaSesion)
      if (!nuevaSesion) setResultadoPerfil(null)
    })
    return () => subscription.unsubscribe()
  }, [])

  const usuarioId = sesion?.user.id

  useEffect(() => {
    if (!usuarioId) return

    let ignorar = false
    supabase.from('perfiles').select('*').eq('id', usuarioId).single()
      .then(({ data }) => {
        if (!ignorar) setResultadoPerfil({ usuarioId, perfil: data })
      })

    return () => {
      ignorar = true
    }
  }, [usuarioId])

  const perfilCargado = resultadoPerfil?.usuarioId === usuarioId
  const perfil = resultadoPerfil && perfilCargado ? resultadoPerfil.perfil : null
  const cargando = sesion === undefined || Boolean(usuarioId && !perfilCargado)

  return (
    <AuthContext.Provider value={{ sesion, perfil, cargando }}>
      {children}
    </AuthContext.Provider>
  )
}
