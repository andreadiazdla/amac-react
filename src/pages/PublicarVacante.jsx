import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { useAuth } from "../context/AuthContext";

function PublicarVacante() {
  const navigate = useNavigate();
  const { perfil } = useAuth();

  // Si la dirección trae un id (/publicar-vacante/5) estamos editando una vacante
  const { id } = useParams();
  const modoEdicion = id !== undefined;

  const datosIniciales = {
    nombre: "",
    sueldo: "",
    ubicacion: "",
    categoria: "",
    horario: "",
    descripcion: "",
    requisitos: "",
    prestaciones: "",
    medio: "",
    telefono: "",
    estado: "",
  };
  const [datos, setDatos] = useState(datosIniciales);
  const [cargando, setCargando] = useState(modoEdicion);
  const [errorCarga, setErrorCarga] = useState(false);
  const [mensajeError, setMensajeError] = useState("");
  const [enviando, setEnviando] = useState(false);
  const aceptaTelefono = datos.medio === "telefono" || datos.medio === "ambos";

  // Título de la pestaña del navegador
  useEffect(() => {
    document.title = "Información de la vacante | AMAC";
  }, []);

  // Si estamos editando, cargamos los datos de la vacante en el formulario
  useEffect(() => {
    if (!modoEdicion) return;
    let ignorar = false;

    async function cargarVacante() {
      setErrorCarga(false);
      setMensajeError("");
      setCargando(true);
      const { data, error } = await supabase
        .from("vacantes")
        .select("*")
        .eq("id", id)
        .eq("empresa_id", perfil.id)
        .single();

      if (ignorar) return;
      if (error) {
        setErrorCarga(true);
      } else {
        const medio = data.medio_postulacion ?? (data.telefono_contacto ? "ambos" : "plataforma");

        setDatos({
          nombre: data.titulo,
          sueldo: String(data.sueldo ?? ""),
          ubicacion: data.ubicacion ?? "",
          categoria: data.categoria ?? "",
          horario: data.horario ?? "",
          descripcion: data.descripcion ?? "",
          requisitos: data.requisitos ?? "",
          prestaciones: data.prestaciones ?? "",
          medio: medio,
          telefono: data.telefono_contacto || "",
          estado: data.estado,
        });
      }

      setCargando(false);
    }

    cargarVacante();
    return () => {
      ignorar = true;
    };
  }, [id, modoEdicion, perfil.id]);

  // Guarda lo que la persona escribe o elige en el campo que cambió
  function manejarCambio(evento) {
    setDatos({ ...datos, [evento.target.name]: evento.target.value });
  }

  // Revisa que no haya campos vacíos o solo con espacios
  function hayCamposVacios() {
    if (
      datos.nombre.trim() === "" ||
      datos.ubicacion.trim() === "" ||
      datos.categoria.trim() === "" ||
      datos.descripcion.trim() === "" ||
      datos.requisitos.trim() === "" ||
      datos.prestaciones.trim() === ""
    ) {
      return true;
    }

    // El teléfono solo es obligatorio si eligen postulaciones por teléfono
    if (aceptaTelefono && datos.telefono.trim() === "") {
      return true;
    }

    return false;
  }

  async function guardarVacante(evento) {
    evento.preventDefault();
    setMensajeError("");

    if (hayCamposVacios()) {
      setMensajeError("Completa todos los campos obligatorios.");
      return;
    }

    if (!Number.isFinite(Number(datos.sueldo)) || Number(datos.sueldo) <= 0 || Number(datos.sueldo) > 99999999.99 || !datos.horario || !datos.medio || !datos.estado) {
      setMensajeError("Revisa el sueldo y selecciona todas las opciones obligatorias.");
      return;
    }
    if (aceptaTelefono && (!/^\+?[0-9 ()-]+$/.test(datos.telefono.trim()) || !/^\d{10,15}$/.test(datos.telefono.replace(/\D/g, "")))) {
      setMensajeError("Escribe un teléfono válido de 10 a 15 dígitos.");
      return;
    }

    setEnviando(true);

    const vacante = {
      titulo: datos.nombre.trim(),
      sueldo: Number(datos.sueldo),
      ubicacion: datos.ubicacion.trim(),
      categoria: datos.categoria.trim(),
      horario: datos.horario,
      descripcion: datos.descripcion.trim(),
      requisitos: datos.requisitos.trim(),
      prestaciones: datos.prestaciones.trim(),
      medio_postulacion: datos.medio,
      telefono_contacto: aceptaTelefono ? datos.telefono.trim() : null,
      estado: datos.estado,
    };

    let resultado;

    if (modoEdicion) {
      resultado = await supabase
        .from("vacantes")
        .update(vacante)
        .eq("id", id)
        .eq("empresa_id", perfil.id)
        .select("id");
    } else {
      resultado = await supabase
        .from("vacantes")
        .insert({ ...vacante, empresa_id: perfil.id })
        .select("id");
    }

    // Si las políticas de Supabase no permiten el cambio, data viene vacío
    if (resultado.error || !resultado.data?.length) {
      setMensajeError("No pudimos guardar la vacante. Revisa que hayas iniciado sesión como empresa e intenta de nuevo.");
      setEnviando(false);
    } else {
      navigate("/empresa-vacantes");
    }
  }

  let contenido;

  if (cargando) {
    contenido = <p role="status">Cargando vacante…</p>;
  } else if (errorCarga) {
    contenido = (
      <p role="status">
        No pudimos cargar la vacante. Intenta de nuevo más tarde.
      </p>
    );
  } else {
    contenido = (
      <form onSubmit={guardarVacante}>

        <section className="vacante-ampliada">
          <h2>Datos de la vacante</h2>
          <div className="campos">
            <div className="campo">
              <label htmlFor="nombre">Nombre</label>
              <input type="text" id="nombre" name="nombre" placeholder="Ej. Recepcionista"
                value={datos.nombre} onChange={manejarCambio} required />
            </div>
            <div className="campo">
              <label htmlFor="sueldo">Sueldo</label>
              <input type="number" id="sueldo" name="sueldo" placeholder="Ej. 8000" min="0.01" max="99999999.99" step="0.01"
                value={datos.sueldo} onChange={manejarCambio} required />
            </div>
            <div className="campo">
              <label htmlFor="ubicacion">Ubicación de la vacante</label>
              <input type="text" id="ubicacion" name="ubicacion" placeholder="Ej. Monterrey, Nuevo León"
                value={datos.ubicacion} onChange={manejarCambio} required />
            </div>
            <div className="campo">
              <label htmlFor="categoria">Categoría</label>
              <input type="text" id="categoria" name="categoria" placeholder="Ej. Atención al cliente"
                value={datos.categoria} onChange={manejarCambio} required />
            </div>
            <div className="campo">
              <label htmlFor="horario">Horario</label>
              <select id="horario" name="horario" value={datos.horario} onChange={manejarCambio} required>
                <option value="">Selecciona un horario</option>
                <option>Matutino</option>
                <option>Vespertino</option>
                <option>Medio tiempo</option>
                <option>Fines de semana</option>
              </select>
            </div>
            <div className="campo campo-completo">
              <label htmlFor="descripcion">Descripción</label>
              <textarea id="descripcion" name="descripcion" rows="4" placeholder="Describe las actividades del puesto"
                value={datos.descripcion} onChange={manejarCambio} required></textarea>
            </div>
            <div className="campo campo-completo">
              <label htmlFor="requisitos">Requisitos</label>
              <textarea id="requisitos" name="requisitos" rows="2" placeholder="Ej. Secundaria terminada"
                value={datos.requisitos} onChange={manejarCambio} required></textarea>
            </div>
            <div className="campo campo-completo">
              <label htmlFor="prestaciones">Prestaciones</label>
              <textarea id="prestaciones" name="prestaciones" rows="2" placeholder="Ej. Prestaciones de ley"
                value={datos.prestaciones} onChange={manejarCambio} required></textarea>
            </div>
          </div>
        </section>

        <section className="vacante-ampliada">
          <h2>Solicitudes</h2>
          <fieldset className="opciones">
            <legend>Medio de postulación</legend>
            <label className="opcion">
              <input type="radio" name="medio" value="plataforma" id="medioPlataforma"
                checked={datos.medio === "plataforma"} onChange={manejarCambio} required /> Plataforma
            </label>
            <label className="opcion">
              <input type="radio" name="medio" value="telefono" id="medioTelefono"
                checked={datos.medio === "telefono"} onChange={manejarCambio} /> Teléfono
            </label>
            <label className="opcion">
              <input type="radio" name="medio" value="ambos" id="medioAmbos"
                checked={datos.medio === "ambos"} onChange={manejarCambio} /> Ambos
            </label>
          </fieldset>
          {aceptaTelefono && (
            <div className="campo">
              <label htmlFor="telefono">Teléfono</label>
              <input type="tel" id="telefono" name="telefono" placeholder="Ej. 81 1234 5678"
                value={datos.telefono} onChange={manejarCambio} required />
            </div>
          )}
        </section>

        <section className="vacante-ampliada">
          <fieldset className="opciones">
            <legend>Estado de la vacante</legend>
            <label className="opcion">
              <input type="radio" name="estado" value="activa"
                checked={datos.estado === "activa"} onChange={manejarCambio} required /> Activa
            </label>
            <label className="opcion">
              <input type="radio" name="estado" value="pausada"
                checked={datos.estado === "pausada"} onChange={manejarCambio} /> Pausada
            </label>
            <label className="opcion">
              <input type="radio" name="estado" value="cerrada"
                checked={datos.estado === "cerrada"} onChange={manejarCambio} /> Cerrada
            </label>
          </fieldset>
        </section>

        {mensajeError && (
          <p className="aviso" role="alert">{mensajeError}</p>
        )}

        <div className="botones">
          <button className="btn btn-primario btn-auto" type="submit" disabled={enviando}>
            {enviando ? "Guardando…" : modoEdicion ? "Guardar cambios" : "Publicar vacante"}
          </button>
        </div>

      </form>
    );
  }

  return (
    <main id="principal" className="principal">
      <div className="atras-detalle">
        <Link to="/empresa-vacantes" className="btn btn-secundario">Atrás</Link>
      </div>
      <div className="contenedor">
        <div className="encabezado-pagina">
          <h1 className="titulo-pagina">Información vacante</h1>
          <p>Todos los datos son obligatorios para la publicación de la vacante.</p>
        </div>

        {contenido}
      </div>
    </main>
  );
}

export default PublicarVacante;
