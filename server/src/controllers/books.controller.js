const BooksService = require("../services/books.service");

class BooksController {
  static async getAll(req, res) {
    try {
      const { authorId } = req.query;
      const books = await BooksService.getAll(authorId);
      res.status(200).json(books);
    } catch (error) {
      console.error('Ошибка в BooksController.getAll:', error);
      res.status(500).json({ error: error.message });
    }
  }

  static async getByAuthorId(req, res) {
    try {
      const book = await BooksService.getById(req.params.id);
      res.status(200).json(book);
    } catch (error) {
      console.error('Ошибка в BooksController.getById:', error);
      res.status(500).json({ error });
    }
  }

  static async create(req, res) {
    try {
      const book = await BooksService.create(req.body);
      res.status(201).json(book);
    } catch (error) {
      console.error('Ошибка в BooksController.create:', error);
      res.status(500).json({ error });
    }
  }

  static async update(req, res) {
    try {
      const book = await BooksService.update(req.params.id, req.body);
      res.status(200).json(book);
    } catch (error) {
      console.error('Ошибка в BooksController.update:', error);
      res.status(500).json({ error });
    }
  }

  static async delete(req, res) {
    try {
      const book = await BooksService.delete(req.params.id);
      res.status(200).json(book);
    } catch (error) {
      console.error('Ошибка в BooksController.delete:', error);
      res.status(500).json({ error });
    }
  }
}

module.exports = BooksController;
