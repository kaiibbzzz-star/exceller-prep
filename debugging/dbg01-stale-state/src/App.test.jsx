import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App.jsx';

function shownCount() {
  return Number(screen.getByTestId('count').textContent);
}

describe('Click counter', () => {
  it('starts at 0 and adds 1', async () => {
    const user = userEvent.setup();
    render(<App />);
    expect(shownCount()).toBe(0);
    await user.click(screen.getByRole('button', { name: 'Add 1' }));
    expect(shownCount()).toBe(1);
  });

  it('adds 3 with one click on Add 3', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'Add 3' }));
    expect(shownCount()).toBe(3);
  });

  it('adds 3 on every click on Add 3', async () => {
    const user = userEvent.setup();
    render(<App />);
    const button = screen.getByRole('button', { name: 'Add 3' });
    await user.click(button);
    await user.click(button);
    expect(shownCount()).toBe(6);
  });

  it('adds 1 and 3 together', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'Add 1' }));
    await user.click(screen.getByRole('button', { name: 'Add 3' }));
    expect(shownCount()).toBe(4);
  });

  it('resets to 0', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'Add 1' }));
    await user.click(screen.getByRole('button', { name: 'Reset' }));
    expect(shownCount()).toBe(0);
  });
});
