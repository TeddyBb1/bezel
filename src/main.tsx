import React from "react";
import ReactDOM from "react-dom/client";

// Fonts are the consumer's install (Bezel ships tokens, not fonts).
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";

// Bezel: tokens + base + every component's CSS, once, at the root.
import "bezel-ui/styles.css";
import { ToastProvider } from "bezel-ui";

// Site layout — built only on Bezel tokens, no literal colors/sizes.
import "./site.css";
import { App } from "./App";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ToastProvider>
      <App />
    </ToastProvider>
  </React.StrictMode>,
);
