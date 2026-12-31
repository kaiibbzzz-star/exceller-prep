import { useEffect, useState } from 'react';
import { searchProducts } from './api.js';

export default function App({ search = searchProducts }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setResults([]);
      setSearched(false);
      return;
    }
    let ignore = false;
    search(trimmed).then((items) => {
      if (ignore) {
        return;
      }
      setResults(items);
      setSearched(true);
    });
    return () => {
      ignore = true;
    };
  }, [query, search]);

  return (
    <main>
      <h1>Product search</h1>
      <label>
        Search products
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Type to search"
        />
      </label>
      {query.trim() && searched && results.length === 0 && <p>No products found.</p>}
      <ul>
        {results.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <footer>Search is limited to 7 products.</footer>
    </main>
  );
}
