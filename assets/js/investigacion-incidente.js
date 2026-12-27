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

const incidentes = JSON.parse(localStorage.getItem("incidentes") || []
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
}
