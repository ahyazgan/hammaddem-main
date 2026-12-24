import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// Yeni sürüm yayınlanınca açık sekmelerdeki eski sayfa parçaları silinir; sayfayı bir kez yenile.
window.addEventListener("vite:preloadError", (event) => {
  try {
    const last = Number(sessionStorage.getItem("chunk-reload") || 0);
    if (Date.now() - last < 60_000) return;
    sessionStorage.setItem("chunk-reload", String(Date.now()));
  } catch {
    return;
  }
  event.preventDefault();
  window.location.reload();
});

createRoot(document.getElementById("root")!).render(<App />);
