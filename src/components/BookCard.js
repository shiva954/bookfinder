import React from 'react';

const BookCard = ({ book }) => {
  const handleImageError = (e) => {
    e.target.style.display = 'none';
  };

  return (
    <div className="book-card">
      <div className="book-cover">
        {book.coverUrl ? (
          <img
            src={book.coverUrl}
            alt={`Cover of ${book.title}`}
            onError={handleImageError}
            className="cover-image"
          />
        ) : (
          <div className="no-cover">No Cover Available</div>
        )}
      </div>
      <div className="book-info">
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">by {book.author}</p>
        <p className="book-year">Published: {book.publishYear}</p>
        {book.subject.length > 0 && (
          <div className="book-subjects">
            {book.subject.map((subject, index) => (
              <span key={index} className="subject-tag">
                {subject}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BookCard;