import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App.jsx';

function search(value) {
  fireEvent.change(screen.getByLabelText('Search products'), { target: { value } });
}

function pickCategory(value) {
  fireEvent.change(screen.getByLabelText('Category'), { target: { value } });
}

describe('Product catalogue filters', () => {
  it('shows all products when no filter is set', () => {
    render(<App />);
    expect(screen.getAllByRole('listitem')).toHaveLength(7);
    expect(screen.getByText('Showing 7 of 7 products')).toBeInTheDocument();
  });

  it('filters products by name when I type in the search box', () => {
    render(<App />);
    search('lap');
    expect(screen.getAllByRole('listitem')).toHaveLength(1);
    expect(screen.getByText('Laptop')).toBeInTheDocument();
    expect(screen.getByText('Showing 1 of 7 products')).toBeInTheDocument();
  });

  it('ignores letter case in the search', () => {
    render(<App />);
    search('LAP');
    expect(screen.getAllByRole('listitem')).toHaveLength(1);
    expect(screen.getByText('Laptop')).toBeInTheDocument();
  });

  it('matches a part of a product name', () => {
    render(<App />);
    search('a');
    expect(screen.getAllByRole('listitem')).toHaveLength(4);
    expect(screen.getByText('Laptop')).toBeInTheDocument();
    expect(screen.getByText('Chair')).toBeInTheDocument();
    expect(screen.queryByText('Notebook')).not.toBeInTheDocument();
  });

  it('filters products by category', () => {
    render(<App />);
    pickCategory('Stationery');
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByText('Notebook')).toBeInTheDocument();
    expect(screen.getByText('Pen set')).toBeInTheDocument();
    expect(screen.getByText('Showing 2 of 7 products')).toBeInTheDocument();
  });

  it('uses the search text and the category together', () => {
    render(<App />);
    pickCategory('Electronics');
    search('phone');
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByText('Headphones')).toBeInTheDocument();
    expect(screen.getByText('Phone')).toBeInTheDocument();
  });

  it('shows an empty message when nothing matches', () => {
    render(<App />);
    pickCategory('Home');
    search('lap');
    expect(screen.queryAllByRole('listitem')).toHaveLength(0);
    expect(screen.getByText('No products match your filters.')).toBeInTheDocument();
    expect(screen.getByText('Showing 0 of 7 products')).toBeInTheDocument();
  });

  it('shows all products again when I switch the category back to All', () => {
    render(<App />);
    pickCategory('Home');
    pickCategory('All');
    expect(screen.getAllByRole('listitem')).toHaveLength(7);
    expect(screen.getByText('Showing 7 of 7 products')).toBeInTheDocument();
  });
});
