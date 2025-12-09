const http = requiere("http");
const server = http.createServer((req,res) =>{
    res.write("hola mundo node js");
    res.end();
})