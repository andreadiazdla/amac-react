import { useState } from "react";
import { supabase } from "../lib/supabase";

function TarjetaSolicitudRecibida({ solicitud, actualizarSolicitud }) {
  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const candidato = solicitud.candidato;
  const clases = { Enviada: "pendiente", "En revisión": "pendiente", Aceptada: "aceptada", Rechazada: "rechazada" };

  async function cambiarEstatus(estatus) {
    setGuardando(true);
    setMensaje("");
    const { data, error } = await supabase.from("solicitudes").update({ estatus })
      .eq("id", solicitud.id).neq("estatus", "Cancelada").select("id, estatus").single();
    if (error) setMensaje("No pudimos actualizar la solicitud.");
    else {
      actualizarSolicitud(data.id, data.estatus);
      setMensaje("Estatus actualizado.");
    }
    setGuardando(false);
  }

  return (
    <article className="tarjeta">
      <div className="tarjeta-contenido">
        <h2 className="tarjeta-titulo">{solicitud.vacante?.titulo}</h2>
        <p><strong>Nombre del postulante:</strong> {candidato?.nombre || "No disponible"}</p>
        <p><strong>Edad:</strong> {candidato?.edad == null ? "No disponible" : `${candidato.edad} años`}</p>
        <p><strong>Colonia:</strong> {candidato?.colonia || "No disponible"}</p>
      </div>
      <div className="tarjeta-acciones"><span className={`estado estado-${clases[solicitud.estatus]}`}>{solicitud.estatus}</span></div>
      <div className="tarjeta-seccion"><p><strong>Experiencia:</strong></p><p>{candidato?.experiencia || "No disponible"}</p></div>
      <div className="botones tarjeta-seccion">
        {["En revisión", "Aceptada", "Rechazada"].map(estatus => (
          <button key={estatus} type="button" className="btn btn-secundario" disabled={guardando || solicitud.estatus === estatus} onClick={() => cambiarEstatus(estatus)}>{estatus === "Aceptada" ? "Aceptar" : estatus === "Rechazada" ? "Rechazar" : estatus}</button>
        ))}
      </div>
      {mensaje && <p className="aviso" role="status">{mensaje}</p>}
    </article>
  );
}
export default TarjetaSolicitudRecibida;
