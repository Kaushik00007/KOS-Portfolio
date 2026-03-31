
import { createWindowManager } from "../lib/windowManager";
import type { WindowManagerInstance } from "../ui/taskbar";
import { initTaskbar } from "../ui/taskbar";
import {
  createStartMenu as createStartMenuFactory,
  type StartMenuWindowManager,
  type AppItem,
  type ExternalLink,
  appItems,
  externalLinks,
  recentAppIds,
  openStartAppById,
} from "../ui/startMenu";
import { showExternalLinkDialog } from "../ui/externalLinkDialog";
import { showWelcomeNotification } from "../ui/welcomeNotification";

const DESKTOP_VISIBLE_KEY = "xp-dev-desktop-visible";

export interface DesktopInitOptions {
  rootSelector?: string;
}

function assertWindowManager(
  wm: unknown,
): asserts wm is StartMenuWindowManager {
  if (!wm || typeof (wm as any).openWindow !== "function") {
    throw new Error("Invalid window manager passed to desktop");
  }
}

export function initDesktop(rootSelector = "#app"): void {
  const root = document.querySelector<HTMLElement>(rootSelector);
  if (!root) {
    throw new Error(`initDesktop: root element '${rootSelector}' not found`);
  }

  // Debug: Add keyboard shortcut to clear window layouts (Ctrl+Shift+L)
  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key === 'L') {
      e.preventDefault();
      if (confirm('Clear all window layouts and refresh?')) {
        Object.keys(localStorage).forEach(key => {
          if (key.startsWith('xp-dev-window-')) {
            localStorage.removeItem(key);
          }
        });
        location.reload();
      }
    }
  });

  root.innerHTML = "";

  const desktop = document.createElement("div");
  desktop.className = "desktop";

  const workspace = document.createElement("div");
  workspace.className = "desktop-workspace";

  const iconsContainer = document.createElement("div");
  iconsContainer.className = "desktop-icons";

  workspace.appendChild(iconsContainer);
  desktop.appendChild(workspace);

  const taskbarHost = document.createElement("div");
  desktop.appendChild(taskbarHost);

  root.appendChild(desktop);

  const wm = createWindowManager(workspace);

  ;(window as any).__wm = wm;
  console.debug("Debug WM available as window.__wm");

  const startMenuApi = createStartMenuFactory(
    wm as unknown as StartMenuWindowManager,
  );
  initTaskbar(taskbarHost, wm, () => startMenuApi.root as any);

  const startBtn = document.querySelector<HTMLButtonElement>(".start-btn");
  if (startBtn) {
    startBtn.addEventListener("click", (e: MouseEvent) => {
      console.debug("start button: click");
      e.stopPropagation();
      startMenuApi.toggle();
    });

    startBtn.addEventListener("keydown", (ev: KeyboardEvent) => {
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        console.debug("start button: keyboard toggle", ev.key);
        startMenuApi.toggle();
      }
    });

    const updateAriaExpanded = () => {
      const visible = startMenuApi.root.style.display !== "none";
      startBtn.setAttribute("aria-expanded", visible ? "true" : "false");
    };

    startBtn.setAttribute("aria-haspopup", "menu");
    startBtn.setAttribute("aria-controls", startMenuApi.root.id || "start-menu-root");
    if (!startMenuApi.root.id) {
      startMenuApi.root.id = "start-menu-root";
    }

    const observer = new MutationObserver(() => updateAriaExpanded());
    observer.observe(startMenuApi.root, { attributes: true, attributeFilter: ["style"] });
    updateAriaExpanded();

    window.addEventListener("xp-startmenu-closed", () => {
      startBtn.focus();
    });
  }

  setupDesktopIcons(iconsContainer, wm as unknown as StartMenuWindowManager);
  setupKeyboardShortcuts(wm);
  restoreDesktopVisibility(desktop, wm);

  // Handle xp-open-app custom events
  window.addEventListener("xp-open-app", ((event: CustomEvent) => {
    const appId = event.detail?.id || event.detail?.appId;
    if (appId) {
      console.debug("xp-open-app event received for", appId);
      openStartAppById(wm as unknown as StartMenuWindowManager, appId);
    }
  }) as EventListener);

  // Show welcome notification after desktop is ready
  setTimeout(() => {
    showWelcomeNotification();
  }, 500);

  console.log("Desktop initialized");
}

