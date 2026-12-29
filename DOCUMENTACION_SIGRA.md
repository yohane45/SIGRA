# Documentación general de SIGRA

**Tipo de documento:** explicación funcional y técnica del estado actual del proyecto  
**Fecha de revisión:** 28 de diciembre de 2026  
**Alcance:** describe el código que existe en el repositorio en esta fecha. No implica que todas las pantallas sean todavía funciones completas ni que el sistema esté listo para producción.

## 1. Resumen en lenguaje sencillo

SIGRA es un prototipo de aplicación web para apoyar actividades relacionadas con Seguridad y Salud en el Trabajo (SST). Reúne pantallas para registrar y consultar riesgos, inspecciones, incidentes, capacitaciones, documentos, trabajadores, exámenes médicos, incapacidades y programas de vigilancia.

La interfaz está construida principalmente con HTML y CSS. JavaScript agrega interacciones, validaciones sencillas, cálculos y almacenamiento en el navegador. Actualmente no se observa un servidor de aplicación, una base de datos central ni servicios API en el repositorio. Por eso, los registros guardados con `localStorage` pertenecen al navegador y al dispositivo desde los que se usa el prototipo.

## 2. ¿Qué es, para qué sirve y por qué existe?

### ¿Qué es?

Una aplicación web estática organizada en páginas HTML conectadas entre sí. Cada módulo presenta formularios, tablas, tarjetas o gráficos para una actividad específica de SST.

### ¿Para qué sirve?

En su estado actual, sirve principalmente para:

- Explorar una propuesta de sistema de gestión SST.
- Probar interfaces y flujos de captura de información.
- Practicar HTML, CSS, JavaScript, formularios y almacenamiento del navegador.
- Demostrar algunos procesos, como evaluar riesgos, registrar trabajadores y administrar incapacidades.

### ¿Por qué se construyó?

El proyecto busca reunir en una misma interfaz procesos que suelen manejarse en herramientas separadas. Su README lo presenta como un proyecto educativo con la intención de crecer y, eventualmente, llegar a ser utilizado.

### ¿Quiénes podrían usarlo?

Las pantallas representan perfiles de administración, gerencia, equipo SST, recursos humanos y trabajadores. Esos perfiles aparecen en el formulario de ingreso, pero todavía no conforman un sistema real de cuentas y permisos: la validación del usuario ocurre en el cliente.

## 3. ¿Cómo funciona la aplicación?

1. El navegador abre `index.html` o una página dentro de `pages/`.
2. El HTML define la estructura: menú, encabezados, tablas, campos y botones.
3. Las hojas CSS dan formato a los elementos y adaptan algunos diseños a pantallas pequeñas.
4. Los archivos JavaScript conectados a cada página escuchan acciones del usuario. Según el módulo, pueden validar campos, calcular valores, actualizar una tabla, cambiar de página o guardar información.
5. La mayoría de los datos se serializa como JSON en `localStorage`. Para algunos datos temporales de la sesión se usa `sessionStorage`.
6. Algunas páginas leen esos valores para mostrar registros creados previamente en el mismo navegador.

### Tecnologías y dependencias visibles

- **HTML:** estructura de páginas y formularios.
- **CSS:** estilos globales y estilos específicos de cada módulo.
- **JavaScript del navegador:** lógica de presentación y persistencia local.
- **Bootstrap Icons:** iconos cargados desde jsDelivr.
- **Chart.js:** gráficos de indicadores cargados desde CDN.
- **PDF locales:** referencias normativas guardadas en `assets/docs/`.

No se encontraron manifiestos de dependencias o herramientas de compilación como `package.json`, ni una API o configuración de base de datos en el repositorio. La aplicación no requiere una compilación para que se interprete el HTML, aunque depende de que las rutas, el navegador y los recursos externos estén disponibles.

## 4. Organización de carpetas

| Ubicación | Qué contiene | Para qué se usa |
|---|---|---|
| [`index.html`](./index.html) | Página principal | Dashboard y datos generales de la empresa. |
| [`pages/`](./pages/) | Páginas HTML de los módulos | Formularios, listados, consultas y vistas de la aplicación. |
| [`assets/css/`](./assets/css/) | Estilos | Apariencia común y específica por pantalla. |
| [`assets/js/`](./assets/js/) | Lógica del cliente | Interacciones, cálculos y almacenamiento en el navegador. |
| [`assets/img/`](./assets/img/) | Imágenes | Logo, avatar y fondo de ingreso. |
| [`assets/icons/`](./assets/icons/) | Icono del sitio | Favicon. |
| [`assets/docs/`](./assets/docs/) | Documentos PDF | Referencias legales y técnicas incluidas en el proyecto. |
| [`respaldos/`](./respaldos/) | Copia de una pantalla | Respaldo de la vista de investigación de incidentes; no es la página activa. |

