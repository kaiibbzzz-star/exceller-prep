import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App.jsx';

function deferred() {
  let resolve;
  const promise = new Promise((res) => {
    resolve = res;
  });
  return { promise, resolve };
}

describe('Product search', () => {
  it('shows results for the typed query', async () => {
    const search = vi.fn(() => Promise.resolve(['Laptop', 'Laptop stand']));
    render(<App search={search} />);

    fireEvent.change(screen.getByLabelText('Search products'), { target: { value: 'lap' } });

    expect(await screen.findByText('Laptop')).toBeInTheDocument();
    expect(screen.getByText('Laptop stand')).toBeInTheDocument();
    expect(search).toHaveBeenCalledWith('lap');
  });

  it('shows a message when nothing matches', async () => {
    const search = vi.fn(() => Promise.resolve([]));
    render(<App search={search} />);

    fireEvent.change(screen.getByLabelText('Search products'), { target: { value: 'zzz' } });

    expect(await screen.findByText('No products found.')).toBeInTheDocument();
  });

  it('clears the results when I clear the query', async () => {
    const search = vi.fn(() => Promise.resolve(['Laptop']));
    render(<App search={search} />);
    const input = screen.getByLabelText('Search products');

    fireEvent.change(input, { target: { value: 'lap' } });
    expect(await screen.findByText('Laptop')).toBeInTheDocument();

    fireEvent.change(input, { target: { value: '' } });
    expect(screen.queryByText('Laptop')).not.toBeInTheDocument();
    expect(screen.queryByText('No products found.')).not.toBeInTheDocument();
  });

  it('keeps the results of the newest query when an older request finishes last', async () => {
    const pending = [];
    const search = vi.fn((q) => {
      const d = deferred();
      pending.push({ q, d });
      return d.promise;
    });
    render(<App search={search} />);
    const input = screen.getByLabelText('Search products');

    fireEvent.change(input, { target: { value: 'la' } });
    fireEvent.change(input, { target: { value: 'laptop' } });

    expect(pending).toHaveLength(2);
    const older = pending.find((entry) => entry.q === 'la');
    const newer = pending.find((entry) => entry.q === 'laptop');

    // The newest request finishes first.
    newer.d.resolve(['Laptop Pro']);
    expect(await screen.findByText('Laptop Pro')).toBeInTheDocument();

    // The older, slower request finishes last. Its results must be ignored.
    older.d.resolve(['Lamp']);
    await new Promise((resolve) => setTimeout(resolve, 20));

    expect(screen.getByText('Laptop Pro')).toBeInTheDocument();
    expect(screen.queryByText('Lamp')).not.toBeInTheDocument();
  });
});
