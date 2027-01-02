import { useEffect, useState } from "react";

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ ";
const TICK_MS = 55;

const randomLetter = () =>
  LETTERS[Math.floor(Math.random() * LETTERS.length)] ?? " ";

interface Props {
  text: string;
  /** Number of flaps, so every row of the board lines up. */
  length: number;
  /** Turns the flaps each time it changes. Zero leaves them still. */
  turn: number;
  /** Ticks before the first flap settles. */
  delay?: number;
}

/**
 * A run of split flaps. They turn through random letters and settle from left
 * to right. Hidden from screen readers, so label the row that holds them.
 */
const Flaps = ({ text, length, turn, delay = 4 }: Props) => {
  const target = text.toUpperCase().padEnd(length);
  const [shown, setShown] = useState(target);

  useEffect(() => {
    if (!turn || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(target);
      return;
    }

    const settleAt = Array.from(
      target,
      (_, i) => delay + i * 0.4 + Math.random() * 5,
    );
    let tick = 0;

    const timer = setInterval(() => {
      tick += 1;
      setShown(
        Array.from(target, (letter, i) =>
          tick >= (settleAt[i] ?? 0) ? letter : randomLetter(),
        ).join(""),
      );
      if (settleAt.every((at) => tick >= at)) clearInterval(timer);
    }, TICK_MS);

    return () => clearInterval(timer);
  }, [target, turn, delay]);

  return (
    <span className="flaps" aria-hidden="true">
      {Array.from(shown, (letter, i) => (
        // A new letter is a new flap, which plays its turn
        <b key={`${i}-${letter}`}>{letter}</b>
      ))}
    </span>
  );
};

export default Flaps;
