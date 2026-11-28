import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import { TemplatePage } from "./components/Templates";
import "./index.css";

const rootEl = document.getElementById("root");
// /template = katalog, /template?id=<id> = detail. HTML-nya dibuat saat build (scripts/prerender.mjs).
const templateId =
  location.pathname.replace(/\/+$/, "") === "/template"
    ? (new URLSearchParams(location.search).get("id") ?? "semua")
    : null;

if (rootEl) {
  const page = <StrictMode>{templateId ? <TemplatePage id={templateId} /> : <App />}</StrictMode>;
  // HTML hasil build berisi beranda dan katalog template. Detail template (?id=) dirender ulang di browser.
  if (rootEl.hasChildNodes() && (templateId === null || templateId === "semua")) {
    hydrateRoot(rootEl, page);
  } else {
    rootEl.textContent = "";
    createRoot(rootEl).render(page);
  }
}
