import { Router } from 'express';
import routesArticle from './article.routes.js'
const routes = Router()

routes.get("/", (_, res)=>{
    res.status(200).json({status: "OK", message: "Server run"})
})

// Rutas para los articulos
routes.use("/article", routesArticle)

export default routes