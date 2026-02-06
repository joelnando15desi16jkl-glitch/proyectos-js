const http=require('http')
const servidor=http.createServer((req,res)=>{
res.writeHead (200,{'content-Type':'text/plaine;charset=utf-8'});
res.end('Hola Mundo desde el servidor NodeJS basico en http://localhost:3000');

})
const puerto=3000;
servidor.listen(puerto,()=>{
    console.log(`Servidor Corriendo en http://localhost:${puerto}`);
    
})                                  