const express = require('express')
const app = express();

app.use(express.json())

app.get("/saludo", (req, res) =>{
    res.json({mensaje: "Hola desde express"})
});

app.post("/usuario", (req, res)=>{
    const {nombre, edad} = req.body;
    res.json(
        {
            mensaje: "Usuario recibido",
            datos: {
                nombre: nombre,
                edad: edad,
            }
        }
    )
})

app.listen("/localhost:300")