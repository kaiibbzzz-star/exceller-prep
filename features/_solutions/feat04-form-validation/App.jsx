import { useState } from 'react';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate({ name, email, password, confirm }) {
  const errors = [];
  if (name.trim() === '') {
    errors.push('Name is required');
  }
  if (!EMAIL_PATTERN.test(email.trim())) {
    errors.push('Enter a valid email');
  }
  if (password.length < 8) {
    errors.push('Password must be at least 8 characters');
  }
  if (confirm !== password) {
    errors.push('Passwords do not match');
  }
  return errors;
}

export default function App({ onSubmit = () => {} }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errors, setErrors] = useState([]);

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate({ name, email, password, confirm });
    setErrors(nextErrors);
    if (nextErrors.length > 0) {
      return;
    }
    onSubmit({ name: name.trim(), email: email.trim(), password });
  }

  return (
    <main>
      <h1>Create your account</h1>
      <form onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="name">Name</label>
          <input id="name" value={name} onChange={(event) => setName(event.target.value)} />
        </div>
        <div>
          <label htmlFor="email">Email</label>
          <input id="email" value={email} onChange={(event) => setEmail(event.target.value)} />
        </div>
        <div>
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>
        <div>
          <label htmlFor="confirm">Confirm password</label>
          <input
            id="confirm"
            type="password"
            value={confirm}
            onChange={(event) => setConfirm(event.target.value)}
          />
        </div>
        {errors.length > 0 && (
          <div role="alert">
            {errors.map((message) => (
              <p key={message}>{message}</p>
            ))}
          </div>
        )}
        <button type="submit">Create account</button>
      </form>
    </main>
  );
}
