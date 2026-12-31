import { useState } from 'react';
import { cities } from './items.js';

const PAGE_SIZE = 5;

export default function App() {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(cities.length / PAGE_SIZE);
  const start = (page - 1) * PAGE_SIZE;
  const visible = cities.slice(start, start + PAGE_SIZE);

  return (
    <main>
      <h1>City list</h1>
      <ul>
        {visible.map((city) => (
          <li key={city}>{city}</li>
        ))}
      </ul>
      <nav aria-label="Pagination">
        <button type="button" onClick={() => setPage((current) => current - 1)} disabled={page === 1}>
          Previous
        </button>
        <span>{`Page ${page} of ${totalPages}`}</span>
        <button
          type="button"
          onClick={() => setPage((current) => current + 1)}
          disabled={page === totalPages}
        >
          Next
        </button>
      </nav>
    </main>
  );
}
