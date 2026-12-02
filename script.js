// Traer los 4 botones con document.getElementById("")
// Asignale 4 funciones con addEventListener()

let chat = document.getElementById("chat");

let rng;

let rngrival;

let potencia;

let precision;

let damage;

let vidapropia = 297;
let etiquetavidapropia = document.getElementById("hpPropia")
let vidaRival = 301;
let etiquetaVidaRival = document.getElementById("hpRival")

// ataques rivales
let gigadrenado = {
    potencia: 50,
    precision: 95,
    etiqueta: document.getElementById("gigadrenado")
};

let bombalodo = {
    potencia: 65,
    precision: 90,
    etiqueta: document.getElementById("bombalodo")
};

let terremoto = {
    potencia: 60,
    precision: 85,
    etiqueta: document.getElementById("terremoto")
};

let bombagermen = {
    potencia: 55,
    precision: 95,
    etiqueta: document.getElementById("bombagermen")
};

// ataques nuestros
let lanzallamas = {
    potencia: 70,
    precision: 100,
    etiqueta: document.getElementById("lanzallamas")
};

let fuerzabruta = {
    potencia: 85,
    precision: 100,
    etiqueta: document.getElementById("fuerzabruta")
};

let golpebajo = {
    potencia: 75,
    precision: 100,
    etiqueta: document.getElementById("golpebajo")
};

let ataqueaereo = {
    potencia: 90,
    precision: 90,
    etiqueta: document.getElementById("ataqueaereo")
};

// Al presionar el boton del ataque (1,2,3,4) revisa si conecta y luego calcula el daño y resta la vida del rival
function ataque1() {
    if (punteria(lanzallamas.precision) == true) {
           vidaRival = vidaRival - daño(ataqueaereo.potencia);
            if (vidaRival <= 0){
                vidaRival = 0    
            }
            etiquetaVidaRival.innerHTML = Math.floor(vidaRival)
    }

    console.log("usaste lanzallamas");
    ataquerival()
}

function ataque2() {
    if (punteria(fuerzabruta.precision) == true) {
            vidaRival = vidaRival - daño(ataqueaereo.potencia);
            if (vidaRival <= 0){
                vidaRival = 0    
            }
            etiquetaVidaRival.innerHTML = Math.floor(vidaRival)
    }

    console.log("usaste fuerza bruta");
    ataquerival()
}

function ataque3() {
    if (punteria(golpebajo.precision) == true) {
           vidaRival = vidaRival - daño(ataqueaereo.potencia);
            if (vidaRival <= 0){
                vidaRival = 0    
            }
            etiquetaVidaRival.innerHTML = Math.floor(vidaRival)
    }

    console.log("usaste golpe bajo");
    ataquerival()
}

function ataque4() {
    if (punteria(ataqueaereo.precision) == true) {
        vidaRival = vidaRival - daño(ataqueaereo.potencia);
            if (vidaRival <= 0){
                vidaRival = 0    
            }
            etiquetaVidaRival.innerHTML = Math.floor(vidaRival)
    }

    console.log("usaste ataque aereo");
    ataquerival()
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
    if (rng <= precision) {
        console.log("tu ataque conecto")
        return true;
    } else {
        console.log("tu ataque fallo")
        return false;
    }
}
// con un if revisa el rng dado para ver que ataque ejecuta el enemigo 
function ataquerival() {
    rngrival = Math.floor(Math.random() * 3) + 1;
    let dañoRival
    if (rngrival == 1) {
     if (punteria(gigadrenado.precision) == true) {
        vidapropia = vidapropia - daño(gigadrenado.potencia);
         if (vidapropia <= 0){
                vidapropia = 0    
            }
            etiquetavidapropia.innerHTML = Math.floor(vidapropia)
        console.log("hola");
    }
    } else if (rngrival == 2) {
        if (punteria(bombalodo.precision) == true) {
        vidapropia = vidapropia - daño(bombalodo.potencia);
           if (vidapropia <= 0){
                vidapropia = 0    
            }
            etiquetavidapropia.innerHTML = Math.floor(vidapropia)
        console.log("hola");
    }
    } else if (rngrival == 3) {
         if (punteria(terremoto.precision) == true) {
        vidapropia = vidapropia - daño(terremoto.potencia);
            if (vidapropia <= 0){
                vidapropia = 0    
            }
            etiquetavidapropia.innerHTML = Math.floor(vidapropia)
        console.log("hola");
    }
    } else if (rngrival == 4) {
         if (punteria(bombagermen.precision) == true) {
        vidapropia = vidapropia - daño(bombagermen.potencia);
            if (vidapropia <= 0){
                vidapropia = 0    
            }
            etiquetavidapropia.innerHTML = Math.floor(vidapropia)
        console.log("hola");
    }
    }else{
        console.log("salio otro numero");
    }

}

