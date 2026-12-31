import { describe, it, expect, vi } from 'vitest';
import { act, render, screen, fireEvent } from '@testing-library/react';
import App from './App.jsx';

function shown(name) {
  return screen.queryByRole('img', { name });
}

describe('Image carousel', () => {
  it('shows the first slide with its caption on first render', () => {
    render(<App />);
    expect(shown('Mountain lake')).toBeInTheDocument();
    expect(screen.getByText('Mountain lake')).toBeInTheDocument();
    expect(shown('City lights')).not.toBeInTheDocument();
  });

  it('shows the next slide when I click Next', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Next slide' }));
    expect(shown('City lights')).toBeInTheDocument();
    expect(shown('Mountain lake')).not.toBeInTheDocument();
    expect(screen.getByText('City lights')).toBeInTheDocument();
  });

  it('shows the previous slide when I click Previous', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Previous slide' }));
    expect(shown('Forest path')).toBeInTheDocument();
    expect(shown('Mountain lake')).not.toBeInTheDocument();
  });

  it('wraps from the last slide to the first with Next', () => {
    render(<App />);
    const next = screen.getByRole('button', { name: 'Next slide' });
    fireEvent.click(next);
    fireEvent.click(next);
    expect(shown('Forest path')).toBeInTheDocument();
    fireEvent.click(next);
    expect(shown('Mountain lake')).toBeInTheDocument();
    expect(shown('Forest path')).not.toBeInTheDocument();
  });

  it('wraps from the first slide to the last with Previous', () => {
    render(<App />);
    const previous = screen.getByRole('button', { name: 'Previous slide' });
    fireEvent.click(previous);
    expect(shown('Forest path')).toBeInTheDocument();
    fireEvent.click(previous);
    expect(shown('City lights')).toBeInTheDocument();
  });

  it('moves to the next slide every 3 seconds', () => {
    vi.useFakeTimers();
    try {
      render(<App />);
      expect(shown('Mountain lake')).toBeInTheDocument();

      act(() => {
        vi.advanceTimersByTime(3000);
      });
      expect(shown('City lights')).toBeInTheDocument();

      act(() => {
        vi.advanceTimersByTime(3000);
      });
      expect(shown('Forest path')).toBeInTheDocument();

      act(() => {
        vi.advanceTimersByTime(3000);
      });
      expect(shown('Mountain lake')).toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
  });

  it('pauses autoplay while the mouse is over the carousel', () => {
    vi.useFakeTimers();
    try {
      render(<App />);
      const carousel = screen.getByTestId('carousel');

      fireEvent.mouseEnter(carousel);
      act(() => {
        vi.advanceTimersByTime(9000);
      });
      expect(shown('Mountain lake')).toBeInTheDocument();

      fireEvent.mouseLeave(carousel);
      act(() => {
        vi.advanceTimersByTime(3000);
      });
      expect(shown('City lights')).toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
  });
});