El [`README.md`](./README.md) actual es una presentación breve del propósito educativo, no una guía técnica de instalación o uso.

## 5. Recorrido por las pantallas

### Inicio y acceso

- **Dashboard — [`index.html`](./index.html):** presenta accesos a módulos, tarjetas con cifras, actividades recientes, pendientes, espacios para gráficos y un formulario con información de la empresa.
- **Inicio de sesión — [`pages/login.html`](./pages/login.html):** solicita usuario, rol y contraseña. [`assets/js/login.js`](./assets/js/login.js) compara las credenciales con una lista fija en el propio JavaScript y almacena el usuario y el rol en la sesión del navegador. Es una demostración, no autenticación segura.
- **Perfil — [`pages/perfil.html`](./pages/perfil.html):** muestra textos sobre información personal, cambio de contraseña y permisos. Es una vista informativa; no se encontró lógica para editar esos datos.

### Riesgos e indicadores

- **Gestión del riesgo — [`pages/riesgos.html`](./pages/riesgos.html):** lista evaluaciones de riesgos guardadas, presenta filtros y controles de acción. [`assets/js/riesgo.js`](./assets/js/riesgo.js) lee `evaluacionesRiesgos`, dibuja filas y limita la presencia de algunos botones según el rol almacenado en `sessionStorage`.
- **Nueva evaluación — [`pages/nueva-evaluacion.html`](./pages/nueva-evaluacion.html):** registra información del peligro, el área, la persona que reporta, controles y valores de evaluación. [`assets/js/nueva-evaluacion.js`](./assets/js/nueva-evaluacion.js) actualiza el catálogo de peligros y calcula los niveles.
- **Indicadores — [`pages/indicadores.html`](./pages/indicadores.html):** presenta totales y gráficos de riesgos. [`assets/js/indicadores.js`](./assets/js/indicadores.js) lee `evaluacionesRiesgos`, cuenta clasificaciones, niveles y áreas, y crea gráficos con Chart.js.

La evaluación de riesgo implementa estas operaciones: **NP = ND × NE** y **NR = NP × NC**. El código clasifica NP como Muy Alto, Alto, Medio o Bajo; y NR como niveles I, II, III o IV, con interpretaciones como “No aceptable” o “Mejorable”. Los valores usados están en el formulario y en el script; esta explicación describe el algoritmo implementado, no constituye una validación normativa independiente.

### Inspecciones

- **Lista — [`pages/inspecciones.html`](./pages/inspecciones.html):** presenta filtros, una tabla y acceso al formulario de nueva inspección.
- **Registro — [`pages/nueva-inspeccion.html`](./pages/nueva-inspeccion.html):** captura tipo, área, fecha, responsable y objetivo. [`assets/js/nueva-inspeccion.js`](./assets/js/nueva-inspeccion.js) valida esos campos y almacena registros en `inspecciones`.
- [`assets/js/inspecciones.js`](./assets/js/inspecciones.js) carga las inspecciones guardadas y controla la navegación y el modal normativo. Los botones de ver, editar y eliminar que se muestran en las filas no tienen una operación asociada en ese script.

### Incidentes e investigación

- **Lista — [`pages/incidentes.html`](./pages/incidentes.html):** permite consultar los incidentes guardados y aplicar filtros. [`assets/js/incidentes.js`](./assets/js/incidentes.js) normaliza el texto de búsqueda y abre el formulario de registro o la vista de investigación.
- **Registro — [`pages/nuevo-incidente.html`](./pages/nuevo-incidente.html):** captura tipo de evento, origen, gravedad, área, fecha, datos de la persona afectada y descripción. [`assets/js/nuevo-incidente.js`](./assets/js/nuevo-incidente.js) habilita origen y gravedad cuando el evento es un accidente y guarda en `incidentes`.
- **Investigación — [`pages/investigacion-incidente.html`](./pages/investigacion-incidente.html):** recibe el ID del incidente en la URL y muestra sus datos. [`assets/js/investigacion-incidente.js`](./assets/js/investigacion-incidente.js) lo busca en el almacenamiento local. La pantalla actual es de consulta; no incluye un formulario para capturar y persistir una investigación completa.

