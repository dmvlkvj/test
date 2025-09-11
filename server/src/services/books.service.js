const sequelize = require('../database'); 

class BooksService {
  
  static async getAll(authorId) {
    try {
      const [results] = await sequelize.query('SELECT * FROM "books" WHERE author_id = :authorId', {
        replacements: { authorId },
      });
      return results;
    } catch (error) {
      console.error('Ошибка при выполнении запроса:', error);
      throw error;
    }
  }

  static async getById(id) {
    try {
      const [result] = await sequelize.query('SELECT * FROM "books" WHERE author_id = :id', {
        replacements: { id },
      });
      return result;
    } catch (error) {
      console.error('Ошибка при выполнении запроса:', error);
      throw error;
    }
  }

  static async create(data) {
    try { 
      const [result] = await sequelize.query(`
        INSERT INTO "books" (title, published_year, pages, author_id) 
        VALUES (:title, :published_year, :pages, :author_id)
        RETURNING id, title;
      `, {
        replacements: data,
      });
      return result;
    } catch (error) {
      console.error('Ошибка при выполнении запроса:', error);
      throw error;
    }
  }

  static async update(id, data) {
    try {
      const [result] = await sequelize.query(`
        UPDATE "books" 
        SET title = :title, published_year = :published_year, pages = :pages 
        WHERE id = :id 
        RETURNING id, title;
      `, {
        replacements: { ...data, id },
      });
      return result;
    } catch (error) {
      console.error('Ошибка при выполнении запроса:', error);
      throw error;
    }
  }

  static async delete(id) {
    try {
      const [result] = await sequelize.query('DELETE FROM "books" WHERE id = :id RETURNING id, title', {
        replacements: { id },
      });
      return result;
    } catch (error) {
      console.error('Ошибка при выполнении запроса:', error);
      throw error;
    }
  }  
}

module.exports = BooksService;
