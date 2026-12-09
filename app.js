
/* ==================================================
   ADEA - Aula Digital de Evaluación Académica
   Archivo principal de JavaScript
   Versión: 0.0.1
   ================================================== */


/* 1. CONFIGURACION GENERAL */

"use strict";

const ADEA = Object.freeze({

    nombre: "ADEA",

    nombreCompleto: "Aula Digital de Evaluación Académica",

    version: "0.0.1",

    autor: "M.C. Israel Rojas Rosas",

    idioma: "es-MX",

    entorno: "desarrollo",

    autenticacionActiva: false

});


/* 2. INICIALIZACION */

document.addEventListener("DOMContentLoaded", iniciarADEA);


function iniciarADEA() {

    console.info("==============================");

    console.info(ADEA.nombreCompleto);

    console.info("Versión: " + ADEA.version);

    console.info("Entorno: " + ADEA.entorno);

    console.info("==============================");

    configurarAccesos();

    actualizarEstadoConexion();

}


/* 3. CONFIGURACION DE ACCESOS */

function configurarAccesos() {

    const botones = [

        document.getElementById("btnEstudiante"),

        document.getElementById("btnDocente"),

        document.getElementById("btnAdministrador")

    ];

    botones.forEach(function(boton) {

        if (!boton) return;

        // Mantener los accesos deshabilitados
        // hasta implementar la autenticación.

        boton.disabled = true;

        boton.title = "Módulo en desarrollo";

    });

}


/* 4. ESTADO DE CONEXION */

function actualizarEstadoConexion() {

    const estado = document.querySelector(".estado-sistema");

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
        ? "Plataforma en desarrollo · En línea"
        : "Sin conexión a la red";

    estado.replaceChildren(indicador, mensaje);

}


/* 5. EVENTOS DE CONEXION */

window.addEventListener("online", actualizarEstadoConexion);

window.addEventListener("offline", actualizarEstadoConexion);


/* FIN DEL ARCHIVO */
