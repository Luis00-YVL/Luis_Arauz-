// pasos de como hacer un pan by Luis

let ingredientes = ["mantequilla", "huevo", "harina", "leche","arandanos"];
 //ingredientes para empezar
 
 
 ingredientes.sort();


let pasos = [
    "poner la harina, levadura, huevos y la leche en un bowl",
    "batir todo muy bien hasta que se haga una masa",
    "hechar la mantequilla para que no se pegue la masa",
    "dejar reposar la masa"
];
// seguir estos pasos 1 por 1 


console.log("Ingredientes que se pusieron de primero", ingredientes);
console.log("pasos que se pusieron de primero", pasos);


ingredientes.push("levadura"); // se me olvido poner la levadura brother mala mia

ingredientes.shift(""); //mentira la leche descremada no va sorry por eso tambien

pasos.push("poner en el horno como 15 minutos a 250°C"); //cuidado se te quema, mantente pendiente

pasos.push("comer bro ñam ñam ñam"); // ya solo te queda comer wazaaaa



console.log("ingredientes finales");
ingredientes.forEach((ingrediente, index) => {
    console.log(`${index + 1}. ${ingrediente}`);
});



console.log("pasos finales");
pasos.forEach((pasos, index) => {
    console.log(`${index + 1}. ${pasos}`);
});