function setupDesktopIcons(
  container: HTMLElement,
  wm: StartMenuWindowManager,
): void {

  const visibleApps = appItems.filter((a: AppItem) => a.id !== "paint");

  visibleApps.forEach((app: AppItem) => {
    const icon = createDesktopIcon(app.id, app.label);
    container.appendChild(icon);

    // single-click: visual select
    icon.addEventListener("click", (ev: MouseEvent) => {
      document
        .querySelectorAll(".desktop-icon")
        .forEach((el: Element) => el.classList.remove("icon-selected"));
      icon.classList.add("icon-selected");
      ev.stopPropagation();
    });

    const openIcon = () => {
      const matchingExternal: ExternalLink | undefined = externalLinks.find(
        (link) => link.id === app.id,
      );

      if (matchingExternal) {
        showExternalLinkDialog(matchingExternal.label, matchingExternal.url);
      } else {
        openStartAppById(wm, app.id);
      }
    };

    // double-click: open internal app or external with confirm
    icon.addEventListener("dblclick", openIcon);

    // keyboard accessibility: Enter/Space opens
    icon.addEventListener("keydown", (ev: KeyboardEvent) => {
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        openIcon();
      }
    });
  });
}


function createDesktopIcon(id: string, label: string): HTMLButtonElement {
  const icon: HTMLButtonElement = document.createElement("button");
  icon.type = "button";
  icon.className = "desktop-icon";
  icon.id = `icon-${id}`;
  icon.dataset.app = id;
  icon.setAttribute("aria-label", label);
  icon.title = label;

  const img: HTMLImageElement = document.createElement("img");
  img.className = "desktop-icon__img";
  img.alt = label;
  img.width = 48;
  img.height = 48;

  const url: string = `/assets/icons/${id}.webp`;

  const showFallback = (): void => {
    const fallback: HTMLDivElement = document.createElement("div");
    fallback.textContent = "🗂";
    fallback.style.fontSize = "32px";
    fallback.style.textAlign = "center";

    img.style.display = "none";
    if (img.parentElement) {
      img.parentElement.appendChild(fallback);
    }
  };

  img.addEventListener("error", () => {
    console.debug(`[icon:${id}] img onerror for src`, img.src);
    showFallback();
  });

  void fetch(url)
    .then((res: Response) => {
      if (!res.ok) {
        console.debug(`[icon:${id}] fetch failed with status`, res.status);
        img.src = url;
        console.debug(`[icon:${id}] final src (fallback url)`, img.src);
        return null;
      }
      console.debug(`[icon:${id}] fetch ok, loading blob`);
      return res.blob();
    })
    .then((blob: Blob | null) => {
      if (!blob) {
        return;
      }
      const objectUrl: string = URL.createObjectURL(blob);
      img.src = objectUrl;
      console.debug(`[icon:${id}] blob loaded, final src`, img.src);
    })
    .catch((err: unknown) => {
      console.debug(`[icon:${id}] fetch failed`, err);
      img.src = url;
      console.debug(`[icon:${id}] final src (error fallback)`, img.src);
    });

  const iconLabel: HTMLDivElement = document.createElement("div");
  iconLabel.className = "desktop-icon__label";
  iconLabel.textContent = label;

  icon.appendChild(img);
  icon.appendChild(iconLabel);

  return icon;
}

function setupKeyboardShortcuts(wm: WindowManagerInstance): void {
  window.addEventListener("keydown", (event: KeyboardEvent) => {
    if (event.code === "KeyD" && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      toggleDesktopVisibility(wm);
      return;
    }

    // Escape => close top-most window as a fallback
    if (event.key === "Escape") {
      const windows = wm.getWindows();
      if (!windows.length) return;

      const top = windows.reduce((current, win) => {
        return win.zIndex > current.zIndex ? win : current;
      }, windows[0]);

      wm.closeWindow(top.id);
    }
  });
}

function toggleDesktopVisibility(wm: WindowManagerInstance): void {
  const windows = wm.getWindows();
  if (!windows.length) return;

  const anyVisible = windows.some((w) => !w.minimized);

  if (anyVisible) {
    windows.forEach((w) => wm.minimizeWindow(w.id));
    saveDesktopVisible(false);
  } else {
    windows.forEach((w) => wm.restoreWindow(w.id));
    saveDesktopVisible(true);
  }
}

function saveDesktopVisible(visible: boolean): void {
  try {
    window.localStorage.setItem(DESKTOP_VISIBLE_KEY, visible ? "1" : "0");
  } catch {
    // ignore
  }
}

