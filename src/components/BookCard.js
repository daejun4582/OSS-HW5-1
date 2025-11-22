import React from 'react';

const BookCard = ({ book, onEdit, onDelete }) => {
  return (
    <div className="col-md-6 col-lg-4">
      <div className="card book-card h-100">
        <div className="card-body">
          <h5 className="card-title">{book.title}</h5>
          <p className="card-text">
            <small className="text-muted">저자: {book.author}</small><br />
            <small className="text-muted">출판사: {book.publisher}</small><br />
            <small className="text-muted">출판년도: {book.year}</small><br />
            <small className="text-muted">ISBN: {book.isbn}</small><br />
            <small className="text-muted">가격: {book.price.toLocaleString()}원</small><br />
            <span className="badge bg-secondary">{book.category}</span>
          </p>
        </div>
        <div className="card-footer bg-transparent">
          <button 
            className="btn btn-sm btn-warning me-2" 
            onClick={() => onEdit(book.id)}
          >
            수정
          </button>
          <button 
            className="btn btn-sm btn-danger" 
            onClick={() => onDelete(book.id)}
          >
            삭제
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookCard;

