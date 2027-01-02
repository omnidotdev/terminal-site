import { Button } from "@omnidotdev/thornberry/button";
import { useEffect, useRef, useState } from "react";

import PLATFORMS, { CARGO_COMMAND } from "@/lib/config/platforms.config";
import CopyButton from "./CopyButton";
import Flaps from "./Flaps";
import usePlatform from "./usePlatform";

const STATUS = "Experimental";

/**
 * The install section as an airport board: pick a platform, and the boarding
 * pass below shows how to get it.
 */
const DepartureBoard = () => {
  const [platform, setPlatform] = usePlatform();
  const [turns, setTurns] = useState<Record<string, number>>({});
  const [boardTurn, setBoardTurn] = useState(0);
  const board = useRef<HTMLDivElement>(null);

  const picked = PLATFORMS.find(({ id }) => id === platform) ?? PLATFORMS[0];

  // The flaps turn once, when the board first comes into view
  useEffect(() => {
    if (!board.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        setBoardTurn(1);
      },
      { threshold: 0.4 },
    );
    observer.observe(board.current);

    return () => observer.disconnect();
  }, []);

  const pick = (id: string) => {
    setPlatform(id);
    setTurns((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  };

  return (
    <section className="hall" id="get">
      <div className="wrap">
        <div className="hall-top">
          <h2>Pick your platform</h2>
          <Button
            variant="unstyled"
            className="flip"
            onClick={() => setBoardTurn((prev) => prev + 1)}
          >
            Flip the board again
          </Button>
        </div>

        <div className="board" ref={board}>
          <div className="board-row board-head" aria-hidden="true">
            <span />
            <span>Platform</span>
            <span>Get it with</span>
            <span>Status</span>
          </div>

          {PLATFORMS.map(({ id, name, channel }, i) => {
            const isPicked = id === picked?.id;
            const turn = boardTurn + (turns[id] ?? 0);

            return (
              <Button
                key={id}
                variant="unstyled"
                className="board-row"
                aria-pressed={isPicked}
                aria-label={`${name}, ${channel}, ${STATUS}`}
                onClick={() => pick(id)}
              >
                <Flaps text={isPicked ? ">" : ""} length={1} turn={0} />
                <Flaps text={name} length={8} turn={turn} delay={3 + i * 2} />
                <Flaps
                  text={channel}
                  length={15}
                  turn={turn}
                  delay={4 + i * 2}
                />
                <Flaps
                  text={STATUS}
                  length={12}
                  turn={turn}
                  delay={5 + i * 2}
                />
              </Button>
            );
          })}
        </div>

        {picked && (
          <div className="pass">
            <dl>
              <dt>From</dt>
              <dd>Your keyboard</dd>
              <dt>To</dt>
              <dd>{picked.id === "web" ? "Your browser" : picked.name}</dd>
            </dl>

            <div className="pass-route" aria-live="polite">
              {picked.command && (
                <div className="pass-command">
                  <code>{picked.command}</code>
                  <CopyButton
                    key={picked.id}
                    text={picked.command}
                    className="pass-button"
                  />
                </div>
              )}
              {picked.link && (
                <a href={picked.link.href} className="pass-button">
                  {picked.link.label}
                </a>
              )}
              <p>
                {picked.note}
                {picked.noteLink && (
                  <>
                    {" "}
                    <a href={picked.noteLink.href}>{picked.noteLink.label}</a>.
                  </>
                )}
              </p>
            </div>
          </div>
        )}

        <div className="source">
          <p>
            Every platform is experimental while it's being tested. With Rust
            installed, you can also build it on any desktop.
          </p>
          <CopyButton text={CARGO_COMMAND} className="source-copy">
            <code>{CARGO_COMMAND}</code>
          </CopyButton>
        </div>
      </div>
    </section>
  );
};

export default DepartureBoard;
