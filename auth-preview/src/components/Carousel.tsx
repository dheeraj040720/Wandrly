import { useEffect, useState } from "react";
import { AUTH_COPY } from "../constants";

export function Carousel() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const interval = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % AUTH_COPY.slides.length);
    }, 4000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="wandrly-auth__carousel">
      <p className="wandrly-auth__slide" aria-live="polite" aria-atomic="true">{AUTH_COPY.slides[activeSlide]}</p>
      <div className="wandrly-auth__dots" role="group" aria-label={AUTH_COPY.carouselGroup}>
        {AUTH_COPY.slides.map((slide, index) => (
          <button
            aria-label={`${AUTH_COPY.showSlide} ${index + 1}: ${slide}`}
            aria-current={activeSlide === index ? "true" : undefined}
            className={activeSlide === index ? "is-active" : ""}
            key={slide}
            onClick={() => setActiveSlide(index)}
            type="button"
          />
        ))}
      </div>
    </div>
  );
}
