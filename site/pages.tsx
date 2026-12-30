import type { ReactElement } from "react";
import { Components } from "./components";
import { Guide } from "./guide";
import { Home } from "./home";
import { Shell } from "./shell";

export const pages: Record<string, { title: string; description: string; view: ReactElement }> = {
  "index.html": { title: "Taan, a woven component kit for React", description: "Free, accessible React components with stepped edges and patterns that every word weaves for itself. Light, dark and three sets of colours.", view: <Shell page="index.html"><Home /></Shell> },
  "components.html": { title: "Components | Taan", description: "Live examples, code and props for every Taan component, in light and dark.", view: <Shell page="components.html"><Components /></Shell> },
  "guide.html": { title: "Guide | Taan", description: "Install Taan, choose a cloth and a mode, and see how it moves.", view: <Shell page="guide.html"><Guide /></Shell> },
};
