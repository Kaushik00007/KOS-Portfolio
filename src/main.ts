
import "./styles/xp.css";
import { showSplashThenLogin } from "./ui/splash";
import { initDesktop } from "./desktop/desktop";

// Log a simple banner for quick diagnostics.
console.log("Kaushik's XP Dev Portfolio Loaded");

document.addEventListener("DOMContentLoaded", () => {
  (async function boot() {
    try {
      await showSplashThenLogin(document.body);
    } catch (err) {
      console.warn("Splash/login failed or skipped:", err);
    }

    initDesktop("#app");
  })();
});
