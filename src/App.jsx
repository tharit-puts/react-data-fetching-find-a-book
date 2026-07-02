import "./App.css";
import { useState, useEffect } from "react";
import axios from "axios";

function App() {

  const [search, setSearch] = useState("");
  const [books, setBooks] = useState([]);

  useEffect(() => {
    if (!search.trim()) {
      setBooks([]);
      return;
    }

    const timeoutId = setTimeout(async () => {
      try {
        const response = await axios.get(
          `https://openlibrary.org/search.json?title=${encodeURIComponent(search)}`
        );
        setBooks(response.data.docs || []);
      } catch (error) {
        console.log(error);
        setBooks([]);
      }
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [search]);

  const handleSearch = (e) => {
    setSearch(e.target.value);
  };

  return (
  <>
  <div className="App">
    Find a Book 
    <input type="text" placeholder="Search for a book" value={search} onChange={handleSearch} />
  <ul className="books">
    {books.map((book) => (
      <li key={book.key}>
        <h2>{book.title}</h2>
      </li>
    ))}
  </ul>
  </div>
  </>
  
  )
}

export default App;
