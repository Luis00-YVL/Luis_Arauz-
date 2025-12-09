let listaSort = [ 2, 4, 1, 3, 5, 7, 6 ];
listaSort.sort();
console.log(listaSort);


function sortReverse(listita){
    listita.sort((a ,z) => a - z).reverse();
    return listita;
}

let final = sortReverse([  2, 4, 1, 3, 5, 7, 6 ]);

console.log(final);