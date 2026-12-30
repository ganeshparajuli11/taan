// Writes registry.json from the list below, so targets and dependencies stay consistent.
import { writeFileSync } from "node:fs";

const REPO = "ganeshparajuli11/taan";
const FONT = "@fontsource-variable/anek-latin";
const file = (name) => ({ path: `registry/taan/${name}`, type: "registry:component", target: `@components/taan/${name}` });
const item = (name, title, description, files, needs = [], extra = {}) => ({
  name, type: "registry:component", title, description,
  registryDependencies: needs.map((n) => `${REPO}/${n}`), files: files.map(file), ...extra,
});
const parts = [
  item("styles", "Styles", "Tokens, three cloths, dark mode, the step cut and component styles.", ["taan.css"], [], { dependencies: [FONT] }),
  item("icon", "Icon", "Twelve icons charted on an 11 by 11 grid.", ["icon.tsx"]),
  item("weave", "Weave and avatar", "Turns any word into its own woven pattern.", ["weave.tsx"], ["styles"]),
  item("button", "Button", "Main, plain, quiet and bad looks, with a busy state.", ["button.tsx"], ["styles"]),
  item("field", "Fields", "Text field, text area and select with label, hint and error.", ["field.tsx"], ["styles", "icon"]),
  item("choice", "Choices", "Checkbox, radio, switch and group.", ["choice.tsx"], ["styles", "icon"]),
  item("tabs", "Tabs", "Tabs with full keyboard support.", ["tabs.tsx"], ["styles", "weave"]),
  item("dialog", "Dialog", "A modal built on the browser's dialog element.", ["dialog.tsx"], ["styles", "icon"]),
  item("display", "Display", "Tag, notice, sheet, empty state, progress and loading.", ["display.tsx"], ["styles", "icon", "weave"]),
  item("table", "Table", "A captioned table whose rows stack on a phone.", ["table.tsx"], ["styles"]),
  item("bridge", "shadcn bridge", "Gives your existing shadcn/ui components Taan's colours, font and square corners.", ["bridge.css"], ["styles"]),
  { name: "rules", type: "registry:item", title: "Rules", description: "Design rules for people and AI coding tools.",
    files: [{ path: "registry/rules/TAAN.md", type: "registry:file", target: "~/TAAN.md" }] },
];
const all = { name: "all", type: "registry:item", title: "Everything", description: "Every component and the rules. Leaves out the shadcn bridge.",
  registryDependencies: parts.filter((p) => p.name !== "bridge").map((p) => `${REPO}/${p.name}`) };

writeFileSync(new URL("../registry.json", import.meta.url), JSON.stringify({
  $schema: "https://ui.shadcn.com/schema/registry.json", name: "taan", homepage: `https://github.com/${REPO}`, items: [all, ...parts],
}, null, 2) + "\n");
