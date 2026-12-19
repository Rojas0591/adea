
/* ==========================================
   ADEA - Aula Digital de Evaluación Académica
   Archivo principal de JavaScript
   Versión: 0.0.2
   ========================================== */

"use strict";


const ADEA = Object.freeze({

    nombre: "ADEA",

    nombreCompleto: "Aula Digital de Evaluación Académica",

    version: "0.0.2",

    autor: "M.C. Israel Rojas Rosas",

    idioma: "es-MX",

    entorno: "desarrollo"

});


document.addEventListener(
    "DOMContentLoaded",
    iniciarADEA
);


function iniciarADEA() {

    configurarAccesos();

    actualizarEstadoConexion();

    console.info("ADEA v" + ADEA.version);

}


function configurarAccesos() {

    const accesos = [

        "btnEstudiante",

        "btnDocente",

        "btnAdministrador"

    ];

    accesos.forEach(function(id) {

        const boton = document.getElementById(id);

        if (!boton) return;

        boton.disabled = false;

        boton.removeAttribute("title");

        boton.addEventListener("click", function() {

            window.location.href = "./login.html?v=20261219";

        });

    });

}


function actualizarEstadoConexion() {

    const estado =
        document.querySelector(".estado-sistema");

    if (!estado) return;

    const conectado = navigator.onLine;

    const indicador = document.createElement("span");

    indicador.className = "indicador";

    indicador.setAttribute("aria-hidden", "true");

    indicador.style.backgroundColor = conectado
        ? "#16A34A"
        : "#DC2626";

    const mensaje = document.createElement("span");

    mensaje.textContent = conectado
        ? "Plataforma en desarrollo"
        : "Sin conexión a la red";

    estado.replaceChildren(indicador, mensaje);

}


window.addEventListener(
    "online",
    actualizarEstadoConexion
);

window.addEventListener(
    "offline",
    actualizarEstadoConexion
);


/* FIN DEL ARCHIVO */
