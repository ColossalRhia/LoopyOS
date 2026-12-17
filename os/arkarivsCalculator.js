const pantalla = document.getElementById("ark-pantalla");

function agregarNumero(numero) {

    if (resultadoMostrado === true) {
        pantalla.textContent = "0";
        resultadoMostrado = false;
    }

    if (pantalla.textContent === "0") {
        pantalla.textContent = numero;
    } else {
        pantalla.textContent = pantalla.textContent + numero;
    }

    const valor = Number(pantalla.textContent);

}

const boton7 = document.getElementById("ark-btn7");

boton7.addEventListener("click", function() {
    agregarNumero("7");
});

const boton8 = document.getElementById("ark-btn8");

boton8.addEventListener("click", function() {
    agregarNumero("8");
});

const boton9 = document.getElementById("ark-btn9");

boton9.addEventListener("click", function() {
    agregarNumero("9");
});

const boton6 = document.getElementById("ark-btn6");

boton6.addEventListener("click", function() {
    agregarNumero("6");
});

const boton4 = document.getElementById("ark-btn4");

boton4.addEventListener("click", function() {
    agregarNumero("4");
});

const boton5 = document.getElementById("ark-btn5");

boton5.addEventListener("click", function() {
    agregarNumero("5");
});

const boton1 = document.getElementById("ark-btn1");

boton1.addEventListener("click", function() {
    agregarNumero("1");
});

const boton2 = document.getElementById("ark-btn2");

boton2.addEventListener("click", function() {
    agregarNumero("2");
});

const boton3 = document.getElementById("ark-btn3");

boton3.addEventListener("click", function() {
    agregarNumero("3");
});

const boton0 = document.getElementById("ark-btn0");

boton0.addEventListener("click", function() {
    agregarNumero("0");
});

let primerNumero = 0;

let operacion = "";

let resultadoMostrado = false;

const botonSumar = document.getElementById("ark-btnSumar");

botonSumar.addEventListener("click", function() {

    primerNumero = Number(pantalla.textContent);
    operacion = "+";

    pantalla.textContent = "0";
});

const botonRestar = document.getElementById("ark-btnRestar");

botonRestar.addEventListener("click", function() {
    primerNumero = Number(pantalla.textContent);
    operacion = "-";
    pantalla.textContent = "0";
});

const botonMultiplicar = document.getElementById("ark-btnMultiplicar");

botonMultiplicar.addEventListener("click", function() {
    primerNumero = Number(pantalla.textContent);
    operacion = "*";
    pantalla.textContent = "0";
});

const botonDividir = document.getElementById("ark-btnDividir");

botonDividir.addEventListener("click", function() {
    primerNumero = Number(pantalla.textContent);
    operacion = "/";
    pantalla.textContent = "0";
});
const botonLimpiar = document.getElementById("ark-btnLimpiar");

botonLimpiar.addEventListener("click", function() {
    pantalla.textContent = "0";
    primerNumero = 0;
    operacion = "";
});


const botonIgual = document.getElementById("ark-btnIgual");

botonIgual.addEventListener("click", function() {

    const segundoNumero = Number(pantalla.textContent);

    let resultado = 0;

    if (operacion === "+") {
        resultado = primerNumero + segundoNumero;
    }
    else if (operacion === "-") {
        resultado = primerNumero - segundoNumero;
    }
    else if (operacion === "*") {
        resultado = primerNumero * segundoNumero;
    }
    else if (operacion === "/") {
    resultado = primerNumero / segundoNumero;
}

    pantalla.textContent = resultado;
    resultadoMostrado = true;
});

const botonDecimal = document.getElementById("ark-btnDecimal");

botonDecimal.addEventListener("click", function() {
    if (!pantalla.textContent.includes(".")) {
        pantalla.textContent = pantalla.textContent + ".";
    }
});