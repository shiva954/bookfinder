import React from 'react';
import SearchBar from './components/SearchBar';
import BookList from './components/BookList';
import { useBookSearch } from './hooks/useBookSearch';
import './styles/App.css';

function App() {
  const { books, loading, error, hasSearched, search, clearSearch } = useBookSearch();

  return (
    <div className="App">
      <header className="app-header">
        <h1>📚 Book Finder</h1>
        <p>Discover your next great read</p>
      </header>
      
      <main className="main-content">
        <SearchBar onSearch={search} loading={loading} />
        
        {hasSearched && (
          <button onClick={clearSearch} className="clear-button">
            Clear Search
          </button>
        )}
        
        <BookList 
          books={books}
          loading={loading}
          error={error}
          hasSearched={hasSearched}
        />
      </main>
      
      <footer className="app-footer">
        <p>Powered by Open Library API</p>
      </footer>
    </div>
  );
}

export default App;