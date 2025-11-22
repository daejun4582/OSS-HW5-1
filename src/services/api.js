const API_URL = 'https://6915404484e8bd126af938b7.mockapi.io/api/v1/books';

// READ: 도서 목록 불러오기
export const getBooks = async () => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error('도서 목록을 불러오는데 실패했습니다.');
    }
    return await response.json();
  } catch (error) {
    throw new Error(error.message || '서버에 연결할 수 없습니다.');
  }
};

// CREATE: 새 도서 추가
export const createBook = async (book) => {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(book),
    });
    if (!response.ok) {
      throw new Error('도서 추가에 실패했습니다.');
    }
    return await response.json();
  } catch (error) {
    throw new Error(error.message || '서버에 연결할 수 없습니다.');
  }
};

// UPDATE: 도서 수정
export const updateBook = async (id, book) => {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(book),
    });
    if (!response.ok) {
      throw new Error('도서 수정에 실패했습니다.');
    }
    return await response.json();
  } catch (error) {
    throw new Error(error.message || '서버에 연결할 수 없습니다.');
  }
};

// DELETE: 도서 삭제
export const deleteBook = async (id) => {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error('도서 삭제에 실패했습니다.');
    }
    return true;
  } catch (error) {
    throw new Error(error.message || '서버에 연결할 수 없습니다.');
  }
};

