import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App.jsx';

describe('Editable shopping list', () => {
  it('shows the three starter items', () => {
    render(<App />);
    expect(screen.getByLabelText('Item a1')).toHaveValue('Apple');
    expect(screen.getByLabelText('Item b2')).toHaveValue('Banana');
    expect(screen.getByLabelText('Item c3')).toHaveValue('Cherry');
  });

  it('keeps the right names in the inputs after I remove the first item', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Remove a1' }));

    expect(screen.getByLabelText('Item b2')).toHaveValue('Banana');
    expect(screen.getByLabelText('Item c3')).toHaveValue('Cherry');
    expect(screen.queryByLabelText('Item a1')).not.toBeInTheDocument();
  });

  it('keeps my edit when I remove a different item', async () => {
    const user = userEvent.setup();
    render(<App />);
    const banana = screen.getByLabelText('Item b2');
    await user.clear(banana);
    await user.type(banana, 'Blueberry');

    await user.click(screen.getByRole('button', { name: 'Remove a1' }));

    expect(screen.getByLabelText('Item b2')).toHaveValue('Blueberry');
    expect(screen.getByLabelText('Item c3')).toHaveValue('Cherry');
  });

  it('removes the last item without touching the others', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Remove c3' }));

    expect(screen.getByLabelText('Item a1')).toHaveValue('Apple');
    expect(screen.getByLabelText('Item b2')).toHaveValue('Banana');
    expect(screen.queryByLabelText('Item c3')).not.toBeInTheDocument();
  });

  it('shows an empty message when all items are removed', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Remove a1' }));
    await user.click(screen.getByRole('button', { name: 'Remove b2' }));
    await user.click(screen.getByRole('button', { name: 'Remove c3' }));

    expect(screen.getByText('Your list is empty.')).toBeInTheDocument();
  });
});
