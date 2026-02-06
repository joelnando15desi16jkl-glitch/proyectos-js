const express=require('express');
const app=express();
const puerto=3000;
app.get('/',(req,res)=>{
    res.send('Hola mi nombre es Joel Fernando Desirena Villegas, y tengo 22 años, estoy estudiando la carrera dse ingenieria en sistemas computacionales');
})
app.listen(puerto,()=>{
    console.log(`Servidor corriendo en http://localhost:${puerto}`)
})