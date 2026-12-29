console.log("incidentes.js cargado");
const botonNuevoIncidente = document.querySelector("#nuevo-incidente");
botonNuevoIncidente.addEventListener("click", function(){
    window.location.href = "nuevo-incidente.html";
});

// Marco Normativo
const botonMarcoNormativo = document.querySelector("#marco-normativo");
const modalMarcoNormativo = document.querySelector("#modal-marco-normativo");
const cerrarMarcoNormativo = document.querySelector("#cerrar-marco-normativo");

botonMarcoNormativo.addEventListener("click", function(){
    modalMarcoNormativo.classList.add("active");
});
cerrarMarcoNormativo.addEventListener("click", function (){
    modalMarcoNormativo.classList.remove("active");
});
modalMarcoNormativo.addEventListener("click", function (event){
    if (event.target === modalMarcoNormativo) {
        modalMarcoNormativo.classList.remove("active");
    }
});

// =============================
// CARGAR  Y FILTRAR INCIDENTES
// =============================

function normalizarTexto(texto) {
    return String(texto || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}

function cargarIncidentes() {
    const cuerpoTabla = document.querySelector("#cuerpo-tabla-incidentes");
    if (!cuerpoTabla) return;

    const incidentes = JSON.parse(localStorage.getItem("incidentes") || "[]");

    const busqueda = normalizarTexto(document.querySelector("#buscar-incidente").value);

    const tipoSeleccionado = normalizarTexto(document.querySelector("#tipo-incidente").value);

    const areaSeleccionada = normalizarTexto(document.querySelector("#area-incidente").value);

    const estadoSeleccionado = normalizarTexto(document.querySelector("#estado-incidente").value);

    const incidentesFiltrados = incidentes.filter(incidentes => {
        const informacion = incidentes.informacion || {};
        const coincideBusqueda =
        normalizarTexto(incidentes.id).includes(busqueda) ||
        normalizarTexto(informacion.tipoEvento).includes(busqueda) ||
        normalizarTexto(informacion.nombreAccidentado).includes(busqueda);

        const tipoEvento = normalizarTexto(informacion.tipoEvento);
        const gravedad = normalizarTexto(informacion.gravedadAccidente);

        let coincideTipo = true;
        if (tipoSeleccionado === "accidente") {
            coincideTipo = tipoEvento === "accidente";
        } else if (tipoSeleccionado === "incidente") {
            coincideTipo = tipoEvento === "incidente";
        } else if (tipoSeleccionado === "accidente leve") {
            coincideTipo = tipoEvento === "accidente" && gravedad === "leve";
        } else if (tipoSeleccionado === "accidente grave") {
            coincideTipo = tipoEvento === "accidente" && gravedad === "grave";
        } else if (tipoSeleccionado === "accidente mortal") {
            coincideTipo = tipoEvento === "accidente" && gravedad === "mortal";
        }

        const coincideArea =
            !areaSeleccionada ||
            normalizarTexto(informacion.area) === areaSeleccionada;

        const estado = normalizarTexto(incidentes.investigacion?.estado || "pendiente");

        const equivalenciasEstados = {
            "en investigacion": "en proceso",
            "completada": "completado"
        };

        const estadoEquivalente = equivalenciasEstados[estado] || estado;

        const coincideEstado =
            !estadoSeleccionado ||
            estadoEquivalente === estadoSeleccionado;

            return coincideBusqueda && coincideTipo && coincideArea && coincideEstado;
    });

    cuerpoTabla.innerHTML = "";
    incidentesFiltrados.forEach(incidente => {
        const informacion = incidente.informacion || {};
        const fila = document.createElement("tr");

        const datos = [
            incidente.id || "Sin ID",
            informacion.fecha || "Sin fecha",
            informacion.tipoEvento || "Sin tipo",
            informacion.area || "Sin area",
            informacion.nombreAccidentado || "Sin nombre",
            incidente.investigacion?.estado || "Pendiente",
        ];

        datos.forEach(dato => {
            const celda = document.createElement("td");
            celda.textContent = dato;
            fila.appendChild(celda);
        });

// Celda de acciones
        const celdaAcciones = document.createElement("td");
        const botonInvestigar = document.createElement("button");
        botonInvestigar.type = "button";
        botonInvestigar.textContent = "Investigar";
        botonInvestigar.dataset.id = incidente.id;
        botonInvestigar.addEventListener("click", function () {
            window.location.href = `investigacion-incidente.html?id=${incidente.id}`;
        });
        botonInvestigar.classList.add("button", "button-primary");

        celdaAcciones.appendChild(botonInvestigar);
        fila.appendChild(celdaAcciones);

        cuerpoTabla.appendChild(fila);
    });
}

// Ejecutar la carga de incidentes
cargarIncidentes();

// ======================================
// BOTONES FILTRAR Y LIMPIAR
// ======================================

const botonFiltrar = document.querySelector(
    ".filter-actions .button-primary"
);

const botonLimpiar = document.querySelector(
    ".filter-actions .button-secundary"
);

if (botonFiltrar) {
    botonFiltrar.addEventListener("click", function () {
        cargarIncidentes();
    });
}

if (botonLimpiar) {
    botonLimpiar.addEventListener("click", function () {

        document.querySelector("#buscar-incidente").value = "";
        document.querySelector("#tipo-incidente").value = "";
        document.querySelector("#area-incidente").value = "";
        document.querySelector("#estado-incidente").value = "";

        cargarIncidentes();
    });
}