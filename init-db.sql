-- Создание базы данных
CREATE DATABASE db_name;

-- Создание первой таблицы
CREATE TABLE authors (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    born_date DATE,
    rating NUMERIC(5)
);

-- Создание второй таблицы, связанной с первой
CREATE TABLE books (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    published_year INTEGER,
    pages INTEGER,
    author_id INTEGER,
    CONSTRAINT fk_author
        FOREIGN KEY(author_id)
        REFERENCES authors(id)
);

-- Заполнение таблиц данными
INSERT INTO authors (name, born_date, rating) VALUES
('Stephen King', '1947-09-21', 9.5),
('George Orwell', '1903-06-25', 9.8);

INSERT INTO books (title, published_year, pages, author_id) VALUES
('The Stand', 1978, 1152, 1),
('1984', 1949, 328, 2),
('The Shining', 1977, 447, 1);