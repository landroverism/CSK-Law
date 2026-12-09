import React from "react";
import ReactDOM from "react-dom/client";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/inter";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import { ConvexProvider, ConvexReactClient } from "convex/react";
import { HelmetProvider } from "react-helmet-async";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./styles/index.css";

const DEFAULT_CONVEX_URL = "https://veracious-setter-259.convex.cloud";
const envConvexUrl = import.meta.env.VITE_CONVEX_URL;
const convexUrl =
  typeof envConvexUrl === "string" &&
  envConvexUrl.startsWith("https://") &&
  envConvexUrl.includes(".convex.")
    ? envConvexUrl
    : DEFAULT_CONVEX_URL;

const convex = new ConvexReactClient(convexUrl);

// Scroll-reveal animations are opt-in: only enabled when the user has not
// asked for reduced motion. Without this class all content renders visible.
const motionQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
const syncMotion = () =>
  document.documentElement.classList.toggle("motion-ok", !motionQuery?.matches);
syncMotion();
motionQuery?.addEventListener?.("change", syncMotion);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ConvexProvider client={convex}>
      <HelmetProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </HelmetProvider>
    </ConvexProvider>
  </React.StrictMode>
);
