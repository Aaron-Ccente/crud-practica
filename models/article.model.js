import { db } from "../database/db.js"

export class Article{
    static async checkExistArticle( id ){
        try {
            const query = `SELECT 1 FROM article WHERE id=?`
            const [articleRow] = await db.promise().query(query, [id]);
           return { success: true, message: 'Consulta ejecutada con exito' , data: articleRow}
        } catch (error) {
            console.error('Error en checkExistsArticle:', error);
            return { success: false, message: 'Error al obtener el articulo' };
        }     
    }
    
    // Consulta para obtener todos los articulos
    static async getAllArticles(LIMIT, OFFSET ){
        try {
            const query = `SELECT * FROM article 
                            LIMIT ? 
                            OFFSET ?`;
            const [allArticles] = await db.promise().query(query, [LIMIT, OFFSET])
            return {success: true, message: "Los articulos se obtuvieron correctamente", data: allArticles};
        } catch (error) {
            console.error("Error en la funcion getAllArticles", error)
            return {success: false, message: "No se pudo obtener los articulos"}
        }
        
    }

    // Consulta para crear un nuevo articulo
    static async createArticle(name, description){
        try {
             const query = `INSERT INTO article (name, description) VALUES (?,?)`;
            const [newArticle] = await db.promise().query(query, [name, description]);
            return {success: true, message: "Articulo creado correctamente", data: newArticle} 
        } catch (error) {
        console.error("Error en createArticle ", error);
        return {success: false, message: "Error por el servidor"} 
        }
       
    }

    // Consulta para editar un articulo
    static async editArticle(id, name, description){
        try {
            const check = await this.checkExistArticle(id);
            if(!check){
                return {success: false, message: "No se pudo encontrar el articulo"}
            }
            const query = `UPDATE article 
                            SET name = ?,
                            description = ?
                            WHERE id=?;`
            const [editArticle] = await db.promise().query(query, [name, description,id])
            return {success: true, message: "articulo actualizado con éxito"}
        } catch (error) {
            console.error("Error en editArticle", error)
            return {success: false, message: "No se pudo actualizar el articulo"}
        }

    }

    // Consulta para eliminar un articulo
    static async deleteArticle(id){
        try {
            const query = `DELETE FROM article WHERE id=?`
            const [deleteArticle] = await db.promise().query(query, [id])
            return {success: true, message: "articulo elimnado con éxito"}
        } catch (error) {
            console.error("Error en deleteArticle", error)
            return {success: false, message: "No se pudo eliminar el articulo"}
        }

    }
}