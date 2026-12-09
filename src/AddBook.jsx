
import { useState } from 'react';

function AddBook({ onAddBook }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [totalPages, setTotalPages] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim() || !author.trim() || Number(totalPages) <= 0) {
      return;
    }

    const newBook = {
      id: crypto.randomUUID(),
      title: title.trim(),
      author: author.trim(),
      totalPages: Number(totalPages),
      pagesRead: 0,
    };

    onAddBook(newBook);

    setTitle('');
    setAuthor('');
    setTotalPages('');
  }

  return (
    <section className="AddingBooksInterface">
      <h2>Add a new book</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Book title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />

        <input
          type="text"
          placeholder="Author"
          value={author}
          onChange={(event) => setAuthor(event.target.value)}
        />

        <input
          type="number"
          placeholder="Total pages"
          min="1"
          value={totalPages}
          onChange={(event) => setTotalPages(event.target.value)}
        />

        <button type="submit">Add book</button>
      </form>
    </section>
  );
}

export default AddBook;