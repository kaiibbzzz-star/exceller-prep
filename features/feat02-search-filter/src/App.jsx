import { products } from './products.js';

// Starter app: shows the full product list. Search and category filter are missing.
export default function App() {
  return (
    <main>
      <h1>Product catalogue</h1>
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            <strong>{product.name}</strong> · {product.category} · ₹{product.price}
          </li>
        ))}
      </ul>
    </main>
  );
}
