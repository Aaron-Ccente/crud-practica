import { db } from '../database/db.js';
import { Article } from '../models/article.model.js';

export class ArticleController{
    static async getAllArticles(req, res){
        // Si en caso se envia con una query en la url
        const {id} = req.query;
        if(id){
            const check = await Article.checkExistArticle(id);
            if(check.success && check.data.length>0){
                return res.status(200).json(check)
            }
            else if(check.success && check.data.length===0){
                return res.status(200).json({...check, info: "No existe un articulo con id enviado"})
            }
            else{
                return res.status(500).json(check)
            }
        }
        // Metodo para traer todos los articulos
        const allArticles = await Article.getAllArticles(5, 0);
        if(allArticles.success && allArticles.data.length>0){
            return res.status(200).json(allArticles)
        }
        else if(allArticles.success && allArticles.data.length===0){
            return res.status(200).json({...allArticles, info: "No hay articulos"})
        }
        else{
            return res.status(500).json(allArticles);
        }
    }

    // Controlador para crear articulos
    static async createArticle(req, res){
        const {name, description} = req.body;
        const newArticle = await Article.createArticle(name, description);
        if(!newArticle.success){
            return res.status(500).json(newArticle)
        }
        else{
            return res.status(200).json(newArticle)
        }
    }

    // Controlador para editar un articulo
    static async editArticle(req, res){
        const {id} = req.params;
        const {name, description} = req.body;
        const editArticle = await Article.editArticle(id, name, description);
        if(editArticle.success){
            return res.status(200).json(editArticle);
        }
        else{
            return res.status(500).json(editArticle);
        }
    }

    static async deleteArticle(req, res){
        const {id} = req.params;
        const deleteArticle = await Article.deleteArticle(id);
        if(!deleteArticle.success){
            return res.status(500).json(deleteArticle)
        }
        return res.status(200).json(deleteArticle)
    }
}