### Capacitaciones

- **Lista — [`pages/capacitaciones.html`](./pages/capacitaciones.html):** contiene filtros, tabla, acceso a una nueva capacitación y modal normativo.
- **Registro — [`pages/nueva-capacitacion.html`](./pages/nueva-capacitacion.html):** presenta campos para tema, tipo, área, fecha, hora, responsable, modalidad, duración, objetivo y descripción.
- [`assets/js/capacitaciones.js`](./assets/js/capacitaciones.js) abre la pantalla de registro y controla el modal. [`assets/js/nueva-capacitacion.js`](./assets/js/nueva-capacitacion.js) controla cancelar; no se encontró en ese archivo una rutina que guarde el formulario. La persistencia de capacitaciones no está conectada actualmente.

### Gestión documental

- **Lista — [`pages/documental.html`](./pages/documental.html):** presenta filtros, tabla y modal normativo.
- **Registro — [`pages/nuevo-documento.html`](./pages/nuevo-documento.html):** solicita metadatos y un archivo.
- [`assets/js/documental.js`](./assets/js/documental.js) gestiona navegación y modal. [`assets/js/nuevo-documento.js`](./assets/js/nuevo-documento.js) valida metadatos y extensión, y guarda información en `documentos`. El valor `archivo` que guarda es el nombre del archivo seleccionado; el contenido no se almacena en este flujo. La lista no tiene un script que cargue los documentos guardados.

### Gestión médica

- **Inicio médico — [`pages/medica.html`](./pages/medica.html):** enlaza exámenes, historial, seguimiento, incapacidades y programas de vigilancia; además carga la tabla de exámenes. [`assets/js/medica.js`](./assets/js/medica.js) realiza estas navegaciones y combina exámenes y seguimientos para mostrar información.
- **Nuevo examen — [`pages/nuevo-examen.html`](./pages/nuevo-examen.html):** registra persona, documento, cargo, área, tipo de examen, fecha, centro médico, concepto de aptitud y seguimiento. [`assets/js/nuevo-examen.js`](./assets/js/nuevo-examen.js) valida datos y guarda en `examenesMedicos`. Si se selecciona un archivo, guarda su nombre.
- **Historial — [`pages/historial-medico.html`](./pages/historial-medico.html):** busca exámenes por documento y muestra los registros encontrados. [`assets/js/historial-medico.js`](./assets/js/historial-medico.js) consulta `examenesMedicos`.
- **Seguimiento — [`pages/seguimiento-medico.html`](./pages/seguimiento-medico.html):** busca un trabajador por documento, carga restricciones y permite asociarlo con uno o más programas de vigilancia. [`assets/js/seguimiento-medico.js`](./assets/js/seguimiento-medico.js) guarda en `seguimientosMedicos`.
- **Programas de vigilancia — [`pages/pve.html`](./pages/pve.html):** permite elegir un programa y listar las personas asociadas. [`assets/js/pve.js`](./assets/js/pve.js) filtra los registros de `seguimientosMedicos`.
- **Incapacidades — [`pages/incapacidades.html`](./pages/incapacidades.html):** permite consultar al trabajador, calcular días entre fechas, registrar, editar, consultar y finalizar incapacidades. [`assets/js/incapacidades.js`](./assets/js/incapacidades.js) relaciona el registro con trabajadores y vinculaciones, guarda en `incapacidades` y puede convertir un soporte a Base64 para conservarlo en el navegador.

Estos módulos manejan datos personales y relacionados con salud. El almacenamiento local y la autenticación actual no son apropiados para proteger información médica real o compartirla entre usuarios.

### Trabajadores y vinculaciones

- **Trabajadores — [`pages/trabajadores.html`](./pages/trabajadores.html):** muestra y filtra personas por nombre y documento. [`assets/js/trabajadores.js`](./assets/js/trabajadores.js) lee `trabajadores` y muestra su vinculación activa; la tabla indica “Sin acciones” para cada persona.
- **Nuevo trabajador — [`pages/nuevo-trabajador.html`](./pages/nuevo-trabajador.html):** registra documento, nombres y apellidos. [`assets/js/nuevo-trabajador.js`](./assets/js/nuevo-trabajador.js) evita duplicados por tipo y número de documento, asigna un identificador y continúa a vinculaciones.
- **Vinculaciones — [`pages/vinculaciones.html`](./pages/vinculaciones.html):** permite asociar un trabajador a una empresa, cargo, área, modalidad, fechas y estado. [`assets/js/vinculaciones.js`](./assets/js/vinculaciones.js) registra, edita e inactiva vinculaciones, valida que el trabajador exista y evita más de una vinculación activa.

