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

    // ACTUALIZAR ESTADO DE INVESTIGACION

    document.querySelector("#estado-investigacion").textContent = incidenteSeleccionado.investigacion?.estado || "Pendiente";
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
