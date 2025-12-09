const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});


    readline.question("Ingrese una edad: ", (numero) => {
        numero = parseInt(numero); //esto convierte la entrada solo a numeros

        if (numero <12){
            console.log("el nino puede jugar en el parque porque tiene: ", numero, "anos");
        }else{
            console.log("el nino no tinene la edad permitida para jugar por que tiene un aedad de: ",numero, "edad");
        }


    readline.close();    
    });