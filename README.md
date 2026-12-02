amac-react

Bolsa de trabajo de AMAC para personas adultas mayores. Los candidatos buscan vacantes, se postulan y ven sus solicitudes. Las empresas publican vacantes y revisan quién se postuló.

Vercel: COMPLETAR
Video: COMPLETAR
Diapositivas: COMPLETAR

Integrantes

- Andrea Díaz de León Arrambide: proyecto base con React y Vite, pasar el HTML a componentes (header, footer, layouts), mis solicitudes y cancelar.
- María José Paz: conexión con Supabase y AuthContext, login y cerrar sesión, registro de candidato, registro de empresa, header según la sesión.
- Jesica Galeana: publicar y editar vacante, mis vacantes (pausar, reactivar, cerrar), solicitudes recibidas y cambio de estatus, medio de postulación, accesibilidad en móvil.
- Roberta Montalvo: CSS base, listado de vacantes, buscador y filtros, detalle de vacante con botón de llamar, postularme, datos de prueba en Supabase, política para volver a postularse, vercel.json.

Tecnologías

React con Vite, React Router, Supabase (base de datos, login y RLS), Vercel, lucide-react para íconos y CSS sin frameworks.

Cómo correrlo

Se necesita Node 20 o más.

1. git clone https://github.com/andreadiazdla/amac-react.git
2. cd amac-react
3. npm install
4. Crear un archivo .env.local en la raíz con VITE_SUPABASE_URL y VITE_SUPABASE_PUBLISHABLE_KEY (están en Supabase, Project Settings, API Keys). Este archivo no se sube a GitHub. En Vercel están las mismas variables en Environment Variables.
5. npm run dev y abrir http://localhost:5173

Cuentas de prueba

- Candidato aprobado: COMPLETAR / COMPLETAR
- Candidato sin aprobar: COMPLETAR / COMPLETAR
- Empresa (Grupo Empresarial del Norte): norte.prueba@amac.com / COMPLETAR
- Empresa (Centro Médico San José): sanjose.prueba@amac.com / COMPLETAR

Para aprobar un candidato se cambia aprobado a true en la tabla perfiles desde el Table Editor.

Base de datos

![Diagrama](docs/diagrama-bd.png)

Hay 3 tablas. perfiles guarda un perfil por usuario con su rol y si está aprobado, y se crea solo al registrarse con el trigger crear_perfil. vacantes guarda las vacantes de cada empresa, que pueden estar activas, pausadas o cerradas. solicitudes une un candidato con una vacante y tiene unique (vacante_id, candidato_id) para que nadie se postule dos veces.

El SQL completo está en supabase/esquema.sql.

Políticas RLS

RLS está activado en las 3 tablas, así que aunque alguien cambie cosas desde el navegador la base no lo deja ver ni modificar datos que no son suyos.

perfiles
- Cada quien ve su perfil: solo ves el tuyo.
- Todos ven los perfiles de empresas: para mostrar el nombre de la empresa en las vacantes.
- La empresa ve a quien aplicó a sus vacantes: solo los candidatos que se postularon con ella.
- Cada quien edita su perfil: solo el tuyo, y no te puedes cambiar el rol ni aprobarte solo.

vacantes
- Ver vacantes activas o las propias: todos ven las activas y la empresa ve todas las suyas.
- El candidato sigue viendo las vacantes a las que aplicó, aunque se pausen.
- Solo empresas publican, a su nombre.
- La empresa edita sus vacantes, solo las suyas.

solicitudes
- Candidato ve las suyas y la empresa ve las de sus vacantes.
- Solo candidatos aprobados se postulan: si alguien no aprobado intenta el insert, la base lo rechaza.
- Candidato cancela si no está resuelta: solo si está Enviada o En revisión.
- Empresa cambia el estatus: solo de sus vacantes y solo a En revisión, Aceptada o Rechazada.
- Candidato borra sus solicitudes canceladas (la agregamos nosotras): para poder volver a postularse después de cancelar. Como el unique no deja dos solicitudes iguales, al postularse otra vez se borra la cancelada y se crea una nueva. Solo se pueden borrar las propias y solo si están canceladas.

Requerimientos

| RF | Qué es | Estado |
|---|---|---|
| RF-001 | Listado de vacantes activas | Completo |
| RF-002, RF-007 | Búsqueda y filtros | Completo |
| RF-003, RF-051 | Detalle de vacante y botón de llamar | Completo |
| RF-011, RF-012, RF-013 | Registro de candidato | Completo |
| RF-008, RF-009 | Iniciar y cerrar sesión | Completo |
| RF-004, RF-054 | Postularme | Completo |
| RF-005, RF-006 | Mis solicitudes y cancelar | Completo |
| RF-015 | Registro de empresa | Completo |
| RF-019 | Publicar vacante | Completo |
| RF-020, RF-021 | Mis vacantes | Completo |
| RF-022, RF-024 | Solicitudes recibidas | Completo |
| RF-010 | Rutas protegidas por rol | Completo |

Extras: editar vacantes, volver a postularse después de cancelar y elegir si la vacante recibe postulaciones por la página, por teléfono o ambas.
