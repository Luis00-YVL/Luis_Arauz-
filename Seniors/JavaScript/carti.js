//adivinar numero secreto el juego se detiene si algun jugador adivina el numero secreto
//usar for con brak


const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});


    readline.question("Ingrese el valor: ", (numero) => {
        numero = parseInt(numero); //esto convierte la entrada solo a numeros

        for (let a =5; a<11; a++){
            if (numero === a){
                console.log("adivinaste el numero!!, el numero es: ",a);
                break
            }else {
                console.log("no lo adivinaste perdiste jaja");
                break
            }
        }


    readline.close();    
    });