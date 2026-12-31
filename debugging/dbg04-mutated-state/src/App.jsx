import { memo, useRef, useState } from 'react';

const TodoRow = memo(function TodoRow({ todo, onToggle }) {
  return (
    <li>
      <label>
        <input type="checkbox" checked={todo.done} onChange={() => onToggle(todo.id)} />
        <span>
          {todo.text}
          {todo.done ? ' (done)' : ''}
        </span>
      </label>
    </li>
  );
});

export default function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Read the deck', done: false },
    { id: 2, text: 'Solve one problem', done: false },
  ]);
  const [text, setText] = useState('');
  const nextId = useRef(3);

  function addTodo(event) {
    event.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) {
      return;
    }
    const newTodo = { id: nextId.current, text: trimmed, done: false };
    nextId.current += 1;
    setTodos([...todos, newTodo]);
    setText('');
  }

  function toggleTodo(id) {
    const target = todos.find((todo) => todo.id === id);
    if (!target) {
      return;
    }
    target.done = !target.done;
    setTodos(todos);
  }

  const left = todos.filter((todo) => !todo.done).length;

  return (
    <main>
      <h1>Today's todos</h1>
      <form onSubmit={addTodo}>
        <input
          aria-label="New todo"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Add a task"
        />
        <button type="submit">Add</button>
      </form>
      <ul>
        {todos.map((todo) => (
          <TodoRow key={todo.id} todo={todo} onToggle={toggleTodo} />
        ))}
      </ul>
      <p>{left} left</p>
      <footer>Todos are saved in memory only.</footer>
    </main>
  );
}
