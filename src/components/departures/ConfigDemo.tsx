import {
  TabsContent,
  TabsList,
  TabsRoot,
  TabsTrigger,
} from "@omnidotdev/thornberry/tabs";

import crt from "@/assets/captures/crt.webp";
import defaults from "@/assets/captures/default.webp";
import fontSize from "@/assets/captures/font-size.webp";
import lineHeight from "@/assets/captures/line-height.webp";
import stereo from "@/assets/captures/stereo.webp";

const SETTINGS = [
  {
    name: "Starting point",
    setting: "filters = []",
    capture: defaults,
    alt: "with no filter",
  },
  {
    name: "Bigger text",
    setting: "size = 38",
    capture: fontSize,
    alt: "with larger text",
  },
  {
    name: "More room",
    setting: "line-height = 1.5",
    capture: lineHeight,
    alt: "with more space between lines",
  },
  {
    name: "Old tube screen",
    setting: '"newpixiecrt"',
    capture: crt,
    alt: "glowing on a curved tube screen",
  },
  {
    name: "3D for headsets",
    setting: '"stereo"',
    capture: stereo,
    alt: "shown twice side by side, once for each eye",
  },
] as const;

/**
 * One capture of the app per setting, each showing the config that made it.
 */
const ConfigDemo = () => (
  <section className="config wrap">
    <TabsRoot defaultValue={SETTINGS[0].name} className="config-tabs">
      <div>
        <h2>Save the config and it changes on the spot</h2>
        <p>
          Settings live in one small file. There's nothing to restart and no
          menu to dig through.
        </p>

        <TabsList aria-label="Try a setting" className="config-list">
          {SETTINGS.map(({ name, setting }) => (
            <TabsTrigger key={name} value={name}>
              <span>{name}</span>
              <code>{setting}</code>
            </TabsTrigger>
          ))}
        </TabsList>
      </div>

      <div className="window">
        {SETTINGS.map(({ name, capture, alt }) => (
          <TabsContent key={name} value={name}>
            <img
              src={capture}
              width={1000}
              height={600}
              alt={`Omni Terminal showing its config file, ${alt}`}
            />
          </TabsContent>
        ))}
      </div>
    </TabsRoot>
  </section>
);

export default ConfigDemo;
