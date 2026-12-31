import { cities } from './items.js';

// Starter app: shows all 12 cities on one page. Pagination is missing.
export default function App() {
  return (
    <main>
      <h1>City list</h1>
      <ul>
        {cities.map((city) => (
          <li key={city}>{city}</li>
        ))}
      </ul>
    </main>
  );
}
