import { renderToString } from "react-dom/server";
import App from "./App";
import { TemplatePage } from "./components/Templates";
import { BRAND_CONTACTS, SITE_URL } from "./lib/utils";

// Dipakai scripts/prerender.mjs saat build: beranda dan katalog template dirender jadi HTML statis.
export { BRAND_CONTACTS, SITE_URL };
export const render = (path: string) => renderToString(path.startsWith("/template") ? <TemplatePage id="semua" /> : <App />);
