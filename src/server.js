import express from 'express';
import cors from   'cors';
import {PORT} from '../config/config.js'
import routes from '../routes/index.js'

const app = express();
app.use(cors());
app.use(express.json())


// Rutas generales
app.use("/api", routes);

app.get("/", (_, res)=>{
    res.status(200).json({server: "corriendo correctamente"})
})

// Para rutas no encontradas
app.use((req, res)=>{
    res.status(404).json({
        success: false,
        message: "Ruta no encontrada",
        path: req.originalUrl
    })
})
app.listen(PORT, ()=>{
    console.log("Servidor corriendo en el puerto:", PORT)
})