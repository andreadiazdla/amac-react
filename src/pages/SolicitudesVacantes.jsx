import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { useAuth } from "../context/AuthContext";
import TarjetaSolicitudRecibida from "../components/TarjetaSolicitudRecibida";
import DesplegableVacantes from "../components/DesplegableVacantes";

function SolicitudesVacantes() {
  const { perfil } = useAuth();
  // El id de la vacante viene de la dirección: /solicitudes-vacantes/5
  const { id } = useParams();

  const [tituloVacante, setTituloVacante] = useState("");
  const [solicitudes, setSolicitudes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [hayError, setHayError] = useState(false);

  useEffect(() => {

    async function cargarSolicitudes() {
      setCargando(true);
      setHayError(false);

      // Primero el nombre de la vacante, para el título de la página
      const { data: vacante, error: errorVacante } = await supabase
        .from("vacantes")
        .select("titulo")
        .eq("id", id)
        .eq("empresa_id", perfil.id)
        .single();

      if (errorVacante) {
        setHayError(true);
        setCargando(false);
        return;
      }

      setTituloVacante(vacante.titulo);
      document.title = "Solicitudes de " + vacante.titulo + " | AMAC";

      // Después las solicitudes de esa vacante
      const { data, error } = await supabase
        .from("solicitudes")
        .select("id, estatus, creada_en, vacante:vacantes!inner(titulo, empresa_id), candidato:perfiles!solicitudes_candidato_id_fkey(nombre, edad, colonia, experiencia)")
        .eq("vacante_id", id)
        .eq("vacante.empresa_id", perfil.id)
        .neq("estatus", "Cancelada")
        .order("creada_en", { ascending: false });

      if (error) {
        setHayError(true);
      } else {
        setSolicitudes(data);
      }

      setCargando(false);
    }

    cargarSolicitudes();
  }, [id, perfil.id]);

  function actualizarSolicitud(id, estatus) {
    setSolicitudes(anterior => anterior.map(s => s.id === id ? { ...s, estatus } : s));
  }

  let contenido;

  if (cargando) {
    contenido = <p role="status">Cargando solicitudes…</p>;
  } else if (hayError) {
    contenido = (
      <p role="status">
        No pudimos cargar las solicitudes. Intenta de nuevo más tarde.
      </p>
    );
  } else if (solicitudes.length === 0) {
    contenido = <p role="status">No hay solicitudes para mostrar.</p>;
  } else {
    contenido = (
      <div className="grid">
        {solicitudes.map((solicitud) => (
          <TarjetaSolicitudRecibida solicitud={solicitud} key={solicitud.id} actualizarSolicitud={actualizarSolicitud} />
        ))}
      </div>
    );
  }

  return (
    <main id="principal" className="principal">
      <div className="contenedor">
        <div className="encabezado-pagina encabezado-pagina-accion">
          <h1 className="titulo-pagina">Solicitudes de la vacante {tituloVacante}</h1>
          <DesplegableVacantes vacanteActual={id} />
        </div>

        {contenido}
      </div>
    </main>
  );
}

export default SolicitudesVacantes;
