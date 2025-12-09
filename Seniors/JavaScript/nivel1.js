let botonIniciar = document.getElementById("iniciar");//toma el id "iniciar" del html

const portalJuego = document.getElementById("portal");//toma el id "portal" del html

let mensajeJuego = document.getElementById("mensaje");


botonIniciar.addEventListener("click", function () {
    let nombreJugador = document.querySelector("#nombreJugador").value;
    let mensajeMostrar = document.querySelector("#mensaje").value; 
    let portalCambio = document.querySelector('#portal');
    if(nombreJugador === ""){
        alert("Hermano que te pasa pon algo");
    }else if (nombreJugador === "340"){
    mensaje.textContent = "¡has desbloqueado el ender  " + nombreJugador + "!";
    portal.style.backgroundColor = "black";
    }else{
        mensaje.textContent = "¡Bienvenido " + nombreJugador + "!";
    }
});

//esto lo que hace es que al momento de escribir un nombre y entras al portal sale un saludo
//si pones un codigo secreto te enviara a otro lao


portalJuego.addEventListener("mouseover", function () {
 portal.style.backgroundColor = "purple";
});
//esto hace que el cuadrito del portal cambie de color


portalJuego.addEventListener("mouseout", function () {
 portal.style.backgroundColor = "green";
}); 
//esto hace que el cuadrito del portal cambie de color cuando dejemos de poner el cursor encima a verde

portalJuego.addEventListener("click", function () {
    mensaje.textContent = "¡has roto el portal";
    portal.style.backgroundColor = "red";
   }); 
//si le das click rompes el portal bro 