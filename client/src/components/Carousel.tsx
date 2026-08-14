import {
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
  type TouchEvent,
} from "react";

export type CarouselSlide = {
  id: string;
  label: string;
  title: string;
  render: (active: boolean) => ReactNode;
};

type CarouselProps = {
  slides: CarouselSlide[];
  eyebrow?: string;
  className?: string;
};

const SWIPE_THRESHOLD = 48;

const Carousel = ({ slides, eyebrow, className = "" }: CarouselProps) => {
  const [index, setIndex] = useState(0);
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const count = slides.length;

  const focusTab = (next: number) => {
    const wrapped = (next + count) % count;
    setIndex(wrapped);
    tabRefs.current[wrapped]?.focus();
  };

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      focusTab(index + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      focusTab(index - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      focusTab(0);
    } else if (event.key === "End") {
      event.preventDefault();
      focusTab(count - 1);
    }
  };

  const onTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  };

  const onTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;

    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;

    // Ignore mostly-vertical gestures so page scrolling still works.
    if (Math.abs(dx) < SWIPE_THRESHOLD || Math.abs(dx) < Math.abs(dy)) return;

    setIndex((i) => (dx < 0 ? Math.min(i + 1, count - 1) : Math.max(i - 1, 0)));
  };

  if (count === 0) return null;

  return (
    <div className={className}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-2">
        {eyebrow ? (
          <p className="font-mono-data text-[11px] sm:text-[12px] text-white/40 tracking-wider sm:tracking-widest uppercase">
            {eyebrow}
          </p>
        ) : (
          <span />
        )}
        <p className="font-mono-data text-[11px] sm:text-[12px] text-white/40 tracking-wider">
          {index + 1} / {count}
        </p>
      </div>

      <h3 className="text-lg sm:text-xl font-semibold mb-5 sm:mb-6 text-balance">
        {slides[index].title}
      </h3>

      <div
        className="overflow-hidden"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div
          className="flex motion-safe:transition-transform motion-safe:duration-500 ease-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((slide, i) => (
            <div
              key={slide.id}
              id={`${baseId}-panel-${slide.id}`}
              role="tabpanel"
              aria-labelledby={`${baseId}-tab-${slide.id}`}
              className="w-full shrink-0"
              inert={i !== index ? true : undefined}
            >
              {slide.render(i === index)}
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 mt-7 sm:mt-8">
        <div
          role="tablist"
          aria-label="Report panels"
          className="flex items-center gap-1.5 sm:gap-2 min-w-0"
        >
          {slides.map((slide, i) => (
            <button
              key={slide.id}
              ref={(node) => {
                tabRefs.current[i] = node;
              }}
              id={`${baseId}-tab-${slide.id}`}
              role="tab"
              type="button"
              aria-selected={i === index}
              aria-controls={`${baseId}-panel-${slide.id}`}
              tabIndex={i === index ? 0 : -1}
              onClick={() => setIndex(i)}
              onKeyDown={onTabKeyDown}
              className={`font-mono-data text-[10px] sm:text-[11px] tracking-wider sm:tracking-widest uppercase px-2.5 sm:px-3 py-2 border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                i === index
                  ? "border-white/40 text-white"
                  : "border-white/10 text-white/40 hover:text-white/70 hover:border-white/20"
              }`}
            >
              {slide.label}
            </button>
          ))}
        </div>

        <div className="hidden sm:flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIndex((i) => Math.max(i - 1, 0))}
            disabled={index === 0}
            aria-label="Previous panel"
            className="w-9 h-9 border border-white/15 text-white/70 hover:text-white hover:border-white/40 disabled:opacity-30 disabled:hover:text-white/70 disabled:hover:border-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            &larr;
          </button>
          <button
            type="button"
            onClick={() => setIndex((i) => Math.min(i + 1, count - 1))}
            disabled={index === count - 1}
            aria-label="Next panel"
            className="w-9 h-9 border border-white/15 text-white/70 hover:text-white hover:border-white/40 disabled:opacity-30 disabled:hover:text-white/70 disabled:hover:border-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            &rarr;
          </button>
        </div>
      </div>
    </div>
  );
};

export default Carousel;
