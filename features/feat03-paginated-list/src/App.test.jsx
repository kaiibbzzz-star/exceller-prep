import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App.jsx';

function clickNext() {
  fireEvent.click(screen.getByRole('button', { name: 'Next' }));
}

function clickPrevious() {
  fireEvent.click(screen.getByRole('button', { name: 'Previous' }));
}

describe('City list with pages', () => {
  it('shows only the first 5 cities on page 1', () => {
    render(<App />);
    expect(screen.getAllByRole('listitem')).toHaveLength(5);
    expect(screen.getByText('Bengaluru')).toBeInTheDocument();
    expect(screen.getByText('Pune')).toBeInTheDocument();
    expect(screen.queryByText('Kolkata')).not.toBeInTheDocument();
  });

  it('shows the page indicator and disables Previous on page 1', () => {
    render(<App />);
    expect(screen.getByText('Page 1 of 3')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Previous' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Next' })).toBeEnabled();
  });

  it('moves to page 2 when I click Next', () => {
    render(<App />);
    clickNext();
    expect(screen.getByText('Page 2 of 3')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(5);
    expect(screen.getByText('Kolkata')).toBeInTheDocument();
    expect(screen.getByText('Surat')).toBeInTheDocument();
    expect(screen.queryByText('Bengaluru')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Previous' })).toBeEnabled();
  });

  it('shows the last page with 2 cities and disables Next', () => {
    render(<App />);
    clickNext();
    clickNext();
    expect(screen.getByText('Page 3 of 3')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByText('Bhopal')).toBeInTheDocument();
    expect(screen.getByText('Kochi')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Next' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Previous' })).toBeEnabled();
  });

  it('moves back one page when I click Previous', () => {
    render(<App />);
    clickNext();
    clickNext();
    clickPrevious();
    expect(screen.getByText('Page 2 of 3')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(5);
    expect(screen.getByText('Kolkata')).toBeInTheDocument();
    expect(screen.getByText('Hyderabad')).toBeInTheDocument();
    expect(screen.queryByText('Kochi')).not.toBeInTheDocument();
  });

  it('keeps the city order across pages', () => {
    render(<App />);
    expect(screen.getAllByRole('listitem').map((node) => node.textContent)).toEqual([
      'Bengaluru',
      'Chennai',
      'Delhi',
      'Mumbai',
      'Pune',
    ]);
    clickNext();
    expect(screen.getAllByRole('listitem').map((node) => node.textContent)).toEqual([
      'Kolkata',
      'Hyderabad',
      'Jaipur',
      'Surat',
      'Indore',
    ]);
  });
});
