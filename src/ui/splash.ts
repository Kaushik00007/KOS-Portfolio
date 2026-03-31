import "../styles/splash.css";

const SPLASH_DURATION_MS = 2600;
const FADE_DURATION_MS = 400;
const LOGIN_FADE_DELAY_MS = 150;
const WELCOME_DURATION_MS = 1600;


export function showWelcome(onDone: () => void): void {
  const overlay = document.createElement("div");
  overlay.className = "xp-welcome-screen xp-welcome-enter";
  overlay.setAttribute("role", "status");
  overlay.setAttribute("aria-live", "polite");
  overlay.setAttribute("aria-label", "Welcome");

  const card = document.createElement("div");
  card.className = "xp-welcome-card";

  const heading = document.createElement("div");
  heading.className = "xp-welcome-text";
  heading.textContent = "welcome";

  card.appendChild(heading);
  overlay.appendChild(card);

  document.body.appendChild(overlay);

  window.requestAnimationFrame(() => {
    overlay.classList.add("xp-welcome-enter-active");
  });


  window.setTimeout(() => {
    overlay.classList.remove("xp-welcome-enter", "xp-welcome-enter-active");
    overlay.classList.add("xp-welcome-exit");

    const remove = () => {
      if (overlay.parentElement) {
        overlay.parentElement.removeChild(overlay);
      }
      onDone();
    };
    window.setTimeout(remove, 320);
  }, WELCOME_DURATION_MS);
}

const SKIP_KEY = "xp-skip-splash";

export interface SplashOptions {
  skipSplash?: boolean;
}

export async function showSplashThenLogin(
  root: HTMLElement,
  options: SplashOptions = {},
): Promise<void> {
  const shouldSkip =
    options.skipSplash === true ||
    (typeof window !== "undefined" &&
      window.localStorage?.getItem(SKIP_KEY) === "1");

  if (shouldSkip) {
    return;
  }

  return new Promise<void>((resolve, reject) => {
    try {
      const overlay = createOverlay();
      root.appendChild(overlay.root);

      showSplash(overlay);

      const toLoginTimeout = window.setTimeout(() => {
        showLogin(overlay, () => {
          resolve();
        });
      }, SPLASH_DURATION_MS);

      overlay.cleanupFns.push(() => window.clearTimeout(toLoginTimeout));
    } catch (err) {
      reject(err);
    }
  });
}

interface OverlayParts {
  root: HTMLElement;
  content: HTMLElement;
  cleanupFns: Array<() => void>;
}


function createOverlay(): OverlayParts {
  const root = document.createElement("div");
  root.className = "xp-splash-overlay xp-splash-overlay--splash";
  root.setAttribute("role", "dialog");
  root.setAttribute("aria-modal", "true");
  root.setAttribute("aria-label", "Loading Kaushik's XP desktop");

  const content = document.createElement("div");
  content.className = "xp-splash-root";
  root.appendChild(content);

  return { root, content, cleanupFns: [] };
}

export function showSplash(overlay: OverlayParts): void {
  const { content } = overlay;
  content.innerHTML = "";

  const splash = document.createElement("div");
  splash.className = "boot-screen";

  // main centered area
  const main = document.createElement("div");
  main.className = "boot-main";

  const logo = document.createElement("img");
  logo.className = "boot-logo";
  logo.src = "/assets/icons/K-logo.webp";
  logo.alt = "Kaushik's logo";
  logo.decoding = "async";
  logo.loading = "lazy";

  const title = document.createElement("h1");
  title.className = "boot-title";
  title.textContent = "Kaushik K";

  const subtitle = document.createElement("p");
  subtitle.className = "boot-subtitle";
  subtitle.textContent = "Software Developer";

  main.appendChild(logo);
  main.appendChild(title);
  main.appendChild(subtitle);


  const progressWrap = document.createElement("div");
  progressWrap.className = "boot-progress";

  const track = document.createElement("div");
  track.className = "boot-progress-track";

  // Create three sliding bars
  for (let i = 0; i < 3; i++) {
    const bar = document.createElement("div");
    bar.className = "boot-progress-bar";
    bar.style.animationDelay = `${i * 0.2}s`;
    track.appendChild(bar);
  }

  progressWrap.appendChild(track);


  const footer = document.createElement("div");
  footer.className = "boot-footer";

  const footerLeft = document.createElement("div");
  footerLeft.className = "boot-footer-left";
  const line1 = document.createElement("div");
  line1.textContent = "For the best experience";
  const line2 = document.createElement("div");
  line2.textContent = "Enter Full Screen (F11)";
  footerLeft.appendChild(line1);
  footerLeft.appendChild(line2);

  const footerRight = document.createElement("div");
  footerRight.className = "boot-footer-right";
  footerRight.textContent = "PORTFOLIO";

  footer.appendChild(footerLeft);
  footer.appendChild(footerRight);

  splash.appendChild(main);
  splash.appendChild(progressWrap);
  splash.appendChild(footer);
  content.appendChild(splash);
}

