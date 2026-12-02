import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { useAuth } from "../context/AuthContext";
import TarjetaVacanteEmpresa from "../components/TarjetaVacanteEmpresa";

function EmpresaVacantes() {
  const { perfil } = useAuth();
  const [vacantes, setVacantes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    document.title = "Mis vacantes | AMAC";
    async function cargarVacantes() {
      setCargando(true);
      setError("");
      const { data, error } = await supabase.from("vacantes")
        .select("*, solicitudes(count)")
        .eq("empresa_id", perfil.id)
        .order("creada_en", { ascending: false });
      if (error) setError("No pudimos cargar tus vacantes.");
      else setVacantes(data);
      setCargando(false);
    }
    cargarVacantes();
  }, [perfil.id]);

  function actualizarVacante(id, estado, actualizada_en) {
    setVacantes(anterior => anterior.map(v => v.id === id ? { ...v, estado, actualizada_en } : v));
  }

  return (
    <div className="principal pagina-empresa">
      <div className="contenedor">
        <div className="encabezado-pagina encabezado-pagina-accion">
          <div><h1 className="titulo-pagina">Vacantes</h1><p>Consulta todas tus vacantes.</p></div>
          <Link className="btn btn-primario btn-auto" to="/publicar-vacante">Publicar nueva vacante</Link>
        </div>
        {cargando && <p role="status">Cargando vacantes…</p>}
        {error && <p role="alert">{error}</p>}
        {!cargando && !error && vacantes.length === 0 && (
          <div>
            <img className="ilustracion" src="/img/sin-vacantes.png" width="450" height="356" alt="" />
            <section className="aviso aviso-info">
              <h2 className="aviso-titulo">No hay vacantes para mostrar</h2>
              <p>Te invitamos a agregar una nueva vacante.</p>
            </section>
          </div>
        )}
        <div className="grid">
          {vacantes.map(vacante => <TarjetaVacanteEmpresa key={vacante.id} vacante={vacante} actualizarVacante={actualizarVacante} />)}
        </div>
      </div>
    </div>
  );
}
export default EmpresaVacantes;
