import { hydrateRoot } from "react-dom/client";
import { pages } from "./pages";

hydrateRoot(document.getElementById("root")!, pages[document.body.dataset.page!].view);
