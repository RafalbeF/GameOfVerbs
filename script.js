// ==============================
// ARRAY DE VERBOS IRREGULARES
// ==============================

const verbos = [
{ espanol: "BEBER", base: "drink", past: "drank", participle: "drunk" },
{ espanol: "CORRER", base: "run", past: "ran", participle: "run" },
{ espanol: "COMER", base: "eat", past: "ate", participle: "eaten" },
{ espanol: "IR", base: "go", past: "went", participle: "gone" },
{ espanol: "VER", base: "see", past: "saw", participle: "seen" },
{ espanol: "ESCRIBIR", base: "write", past: "wrote", participle: "written" },
{ espanol: "HABLAR", base: "speak", past: "spoke", participle: "spoken" },
{ espanol: "TOMAR", base: "take", past: "took", participle: "taken" },
{ espanol: "HACER", base: "do", past: "did", participle: "done" },
{ espanol: "TENER", base: "have", past: "had", participle: "had" },
{ espanol: "DECIR", base: "say", past: "said", participle: "said" },
{ espanol: "PENSAR", base: "think", past: "thought", participle: "thought" },
{ espanol: "COMPRAR", base: "buy", past: "bought", participle: "bought" },
{ espanol: "TRAER", base: "bring", past: "brought", participle: "brought" },
{ espanol: "ENSEÑAR", base: "teach", past: "taught", participle: "taught" },
{ espanol: "SENTIR", base: "feel", past: "felt", participle: "felt" },
{ espanol: "DEJAR", base: "leave", past: "left", participle: "left" },
{ espanol: "ENCONTRAR", base: "find", past: "found", participle: "found" },
{ espanol: "DAR", base: "give", past: "gave", participle: "given" },
{ espanol: "SABER", base: "know", past: "knew", participle: "known" }
];


// ==============================
// VARIABLES DE ESTADO
// ==============================

let verboActual = null;
let seleccion = {
    base: null,
    past: null,
    participle: null
};

let vidas = 3;
let score = 0;
let monedas = 0;
let estrellas = 0;


// ==============================
// ELEMENTOS DEL DOM
// ==============================

const verboUI = document.querySelector(".verb"); // tu palabra en español
const columnas = document.querySelectorAll(".column");
const btnConfirmar = document.querySelector(".confirm-btn");


// ==============================
// FUNCIONES
// ==============================

function obtenerRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function mezclar(array) {
    return array.sort(() => Math.random() - 0.5);
}


// Generar opciones (correcta + incorrectas reales)
function generarOpciones(tipo) {

    let opciones = new Set();

    while (opciones.size < 4) {
        let v = obtenerRandom(verbos);
        opciones.add(v[tipo]);
    }

    opciones.add(verboActual[tipo]);

    return mezclar([...opciones]).slice(0,5);
}


// Cargar nuevo verbo
function nuevoVerbo() {

    verboActual = obtenerRandom(verbos);
    seleccion = { base: null, past: null, participle: null };

    verboUI.textContent = verboActual.espanol;

    cargarColumna(0, "base");
    cargarColumna(1, "past");
    cargarColumna(2, "participle");
}


// Cargar opciones en columnas
function cargarColumna(index, tipo) {

    const opciones = generarOpciones(tipo);
    const columna = columnas[index];

    const items = columna.querySelectorAll(".option");

    items.forEach((el, i) => {
        el.textContent = opciones[i];
        el.classList.remove("selected", "correct", "wrong");

        el.onclick = () => seleccionar(tipo, el);
    });
}


// Selección
function seleccionar(tipo, elemento) {

    // limpiar selección previa
    columnas.forEach(col => {
        col.querySelectorAll(".option").forEach(op => {
            if(op.parentElement === elemento.parentElement){
                op.classList.remove("selected");
            }
        });
    });

    elemento.classList.add("selected");
    seleccion[tipo] = elemento.textContent;
}


// Validar
function validar() {

    let aciertos = 0;

    columnas.forEach((col, index) => {

        const tipo = ["base", "past", "participle"][index];

        col.querySelectorAll(".option").forEach(op => {

            if (op.classList.contains("selected")) {

                if (op.textContent === verboActual[tipo]) {
                    op.classList.add("correct");
                    aciertos++;
                } else {
                    op.classList.add("wrong");
                }
            }

        });

    });

    if (aciertos === 3) {
        score += 100;
        monedas += 10;
        estrellas += 1;
    } else {
        vidas--;
    }

    actualizarUI();

    setTimeout(() => {

        if (vidas <= 0) {
            alert("Game Over");
            location.reload();
        } else {
            nuevoVerbo();
        }

    }, 1000);
}


// Actualizar UI
function actualizarUI() {

    document.querySelector(".life").textContent = "❤️ " + vidas;
    document.querySelector(".score").textContent = "Score: " + score;

    const coinsEl = document.getElementById("coins");
    const starsEl = document.getElementById("stars");

    if(coinsEl) coinsEl.textContent = monedas;
    if(starsEl) starsEl.textContent = estrellas;
}


// ==============================
// EVENTOS
// ==============================

btnConfirmar.addEventListener("click", validar);


// ==============================
// INICIO
// ==============================

nuevoVerbo();
actualizarUI();