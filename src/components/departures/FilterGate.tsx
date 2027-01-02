import { Button } from "@omnidotdev/thornberry/button";
import { useCallback, useEffect, useRef, useState } from "react";

import screen from "@/assets/captures/screen.webp";
import screenCrt from "@/assets/captures/screen-crt.webp";

const SIZE = { width: 1920, height: 960 };

const isStill = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Two captures of the app at the same moment, filter off and on, with a handle
 * to drag between them.
 */
const FilterGate = () => {
  // How far across the filter starts, in percent
  const [edge, setEdge] = useState(50);
  const edgeRef = useRef(edge);
  const gate = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  const move = useCallback((next: number) => {
    edgeRef.current = next;
    setEdge(next);
  }, []);

  const glide = useCallback(
    (to: number, ms: number) => {
      cancelAnimationFrame(frame.current);
      if (isStill()) return move(to);

      const from = edgeRef.current;
      const start = performance.now();

      const step = (now: number) => {
        const progress = Math.min(1, Math.max(0, (now - start) / ms));
        move(from + (to - from) * (1 - (1 - progress) ** 4));
        if (progress < 1) frame.current = requestAnimationFrame(step);
      };
      frame.current = requestAnimationFrame(step);
    },
    [move],
  );

  // Slides across once when the screen comes into view, then it's the visitor's
  useEffect(() => {
    if (!gate.current || isStill()) return;

    let timer: ReturnType<typeof setTimeout>;
    move(100);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        timer = setTimeout(() => glide(50, 1500), 500);
      },
      { threshold: 0.35 },
    );
    observer.observe(gate.current);

    return () => {
      observer.disconnect();
      clearTimeout(timer);
      cancelAnimationFrame(frame.current);
    };
  }, [glide, move]);

  const isOn = edge < 99;

  return (
    <section aria-label="The built-in CRT filter">
      <div
        className="gate"
        ref={gate}
        style={{ "--edge": `${edge}%` } as React.CSSProperties}
      >
        <img
          {...SIZE}
          src={screen}
          alt="Omni Terminal listing its own source folder, showing recent commits, and drawing a sunrise"
        />
        <img {...SIZE} src={screenCrt} alt="" className="gate-filtered" />

        <div className="gate-bar" aria-hidden="true">
          <svg viewBox="0 0 56 56" aria-hidden="true">
            <path d="M8 28l13-11v7h14v-7l13 11-13 11v-7H21v7z" />
          </svg>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          step="any"
          value={edge}
          aria-label="Drag the CRT filter across the screen"
          aria-valuetext={`Filter covers ${Math.round(100 - edge)}% of the screen`}
          onChange={({ target }) => {
            cancelAnimationFrame(frame.current);
            move(Number(target.value));
          }}
        />
      </div>

      <div className="gate-notes wrap">
        <p>
          Drag the handle to put the built-in CRT filter on, the look of an old
          tube screen. Both sides are the real app.
        </p>
        <Button
          variant="unstyled"
          role="switch"
          aria-checked={isOn}
          className="switch"
          onClick={() => glide(isOn ? 100 : 0, 700)}
        >
          <i aria-hidden="true" />
          <span>
            CRT filter
            <code>filters = ["newpixiecrt"]</code>
          </span>
        </Button>
      </div>
    </section>
  );
};

export default FilterGate;
