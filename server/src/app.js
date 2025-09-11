const cors = require("cors");
const express = require("express");
const morgan = require("morgan");
require("dotenv").config();
const authorsRouter = require("./routes/authors.router");
const booksRouter = require("./routes/books.router");


const app = express();

app.use(morgan("dev"));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/authors", authorsRouter);
app.use("/api/books", booksRouter);


module.exports = app;