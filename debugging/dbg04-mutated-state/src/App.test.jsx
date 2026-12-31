import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App.jsx';

describe('Todo list', () => {
  it('shows the starter todos and the counter', () => {
    render(<App />);
    expect(screen.getByRole('checkbox', { name: 'Read the deck' })).not.toBeChecked();
    expect(screen.getByRole('checkbox', { name: 'Solve one problem' })).not.toBeChecked();
    expect(screen.getByText('2 left')).toBeInTheDocument();
  });

  it('adds a todo through the form', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText('New todo'), 'Buy milk');
    await user.click(screen.getByRole('button', { name: 'Add' }));

    expect(screen.getByRole('checkbox', { name: 'Buy milk' })).toBeInTheDocument();
    expect(screen.getByLabelText('New todo')).toHaveValue('');
    expect(screen.getByText('3 left')).toBeInTheDocument();
  });

  it('ignores empty input', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText('New todo'), '   ');
    await user.click(screen.getByRole('button', { name: 'Add' }));

    expect(screen.getAllByRole('checkbox')).toHaveLength(2);
    expect(screen.getByText('2 left')).toBeInTheDocument();
  });

  it('marks a todo as done when I click the checkbox', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('checkbox', { name: 'Read the deck' }));

    expect(screen.getByText('Read the deck (done)')).toBeInTheDocument();
    expect(screen.getByText('1 left')).toBeInTheDocument();
  });

  it('marks a done todo as not done when I click it again', async () => {
    const user = userEvent.setup();
    render(<App />);
    const checkbox = screen.getByRole('checkbox', { name: 'Read the deck' });

    await user.click(checkbox);
    expect(screen.getByText('Read the deck (done)')).toBeInTheDocument();

    await user.click(screen.getByRole('checkbox', { name: /Read the deck/ }));
    expect(screen.queryByText('Read the deck (done)')).not.toBeInTheDocument();
    expect(screen.getByText('2 left')).toBeInTheDocument();
  });
});
