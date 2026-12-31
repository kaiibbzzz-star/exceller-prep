import { useState } from 'react';
import { products } from './products.js';

const CATEGORIES = ['All', ...new Set(products.map((product) => product.category))];

export default function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const needle = query.trim().toLowerCase();
  const visible = products.filter((product) => {
    const matchesName = product.name.toLowerCase().includes(needle);
    const matchesCategory = category === 'All' || product.category === category;
    return matchesName && matchesCategory;
  });

  return (
    <main>
      <h1>Product catalogue</h1>
      <div>
        <label htmlFor="search">Search products</label>
        <input
          id="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Type a product name"
        />
        <label htmlFor="category">Category</label>
        <select id="category" value={category} onChange={(event) => setCategory(event.target.value)}>
          {CATEGORIES.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </div>
      <p>{`Showing ${visible.length} of ${products.length} products`}</p>
      {visible.length === 0 ? (
        <p>No products match your filters.</p>
      ) : (
        <ul>
          {visible.map((product) => (
            <li key={product.id}>
              <strong>{product.name}</strong> · {product.category} · ₹{product.price}
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
