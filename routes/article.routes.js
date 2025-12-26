import { Router } from 'express';
import { ArticleController } from '../controllers/article.controller.js';
const routes = Router();

// Obtener todos los articulos o enviar el id por parametro
routes.get("/", ArticleController.getAllArticles)

// Crear un articulo
routes.post("/", ArticleController.createArticle)

// Editar un articulo
routes.put("/:id", ArticleController.editArticle)

// Eliminar un articulo
routes.delete("/:id", ArticleController.deleteArticle)

export default routes