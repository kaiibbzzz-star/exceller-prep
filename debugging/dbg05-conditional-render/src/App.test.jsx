import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App.jsx';

describe('Account page', () => {
  it('does not crash when the profile has not arrived yet', () => {
    expect(() => render(<App />)).not.toThrow();
  });

  it('shows the heading and a loading message before the profile arrives', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: 'Account' })).toBeInTheDocument();
    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });

  it('shows the profile name after loading', async () => {
    render(<App />);
    expect(await screen.findByText('Jayanth')).toBeInTheDocument();
    expect(screen.queryByText(/loading/i)).not.toBeInTheDocument();
  });

  it('shows the plan after loading', async () => {
    render(<App />);
    expect(await screen.findByText('Plan: Pro')).toBeInTheDocument();
  });
});
