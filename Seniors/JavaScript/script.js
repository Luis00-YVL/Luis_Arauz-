// pon numeros pa sumar
const PI=3.1416;

let primerNumero=10;

let segundoNumero=5;

//funcion para sumar los 2 numeros
function funcionSuma(){
    suma=primerNumero+segundoNumero;
    console.log(suma)
}
funcionSuma();

//funcion para saluda
function funcionMensaje () {
    alert("Hola")
}

//escribe tu nombre para verlo jaja
let nombreUsuario="Carlos";


if(nombreUsuario!==""){
     console.log("Bienvenido" +nombreUsuario); 
    } else{
        console.log("Usuario desconocido")
    }

//evento para detectar el clic en el boton con id 'btn'
document.addEventListener("DOMContentLoaded",function(){
    let boton = document.getElementById("btn");
    
    if (boton){
        boton.addEventListener("click",function(){
            alert("Botón presionado");
        });
    } else {
        console.warn("el boton de id'btn'no existe en el documento")
    }
});        

//ver cual es el ancho y largo de la pantalla
let pantallaAncho=screen.width; 

let pantallaAlto=screen.height; 

console.log("Ancho: "+pantallaAncho+"px", "Alto: "+pantallaAlto+"px" );

//ya la final
console.log("did t");