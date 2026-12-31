console.log("investigacion-incidente.js cargado");

// ===========================
// RECUPERAR ID DEL INCIDENTE
// ===========================

const parametros = new URLSearchParams(window.location.search);
const idIncidente = parametros.get("id");
console.log("ID del incidente:", idIncidente);

// ===========================
// BUSCAR INCIDENTE EN LOCALSTORAGE
// ===========================

const incidentes = JSON.parse(
    localStorage.getItem("incidentes") || "[]"
);
const incidenteSeleccionado = incidentes.find(incidente => incidente.id === idIncidente
);

// =========================
// VALIDAR INCIDENTE
// =========================

if (!idIncidente || !incidenteSeleccionado) {
    alert("No se encontro el incidente seleccionado.");
} else {
    console.log("incidente recuperado:", incidenteSeleccionado);

    // RECUPERAR INFORMACION GENERAL

    const informacion = incidenteSeleccionado.informacion;

    // MOSTRAR INFORMACION EN LA TERJETA

    document.querySelector("#id-incidente").textContent = incidenteSeleccionado.id;
    document.querySelector("#info-tipo-evento").textContent = informacion.tipoEvento || "--";
    document.querySelector("#info-origen").textContent = informacion.origenEvento || "No aplica";
    document.querySelector("#info-gravedad").textContent = informacion.gravedadAccidente || "No aplica";
    document.querySelector("#info-fecha").textContent = informacion.fecha || "--";
    document.querySelector("#info-area").textContent = informacion.area || "--";
    document.querySelector("#info-accidentado").textContent = informacion.nombreAccidentado || "No aplica";
    document.querySelector("#info-lugar").textContent = informacion.lugar || "--";
    document.querySelector("#info-descripcion").textContent = informacion.descripcion || "Sin descripcion registrada.";

// RECUPERAR INVESTIGACION GUARDADA

const investigacion = incidenteSeleccionado.investigacion || {};

// CARGAR LOS DATOS EN EL FORMULARIO

document.querySelector("#efecto-incidente").value = investigacion.efecto || "";

document.querySelector("#causas-personas").value = investigacion.personas || "";
document.querySelector("#causas-metodos").value = investigacion.metodos || "";
document.querySelector("#causas-equipos").value = investigacion.equipos || "";
document.querySelector("#causas-materiales").value = investigacion.materiales || "";
document.querySelector("#causas-ambientales").value = investigacion.ambientales || "";
document.querySelector("#causas-gestion").value = investigacion.gestion || "";

document.querySelector("#causa-raiz").value = investigacion.causaRaiz || "";
document.querySelector("#acciones-correctivas").value = investigacion.accionesCorrectivas || "";

// MOSTRAR Y ACTUALIZAR ESTADO DE LA INVESTIGACION

const estadoInvestigacion = document.querySelector("#estado-investigacion");
const estadoActual = investigacion.estado || "Pendiente";
estadoInvestigacion.textContent = estadoActual;

// ACTUALIZAR CLASE VISUAL

estadoInvestigacion.classList.remove("pending", "in-progress", "completed");

if (estadoActual === "Pendiente") {
    estadoInvestigacion.classList.add("pending");
} else if (estadoActual === "En investigacion") {
    estadoInvestigacion.classList.add("in-progress");
} else if (estadoActual === "Completada") {
    estadoInvestigacion.classList.add("completed");
}

// ===========================
// BOTON VOLVER A INCIDENTES
// ===========================

const botonVolver = document.querySelector("#volver-incidentes");

if (botonVolver) {
    botonVolver.addEventListener("click", function () {
        window.location.href = "incidentes.html";
    });
}
}

// ======================
// GUARDAR INVESTIGACION
// ======================

