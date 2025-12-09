const express = require('express'); //para llamar al framwrok express
const app = express(); //para configurar rutas y arrancar el servidor.
app.get('/', (req, res) => {  //se enviara al servidor 
//req = usuario 
//res = lo que se mostrara en la pantalla en este caso el codigo de abajo
res.send('¡Hola Mundo desde Node.js!');
});
const PORT = 3000; //definimos el puerto donde se ejecutara el codigo 
app.listen(PORT, () => { //Inicia el servidor y le dice que escuche en el puerto definido.
console.log(`Servidor escuchando en http://localhost:${PORT}`); //cuando se ejecuta todo esto se mostrara en la terminakl este mensaje
});