### Otras páginas y respaldos

- [`pages/incapacidades.html`](./pages/incapacidades.html), [`pages/seguimiento-medico.html`](./pages/seguimiento-medico.html), [`pages/pve.html`](./pages/pve.html), [`pages/historial-medico.html`](./pages/historial-medico.html) y [`pages/perfil.html`](./pages/perfil.html) son páginas auxiliares de los módulos ya descritos.
- [`respaldos/respaldo-investigacion-incidentes.html`](./respaldos/respaldo-investigacion-incidentes.html) es un archivo de respaldo, no la vista a la que apunta la navegación normal.

## 6. Archivos JavaScript: mapa rápido

| Archivo | Responsabilidad principal |
|---|---|
| [`assets/js/dashboard.js`](./assets/js/dashboard.js) | Cargar y guardar información de la empresa. |
| [`assets/js/login.js`](./assets/js/login.js) | Validar las cuentas de demostración y guardar usuario/rol en la sesión del navegador. |
| [`assets/js/riesgo.js`](./assets/js/riesgo.js) | Renderizar evaluaciones, mostrar acciones por rol y filtrar la tabla. |
| [`assets/js/nueva-evaluacion.js`](./assets/js/nueva-evaluacion.js) | Catálogo de peligros, cálculo de NP/NR y almacenamiento de evaluaciones. |
| [`assets/js/indicadores.js`](./assets/js/indicadores.js) | Calcular indicadores y crear gráficos de riesgos. |
| [`assets/js/inspecciones.js`](./assets/js/inspecciones.js) | Cargar la tabla, navegar al formulario y abrir/cerrar el modal normativo. |
| [`assets/js/nueva-inspeccion.js`](./assets/js/nueva-inspeccion.js) | Validar y almacenar inspecciones. |
| [`assets/js/incidentes.js`](./assets/js/incidentes.js) | Listar y filtrar incidentes, gestionar el modal y abrir investigación. |
| [`assets/js/nuevo-incidente.js`](./assets/js/nuevo-incidente.js) | Capturar y guardar incidentes. |
| [`assets/js/investigacion-incidente.js`](./assets/js/investigacion-incidente.js) | Leer el ID de la URL y mostrar el incidente seleccionado. |
| [`assets/js/capacitaciones.js`](./assets/js/capacitaciones.js) | Navegación de capacitaciones y modal normativo. |
| [`assets/js/nueva-capacitacion.js`](./assets/js/nueva-capacitacion.js) | Cancelar y volver a la lista de capacitaciones. |
| [`assets/js/documental.js`](./assets/js/documental.js) | Navegación documental y modal normativo. |
| [`assets/js/nuevo-documento.js`](./assets/js/nuevo-documento.js) | Validar metadatos y archivo, y guardar metadatos del documento. |
| [`assets/js/medica.js`](./assets/js/medica.js) | Navegación médica, tabla de exámenes y modal normativo. |
| [`assets/js/nuevo-examen.js`](./assets/js/nuevo-examen.js) | Validar y guardar exámenes médicos. |
| [`assets/js/historial-medico.js`](./assets/js/historial-medico.js) | Buscar y mostrar exámenes por documento. |
| [`assets/js/seguimiento-medico.js`](./assets/js/seguimiento-medico.js) | Consultar y guardar programas de vigilancia por trabajador. |
| [`assets/js/pve.js`](./assets/js/pve.js) | Filtrar trabajadores vinculados a un programa de vigilancia. |
| [`assets/js/incapacidades.js`](./assets/js/incapacidades.js) | Registro, consulta, edición, soporte y finalización de incapacidades. |
| [`assets/js/trabajadores.js`](./assets/js/trabajadores.js) | Listar/filtrar trabajadores y navegar a registro o vinculaciones. |
| [`assets/js/nuevo-trabajador.js`](./assets/js/nuevo-trabajador.js) | Validar duplicados y guardar trabajadores. |
| [`assets/js/vinculaciones.js`](./assets/js/vinculaciones.js) | Registrar, editar, inactivar y listar vinculaciones. |