const formularioInvestigacion = document.querySelector("#form-investigacion-incidentes");
    if (formularioInvestigacion) {
        formularioInvestigacion.addEventListener("submit", function (evento) {
            evento.preventDefault();
            
            // RECUPERAR LOS INCIDENTES ACTUALES
            let incidentes = JSON.parse(
                localStorage.getItem("incidentes") || "[]"
            );

            // BUSCAR EL INCIDENTE SELECCIONADO
            const indiceIncidente = incidentes.findIndex(
                incidente => incidente.id === idIncidente
            );

            if (indiceIncidente === -1) {
                alert("No se encontro el incidente que se desea actualizar.");
                return;
            }

            // RECUPERAR LOS DATOS DEL FORMULARIO
            const investigacion = {
                efecto: document.querySelector("#efecto-incidente").value.trim(),
                personas: document.querySelector("#causas-personas").value.trim(),
                metodos: document.querySelector("#causas-metodos").value.trim(),
                equipos: document.querySelector("#causas-equipos").value.trim(),
                materiales: document.querySelector("#causas-materiales").value.trim(),
                ambientales: document.querySelector("#causas-ambientales").value.trim(),
                gestion: document.querySelector("#causas-gestion").value.trim(),
                causaRaiz: document.querySelector("#causa-raiz").value.trim(),
                accionesCorrectivas: document.querySelector("#acciones-correctivas").value.trim(),

                // Conservar las acciones correctivas registradas
                acciones: incidentes[indiceIncidente].investigacion?.acciones || []
            };

            // DETERMINAR EL ESTADO DE LA INVESTIGACION
            const camposInvestigacion = Object.values(investigacion);
            const investigacionCompleta = camposInvestigacion.every(
                campo => campo !== ""
            );
            const investigacionVacia = camposInvestigacion.every(
                campo => campo === ""
            );

            if (investigacionVacia) {
                investigacion.estado = "Pendiente";
            } else if (investigacionCompleta) {
                investigacion.estado = "Completada";
            } else {
                investigacion.estado = "En investigacion";
            }

            // ACTUALIZAR EL INCIDENTE SIN ALTERAR SUS DEMAS DATOS
            incidentes[indiceIncidente].investigacion = investigacion;

            // GUARDAR EN LOCALSTORAGES
            localStorage.setItem("incidentes", JSON.stringify(incidentes));

            // ACTUALIZAR EL ESTADO EN PANTALLA
            const estadoVisual = document.querySelector("#estado-investigacion");

            estadoVisual.textContent = investigacion.estado;

            estadoVisual.classList.remove("pending", "in-progress", "completed");

            if (investigacion.estado === "Pendiente") {
                estadoVisual.classList.add("pending");
            } else if (investigacion.estado === "En investigacion") {
                estadoVisual.classList.add("in-progress");
            } else if (investigacion.estado === "Completada") {
                estadoVisual.classList.add("completed");
            }
        });
    }

// =====================================
// GESTIÓN DE ACCIONES CORRECTIVAS
// =====================================

// ELEMENTOS DEL FORMULARIO

const botonAgregarAccion = document.querySelector("#agregar-accion");
const formularioNuevaAccion = document.querySelector("#formulario-nueva-accion");
const botonCancelarAccion = document.querySelector("#cancelar-accion");
const botonGuardarAccion = document.querySelector("#guardar-accion");

const campoNuevaAccion = document.querySelector("#nueva-accion");
const campoResponsableAccion = document.querySelector("#responsable-accion");
const campoFechaCumplimiento = document.querySelector("#fecha-cumplimiento");
const campoEstadoAccion = document.querySelector("#estado-accion");
const campoObservacionesAccion = document.querySelector("#observaciones-accion");

const tablaSeguimientoAcciones = document.querySelector("#tabla-seguimiento-acciones");


// =====================================
// RECUPERAR ACCIONES DEL INCIDENTE
// =====================================
function recuperarAcciones() {
    const incidentesActuales = JSON.parse(
        localStorage.getItem("incidentes") || "[]"
    );
    const incidenteActual = incidentesActuales.find(
        incidente => incidente.id === idIncidente
    );
    if (!incidenteActual) {
        return [];
    }
    return incidenteActual.investigacion?.acciones || [];
}

