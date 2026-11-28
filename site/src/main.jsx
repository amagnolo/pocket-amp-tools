import { StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import App from "./App.jsx";

// The HTML arrives pre-rendered (scripts/prerender.js); React only takes over the page.
const lang = document.documentElement.lang.startsWith("pt") ? "pt" : "en";

hydrateRoot(
  document.getElementById("root"),
  <StrictMode>
    <App lang={lang} />
  </StrictMode>
);
