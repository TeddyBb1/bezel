import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// Fonts first (all subsets incl. latin-ext — diacritics are a requirement)
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@fontsource/ibm-plex-mono/600.css";

// Tokens, then base — the only global styles in the system
import "./tokens/tokens.css";
import "./styles/base.css";

import { ToastProvider } from "./components/Toast";
import { App } from "./demo/App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ToastProvider>
      <App />
    </ToastProvider>
  </StrictMode>,
);
