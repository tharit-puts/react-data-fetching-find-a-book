import { useEffect, useState } from "react";
import { DebounceInput } from "react-debounce-input";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);

  useEffect(() => {
    if (!query.trim()) {
      setBooks([]);
      return;
    }

    async function searchBooks() {
      const url =
        "https://openlibrary.org/search.json?title=" +
        encodeURIComponent(query);

      const response = await fetch(url);
      const data = await response.json();

      setBooks(data.docs || []);
    }

    searchBooks();
  }, [query]);

  return (
    <div className="App">
      <header>
        <h1>Find a Book</h1>
      </header>
      <section>
        <DebounceInput
          type="text"
          minLength={2}
          debounceTimeout={400}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <ul>
          {books.map((book) => (
            <li key={book.key}>{book.title}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default App;
