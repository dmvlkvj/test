const { Sequelize } = require('sequelize');

async function seedDatabase(sequelize) {
  try {
    const [existingAuthors] = await sequelize.query('SELECT * FROM authors LIMIT 1');

    if (existingAuthors.length === 0) {
      console.log("Таблицы пустые. Добавляю 20 реальных авторов и по 3 книги для каждого.");

      const authors = [
        { name: 'Лев Толстой', born_date: '1828-09-09', rating: 9.8 },
        { name: 'Фёдор Достоевский', born_date: '1821-11-11', rating: 9.7 },
        { name: 'Антон Чехов', born_date: '1860-01-29', rating: 9.5 },
        { name: 'Александр Пушкин', born_date: '1799-06-06', rating: 9.6 },
        { name: 'Николай Гоголь', born_date: '1809-04-01', rating: 9.4 },
        { name: 'Эрнест Хемингуэй', born_date: '1899-07-21', rating: 9.3 },
        { name: 'Стивен Кинг', born_date: '1947-09-21', rating: 8.9 },
        { name: 'Джордж Оруэлл', born_date: '1903-06-25', rating: 9.2 },
        { name: 'Джоан Роулинг', born_date: '1965-07-31', rating: 8.7 },
        { name: 'Агата Кристи', born_date: '1890-09-15', rating: 8.8 },
        { name: 'Виктор Гюго', born_date: '1802-02-26', rating: 9.1 },
        { name: 'Александр Дюма', born_date: '1802-07-24', rating: 9.0 },
        { name: 'Габриэль Гарсиа Маркес', born_date: '1927-03-06', rating: 9.4 },
        { name: 'Харуки Мураками', born_date: '1949-01-12', rating: 8.6 },
        { name: 'Франц Кафка', born_date: '1883-07-03', rating: 9.3 },
        { name: 'Данте Алигьери', born_date: '1265-05-21', rating: 9.5 },
        { name: 'Михаил Булгаков', born_date: '1891-05-15', rating: 9.6 },
        { name: 'Иван Тургенев', born_date: '1818-11-09', rating: 9.2 },
        { name: 'Владимир Набоков', born_date: '1899-04-22', rating: 9.1 },
        { name: 'Джек Лондон', born_date: '1876-01-12', rating: 8.9 }
      ];

      for (const author of authors) {
        const insertAuthorQuery = `
          INSERT INTO authors (name, born_date, rating) 
          VALUES 
            ('${author.name}', '${author.born_date}', ${author.rating})
          RETURNING id;
        `;
        const [insertedAuthor] = await sequelize.query(insertAuthorQuery);
        const authorId = insertedAuthor[0].id;
        
        // Создаем по 3 книги для каждого автора
        const books = getBooksForAuthor(author.name);
        
        for (const book of books) {
          const insertBookQuery = `
            INSERT INTO books (title, published_year, pages, author_id)
            VALUES 
              ('${book.title}', ${book.published_year}, ${book.pages}, ${authorId});
          `;
          await sequelize.query(insertBookQuery);
        }
      }
      console.log("Тестовые данные успешно добавлены.");
    } else {
      console.log("В таблицах authors и books уже есть данные. Добавление пропущено.");
    }
  } catch (err) {
    console.error('Ошибка при добавлении данных:', err);
    throw err;
  }
}

