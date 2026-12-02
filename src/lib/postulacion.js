import { supabase } from './supabase'

export function estadoUsuario(perfil, cargando) {
    if (cargando) return 'cargando'
    if (!perfil) return 'sin-sesion'
    if (perfil.rol !== 'candidato') return 'no-candidato'
    if (!perfil.aprobado) return 'no-aprobado'
    return 'candidato'
}

export async function obtenerVacantesAplicadas(candidatoId) {
    const { data, error } = await supabase
        .from('solicitudes')
        .select('vacante_id')
        .eq('candidato_id', candidatoId)
        .neq('estatus', 'Cancelada')

    if (error) return []

    return data.map((solicitud) => solicitud.vacante_id)
}

export async function postular(vacanteId, candidatoId) {
    await supabase
        .from('solicitudes')
        .delete()
        .eq('vacante_id', vacanteId)
        .eq('candidato_id', candidatoId)
        .eq('estatus', 'Cancelada')

    const { error } = await supabase
        .from('solicitudes')
        .insert({ vacante_id: vacanteId, candidato_id: candidatoId })
    
    if (!error) {
        return { ok: true }
    }

    if (error.code === '23505') {
        return { ok: false, mensaje: 'Ya te postulaste a esta vacante.' }
    }

    if (error.code === '42501') {
        return { ok: false, mensaje: 'Tu registro aún no fue aprobado por AMAC.' }
    }

    return { ok: false, mensaje: 'No pudimos enviar tu solicitud. Intenta de nuevo.' }
}

export function medioPostulacion(vacante) {
    if (vacante.medio_postulacion) return vacante.medio_postulacion
    return vacante.telefono_contacto ? 'ambos' : 'plataforma'
}