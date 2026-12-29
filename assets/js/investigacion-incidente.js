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
                accionesCorrectivas: document.querySelector("#acciones-correctivas").value.trim()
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
// MOSTRAR Y OCULTAR FORMULARIO DE ACCIÓN
// =====================================

const botonAgregarAccion = document.querySelector("#agregar-accion");
const formularioNuevaAccion = document.querySelector("#formulario-nueva-accion");
const botonCancelarAccion = document.querySelector("#cancelar-accion");

if (botonAgregarAccion && formularioNuevaAccion) {

    botonAgregarAccion.addEventListener("click", function () {
        formularioNuevaAccion.hidden = false;
        botonAgregarAccion.disabled = true;
    });
}

if (botonCancelarAccion && formularioNuevaAccion) {

    botonCancelarAccion.addEventListener("click", function () {
        formularioNuevaAccion.hidden = true;
        botonAgregarAccion.disabled = false;
    });
}
