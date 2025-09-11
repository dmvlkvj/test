const sequelize = require('../database'); 

class AuthorsService {
  static async getAll(offset, limit) {
    try {
      const [authors] = await sequelize.query('SELECT * FROM "authors" ORDER BY id OFFSET :offset LIMIT :limit', {
        replacements: { offset, limit },
      });

      const [totalAuthorsCount] = await sequelize.query('SELECT COUNT(*) FROM "authors"');
      const totalCount = parseInt(totalAuthorsCount[0].count, 10);

      return {
        rows: authors,
        lastRow: totalCount,
      };
    } catch (error) {
      console.error('Ошибка при выполнении запроса getAll:', error);
      throw error;
    }
  }

  static async getById(id) {
    try {
      const [result] = await sequelize.query('SELECT * FROM "authors" WHERE id = :id', {
        replacements: { id },
      });
      return result;
    } catch (error) {
      console.error('Ошибка при выполнении запроса getById:', error);
      throw error;
    }
  }

  static async create(data) {
    try {
      const [result] = await sequelize.query(`
        INSERT INTO "authors" (name, born_date, rating, "createdAt", "updatedAt") 
        VALUES (:name, :born_date, :rating, NOW(), NOW()) 
        RETURNING id, name;
      `, {
        replacements: data,
      });
      return result;
    } catch (error) {
      console.error('Ошибка при выполнении запроса create:', error);
      throw error;
    }
  }

  static async update(id, data) {
    try {
      const [result] = await sequelize.query(`
        UPDATE "authors" 
        SET name = :name, born_date = :born_date, rating = :rating, "updatedAt" = NOW() 
        WHERE id = :id 
        RETURNING id, name;
      `, {
        replacements: { ...data, id },
      });
      return result;
    } catch (error) {
      console.error('Ошибка при выполнении запроса update:', error);
      throw error;
    }
  }

  static async delete(id) {
    try {
      const [result] = await sequelize.query('DELETE FROM "authors" WHERE id = :id RETURNING id', {
        replacements: { id },
      });
      return result;
    } catch (error) {
      console.error('Ошибка при выполнении запроса delete:', error);
      throw error;
    }
  }  
}

module.exports = AuthorsService;
