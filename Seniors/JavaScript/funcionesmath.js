let a = Math.random();
// para numeros aleatorios

function numeroRandom(minimo,maximo){
    return Math.random(minimo,maximo);

}

let final = numeroRandom(1, 5);

console.log(final);


//para redondear

console.log(Math.round(4.7));
console.log(Math.round(4.4));

//redondear al numero menor
console.log(Math.floor(4.9));
console.log(Math.floor(-4.9));

//redondear al numero mayor
console.log(Math.ceil(2.4));
console.log(Math.ceil(-4.6));

//para que los numeros sean siempre positivos
console.log(Math.abs(-6));

//para que sean potencia
console.log(Math.pow(2,2));

//para calcular raiz cuadrada
console.log(Math.sqrt(25));