export function showLogin(
  overlay: OverlayParts,
  onLogin: () => void,
): void {
  const { root, content, cleanupFns } = overlay;

  root.classList.remove("xp-splash-overlay--splash");
  root.classList.add("xp-splash-overlay--login");

  content.classList.add("xp-splash-fade-out");
  window.setTimeout(() => {
    content.classList.remove("xp-splash-fade-out");
    content.innerHTML = "";

    const login = document.createElement("div");
    login.className = "xp-login-root";

    const panel = document.createElement("div");
    panel.className = "xp-login-panel";

    const left = document.createElement("div");
    left.className = "xp-login-left";

    const logoBlock = document.createElement("div");
    logoBlock.className = "xp-login-logo-block";

    const logoImg = document.createElement("img");
    logoImg.className = "xp-login-logo-img";
    logoImg.src = "/assets/icons/K-logo.webp";
    logoImg.alt = "";
    logoImg.decoding = "async";
    logoImg.loading = "lazy";

    const brand = document.createElement("div");
    brand.className = "xp-login-brand";
    brand.textContent = "KAUSHIK XP";

    const subtitle = document.createElement("div");
    subtitle.className = "xp-login-subtitle";
    subtitle.textContent = "Software Developer";

    logoBlock.appendChild(logoImg);
    logoBlock.appendChild(brand);
    logoBlock.appendChild(subtitle);
    left.appendChild(logoBlock);

    const divider = document.createElement("div");
    divider.className = "xp-login-divider";

    const right = document.createElement("div");
    right.className = "xp-login-right";

    const instructionText = document.createElement("div");
    instructionText.className = "xp-login-instruction";
    instructionText.textContent = "To begin, click on Kaushik K to log in";
    right.appendChild(instructionText);

    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = "xp-login-tile";
    tile.setAttribute("aria-label", "Log in as Kaushik K");

    const avatarWrap = document.createElement("div");
    avatarWrap.className = "xp-login-avatar-wrap";

    const avatarFrame = document.createElement("div");
    avatarFrame.className = "xp-login-avatar-frame";

    const avatarImg = document.createElement("img");
    avatarImg.className = "xp-login-avatar-img";
    avatarImg.src = "/assets/icons/avatar.webp";
    avatarImg.alt = "";
    avatarImg.decoding = "async";
    avatarImg.loading = "lazy";

    avatarImg.addEventListener("error", () => {
      avatarImg.style.display = "none";
    });

    avatarFrame.appendChild(avatarImg);
    avatarWrap.appendChild(avatarFrame);

    const userText = document.createElement("div");
    userText.className = "xp-login-user-text";

    const userName = document.createElement("div");
    userName.className = "xp-login-user-name";
    userName.textContent = "Kaushik K";

    const userRole = document.createElement("div");
    userRole.className = "xp-login-user-role";
    userRole.textContent = "Software Developer";

    userText.appendChild(userName);
    userText.appendChild(userRole);

    tile.appendChild(avatarWrap);
    tile.appendChild(userText);
    right.appendChild(tile);

    const bottom = document.createElement("div");
    bottom.className = "xp-login-bottom";

    const bottomLeft = document.createElement("button");
    bottomLeft.type = "button";
    bottomLeft.className = "xp-login-bottom-left";

    const restartIcon = document.createElement("span");
    restartIcon.className = "xp-login-restart-icon";
    restartIcon.textContent = "⟳";

    const restartLabel = document.createElement("span");
    restartLabel.textContent = "Restart Kaushik XP";

    bottomLeft.appendChild(restartIcon);
    bottomLeft.appendChild(restartLabel);

    const bottomRight = document.createElement("div");
    bottomRight.className = "xp-login-bottom-right";

    const brLine1 = document.createElement("div");
    brLine1.textContent =
      "After you log on, the system's yours to explore.";

    bottomRight.appendChild(brLine1);

    bottom.appendChild(bottomLeft);
    bottom.appendChild(bottomRight);

    panel.appendChild(left);
    panel.appendChild(divider);
    panel.appendChild(right);

    login.appendChild(panel);
    login.appendChild(bottom);

    content.appendChild(login);

    tile.focus();

    bottomLeft.addEventListener("click", () => {
      import("./powerOverlay").then((mod) => {
        if (typeof (mod as any).showPowerOverlay === "function") {
          (mod as any).showPowerOverlay();
        }
      });
    });

    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        performLogin(root, overlay, onLogin);
      } else if (ev.key === "Escape") {
        ev.preventDefault();
        performLogin(root, overlay, onLogin);
      } else if (ev.key === "Tab") {
        const focusables: HTMLElement[] = [tile, bottomLeft];
        const currentIndex = focusables.indexOf(
          document.activeElement as HTMLElement,
        );
        let nextIndex = currentIndex;

        if (ev.shiftKey) {
          nextIndex = currentIndex <= 0 ? focusables.length - 1 : currentIndex - 1;
        } else {
          nextIndex = currentIndex >= focusables.length - 1 ? 0 : currentIndex + 1;
        }

        ev.preventDefault();
        focusables[nextIndex].focus();
      }
    };

    const onTileClick = () => {
      performLogin(root, overlay, onLogin);
    };

    root.addEventListener("keydown", onKeyDown);
    tile.addEventListener("click", onTileClick);

    cleanupFns.push(() => {
      root.removeEventListener("keydown", onKeyDown);
      tile.removeEventListener("click", onTileClick);
    });
  }, LOGIN_FADE_DELAY_MS);
}

function performLogin(
  root: HTMLElement,
  overlay: OverlayParts,
  onLogin: () => void,
): void {
  const { root: overlayRoot, cleanupFns } = overlay;

  overlayRoot.classList.add("xp-splash-overlay--fade-out");

  window.setTimeout(() => {
    cleanupFns.forEach((fn) => {
      try {
        fn();
      } catch {
        // ignore
      }
    });
    if (overlayRoot.parentElement === root) {
      root.removeChild(overlayRoot);
    } else if (overlayRoot.parentElement) {
      overlayRoot.parentElement.removeChild(overlayRoot);
    }
    onLogin();
  }, FADE_DURATION_MS);
}