import { useState } from 'react';

function Row({ item, onRemove }) {
  const [name, setName] = useState(item.name);

  return (
    <li>
      <input
        aria-label={`Item ${item.id}`}
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <button type="button" aria-label={`Remove ${item.id}`} onClick={() => onRemove(item.id)}>
        Remove
      </button>
    </li>
  );
}

export default function App() {
  const [items, setItems] = useState([
    { id: 'a1', name: 'Apple' },
    { id: 'b2', name: 'Banana' },
    { id: 'c3', name: 'Cherry' },
  ]);

  function removeItem(id) {
    setItems(items.filter((item) => item.id !== id));
  }

  return (
    <main>
      <h1>Shopping list</h1>
      <ul>
        {items.map((item, index) => (
          <Row key={index} item={item} onRemove={removeItem} />
        ))}
      </ul>
      {items.length === 0 && <p>Your list is empty.</p>}
      <footer>Saved on this device</footer>
    </main>
  );
}
