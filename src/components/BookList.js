import React from 'react';
import BookCard from './BookCard';

const BookList = ({ books, loading, error, hasSearched }) => {
  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Searching for books...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p className="error-message">{error}</p>
      </div>
    );
  }

  if (hasSearched && books.length === 0) {
    return (
      <div className="no-results">
        <p>No books found. Try a different search term.</p>
      </div>
    );
  }

  if (!hasSearched) {
    return (
      <div className="welcome-message">
        <h2>Welcome to Book Finder!</h2>
        <p>Search for books by title, author, or subject to get started.</p>
      </div>
    );
  }

  return (
    <div className="book-list">
      <div className="results-info">
        <p>Found {books.length} books</p>
      </div>
      <div className="books-grid">
        {books.map((book) => (
          <BookCard key={`${book.id}-${book.title}`} book={book} />
        ))}
      </div>
    </div>
  );
};

export default BookList;