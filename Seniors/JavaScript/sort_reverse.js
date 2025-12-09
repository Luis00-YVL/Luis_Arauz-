let listaSort = ["zapallo", "aguacate", "manzana", "calabaza"];

listaSort.sort((a, z) => z.localeCompare(a)); 

//localcompare es mas estricto en esto de acomodar cuando se trata de ordenar alfabeticamente

console.log(listaSort);