## 7. Estilos, imágenes e información normativa

### CSS

Los estilos se dividen en tres capas comunes y hojas específicas:

- **Base compartida:** [`assets/css/variables.css`](./assets/css/variables.css) define colores, tipografía, espaciados, bordes y sombras; [`assets/css/styles.css`](./assets/css/styles.css) define layout, menú, contenido y estados; [`assets/css/components.css`](./assets/css/components.css) reúne superficies, botones, formularios, campos y elementos reutilizables.
- **Dashboard:** [`assets/css/dashboard.css`](./assets/css/dashboard.css).
- **Módulos:** `capacitaciones.css`, `documental.css`, `historial-medico.css`, `incapacidades.css`, `incidentes.css`, `indicadores.css`, `inspecciones.css`, `investigacion-incidente.css`, `login.css`, `medica.css`, `nueva-capacitacion.css`, `nuevo-documento.css`, `nuevo-examen.css`, `nuevo-incidente.css`, `nuevo-trabajador.css`, `riesgos.css`, `seguimiento-medico.css`, `trabajadores.css` y `vinculaciones.css`, todos dentro de [`assets/css/`](./assets/css/).

Las páginas cargan la base común y el estilo de su módulo para mantener una apariencia similar. Algunas pantallas comparten hojas, por ejemplo, páginas de incidentes e inspecciones.

### Imágenes y documentos

`assets/img/` contiene el logo, avatar y fondo del login; `assets/icons/favicon.svg` es el icono del sitio. En `assets/docs/` se encuentran los PDF `Decreto1072_2015.pdf`, `GTC-45-2012.pdf`, `NTC_4114.pdf`, `Resolucion0312_2019.pdf`, `Resolucion1401_2007.pdf` y `Resolucion1890_2025.pdf`. Son referencias disponibles desde la interfaz; su inclusión no significa que cada requisito normativo esté implementado o verificado.

## 8. Datos: dónde se guardan y cómo se relacionan

`localStorage` es una pequeña zona de almacenamiento del navegador, compartida por las páginas del mismo origen. En este proyecto se usa como sustituto temporal de una base de datos. Los datos no se sincronizan entre computadoras o navegadores, y pueden perderse si se limpian los datos del navegador.

| Clave | Información guardada | Relación o uso |
|---|---|---|
| `informacionEmpresa` | Nombre, NIT, actividad, número de trabajadores y fecha de actualización. | Formulario del Dashboard. |
| `evaluacionesRiesgos` | Datos del peligro, área, persona que reporta, ND/NE/NC, NP/NR, interpretación y estado. | Lista de riesgos e indicadores. |
| `inspecciones` | ID, fecha, tipo, área, responsable, estado y objetivo. | Tabla de inspecciones. |
| `incidentes` | ID, información general, datos del evento e investigación inicial. | Lista y vista de investigación. |
| `documentos` | ID y metadatos como nombre, tipo, área, versión, estado y nombre del archivo. | Registro documental; el archivo no se conserva en ese flujo. |
| `examenesMedicos` | Datos personales/laborales, examen, fecha, concepto y seguimiento. | Panel médico, historial y seguimiento. |
| `seguimientosMedicos` | Documento, nombre y lista de programas de vigilancia. | Seguimiento y consulta PVE. |
| `trabajadores` | ID, tipo/número de documento, nombres y apellidos. | Lista y formularios de módulos relacionados. |
| `vinculaciones` | Trabajador, empresa, cargo, área, modalidad, fechas y estado. | Datos laborales y validación de incapacidades. |
| `incapacidades` | Trabajador, fechas, días, certificado, estado, observaciones y soporte opcional. | Listado, consulta, edición y finalización. |

`sessionStorage` se usa para `usuarioActual` y `rolUsuario` en el login de demostración y para `trabajadorParaVincular`, un identificador temporal que conecta el registro de un trabajador con la pantalla de vinculaciones.

## 9. ¿Qué está terminado y qué está a medio camino?

El repositorio combina pantallas funcionales con secciones de demostración. Entre las operaciones conectadas se encuentran el registro y consulta local de riesgos, inspecciones, incidentes, exámenes, seguimientos, trabajadores, vinculaciones e incapacidades. También hay cálculos de riesgo y días de incapacidad, filtros y gráficos de riesgo.

