import { useState } from 'react';
import { slides } from './slides.js';

// Starter app: shows the first slide only. The buttons do nothing yet.
export default function App() {
  const [index, setIndex] = useState(0);
  const slide = slides[index];

  return (
    <main>
      <h1>Image carousel</h1>
      <section aria-label="Image carousel" data-testid="carousel">
        <figure>
          <img src={slide.src} alt={slide.alt} width="640" />
          <figcaption>{slide.title}</figcaption>
        </figure>
        <div>
          <button type="button" aria-label="Previous slide" onClick={() => {}}>
            Previous
          </button>
          <button type="button" aria-label="Next slide" onClick={() => {}}>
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
