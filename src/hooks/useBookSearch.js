import { useState, useCallback } from 'react';
import { searchBooks, formatBookData } from '../utils/api';

export const useBookSearch = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  const search = useCallback(async (query, searchType) => {
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    setHasSearched(true);

    try {
      const data = await searchBooks(query, searchType);
      const formattedBooks = data.docs.map(formatBookData);
      setBooks(formattedBooks);
    } catch (err) {
      setError('Failed to search books. Please try again.');
      setBooks([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const clearSearch = useCallback(() => {
    setBooks([]);
    setError(null);
    setHasSearched(false);
  }, []);

  return {
    books,
    loading,
    error,
    hasSearched,
    search,
    clearSearch
  };
};