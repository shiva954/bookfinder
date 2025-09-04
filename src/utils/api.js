const BASE_URL = 'https://openlibrary.org/search.json';

export const searchBooks = async (query, searchType = 'title') => {
  try {
    let url;
    
    switch (searchType) {
      case 'author':
        url = `${BASE_URL}?author=${encodeURIComponent(query)}`;
        break;
      case 'subject':
        url = `${BASE_URL}?subject=${encodeURIComponent(query)}`;
        break;
      case 'general':
        url = `${BASE_URL}?q=${encodeURIComponent(query)}`;
        break;
      default:
        url = `${BASE_URL}?title=${encodeURIComponent(query)}`;
    }
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching books:', error);
    throw error;
  }
};

export const formatBookData = (book) => {
  return {
    id: book.key,
    title: book.title || 'Unknown Title',
    author: book.author_name ? book.author_name.join(', ') : 'Unknown Author',
    publishYear: book.first_publish_year || 'Unknown Year',
    isbn: book.isbn ? book.isbn[0] : null,
    coverUrl: book.cover_i 
      ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
      : null,
    subject: book.subject ? book.subject.slice(0, 3) : []
  };
};