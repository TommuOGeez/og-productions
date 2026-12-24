import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { syncCleanPathToHash } from "./lib/cleanPaths";
import "./index.css";
import "./styles/chooser.css";
import "./styles/ebike.css";
import "./styles/shops.css";

// Clean path URLs (/merch/, /ebike/, /shops/ ...) are served as static HTML for search
// engines. Map them onto the hash routes the app already uses.
syncCleanPathToHash();

const root = document.getElementById("root");
if (!root) throw new Error("Root element missing");

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
