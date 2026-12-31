import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App.jsx';

describe('Team directory', () => {
  it('shows the first team member after loading', async () => {
    render(<App />);
    expect(await screen.findByRole('heading', { name: 'Asha' })).toBeInTheDocument();
    expect(screen.getByText('Frontend Developer')).toBeInTheDocument();
  });

  it('shows the selected member after I click another name', async () => {
    const user = userEvent.setup();
    render(<App />);
    await screen.findByRole('heading', { name: 'Asha' });

    await user.click(screen.getByRole('button', { name: 'Ravi' }));

    expect(await screen.findByRole('heading', { name: 'Ravi' })).toBeInTheDocument();
    expect(screen.getByText('Backend Developer')).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Asha' })).not.toBeInTheDocument();
  });

  it('moves between other members and back to the first', async () => {
    const user = userEvent.setup();
    render(<App />);
    await screen.findByRole('heading', { name: 'Asha' });

    await user.click(screen.getByRole('button', { name: 'Meera' }));
    expect(await screen.findByRole('heading', { name: 'Meera' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Asha' }));
    expect(await screen.findByRole('heading', { name: 'Asha' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Meera' })).not.toBeInTheDocument();
  });

  it('marks the selected member button', async () => {
    const user = userEvent.setup();
    render(<App />);
    await screen.findByRole('heading', { name: 'Asha' });

    await user.click(screen.getByRole('button', { name: 'Ravi' }));

    expect(screen.getByRole('button', { name: 'Ravi' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'Asha' })).toHaveAttribute('aria-pressed', 'false');
  });
});
