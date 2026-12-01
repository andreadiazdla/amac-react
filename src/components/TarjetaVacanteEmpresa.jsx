import { useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { useAuth } from "../context/AuthContext";

function TarjetaVacanteEmpresa({ vacante, actualizarVacante }) {
  const { perfil } = useAuth();
  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const estados = { activa: "Activa", pausada: "Pausada", cerrada: "Cerrada" };

  async function cambiarEstado(estado) {
    if (estado === "cerrada" && !window.confirm("¿Quieres cerrar esta vacante?")) return;
    setGuardando(true);
    setMensaje("");
    const { data, error } = await supabase.from("vacantes")
      .update({ estado }).eq("id", vacante.id).eq("empresa_id", perfil.id).select("id, estado").single();
    if (error) setMensaje("No pudimos cambiar el estado.");
    else {
      actualizarVacante(data.id, data.estado);
      setMensaje("Estado actualizado.");
    }
    setGuardando(false);
  }

  return (
    <article className="tarjeta">
      <div className="tarjeta-contenido">
        <h2 className="tarjeta-titulo">{vacante.titulo}</h2>
        <p><strong>Fecha de publicación:</strong> {new Date(vacante.creada_en).toLocaleDateString("es-MX")}</p>
        <p><strong>Número de solicitudes:</strong> {vacante.solicitudes?.[0]?.count ?? 0}</p>
      </div>
      <div className="tarjeta-acciones">
        <span className={`estado estado-${vacante.estado}`}>{estados[vacante.estado]}</span>
        <Link className="btn btn-primario" to={`/solicitudes-vacantes/${vacante.id}`}>Ver solicitudes</Link>
        <Link className="btn btn-terciario" to={`/publicar-vacante/${vacante.id}`}>Editar vacante</Link>
      </div>
      <div className="botones tarjeta-seccion">
        {vacante.estado === "activa" && <button className="btn btn-secundario" disabled={guardando} onClick={() => cambiarEstado("pausada")}>Pausar</button>}
        {vacante.estado === "pausada" && <button className="btn btn-primario" disabled={guardando} onClick={() => cambiarEstado("activa")}>Reactivar</button>}
        {vacante.estado !== "cerrada" && <button className="btn btn-secundario" disabled={guardando} onClick={() => cambiarEstado("cerrada")}>Cerrar</button>}
      </div>
      {mensaje && <p className="aviso" role="status">{mensaje}</p>}
    </article>
  );
}
export default TarjetaVacanteEmpresa;
