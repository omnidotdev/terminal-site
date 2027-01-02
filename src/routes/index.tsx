import overpass from "@fontsource-variable/overpass/files/overpass-latin-wght-normal.woff2?url";
import { createFileRoute } from "@tanstack/react-router";

import picture from "@/assets/captures/picture.webp";
import {
  ConfigDemo,
  DepartureBoard,
  FilterGate,
  Footer,
  Header,
  Shortcuts,
} from "@/components/departures";
import app from "@/lib/config/app.config";

import "@/lib/styles/departures.css";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [
      // The headline font, early enough that the words never change shape
      {
        rel: "preload",
        as: "font",
        type: "font/woff2",
        href: overpass,
        crossOrigin: "anonymous",
      },
    ],
  }),
  component: LandingPage,
});

/**
 * Landing page.
 */
function LandingPage() {
  return (
    <div className="departures">
      <Header />

      <main>
        <section className="wrap">
          <div className="sign">
            <svg className="arrow" viewBox="0 0 100 100" aria-hidden="true">
              <path d="M20 44H58L42 28 50 20 80 50 50 80 42 72 58 56H20z" />
            </svg>
            <h1>
              The terminal that goes <span>where you go</span>
            </h1>
          </div>

          <div className="intro">
            <p>
              Omni Terminal is the app you type commands in, on macOS, Linux,
              Windows, Android and in the browser. It's free, open source, and
              drawn by your graphics card.
            </p>
            <div>
              <a href="#get" className="primary">
                Get Omni Terminal
              </a>
              <a href={app.links.github}>Read the source</a>
            </div>
          </div>
        </section>

        <FilterGate />
        <DepartureBoard />
        <ConfigDemo />

        <section className="pictures wrap">
          <div className="window">
            <img
              src={picture}
              width={1000}
              height={600}
              loading="lazy"
              alt="Omni Terminal showing a sunrise right under the command that opened it"
            />
          </div>
          <div>
            <h2>Pictures show up with the text</h2>
            <p>
              Open an image and it appears under your command, next to links you
              can click. It works with any tool that prints Sixel or iTerm2
              images.
            </p>
          </div>
        </section>

        <Shortcuts />
      </main>

      <Footer />
    </div>
  );
}
