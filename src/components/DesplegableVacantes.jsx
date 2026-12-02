import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { useAuth } from "../context/AuthContext";

function DesplegableVacantes({ vacanteActual }) {
  const { perfil } = useAuth();
  const navigate = useNavigate();
  const [vacantes, setVacantes] = useState([]);
  const [error, setError] = useState(false);
  useEffect(() => {
    async function cargarVacantes() {
      const { data, error } = await supabase.from("vacantes").select("id, titulo")
        .eq("empresa_id", perfil.id).order("titulo");
      if (error) setError(true);
      else { setVacantes(data); setError(false); }
    }
    cargarVacantes();
  }, [perfil.id]);
  function cambiarVacante(evento) {
    const id = evento.target.value;
    navigate(id === "todas" ? "/solicitudes-recibidas" : `/solicitudes-vacantes/${id}`);
  }
  return (
    <div className="campo">
      <label htmlFor="filtroVacante">Elegir vacante</label>
      <select id="filtroVacante" value={vacanteActual} onChange={cambiarVacante}>
        <option value="todas">Todas las vacantes</option>
        {vacantes.map(v => <option key={v.id} value={v.id}>{v.titulo}</option>)}
      </select>
      {error && <p role="alert">No se pudieron cargar las opciones.</p>}
    </div>
  );
}
export default DesplegableVacantes;
