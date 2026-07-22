import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

// Fonts first (all subsets incl. latin-ext — diacritics are a requirement)
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@fontsource/ibm-plex-mono/600.css";
// Inter — the UI face for the Slate theme (mono numerals stay Plex).
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";

// Tokens, then base — the only global styles in the system
import "./tokens/tokens.css";
import "./styles/base.css";

import { ToastProvider } from "./components/Toast";
import { App } from "./demo/App";
import { Docs } from "./docs/Docs";

/** Two pages, no router dependency: #/ → Ops demo, #/docs → reference. */
function Root() {
  const [hash, setHash] = useState(location.hash);
  useEffect(() => {
    const onChange = () => setHash(location.hash);
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return hash.startsWith("#/docs") ? <Docs /> : <App />;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ToastProvider>
      <Root />
    </ToastProvider>
  </StrictMode>,
);
