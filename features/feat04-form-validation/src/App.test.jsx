import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App.jsx';

function fill(fields) {
  for (const [label, value] of Object.entries(fields)) {
    fireEvent.change(screen.getByLabelText(label), { target: { value } });
  }
}

function submit() {
  fireEvent.click(screen.getByRole('button', { name: 'Create account' }));
}

const valid = {
  Name: 'Asha Rao',
  Email: 'asha@example.com',
  Password: 'password123',
  'Confirm password': 'password123',
};

describe('Signup form validation', () => {
  it('calls onSubmit with the values when the form is valid', () => {
    const onSubmit = vi.fn();
    render(<App onSubmit={onSubmit} />);
    fill(valid);
    submit();
    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit).toHaveBeenCalledWith({
      name: 'Asha Rao',
      email: 'asha@example.com',
      password: 'password123',
    });
    expect(screen.queryByText('Name is required')).not.toBeInTheDocument();
  });

  it('does not call onSubmit when the form is empty and shows the errors', () => {
    const onSubmit = vi.fn();
    render(<App onSubmit={onSubmit} />);
    submit();
    expect(onSubmit).not.toHaveBeenCalled();
    expect(screen.getByText('Name is required')).toBeInTheDocument();
    expect(screen.getByText('Enter a valid email')).toBeInTheDocument();
    expect(screen.getByText('Password must be at least 8 characters')).toBeInTheDocument();
  });

  it('rejects a name with only spaces', () => {
    const onSubmit = vi.fn();
    render(<App onSubmit={onSubmit} />);
    fill({ ...valid, Name: '   ' });
    submit();
    expect(onSubmit).not.toHaveBeenCalled();
    expect(screen.getByText('Name is required')).toBeInTheDocument();
  });

  it('rejects an email without a valid address shape', () => {
    const onSubmit = vi.fn();
    render(<App onSubmit={onSubmit} />);
    fill({ ...valid, Email: 'asha@' });
    submit();
    expect(onSubmit).not.toHaveBeenCalled();
    expect(screen.getByText('Enter a valid email')).toBeInTheDocument();
  });

  it('rejects a short password', () => {
    const onSubmit = vi.fn();
    render(<App onSubmit={onSubmit} />);
    fill({ ...valid, Password: 'short', 'Confirm password': 'short' });
    submit();
    expect(onSubmit).not.toHaveBeenCalled();
    expect(screen.getByText('Password must be at least 8 characters')).toBeInTheDocument();
  });

  it('rejects two different passwords', () => {
    const onSubmit = vi.fn();
    render(<App onSubmit={onSubmit} />);
    fill({ ...valid, 'Confirm password': 'password124' });
    submit();
    expect(onSubmit).not.toHaveBeenCalled();
    expect(screen.getByText('Passwords do not match')).toBeInTheDocument();
  });

  it('clears the errors after I fix the form and submit again', () => {
    const onSubmit = vi.fn();
    render(<App onSubmit={onSubmit} />);

    submit();
    expect(screen.getByText('Name is required')).toBeInTheDocument();
    expect(screen.getByText('Enter a valid email')).toBeInTheDocument();

    fill(valid);
    submit();

    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(screen.queryByText('Name is required')).not.toBeInTheDocument();
    expect(screen.queryByText('Enter a valid email')).not.toBeInTheDocument();
    expect(screen.queryByText('Password must be at least 8 characters')).not.toBeInTheDocument();
    expect(screen.queryByText('Passwords do not match')).not.toBeInTheDocument();
  });

  it('trims spaces around the name and the email', () => {
    const onSubmit = vi.fn();
    render(<App onSubmit={onSubmit} />);
    fill({ ...valid, Name: '  Asha Rao  ', Email: '  asha@example.com  ' });
    submit();
    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit).toHaveBeenCalledWith({
      name: 'Asha Rao',
      email: 'asha@example.com',
      password: 'password123',
    });
  });
});
