try {
    var edad = prompt("Ingrese su edad: ");
    if( edad == null){
        throw new error ("debes ingresar un numero viejo");
    }
        if(edad >= 18){
            alert("Eres mayor de edad!");
        }else{
            alert("Eres menor de edad");
        }

    } catch (ERROR){
        console.log("ocurrio un error mi bro", error.message);
    }   
console.log("Tu pantalla mide: " + screen.width + "px de ancho y"
+ screen.height+ "px de alto");

debugger;