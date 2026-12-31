import { useEffect, useState } from 'react';
import { slides } from './slides.js';

export default function App() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const slide = slides[index];

  function showNext() {
    setIndex((current) => (current + 1) % slides.length);
  }

  function showPrevious() {
    setIndex((current) => (current - 1 + slides.length) % slides.length);
  }

  useEffect(() => {
    if (paused) {
      return undefined;
    }
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <main>
      <h1>Image carousel</h1>
      <section
        aria-label="Image carousel"
        data-testid="carousel"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <figure>
          <img src={slide.src} alt={slide.alt} width="640" />
          <figcaption>{slide.title}</figcaption>
        </figure>
        <div>
          <button type="button" aria-label="Previous slide" onClick={showPrevious}>
            Previous
          </button>
          <button type="button" aria-label="Next slide" onClick={showNext}>
            Next
          </button>
        </div>
        <p>
          Slide {index + 1} of {slides.length}
        </p>
      </section>
    </main>
  );
}