function getBooksForAuthor(authorName) {
  const booksMap = {
    'Лев Толстой': [
      { title: 'Война и мир', published_year: 1869, pages: 1225 },
      { title: 'Анна Каренина', published_year: 1877, pages: 864 },
      { title: 'Воскресение', published_year: 1899, pages: 576 }
    ],
    'Фёдор Достоевский': [
      { title: 'Преступление и наказание', published_year: 1866, pages: 671 },
      { title: 'Идиот', published_year: 1869, pages: 640 },
      { title: 'Братья Карамазовы', published_year: 1880, pages: 824 }
    ],
    'Антон Чехов': [
      { title: 'Вишневый сад', published_year: 1904, pages: 96 },
      { title: 'Три сестры', published_year: 1901, pages: 112 },
      { title: 'Чайка', published_year: 1896, pages: 88 }
    ],
    'Александр Пушкин': [
      { title: 'Евгений Онегин', published_year: 1833, pages: 288 },
      { title: 'Капитанская дочка', published_year: 1836, pages: 320 },
      { title: 'Пиковая дама', published_year: 1834, pages: 64 }
    ],
    'Николай Гоголь': [
      { title: 'Мертвые души', published_year: 1842, pages: 352 },
      { title: 'Ревизор', published_year: 1836, pages: 128 },
      { title: 'Тарас Бульба', published_year: 1835, pages: 192 }
    ],
    'Эрнест Хемингуэй': [
      { title: 'Старик и море', published_year: 1952, pages: 128 },
      { title: 'Прощай, оружие!', published_year: 1929, pages: 355 },
      { title: 'По ком звонит колокол', published_year: 1940, pages: 480 }
    ],
    'Стивен Кинг': [
      { title: 'Оно', published_year: 1986, pages: 1138 },
      { title: 'Сияние', published_year: 1977, pages: 447 },
      { title: 'Зеленая миля', published_year: 1996, pages: 536 }
    ],
    'Джордж Оруэлл': [
      { title: '1984', published_year: 1949, pages: 328 },
      { title: 'Скотный двор', published_year: 1945, pages: 112 },
      { title: 'Дни в Бирме', published_year: 1934, pages: 300 }
    ],
    'Джоан Роулинг': [
      { title: 'Гарри Поттер и философский камень', published_year: 1997, pages: 320 },
      { title: 'Гарри Поттер и узник Азкабана', published_year: 1999, pages: 435 },
      { title: 'Гарри Поттер и дары смерти', published_year: 2007, pages: 784 }
    ],
    'Агата Кристи': [
      { title: 'Убийство в Восточном экспрессе', published_year: 1934, pages: 256 },
      { title: 'Десять негритят', published_year: 1939, pages: 272 },
      { title: 'Свидетель обвинения', published_year: 1948, pages: 224 }
    ],
    'Виктор Гюго': [
      { title: 'Отверженные', published_year: 1862, pages: 1463 },
      { title: 'Собор Парижской Богоматери', published_year: 1831, pages: 940 },
      { title: 'Человек, который смеется', published_year: 1869, pages: 420 }
    ],
    'Александр Дюма': [
      { title: 'Три мушкетера', published_year: 1844, pages: 704 },
      { title: 'Граф Монте-Кристо', published_year: 1844, pages: 1312 },
      { title: 'Королева Марго', published_year: 1845, pages: 768 }
    ],
    'Габриэль Гарсиа Маркес': [
      { title: 'Сто лет одиночества', published_year: 1967, pages: 448 },
      { title: 'Любовь во время чумы', published_year: 1985, pages: 368 },
      { title: 'Полковнику никто не пишет', published_year: 1961, pages: 96 }
    ],
    'Харуки Мураками': [
      { title: 'Норвежский лес', published_year: 1987, pages: 400 },
      { title: 'Кафка на пляже', published_year: 2002, pages: 608 },
      { title: '1Q84', published_year: 2009, pages: 1184 }
    ],
    'Франц Кафка': [
      { title: 'Процесс', published_year: 1925, pages: 256 },
      { title: 'Замок', published_year: 1926, pages: 352 },
      { title: 'Превращение', published_year: 1915, pages: 88 }
    ],
    'Данте Алигьери': [
      { title: 'Божественная комедия', published_year: 1320, pages: 896 },
      { title: 'Новая жизнь', published_year: 1295, pages: 192 },
      { title: 'Пир', published_year: 1307, pages: 256 }
    ],
    'Михаил Булгаков': [
      { title: 'Мастер и Маргарита', published_year: 1967, pages: 480 },
      { title: 'Собачье сердце', published_year: 1925, pages: 192 },
      { title: 'Белая гвардия', published_year: 1925, pages: 384 }
    ],
    'Иван Тургенев': [
      { title: 'Отцы и дети', published_year: 1862, pages: 288 },
      { title: 'Дворянское гнездо', published_year: 1859, pages: 224 },
      { title: 'Записки охотника', published_year: 1852, pages: 320 }
    ],
    'Владимир Набоков': [
      { title: 'Лолита', published_year: 1955, pages: 336 },
      { title: 'Дар', published_year: 1938, pages: 416 },
      { title: 'Защита Лужина', published_year: 1930, pages: 256 }
    ],
    'Джек Лондон': [
      { title: 'Белый клык', published_year: 1906, pages: 272 },
      { title: 'Мартин Иден', published_year: 1909, pages: 384 },
      { title: 'Зов предков', published_year: 1903, pages: 128 }
    ]
  };

  return booksMap[authorName] || [
    { title: 'Сборник стихов', published_year: 1900, pages: 200 },
    { title: 'Избранные произведения', published_year: 1920, pages: 350 },
    { title: 'Полное собрание сочинений', published_year: 1950, pages: 500 }
  ];
}

module.exports = { seedDatabase };