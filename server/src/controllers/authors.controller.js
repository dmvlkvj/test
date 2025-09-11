const AuthorsService = require("../services/authors.service");

class AuthorsController {
  static async getAll(req, res) {
    try {
      const { startRow, endRow } = req.query;
      const offset = parseInt(startRow, 10);
      const limit = parseInt(endRow, 10) - offset;
      
      const authors = await AuthorsService.getAll(offset, limit);
      res.status(200).json(authors);
    } catch (error) {
      console.error('Ошибка в getAll:', error);
      res.status(500).json({ error: error.message });
    }
  }

  static async getById(req, res) {
    try {
      const author = await AuthorsService.getById(req.params.id);
      res.status(200).json(author);
    } catch (error) {
      res.status(500).json({ error });
    }
  }

  static async create(req, res) {
    try {
      const author = await AuthorsService.create(req.body);
      res.status(201).json(author);
    } catch (error) {
      res.status(500).json({ error });
    }
  }

  static async update(req, res) {
    try {
      const author = await AuthorsService.update(req.params.id, req.body);
      res.status(200).json(author);
    } catch (error) {
      res.status(500).json({ error });
    }
  }

  static async delete(req, res) {
    try {
      const author = await AuthorsService.delete(req.params.id);
      res.status(200).json(author);
    } catch (error) {
      res.status(500).json({ error });
    }
  }
}

module.exports = AuthorsController;