function restoreDesktopVisibility(
  _desktop: HTMLElement,
  wm: WindowManagerInstance,
): void {
  let visible = true;
  try {
    const stored = window.localStorage.getItem(DESKTOP_VISIBLE_KEY);
    if (stored === "0") visible = false;
  } catch {
    // ignore
  }

  if (!visible) {
    const windows = wm.getWindows();
    windows.forEach((w) => wm.minimizeWindow(w.id));
  }
}

export function createStartMenu(wm: StartMenuWindowManager): HTMLElement {
  assertWindowManager(wm);

  const root: HTMLDivElement = document.createElement("div");
  root.className = "start-menu";
  root.setAttribute("role", "menu");
  root.setAttribute("aria-label", "Start menu");

  // Profile header (customize name/title/avatar here)
  const profile: HTMLDivElement = document.createElement("div");
  profile.className = "start-menu__profile";

  const avatar: HTMLDivElement = document.createElement("div");
  avatar.style.width = "40px";
  avatar.style.height = "40px";
  avatar.style.borderRadius = "4px";
  avatar.style.background = "rgba(0,0,0,0.2)";
  avatar.style.display = "flex";
  avatar.style.alignItems = "center";
  avatar.style.justifyContent = "center";
  avatar.textContent = "K";

  const profileText: HTMLDivElement = document.createElement("div");
  const nameEl: HTMLDivElement = document.createElement("div");
  nameEl.textContent = "Kaushik"; 
  nameEl.style.fontWeight = "600";

  const titleEl: HTMLDivElement = document.createElement("div");
  titleEl.textContent = "Developer • Web • Cloud";
  titleEl.style.fontSize = "11px";

  profileText.appendChild(nameEl);
  profileText.appendChild(titleEl);

  profile.appendChild(avatar);
  profile.appendChild(profileText);

  // Columns container
  const columns: HTMLDivElement = document.createElement("div");
  columns.className = "start-menu__columns";

  const leftCol: HTMLDivElement = document.createElement("div");
  leftCol.className = "start-menu__left";

  const rightCol: HTMLDivElement = document.createElement("div");
  rightCol.className = "start-menu__right";

  // Left column: internal apps
  const appsHeader: HTMLDivElement = document.createElement("div");
  appsHeader.textContent = "Programs";
  appsHeader.style.fontSize = "11px";
  appsHeader.style.textTransform = "uppercase";
  appsHeader.style.opacity = "0.7";
  appsHeader.style.marginBottom = "4px";
  leftCol.appendChild(appsHeader);

  appItems.forEach((app: AppItem) => {
    const item: HTMLDivElement = document.createElement("div");
    item.className = "start-menu__item";
    item.tabIndex = 0;
    item.setAttribute("role", "button");
    item.setAttribute("aria-label", app.label);

    if (app.icon) {
      const img: HTMLImageElement = document.createElement("img");
      img.src = app.icon;
      img.alt = "";
      img.className = "startmenu-icon";
      img.width = 18;
      img.height = 18;
      item.appendChild(img);
    }

    const labelSpan: HTMLSpanElement = document.createElement("span");
    labelSpan.className = "startmenu-label";
    labelSpan.textContent = app.label;
    item.appendChild(labelSpan);

    item.addEventListener("click", () => {
      openStartAppById(wm, app.id);
    });

    item.addEventListener("keydown", (event: KeyboardEvent) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openStartAppById(wm, app.id);
      }
      if (event.key === "Escape") {
        const closeEvent: CustomEvent<void> = new CustomEvent("xp-close-startmenu");
        window.dispatchEvent(closeEvent);
      }
    });

    leftCol.appendChild(item);
  });

  const socialsHeader: HTMLDivElement = document.createElement("div");
  socialsHeader.textContent = "Social";
  socialsHeader.style.fontSize = "11px";
  socialsHeader.style.textTransform = "uppercase";
  socialsHeader.style.opacity = "0.7";
  socialsHeader.style.marginBottom = "4px";
  rightCol.appendChild(socialsHeader);

  const orderedExternalIds: string[] = ["instagram", "github", "linkedin"];

  orderedExternalIds.forEach((extId: string) => {
    const link: ExternalLink | undefined = externalLinks.find(
      (l) => l.id === extId,
    );
    if (!link) {
      return;
    }

    const item: HTMLDivElement = document.createElement("div");
    item.className = "start-menu__item";
    item.tabIndex = 0;
    item.setAttribute("role", "button");
    item.setAttribute("aria-label", link.label);

    const img: HTMLImageElement = document.createElement("img");
    img.src = `/assets/icons/${link.id}.webp`;
    img.alt = "";
    img.className = "startmenu-icon";
    img.width = 18;
    img.height = 18;
    item.appendChild(img);

    const labelSpan: HTMLSpanElement = document.createElement("span");
    labelSpan.className = "startmenu-label";
    labelSpan.textContent = link.label;
    item.appendChild(labelSpan);

    item.addEventListener("click", () => {
      console.debug("startmenu: open external", link.id, link.url);
      window.open(link.url, "_blank", "noopener,noreferrer");
    });

    item.addEventListener("keydown", (event: KeyboardEvent) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        console.debug("startmenu: open external", link.id, link.url);
        window.open(link.url, "_blank", "noopener,noreferrer");
      }
      if (event.key === "Escape") {
        const closeEvent: CustomEvent<void> = new CustomEvent("xp-close-startmenu");
        window.dispatchEvent(closeEvent);
      }
    });

    rightCol.appendChild(item);
  });

  // Recently used
  const recentHeader: HTMLDivElement = document.createElement("div");
  recentHeader.textContent = "Recently used";
  recentHeader.style.fontSize = "11px";
  recentHeader.style.textTransform = "uppercase";
  recentHeader.style.opacity = "0.7";
  recentHeader.style.margin = "8px 0 4px";
  rightCol.appendChild(recentHeader);

  recentAppIds.forEach((id: string) => {
    const app: AppItem | undefined = appItems.find((a) => a.id === id);
    const label: string = app?.label ?? id;

    const item: HTMLDivElement = document.createElement("div");
    item.className = "start-menu__item";
    item.tabIndex = 0;
    item.setAttribute("role", "button");
    item.setAttribute("aria-label", label);

    if (app?.icon) {
      const img: HTMLImageElement = document.createElement("img");
      img.src = app.icon;
      img.alt = "";
      img.className = "startmenu-icon";
      img.width = 18;
      img.height = 18;
      item.appendChild(img);
    }

    const labelSpan: HTMLSpanElement = document.createElement("span");
    labelSpan.className = "startmenu-label";
    labelSpan.textContent = label;
    item.appendChild(labelSpan);

    const badge: HTMLSpanElement = document.createElement("span");
    badge.className = "start-menu__badge";
    badge.textContent = "recent";
    item.appendChild(badge);

    item.addEventListener("click", () => {
      openStartAppById(wm, id);
    });

    item.addEventListener("keydown", (event: KeyboardEvent) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openStartAppById(wm, id);
      }
      if (event.key === "Escape") {
        const closeEvent: CustomEvent<void> = new CustomEvent("xp-close-startmenu");
        window.dispatchEvent(closeEvent);
      }
    });

    rightCol.appendChild(item);
  });

  columns.appendChild(leftCol);
  columns.appendChild(rightCol);

  // Bottom power row
  const powerRow: HTMLDivElement = document.createElement("div");
  powerRow.className = "start-menu__power";

  const logOffBtn: HTMLButtonElement = document.createElement("button");
  logOffBtn.type = "button";
  logOffBtn.textContent = "Log Off";
  logOffBtn.addEventListener("click", () => {
    console.debug("startmenu: log off clicked");
    const closeEvent: CustomEvent<void> = new CustomEvent("xp-close-startmenu");
    window.dispatchEvent(closeEvent);
  });

  const shutDownBtn: HTMLButtonElement = document.createElement("button");
  shutDownBtn.type = "button";
  shutDownBtn.textContent = "Shut Down";
  shutDownBtn.addEventListener("click", () => {
    console.debug("startmenu: shut down clicked (no-op demo)");
    const closeEvent: CustomEvent<void> = new CustomEvent("xp-close-startmenu");
    window.dispatchEvent(closeEvent);
  });

  powerRow.appendChild(logOffBtn);
  powerRow.appendChild(shutDownBtn);

  // Wire Escape at root level to close the start menu.
  root.addEventListener("keydown", (event: KeyboardEvent) => {
    if (event.key === "Escape") {
      const closeEvent: CustomEvent<void> = new CustomEvent("xp-close-startmenu");
      window.dispatchEvent(closeEvent);
    }
  });

  root.appendChild(profile);
  root.appendChild(columns);
  root.appendChild(powerRow);

  return root;
}