// =====================================
// MOSTRAR ACCIONES EN LA TABLA
// =====================================
function mostrarAcciones() {

    const acciones = recuperarAcciones();
    tablaSeguimientoAcciones.innerHTML = "";
    if (acciones.length === 0) {
        tablaSeguimientoAcciones.innerHTML = `
            <tr>
                <td colspan="6" class="text-center">
                    No hay acciones correctivas registradas.
                </td>
            </tr>
        `;
        return;
    }

    acciones.forEach(function (accion) {
        const fila = document.createElement("tr");
        const valores = [
            accion.descripcion,
            accion.responsable,
            accion.fecha,
            accion.estado,
            accion.observaciones || "--"
        ];

        valores.forEach(function (valor) {
            const celda = document.createElement("td");
            celda.textContent = valor || "--";
            fila.appendChild(celda);
        });

        // Crear celda acciones
        const celdaAcciones = document.createElement("td");

        // Crear boton de seguimiento
        const botonSeguimiento = document.createElement("button");

        botonSeguimiento.type = "button";
        botonSeguimiento.textContent = "Seguimiento";
        botonSeguimiento.classList.add("btn-seguimiento-acciones");

        // Enviar los identificadores del incidente y de la accion
        botonSeguimiento.addEventListener("click", function() {
            const parametros = new URLSearchParams({
                incidente: idIncidente,
                accion: accion.id
            });
            window.location.href = `seguimiento-accion.html?${parametros.toString()}`;
        });

        // Agregar boton a la celda
        celdaAcciones.appendChild(botonSeguimiento);

        // Agregar celda a la fila
        fila.appendChild(celdaAcciones);
        
        tablaSeguimientoAcciones.appendChild(fila);
    });
}

// =====================================
// ABRIR FORMULARIO
// =====================================
if (botonAgregarAccion && formularioNuevaAccion) {
    botonAgregarAccion.addEventListener("click", function () {
        formularioNuevaAccion.hidden = false;
        botonAgregarAccion.disabled = true;
    });
}

// =====================================
// CANCELAR REGISTRO
// =====================================
if (botonCancelarAccion && formularioNuevaAccion) {
    botonCancelarAccion.addEventListener("click", function () {
        formularioNuevaAccion.hidden = true;
        botonAgregarAccion.disabled = false;
    });
}

// =====================================
// GUARDAR NUEVA ACCIÓN CORRECTIVA
// =====================================
if (botonGuardarAccion) {
    botonGuardarAccion.addEventListener("click", function () {

        // RECUPERAR INFORMACIÓN DEL FORMULARIO
        const descripcion = campoNuevaAccion.value.trim();
        const responsable = campoResponsableAccion.value.trim();
        const fecha = campoFechaCumplimiento.value;
        const estado = campoEstadoAccion.value;
        const observaciones = campoObservacionesAccion.value.trim();

        // VALIDAR CAMPOS OBLIGATORIOS
        if (!descripcion || !responsable || !fecha) {
            alert("Complete la descripción, el responsable y la fecha de cumplimiento.");
            return;
        }

        // RECUPERAR INCIDENTES ACTUALES
        const incidentesActuales = JSON.parse(
            localStorage.getItem("incidentes") || "[]"
        );

        // BUSCAR EL INCIDENTE CORRESPONDIENTE
        const indiceIncidente = incidentesActuales.findIndex(
            incidente => incidente.id === idIncidente
        );
        if (indiceIncidente === -1) {
            alert("No se encontró el incidente seleccionado.");
            return;
        }

        // CREAR OBJETO DE LA ACCIÓN
        const nuevaAccion = {
            id: crypto.randomUUID(),
            descripcion: descripcion,
            responsable: responsable,
            fecha: fecha,
            estado: estado,
            observaciones: observaciones
        };

        // RECUPERAR LA INVESTIGACIÓN DEL INCIDENTE
        const investigacionActual =
            incidentesActuales[indiceIncidente].investigacion || {};

        // CONSERVAR LOS DATOS Y AGREGAR LA NUEVA ACCIÓN
        investigacionActual.acciones =
            investigacionActual.acciones || [];
        investigacionActual.acciones.push(nuevaAccion);

        // ACTUALIZAR EL INCIDENTE
        incidentesActuales[indiceIncidente].investigacion =
            investigacionActual;

        // GUARDAR EN LOCALSTORAGE
        localStorage.setItem(
            "incidentes",
            JSON.stringify(incidentesActuales)
        );

        // ACTUALIZAR LA TABLA
        mostrarAcciones();

        // LIMPIAR FORMULARIO
        campoNuevaAccion.value = "";
        campoResponsableAccion.value = "";
        campoFechaCumplimiento.value = "";
        campoEstadoAccion.value = "Pendiente";
        campoObservacionesAccion.value = "";

        // CERRAR FORMULARIO
        formularioNuevaAccion.hidden = true;
        botonAgregarAccion.disabled = false;
        alert("La acción correctiva fue registrada correctamente.");
    });
}

// =====================================
// CARGAR ACCIONES AL ABRIR INVESTIGACIÓN
// =====================================
if (tablaSeguimientoAcciones && idIncidente) {
    mostrarAcciones();
}
