import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { useAuth } from "../context/AuthContext";
import TarjetaSolicitudRecibida from "../components/TarjetaSolicitudRecibida";
import DesplegableVacantes from "../components/DesplegableVacantes";

function SolicitudesRecibidas() {
  const { perfil } = useAuth();
  const [solicitudes, setSolicitudes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [hayError, setHayError] = useState(false);

  // Título de la pestaña del navegador
  useEffect(() => {
    document.title = "Solicitudes recibidas | AMAC";
  }, []);

  useEffect(() => {
    async function cargarSolicitudes() {
      // Supabase solo regresa las solicitudes de las vacantes de esta empresa
      const { data, error } = await supabase
        .from("solicitudes")
        .select("id, estatus, creada_en, decidida_en, vacante:vacantes!inner(titulo, empresa_id), candidato:perfiles!solicitudes_candidato_id_fkey(nombre, edad, colonia, experiencia)")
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
  }, [perfil.id]);

  function actualizarSolicitud({ id, estatus, decidida_en }) {
    setSolicitudes(anterior => anterior.map(s => s.id === id ? { ...s, estatus, decidida_en } : s));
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
        <div className="encabezado-pagina encabezado-solicitudes">
          <h1 className="titulo-pagina">Solicitudes de todas las vacantes</h1>
          <DesplegableVacantes vacanteActual="todas" />
        </div>

        {contenido}
      </div>
    </main>
  );
}

export default SolicitudesRecibidas;
