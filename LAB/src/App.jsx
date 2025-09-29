import { useState } from "react";
import "./App.css";

const initialBooks = [
  { title: "To Kill a Mockingbird", author: "Harper Lee", year: 1960 },
  { title: "1984", author: "George Orwell", year: 1949 },
  { title: "Pride and Prejudice", author: "Jane Austen", year: 1813 },
  { title: "The Great Gatsby", author: "F. Scott Fitzgerald", year: 1925 },
  { title: "Moby-Dick", author: "Herman Melville", year: 1851 },
  { title: "War and Peace", author: "Leo Tolstoy", year: 1869 },
  { title: "The Hobbit", author: "J.R.R. Tolkien", year: 1937 },
  { title: "The Catcher in the Rye", author: "J.D. Salinger", year: 1951 }
];

function App() {
  const [query, setQuery] = useState("");

  const filteredBooks = initialBooks.filter((book) =>
    book.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <main className="container">
      <h1>Book Search</h1>

      <input
        type="search"
        placeholder="Search by title..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <p>{filteredBooks.length} book{filteredBooks.length !== 1 ? "s" : ""} found.</p>

      <div className="grid">
        {filteredBooks.length > 0 ? (
          filteredBooks.map((b, i) => (
            <div key={i} className="card">
              <div className="title">{b.title}</div>
              <div className="meta">
                {b.author} • {b.year}
              </div>
            </div>
          ))
        ) : (
          <div className="not-found">No books match your search.</div>
        )}
      </div>
    </main>
  );
}

export default App;
