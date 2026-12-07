
import { useState, useEffect } from 'react'

function Reading() {
  const [readPages, setReadPages] = useState(() => {
    return Number(localStorage.getItem('readPages')) || 0;
  });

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

  useEffect(() => {
    localStorage.setItem('books', JSON.stringify(books));
  }, [books]);

  useEffect(() => {
    localStorage.setItem('readPages', readPages);
  }, [readPages]);

  return (
    <main>
      <header>
        <h1>Welcome back</h1>
      </header>

      <section className='AddingBooksInterface'>
        <h2>Update pages:</h2>

        <input
          type="number"
          id='readPages'
          value={readPages}
          onChange={(event) =>
            setReadPages(Number(event.target.value))
          }
        />

        <p>Currently entered pages: {readPages}</p>
      </section>

      <section className='AddedBooks'>
        {books.map(book => {
          const progress =
            (book.pagesRead / book.totalPages) * 100;

          return (
            <div key={book.id}>
              <h2>{book.title}</h2>
              <h3>{book.author}</h3>
              <h3>{progress}%</h3>
            </div>
          );
        })}
      </section>
    </main>
  );
}

export default Reading;
