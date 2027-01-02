import {
  TabsContent,
  TabsList,
  TabsRoot,
  TabsTrigger,
} from "@omnidotdev/thornberry/tabs";

import app from "@/lib/config/app.config";
import usePlatform from "./usePlatform";

/** From terminal `frontends/omni-terminal/src/bindings/mod.rs`. */
const SHORTCUTS = [
  { action: "New tab", mac: "Cmd+T", other: "Ctrl+Shift+T" },
  { action: "Split to the right", mac: "Cmd+D", other: "Ctrl+Shift+R" },
  { action: "Split down", mac: "Cmd+Shift+D", other: "Ctrl+Shift+D" },
  { action: "Find text", mac: "Cmd+F", other: "Ctrl+Shift+F" },
  { action: "Open the config", mac: "Cmd+,", other: "Ctrl+Shift+," },
] as const;

const KEYBOARDS = [
  { id: "mac", label: "macOS" },
  { id: "other", label: "Linux and Windows" },
] as const;

const Shortcuts = () => {
  const [platform, setPlatform] = usePlatform();

  return (
    <section className="shortcuts wrap">
      <TabsRoot
        value={platform === "macos" ? "mac" : "other"}
        onValueChange={({ value }) =>
          setPlatform(value === "mac" ? "macos" : "linux")
        }
      >
        <div className="shortcuts-top">
          <h2>Shortcuts to know</h2>
          <TabsList aria-label="Keyboard">
            {KEYBOARDS.map(({ id, label }) => (
              <TabsTrigger key={id} value={id}>
                {label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        {KEYBOARDS.map(({ id }) => (
          <TabsContent key={id} value={id}>
            <ul>
              {SHORTCUTS.map(({ action, ...keys }) => (
                <li key={action}>
                  {action}
                  <kbd>{keys[id]}</kbd>
                </li>
              ))}
            </ul>
          </TabsContent>
        ))}
      </TabsRoot>

      <p>
        You can change any of them.{" "}
        <a href={`${app.links.docs}/keybindings`}>See every shortcut</a>
      </p>
    </section>
  );
};

export default Shortcuts;
