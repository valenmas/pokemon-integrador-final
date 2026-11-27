// Traer los 4 botones con document.getElementById("")
// Asignale 4 funciones con addEventListener()

let chat = document.getElementById("chat");

let rng;

let potencia;

let precision;

let damage;

let vidaRival = 100;
let etiquetaVidaRival = document.getElementById("hpRival")



let lanzallamas = {
    potencia: 90,
    precision: 100,
    etiqueta: document.getElementById("lanzallamas")
};

let fuerzabruta = {
    potencia: 120,
    precision: 100,
    etiqueta: document.getElementById("fuerzabruta")
};

let golpebajo = {
    potencia: 70,
    precision: 100,
    etiqueta: document.getElementById("golpebajo")
};

let ataqueaereo = {
    potencia: 140,
    precision: 90,
    etiqueta: document.getElementById("ataqueaereo")
};

// Al presionar el boton del ataque revisa si conecta y luego calcula el daño y resta la vida del rival
function ataque1() {
    if (punteria(lanzallamas.precision) == true) {  
        vidaRival = vidaRival - daño(lanzallamas.potencia);
        etiquetaVidaRival.innerHTML = vidaRival
    }
    
    console.log("usaste lanzallamas");
}

function ataque2() {
    daño(fuerzabruta.potencia);
    punteria(fuerzabruta.precision);
    console.log("usaste fuerza bruta");
}

function ataque3() {
    daño(golpebajo.potencia);
    punteria(golpebajo.precision);
    console.log("usaste golpe bajo");
}

function ataque4() {
    daño(ataqueaereo.potencia);
    punteria(ataqueaereo.precision);
    console.log("usaste ataque aereo")
}

document.getElementById("ataque1").addEventListener("click", ataque1);
document.getElementById("ataque2").addEventListener("click", ataque2);
document.getElementById("ataque3").addEventListener("click", ataque3);
document.getElementById("ataque4").addEventListener("click", ataque4);

// Recibe la potencia de un ataque y devuelve el dañp
function daño(potencia) {
    div = Math.floor(Math.random() * 3) + 2;
    damage = potencia / div;
    
    return damage
}

// Recibe la presicion de un ataque y devuelve true si conecta y false si falla
function punteria(precision) {
    rng = Math.floor(Math.random() * 99) + 1;
    console.log(`presicion: ${precision}`)
    console.log(`rng: ${rng}`)
    if (rng <= precision){
        console.log("tu ataque conecto")
        return true;
    }else{
        console.log("tu ataque fallo")
        return false;
    }
}