Otras áreas todavía muestran estructura o controles de interfaz sin todo el comportamiento esperado: autenticación real, persistencia de capacitaciones, carga/consulta documental completa, investigación de incidentes editable, acciones reales de inspecciones y datos dinámicos del dashboard. Por ello es más preciso describir SIGRA como un **prototipo funcional parcial** que como un sistema desplegable.

## 10. Glosario breve

- **SST:** Seguridad y Salud en el Trabajo.
- **GTC 45:** guía usada en el proyecto como referencia para identificar peligros y evaluar riesgos.
- **ND:** Nivel de Deficiencia.
- **NE:** Nivel de Exposición.
- **NP:** Nivel de Probabilidad, calculado en el código como ND por NE.
- **NC:** Nivel de Consecuencia.
- **NR:** Nivel de Riesgo, calculado como NP por NC.
- **PVE:** Programa de Vigilancia Epidemiológica.
- **HTML:** lenguaje que organiza el contenido de las páginas.
- **CSS:** reglas visuales de color, tamaño, distribución y adaptación de la interfaz.
- **JavaScript:** lógica que reacciona a eventos y conecta formularios con datos.
- **`localStorage`:** almacenamiento persistente local del navegador.
- **`sessionStorage`:** almacenamiento del navegador asociado a la pestaña/sesión.
- **CDN:** servicio externo desde el que se cargan bibliotecas o recursos, como Bootstrap Icons y Chart.js.

## Anexo A. Revisión del proyecto realizada anteriormente

La siguiente revisión fue realizada sobre el estado del repositorio antes de crear este documento. Se conserva aquí como anexo y no como una lista de cambios ya aplicados.

### Hallazgos

1. **El inicio y el cierre de sesión tienen rutas rotas.** La pantalla existe en `pages/login.html`, pero el menú apunta a `login.html` en la raíz y desde las páginas a `../login.html`. Además, el acceso exitoso redirige a una URL fija de Live Server, que no funcionará al desplegar el proyecto. También está rota la ruta CSS de `pages/perfil.html`.

2. **El login es solo demostrativo, no protege el sistema.** Las cuentas y contraseñas están en JavaScript —todas usan `123456`— y el rol se guarda en `sessionStorage`. Eso puede servir para probar pantallas, pero no es autenticación ni autorización segura; antes de manejar información real, especialmente médica y laboral, hará falta validación en un servidor.

3. **Hay riesgo de inyección de HTML al mostrar datos ingresados.** Datos como nombres y campos de evaluaciones se interpolan directamente en `innerHTML` en `assets/js/trabajadores.js`, `assets/js/medica.js` y `assets/js/riesgo.js`. Conviene crear celdas y asignar texto con `textContent` para evitar interpretar esos valores como HTML.

4. **La investigación de incidentes no permite registrar una investigación.** Desde la lista se abre esa pantalla, pero solo muestra datos del incidente y su estado; el script los carga, pero no guarda causas ni acciones correctivas. El registro inicial crea una investigación vacía.

5. **Los filtros de riesgos no incluyen los registros guardados dinámicamente.** `riesgo.js` obtiene las filas antes de agregar las evaluaciones almacenadas; luego filtra esa lista inicial. Por eso, las evaluaciones agregadas desde `localStorage` pueden aparecer, pero no responder a los filtros.

6. **Algunas cargas de archivo guardan solo el nombre, no el archivo.** Gestión documental guarda `archivo.name` y los exámenes médicos hacen lo mismo. Tras guardar, el contenido no queda disponible desde la aplicación. Es distinto al flujo de incapacidades, que sí usa `FileReader`.

7. **El dashboard muestra cifras estáticas.** Los indicadores visibles —por ejemplo, 125 inspecciones y porcentajes de cambio— están escritos directamente en `index.html`, mientras que `dashboard.js` solo recupera la información de la empresa. Al no reflejar los registros de las demás pantallas, las cifras podrían ser engañosas.

### Sugerencia de orden de mejora

Primero corregir las rutas; después, completar el flujo de investigación y el filtrado. Antes de pensar en uso real, conviene reemplazar el login de demostración, evitar la interpolación de datos en HTML y definir dónde se guardarán y protegerán los datos y archivos.

### Comprobaciones de aquella revisión

- Los 23 archivos JavaScript pasaron la comprobación de sintaxis.
- La revisión estática de referencias locales encontró las rutas rotas mencionadas.
- No se encontraron pruebas automatizadas en el repositorio.
