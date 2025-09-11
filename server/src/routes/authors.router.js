const express = require("express");
const router = express.Router();
const AuthorsController = require("../controllers/authors.controller");

router.get("/", AuthorsController.getAll);
router.get("/:id", AuthorsController.getById);
router.post("/", AuthorsController.create);
router.put("/:id", AuthorsController.update);
router.delete("/:id", AuthorsController.delete);

module.exports = router;