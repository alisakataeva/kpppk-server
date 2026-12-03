import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ImageCarouselProps {
  images: string[];
  height?: string;
  autoplayDelay?: number;
  showNavigation?: boolean;
}

export function ImageCarousel({
  images,
  height = '400px',
  autoplayDelay = 5000,
  showNavigation = true,
}: ImageCarouselProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % images.length);
  }, [images.length]);

  const prev = useCallback(() => {
    setIndex((i) => (i - 1 + images.length) % images.length);
  }, [images.length]);

  useEffect(() => {
    if (paused || images.length <= 1 || !autoplayDelay) return;
    const timer = setTimeout(next, autoplayDelay);
    return () => clearTimeout(timer);
  }, [index, paused, images.length, autoplayDelay, next]);

  if (images.length === 0) return null;

  return (
    <div className="relative w-full" style={{ height }}>
      <div
        className="w-full h-full overflow-hidden rounded-xl bg-gray-100"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <img
          src={images[index]}
          alt=""
          className="w-full h-full object-cover opacity-100 transition-opacity duration-700"
          loading="lazy"
        />
      </div>
      {images.length > 1 && showNavigation && (
        <>
          <button
            type="button"
            onClick={prev}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/90 text-primary flex items-center justify-center hover:bg-white transition-colors shadow-sm"
            aria-label="Предыдущий слайд"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={next}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/90 text-primary flex items-center justify-center hover:bg-white transition-colors shadow-sm"
            aria-label="Следующий слайд"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-10 flex gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                className={`w-2 h-2 rounded-full transition-colors ${i === index ? 'bg-primary' : 'bg-white/60'}`}
                aria-label={`Слайд ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
