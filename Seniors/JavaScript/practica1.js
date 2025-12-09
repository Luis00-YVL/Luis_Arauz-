function hola(a,b){
    return a*b;   
}
console.log(hola(5,"3"));

let num = "10";
let num2 = 10;
let o = 5 + "5";
console.log(o);
console.log(true && false || true);


for (let i = 0 ; i<=5;i++){
    if(i===3){
        continue
    }
    console.log(i);
}

let persona = {
    nombre: "li",
    edad:25
};

console.log(persona["edad"]);

parseInt("il");
var x = 15;
x %= 5;
 var n = 50;

 var c = n + 5;

 var a = 2;
 a--;

console.log(a);

var textArray=["Welcome back","Enter a Name","Incorrect Answer"];
console.log(typeof(textArray));

let datos = {nombre: " Ana" , edad: 45};
console.log(Object.entries(datos));

let mapa = new Map();
mapa.set("nombre","luis");
console.log(mapa.get("nombre"));