console.log(Math.round(Math.random() * (10 - 1) +1, ));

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

mago.energia += Math.round(Math.random() * (20 - 5) +5, )
console.log("a la energia del mago se le sumo un numero aleatorio, la energia total es:",mago.energia);
//Suma un número aleatorio entre 5 y 20 a nivelEnergia (Math.floor())


mago.poderMagico = Math.pow(mago.poderMagico, 2);
magoSegundo.poderMagico = Math.pow(magoSegundo.poderMagico, 2); 
// se le aumenta al mago sin mascara para que la pelea sea mas igualada

console.log("el poder magico aumento cuadradamente",mago.poderMagico);
//potenciarHechizo() → Eleva el poderMagico al cuadrado (Math.pow())

console.log("oh no parece que aparecio un oponente",magoSegundo.nombre,"aprece en batalla");
console.log(magoSegundo);
console.log("quien sera mas fuerte");

console.log("poder del mago enmascarado es de:",mago.poderMagico);
console.log("poder del mago sin mascara es de:",magoSegundo.poderMagico);
console.log("el mas fuerte es:", Math.max(mago.poderMagico, magoSegundo.poderMagico))
//compararPoder(otroMago) → Compara el poder de dos magos usando Math.max(
console.log("la raiz cuadrada del poder del mago enmascarado es:", Math.sqrt(mago.poderMagico));
console.log("la raiz cuadrada del poder del mago sin mascara es:", Math.sqrt(magoSegundo.poderMagico));





// console.log(Math.random() * numero mque queremos maximo)


console.log(Math.floor(Math.random() * 3)+1); //se le agrega math.floor para que se ponga en entero

/*se le agrega el mas uno para que en el numero random tambien agrege al 3 
debido que como el limite es 3 java solo dara numero hasta el 2
al agregar el +1 ahora saldra en la consola el numero 3*/