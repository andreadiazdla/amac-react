import { useRef, useState } from "react";
import { supabase } from "../lib/supabase";

function TarjetaSolicitudRecibida({ solicitud, actualizarSolicitud }) {
  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const perfilDialogo = useRef(null);
  const candidato = solicitud.candidato;
  const clases = { Enviada: "pendiente", "En revisión": "pendiente", Aceptada: "aceptada", Rechazada: "rechazada" };
  const claseEstado = clases[solicitud.estatus];
  const decisionFinal = solicitud.estatus === "Aceptada" || solicitud.estatus === "Rechazada";
  const datosPerfil = (
    <>
      <p><strong>Nombre del postulante:</strong> {candidato?.nombre || "No disponible"}</p>
      <p><strong>Edad:</strong> {candidato?.edad == null ? "No disponible" : `${candidato.edad} años`}</p>
      <p><strong>Lugar de residencia:</strong> {candidato?.colonia || "No disponible"}</p>
    </>
  );

  async function cambiarEstatus(estatus) {
    if (guardando || decisionFinal) return;
    setGuardando(true);
    setMensaje("");
    const { data, error } = await supabase.from("solicitudes").update({ estatus })
      .eq("id", solicitud.id).in("estatus", ["Enviada", "En revisión"])
      .select("id, estatus, decidida_en").single();
    if (error) setMensaje("No pudimos actualizar la solicitud.");
    else {
      actualizarSolicitud(data);
      setMensaje("Estatus actualizado.");
    }
    setGuardando(false);
  }

  return (
    <article className="tarjeta tarjeta-solicitud-recibida">
      <div className="tarjeta-contenido">
        <h2 className="tarjeta-titulo">{solicitud.vacante?.titulo}</h2>
        <div>{datosPerfil}</div>
      </div>
      <div className="tarjeta-acciones">
        <span className={`estado estado-${claseEstado}`}>{solicitud.estatus === "Enviada" ? "Pendiente" : solicitud.estatus}</span>
        <button type="button" className="btn btn-primario" disabled={!candidato} onClick={() => perfilDialogo.current.showModal()}>
          Ver perfil
        </button>
      </div>
      <section className="tarjeta-seccion">
        <h3>Experiencia</h3>
        <p className="solicitud-experiencia">{candidato?.experiencia || "No disponible"}</p>
      </section>
      {decisionFinal ? (
        <p className="tarjeta-seccion"><strong>Fecha de decisión:</strong>{" "}
          {solicitud.decidida_en ? new Date(solicitud.decidida_en).toLocaleDateString("es-MX") : "Sin fecha registrada"}
        </p>
      ) : (
        <div className="botones tarjeta-seccion solicitud-decision">
          <button type="button" className="btn btn-terciario" disabled={guardando || solicitud.estatus === "En revisión"} onClick={() => cambiarEstatus("En revisión")}>En revisión</button>
          <button type="button" className="btn btn-primario" disabled={guardando} onClick={() => cambiarEstatus("Aceptada")}>Aceptar</button>
          <button type="button" className="btn btn-secundario" disabled={guardando} onClick={() => cambiarEstatus("Rechazada")}>Rechazar</button>
        </div>
      )}
      {mensaje && <p className="aviso" role="status">{mensaje}</p>}
      <dialog ref={perfilDialogo} className="filtro-dialogo" aria-label="Perfil del postulante">
        <div className="filtro-encabezado">
          <h2>Perfil del postulante</h2>
          <form method="dialog">
            <button type="submit" className="btn btn-terciario">Cerrar</button>
          </form>
        </div>
        {datosPerfil}
      </dialog>
    </article>
  );
}
export default TarjetaSolicitudRecibida;
