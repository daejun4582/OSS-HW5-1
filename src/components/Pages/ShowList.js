import React, { useState, useEffect } from 'react';
import { getBooks, createBook, updateBook, deleteBook } from '../../services/api';
import BookCard from '../BookCard';
import BookModal from '../BookModal';

const ShowList = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [alert, setAlert] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);

  // 페이지 로드 시 도서 목록 불러오기
  useEffect(() => {
    loadBooks();
  }, []);

  // 알림 메시지 표시 함수
  const showAlert = (message, type = 'success') => {
    setAlert({ message, type });
    setTimeout(() => {
      setAlert(null);
    }, 3000);
  };

  // READ: 도서 목록 불러오기
  const loadBooks = async () => {
    try {
      setLoading(true);
      const data = await getBooks();
      setBooks(data);
    } catch (error) {
      showAlert(error.message, 'danger');
    } finally {
      setLoading(false);
    }
  };

  // CREATE: 새 도서 추가
  const handleCreateBook = async (bookData) => {
    try {
      await createBook(bookData);
      showAlert('도서가 성공적으로 추가되었습니다!', 'success');
      setShowAddModal(false);
      loadBooks();
    } catch (error) {
      showAlert(error.message, 'danger');
    }
  };

  // UPDATE: 수정 모달 열기
  const handleOpenEditModal = async (id) => {
    try {
      const book = books.find(b => b.id === id);
      if (book) {
        setSelectedBook(book);
        setShowEditModal(true);
      }
    } catch (error) {
      showAlert('도서 정보를 불러오는데 실패했습니다.', 'danger');
    }
  };

  // UPDATE: 도서 수정
  const handleUpdateBook = async (bookData) => {
    try {
      await updateBook(selectedBook.id, bookData);
      showAlert('도서가 성공적으로 수정되었습니다!', 'success');
      setShowEditModal(false);
      setSelectedBook(null);
      loadBooks();
    } catch (error) {
      showAlert(error.message, 'danger');
    }
  };

  // DELETE: 도서 삭제
  const handleDeleteBook = async (id) => {
    if (!window.confirm('정말로 이 도서를 삭제하시겠습니까?')) {
      return;
    }

    try {
      await deleteBook(id);
      showAlert('도서가 성공적으로 삭제되었습니다!', 'success');
      loadBooks();
    } catch (error) {
      showAlert(error.message, 'danger');
    }
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <a className="navbar-brand" href="#">
            📚 React CRUD 도서관리
          </a>
          <button 
            className="navbar-toggler" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarsExample"
            aria-controls="navbarsExample" 
            aria-expanded="false" 
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarsExample">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <a className="nav-link active" href="#">
                  React CRUD
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <main className="container my-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="h3 mb-0">도서 목록 (React)</h1>
          <button 
            type="button" 
            className="btn btn-primary" 
            onClick={() => setShowAddModal(true)}
          >
            + 새 도서 추가
          </button>
        </div>

        {/* 알림 메시지 영역 */}
        {alert && (
          <div className={`alert alert-${alert.type} alert-dismissible fade show`} role="alert">
            {alert.message}
            <button 
              type="button" 
              className="btn-close" 
              onClick={() => setAlert(null)}
              aria-label="Close"
            ></button>
          </div>
        )}

        {/* 도서 목록 영역 */}
        {loading ? (
          <div className="text-center">
            <div className="spinner-border" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : books.length === 0 ? (
          <div className="col-12">
            <p className="text-center text-muted">등록된 도서가 없습니다.</p>
          </div>
        ) : (
          <div className="row g-3">
            {books.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                onEdit={handleOpenEditModal}
                onDelete={handleDeleteBook}
              />
            ))}
          </div>
        )}
      </main>

      {/* 추가 모달 */}
      <BookModal
        show={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSubmit={handleCreateBook}
        isEdit={false}
      />

      {/* 수정 모달 */}
      <BookModal
        show={showEditModal}
        onClose={() => {
          setShowEditModal(false);
          setSelectedBook(null);
        }}
        onSubmit={handleUpdateBook}
        book={selectedBook}
        isEdit={true}
      />
    </>
  );
};

export default ShowList;

