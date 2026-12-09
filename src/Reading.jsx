
import './Reading.css'
import { useState, useEffect } from 'react';
import AddBook from './AddBook';

function Reading() {
  const [books, setBooks] = useState(() => {
    const savedBooks = localStorage.getItem('books');

    return savedBooks ? JSON.parse(savedBooks) : [
      {
        id: crypto.randomUUID(),
        title: 'Metamorphosis',
        author: 'Franz Kafka',
        totalPages: 100,
        pagesRead: 0,
      },
      {
        id: crypto.randomUUID(),
        title: '1984',
        author: 'George Orwell',
        totalPages: 200,
        pagesRead: 0,
      },
      {
        id: crypto.randomUUID(),
        title: 'Animal Farm',
        author: 'George Orwell',
        totalPages: 150,
        pagesRead: 0,
      },
      {
        id: crypto.randomUUID(),
        title: 'The Stranger',
        author: 'Albert Camus',
        totalPages: 100,
        pagesRead: 0,
      }
    ];
  });

  const [selectedBookId, setSelectedBookId] = useState('');
  const [readPages, setReadPages] = useState('');

  // Save books whenever the collection changes
  useEffect(() => {
    localStorage.setItem('books', JSON.stringify(books));
  }, [books]);

  // Add a new book
  function addBooks(newBook) {
    setBooks(prevBooks => [...prevBooks, newBook]);
  }

  // Update reading progress
  function updatePages(event) {
    event.preventDefault();

    const pages = Number(readPages);

    const selectedBook = books.find(
      book => book.id === selectedBookId
    );

    if (!selectedBook || readPages === '') return;

    if (pages < 0 || pages > selectedBook.totalPages) return;

    setBooks(prevBooks =>
      prevBooks.map(book => {
        if (book.id === selectedBookId) {
          return {
            ...book,
            pagesRead: pages
          };
        }

        return book;
      })
    );
  }

  // Delete a book
  function deleteBooks(bookId) {
    setBooks(prevBooks =>
      prevBooks.filter(book => book.id !== bookId)
    );

    if (selectedBookId === bookId) {
      setSelectedBookId('');
      setReadPages('');
    }
  }

  // Find the currently selected book
  const selectedBook = books.find(
    book => book.id === selectedBookId
  );

  return (
    <main>
      <header>
        <h1>Welcome back</h1>
        <p>Your personal reading tracker</p>
      </header>

      <AddBook onAddBook={addBooks} />

      <section className="UpdatePages">
        <h2>Update reading progress</h2>

        <form onSubmit={updatePages}>
          <select
            value={selectedBookId}
            onChange={(event) => {
              const id = event.target.value;

              setSelectedBookId(id);

              const book = books.find(item => item.id === id);

              setReadPages(book ? String(book.pagesRead) : '');
            }}
          >
            <option value="">Select a book</option>

            {books.map(book => (
              <option key={book.id} value={book.id}>
                {book.title}
              </option>
            ))}
          </select>

          <input
            type="number"
            min="0"
            max={selectedBook?.totalPages ?? undefined}
            placeholder="Pages read so far"
            value={readPages}
            onChange={(event) => setReadPages(event.target.value)}
            disabled={!selectedBook}
          />

          <button type="submit" disabled={!selectedBook}>
            Update progress
          </button>
        </form>

        {selectedBook && (
          <p>
            Maximum pages: {selectedBook.totalPages}
          </p>
        )}
      </section>

      <section className="AddedBooks">
        <h2>My books ({books.length})</h2>

        {books.length === 0 && <p>No books added yet.</p>}

        {books.map(book => {
          const progress =
            (book.pagesRead / book.totalPages) * 100;

          return (
            <div className="BookCard" key={book.id}>
              <h2>{book.title}</h2>
              <h3>{book.author}</h3>

              <p>
                {book.pagesRead} / {book.totalPages} pages
              </p>

              <p>{progress.toFixed(1)}% completed</p>

              <div className="ProgressBar">
                <div
                  className="ProgressFill"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <button onClick={() => deleteBooks(book.id)}>
                Delete book
              </button>
            </div>
          );
        })}
      </section>
    </main>
  );
}

export default Reading;