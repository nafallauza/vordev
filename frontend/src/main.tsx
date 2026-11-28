import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { TemplatePage } from "./components/Templates";
import "./index.css";

const rootEl = document.getElementById("root");
// /template = katalog, /template?id=<id> = detail. Build menyalin index.html ke dist/template/ (lihat vite.config).
const templateId =
  location.pathname.replace(/\/+$/, "") === "/template"
    ? (new URLSearchParams(location.search).get("id") ?? "semua")
    : null;

if (rootEl) {
  createRoot(rootEl).render(
    <StrictMode>
      {templateId ? <TemplatePage id={templateId} /> : <App />}
    </StrictMode>
  );
}
