const express = require("express");
const router = express.Router();
const BooksController = require("../controllers/books.controller.js");

router.get("/", BooksController.getAll);
router.get("/:id", BooksController.getByAuthorId);
router.post("/", BooksController.create);
router.put("/:id", BooksController.update); 
router.delete("/:id", BooksController.delete);  

module.exports = router;