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
console.log(magoSegundo);

function lanzarHechizo(mago){
    this.name = mago.nombre
    let power = Math.round(Math.random() * (50 - 1) +1, );
    console.log(this.name, "Ha lanzado un hechizo", power);
}

lanzarHechizo(mago);
lanzarHechizo(magoSegundo);

function sumaEnergia (mago ,energy){
    this.name = mago.nombre
    let ENR = energy += Math.round(Math.random() * (20 - 5) +5, );
    console.log(this.name, "ha subido de energia y ahora su total es", energy);
}

sumaEnergia(mago,mago.energia);
sumaEnergia(magoSegundo,magoSegundo.energia);

function potenciarHechizo (mago,heci){
    this.name = mago.nombre
    let pow = Math.pow(heci,2);
    console.log(this.name,"potencio su poder cuadradamente y ahora su poder es de:",pow);
}

mago.poderMagico === potenciarHechizo(mago,mago.poderMagico);
magoSegundo.poderMagico === potenciarHechizo(magoSegundo,magoSegundo.poderMagico);

function quienFuerte(mago1,mago2){
    poderMagico = mago1.poderMagico
    poderMagico2 = mago2.poderMagico
    if (poderMagico > poderMagico2){
        console.log("y el mago mas fuerte es: ",mago1.nombre);
    }else if (poderMagico === poderMagico2){
        console.log("Hay empate: los dos magos tienen el mismo nivel de poder ");
    }else{
        console.log("y el mago mas fuerte es: ", mago2.nombre)
    }
}

quienFuerte(mago,magoSegundo);

