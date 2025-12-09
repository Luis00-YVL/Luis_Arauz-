let mago = {
    nombre: "Mago enmascarado",
    energia: Math.round(Math.random() * (100 - 50) +50, ),
    poderMagico: Math.round(Math.random() * (50 - 10) +10, ),
}

let magoSegundo = {
    nombre: "Mago sin mascara",
    energia: Math.round(Math.random() * (100 - 50) +50, ),
    poderMagico: Math.round(Math.random() * (50 - 10) +10, ),
}
console.log(mago);  

function lanzarHechizo(){
    return Math.round(Math.random() * (50 - 1) +1, )
}
//Calcula un daño aleatorio (Math.random()) y lo redondea (Math.round())
let hechizo = lanzarHechizo();
console.log("mago enmascarado ha lanzado el hechizo: ",hechizo);

function sumaEnergia(energia){
    return energia +=Math.round(Math.random() * (20 - 5) +5, );
}

mago.energia += sumaEnergia(mago.energia);
console.log("a la energia del mago se le sumo un numero aleatorio, la energia total es:",mago.energia);
//Suma un número aleatorio entre 5 y 20 a nivelEnergia (Math.floor())

function potenciarHechizo(heci){
    return Math.pow(heci, 2);
}

let totalMagia1 = potenciarHechizo(mago.poderMagico);
let totalMagia2 = potenciarHechizo(magoSegundo.poderMagico);

console.log("el poder magico aumento cuadradamente",totalMagia1);
//potenciarHechizo() → Eleva el poderMagico al cuadrado (Math.pow())


console.log("");

console.log("oh no parece que aparecio un oponente",magoSegundo.nombre,"aprece en batalla");

console.log("");

console.log(magoSegundo);

console.log("el poder magico aumento cuadradamente",totalMagia2);

console.log("");

console.log("quien sera mas fuerte");

console.log("");

console.log("poder del mago enmascarado es de:",totalMagia1);

console.log("poder del mago sin mascara es de:",totalMagia2);

function quienFuerte(mag1,mag2){
    return Math.max(mag1,mag2);
}
let elMejor = quienFuerte(totalMagia1,totalMagia2);
console.log("");
console.log("el mas fuerte es:",elMejor);

function raizMago(rai){
    return Math.sqrt(rai);
}


let controlMagico1 = raizMago(totalMagia1);

let controlMagico2 = raizMago(totalMagia2);


console.log("");
console.log("la raiz cuadrada del mago 1 es de:",controlMagico1);
console.log("la raiz cuadrada del mago 2 es de:",controlMagico2);