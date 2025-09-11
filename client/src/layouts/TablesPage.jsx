import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDButton from "components/MDButton";

const TablesPage = () => {
  const [authors, setAuthors] = useState([]);
  const [books, setBooks] = useState([]);
  const [selectedAuthorId, setSelectedAuthorId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [modalData, setModalData] = useState({
    id: null,
    title: '',
    published_year: '',
    pages: '',
    author_id: null
  });
  const [hasMoreAuthors, setHasMoreAuthors] = useState(true);
  const [authorsOffset, setAuthorsOffset] = useState(0);
  const authorsTableRef = useRef(null);

  const tableStyles = {
    fontFamily: 'Roboto, sans-serif',
    borderCollapse: 'collapse',
    width: '100%',
    '& th, & td': {
      border: '1px solid #ddd',
      padding: '8px',
    },
    '& tr:nth-of-type(even)': {
      backgroundColor: '#f2f2f2',
    },
    '& tr:hover': {
      backgroundColor: '#ddd',
      cursor: 'pointer',
    },
    '& th': {
      paddingTop: '12px',
      paddingBottom: '12px',
      textAlign: 'left',
      backgroundColor: '#4e5482',
      color: 'white',
    },
  };

  const fetchAuthors = async () => {
    if (!hasMoreAuthors) return;

    try {
      const response = await axios.get(`http://localhost:3001/api/authors?startRow=${authorsOffset}&endRow=${authorsOffset + 50}`);
      const newAuthors = response.data.rows;
      const totalCount = response.data.lastRow;

      setAuthors(prevAuthors => [...prevAuthors, ...newAuthors]);
      setAuthorsOffset(prevOffset => prevOffset + newAuthors.length);

      if (authorsOffset + newAuthors.length >= totalCount) {
        setHasMoreAuthors(false);
      }
    } catch (error) {
      console.error('Ошибка при загрузке авторов:', error);
    }
  };

  useEffect(() => {
    const tableElement = authorsTableRef.current;
    if (!tableElement) return;

    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = tableElement;
      if (scrollTop + clientHeight >= scrollHeight - 200) {
        fetchAuthors();
      }
    };

    tableElement.addEventListener('scroll', handleScroll);
    return () => tableElement.removeEventListener('scroll', handleScroll);
  }, [hasMoreAuthors]);

  useEffect(() => {
    fetchAuthors();
  }, []);

  const onAuthorRowClicked = async (id) => {
    setSelectedAuthorId(id);
    setModalData(prev => ({ ...prev, author_id: id }));

    try {
      const response = await axios.get(`http://localhost:3001/api/books/${id}`);
      setBooks(response.data);
    } catch (error) {
      console.error('Ошибка при загрузке книг:', error);
    }
  };

  const handleAddBook = () => {
    setIsEditMode(false);
    setModalData({
      id: null,
      title: '',
      published_year: '',
      pages: '',
      author_id: selectedAuthorId,
    });
    setIsModalOpen(true);
  };

  const handleEditBook = () => {
    const selectedBook = books.find(book => book.id === modalData.id);
    if (!selectedBook) {
      console.log("Пожалуйста, выберите книгу для изменения.");
      return;
    }
    setIsEditMode(true);
    setModalData(selectedBook);
    setIsModalOpen(true);
  };

  const handleDeleteBook = async () => {
    const selectedBook = books.find(book => book.id === modalData.id);
    if (!selectedBook) {
      console.log("Пожалуйста, выберите книгу для удаления.");
      return;
    }

    try {
      await axios.delete(`http://localhost:3001/api/books/${selectedBook.id}`);
      console.log("Книга успешно удалена.");
      if (selectedAuthorId) {
        onAuthorRowClicked(selectedAuthorId);
      } else {
        setBooks([]);
      }
    } catch (error) {
      console.error('Ошибка при удалении книги:', error);
    }
  };

  const handleSaveModal = async () => {
    try {
      if (isEditMode) {
        await axios.put(`http://localhost:3001/api/books/${modalData.id}`, modalData);
        console.log("Книга успешно изменена.");
      } else {
        await axios.post(`http://localhost:3001/api/books`, modalData);
        console.log("Книга успешно добавлена.");
      }
      setIsModalOpen(false);
      onAuthorRowClicked(selectedAuthorId);
    } catch (error) {
      console.error('Ошибка при сохранении книги:', error);
    }
  };

  return (
    <MDBox pt={6} pb={3}>
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Card>
            <MDBox p={3}>
              <MDTypography variant="h4" mb={2}>
                Список авторов
              </MDTypography>
              <MDBox ref={authorsTableRef} sx={{ height: 400, overflow: 'auto' }} style={tableStyles}>
                <table>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Имя автора</th>
                      <th>Дата рождения</th>
                      <th>Рейтинг</th>
                    </tr>
                  </thead>
                  <tbody>
                    {authors.map((author) => (
                      <tr key={author.id} onClick={() => onAuthorRowClicked(author.id)}>
                        <td>{author.id}</td>
                        <td>{author.name}</td>
                        <td>{new Date(author.born_date).toLocaleDateString()}</td>
                        <td>{author.rating}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </MDBox>
            </MDBox>
          </Card>
        </Grid>

        <Grid item xs={12}>
          <Card>
            <MDBox p={3}>
              <MDBox display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <MDTypography variant="h4">
                  Список книг {selectedAuthorId ? `(Автор ID: ${selectedAuthorId})` : ''}
                </MDTypography>
                <MDBox>
                  <MDButton variant="gradient" color="info" onClick={handleAddBook} disabled={!selectedAuthorId}>
                    Добавить запись
                  </MDButton>
                  <MDButton variant="gradient" color="warning" onClick={handleEditBook} style={{marginLeft: '8px'}}>
                    Изменить
                  </MDButton>
                  <MDButton variant="gradient" color="error" onClick={handleDeleteBook} style={{marginLeft: '8px'}}>
                    Удалить
                  </MDButton>
                </MDBox>
              </MDBox>
              <MDBox sx={{ height: 400, overflow: 'auto' }} style={tableStyles}>
                <table>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Название книги</th>
                      <th>Год издания</th>
                      <th>Страниц</th>
                    </tr>
                  </thead>
                  <tbody>
                    {books.map((book) => (
                      <tr key={book.id} onClick={() => setModalData(book)}>
                        <td>{book.id}</td>
                        <td>{book.title}</td>
                        <td>{book.published_year}</td>
                        <td>{book.pages}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </MDBox>
            </MDBox>
          </Card>
        </Grid>
      </Grid>

      <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <DialogTitle>{isEditMode ? 'Изменить книгу' : 'Добавить книгу'}</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Название книги"
            type="text"
            fullWidth
            variant="standard"
            value={modalData.title}
            onChange={(e) => setModalData({ ...modalData, title: e.target.value })}
            sx={{ mb: 2 }}
          />
          <TextField
            margin="dense"
            label="Год издания"
            type="number"
            fullWidth
            variant="standard"
            value={modalData.published_year}
            onChange={(e) => setModalData({ ...modalData, published_year: parseInt(e.target.value) || '' })}
            sx={{ mb: 2 }}
          />
          <TextField
            margin="dense"
            label="Страниц"
            type="number"
            fullWidth
            variant="standard"
            value={modalData.pages}
            onChange={(e) => setModalData({ ...modalData, pages: parseInt(e.target.value) || '' })}
            sx={{ mb: 2 }}
          />
        </DialogContent>
        <DialogActions>
          <MDButton onClick={() => setIsModalOpen(false)} color="secondary">
            Отмена
          </MDButton>
          <MDButton onClick={handleSaveModal} color="primary">
            Сохранить
          </MDButton>
        </DialogActions>
      </Dialog>
    </MDBox>
  );
};

export default TablesPage;
