import React, { useEffect, useRef } from 'react';

const BookModal = ({ 
  show, 
  onClose, 
  onSubmit, 
  book, 
  isEdit = false 
}) => {
  const modalRef = useRef(null);
  const formRef = useRef(null);
  const modalInstanceRef = useRef(null);

  useEffect(() => {
    if (modalRef.current) {
      if (show) {
        // 모달이 이미 열려있지 않으면 새로 생성
        if (!modalInstanceRef.current) {
          modalInstanceRef.current = new window.bootstrap.Modal(modalRef.current, {
            backdrop: true,
            keyboard: true
          });
        }
        modalInstanceRef.current.show();
        
        // 모달이 닫힐 때 onClose 호출
        const handleHidden = () => {
          onClose();
        };
        modalRef.current.addEventListener('hidden.bs.modal', handleHidden);
        
        return () => {
          modalRef.current?.removeEventListener('hidden.bs.modal', handleHidden);
        };
      } else {
        // 모달 닫기
        if (modalInstanceRef.current) {
          modalInstanceRef.current.hide();
        }
      }
    }
  }, [show, onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(formRef.current);
    const bookData = {
      title: formData.get('title'),
      author: formData.get('author'),
      publisher: formData.get('publisher'),
      year: parseInt(formData.get('year')),
      isbn: formData.get('isbn'),
      price: parseInt(formData.get('price')),
      category: formData.get('category')
    };
    onSubmit(bookData);
  };

  const handleClose = () => {
    if (modalInstanceRef.current) {
      modalInstanceRef.current.hide();
    }
  };

  const modalId = isEdit ? 'editBookModal' : 'addBookModal';
  const modalTitle = isEdit ? '도서 수정' : '새 도서 추가';
  const submitButtonText = isEdit ? '수정' : '추가';

  if (!show) return null;

  return (
    <div 
      className="modal fade" 
      id={modalId} 
      tabIndex="-1" 
      aria-labelledby={`${modalId}Label`} 
      aria-hidden="true"
      ref={modalRef}
    >
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title" id={`${modalId}Label`}>
              {modalTitle}
            </h5>
            <button 
              type="button" 
              className="btn-close btn-close-white" 
              onClick={handleClose}
              aria-label="Close"
            ></button>
          </div>
          <div className="modal-body">
            <form ref={formRef} onSubmit={handleSubmit}>
              {isEdit && (
                <input type="hidden" name="id" value={book?.id || ''} />
              )}
              <div className="mb-3">
                <label htmlFor={`${isEdit ? 'edit' : 'add'}Title`} className="form-label">
                  제목
                </label>
                <input 
                  type="text" 
                  className="form-control" 
                  id={`${isEdit ? 'edit' : 'add'}Title`}
                  name="title"
                  defaultValue={book?.title || ''}
                  required 
                />
              </div>
              <div className="mb-3">
                <label htmlFor={`${isEdit ? 'edit' : 'add'}Author`} className="form-label">
                  저자
                </label>
                <input 
                  type="text" 
                  className="form-control" 
                  id={`${isEdit ? 'edit' : 'add'}Author`}
                  name="author"
                  defaultValue={book?.author || ''}
                  required 
                />
              </div>
              <div className="mb-3">
                <label htmlFor={`${isEdit ? 'edit' : 'add'}Publisher`} className="form-label">
                  출판사
                </label>
                <input 
                  type="text" 
                  className="form-control" 
                  id={`${isEdit ? 'edit' : 'add'}Publisher`}
                  name="publisher"
                  defaultValue={book?.publisher || ''}
                  required 
                />
              </div>
              <div className="mb-3">
                <label htmlFor={`${isEdit ? 'edit' : 'add'}Year`} className="form-label">
                  출판년도
                </label>
                <input 
                  type="number" 
                  className="form-control" 
                  id={`${isEdit ? 'edit' : 'add'}Year`}
                  name="year"
                  defaultValue={book?.year || ''}
                  required 
                />
              </div>
              <div className="mb-3">
                <label htmlFor={`${isEdit ? 'edit' : 'add'}Isbn`} className="form-label">
                  ISBN
                </label>
                <input 
                  type="text" 
                  className="form-control" 
                  id={`${isEdit ? 'edit' : 'add'}Isbn`}
                  name="isbn"
                  defaultValue={book?.isbn || ''}
                  required 
                />
              </div>
              <div className="mb-3">
                <label htmlFor={`${isEdit ? 'edit' : 'add'}Price`} className="form-label">
                  가격
                </label>
                <input 
                  type="number" 
                  className="form-control" 
                  id={`${isEdit ? 'edit' : 'add'}Price`}
                  name="price"
                  defaultValue={book?.price || ''}
                  required 
                />
              </div>
              <div className="mb-3">
                <label htmlFor={`${isEdit ? 'edit' : 'add'}Category`} className="form-label">
                  카테고리
                </label>
                <input 
                  type="text" 
                  className="form-control" 
                  id={`${isEdit ? 'edit' : 'add'}Category`}
                  name="category"
                  defaultValue={book?.category || ''}
                  required 
                />
              </div>
              <div className="modal-footer">
                <button 
                  type="button" 
                  className="btn btn-secondary" 
                  onClick={handleClose}
                >
                  취소
                </button>
                <button type="submit" className="btn btn-primary">
                  {submitButtonText}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookModal;

