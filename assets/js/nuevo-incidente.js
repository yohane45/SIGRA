console.log("nuevo-incidentes.js cargado");

// ===============================
// BOTÓN CANCELAR
// ===============================
const botonVolver = document.querySelector("#volver-incidente");

if (botonVolver) {
    botonVolver.addEventListener("click", function () {
        window.location.href = "incidentes.html";
    });
}

// ===============================
//CLASIFICACION DEL EVENTO          
// ===============================
const tipoEvento = document.querySelector("#tipo-evento");
const origenEvento = document.querySelector("#origen-evento");
const gravedadAccidente = document.querySelector("#gravedad-accidente");

// Estado inicial
origenEvento.disabled = true;
gravedadAccidente.disabled = true;

//Cambiar campos segun el tipo de evento
tipoEvento.addEventListener("change", function () {
    if (tipoEvento.value === "Accidente") {
        origenEvento.disabled = false;
        gravedadAccidente.disabled = false;
    } else {
        origenEvento.value = "";
        gravedadAccidente.value = "";
        origenEvento.disabled = true;
        gravedadAccidente.disabled = true;
    }
});
// ===============================
// BOTÓN GUARDAR INCIDENTE
// ===============================
const botonGuardar = document.querySelector(
    '.button-primary[type="submit"]'
);

if (botonGuardar) {
    botonGuardar.addEventListener("click", function (event) {
        event.preventDefault();

// -------------------------------
// INFORMACIÓN GENERAL
// -------------------------------
    const tipoEvento = document.querySelector("#tipo-evento").value;
    const origenEvento = document.querySelector("#origen-evento").value;
    const gravedadAccidente = document.querySelector("#gravedad-accidente").value;
    const accidenteMortal = 
        tipoEvento === "Accidente" &&
        origenEvento === "Laboral" &&
        gravedadAccidente === "Mortal";
    const area = document.querySelector("#area-incidente").value;
    const fecha = document.querySelector("#fecha-incidente").value;
    const nombreAccidentado = document.querySelector("#nombre-accidentado").value;
    const lugar = document.querySelector("#lugar-incidente").value;
    const descripcion = document.querySelector("#descripcion-incidente").value;
    const diasIncapacidad = Number(document.querySelector('#dias-incapacidad').value);

// -------------------------------
// INVESTIGACIÓN DEL INCIDENTE
// Inicialmente queda pendiente
// -------------------------------

const investigacion = {
    estado: "Pendiente",
    efecto: "",
    personas: "",
    metodos: "",
    equipos: "",
    materiales: "",
    ambientales: "",
    gestion: "",
    causaRaiz: "",
    accionesCorrectivas: ""
};

// -------------------------------
// VALIDACIÓN BÁSICA
// -------------------------------
    if (
    !tipoEvento ||
    !area ||
    !fecha ||
    !nombreAccidentado ||
    (
        tipoEvento === "Accidente" &&
        (!origenEvento || !gravedadAccidente)
    )
) {
    alert(
        "Complete los campos obligatorios y la clasificación del evento."
    );
    return;
}

// -------------------------------
// OBTENER INCIDENTES EXISTENTES
// -------------------------------
        let incidentes = JSON.parse(localStorage.getItem("incidentes")) || [];

// -------------------------------
// GENERAR ID
// -------------------------------
    const numeroIncidente = incidentes.length + 1;

    const idIncidente = `INC-${String(numeroIncidente).padStart(3, "0")}`;

// -------------------------------
// CREAR REGISTRO
// -------------------------------
    const nuevoIncidente = {id: idIncidente,
            informacion: {
                tipoEvento: tipoEvento,
                origenEvento: origenEvento || null,
                gravedadAccidente: gravedadAccidente || null,
                accidenteMortal: accidenteMortal,
                area: area,
                fecha: fecha,
                diasIncapacidad: diasIncapacidad,
                nombreAccidentado: nombreAccidentado,
                lugar: lugar,
                descripcion: descripcion
            },

            investigacion: investigacion,

            fechaRegistro: new Date().toISOString()
        };

// -------------------------------
// GUARDAR EN LOCALSTORAGE
// -------------------------------
        incidentes.push(nuevoIncidente);

        localStorage.setItem(
            "incidentes",
            JSON.stringify(incidentes)
        );

// -------------------------------
// CONFIRMACIÓN
// -------------------------------
        alert(
            `Incidente ${idIncidente} guardado correctamente.`
        );
        console.log("Incidente guardado:",
            nuevoIncidente
        );
        console.log("Todos los incidentes:",
            incidentes
        );

// -------------------------------
// REGRESAR A INCIDENTES
// -------------------------------
        window.location.href = "incidentes.html";
    });
}