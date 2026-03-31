import { createWindowManager } from "../lib/windowManager";
import type { WindowState } from "../lib/windowManager";
import type { StartMenuApi } from "./startMenu";
import { showWelcomeNotification } from "./welcomeNotification";

export type WindowManagerInstance = ReturnType<typeof createWindowManager>;

interface TaskbarSections {
  root: HTMLDivElement;
  left: HTMLDivElement;
  center: HTMLDivElement;
  right: HTMLDivElement;
  startButton: HTMLButtonElement;
  windowsContainer: HTMLDivElement;
  clock: HTMLSpanElement;
}

interface TaskbarSnapshot {
  windowCount: number;
  topZIndex: number;
}

let lastSnapshot: TaskbarSnapshot = { windowCount: 0, topZIndex: 0 };
let pollIntervalId: number | undefined;

export type StartMenuFactory = (
  wm: WindowManagerInstance,
  parent: HTMLElement,
) => StartMenuApi;

export interface TaskbarApi {
  updateTaskbar: () => void;
  dispose: () => void;
}

export function initTaskbar(
  container: HTMLElement,
  wm: WindowManagerInstance,
  startMenuFactory?: StartMenuFactory,
): TaskbarApi {
  const sections = createTaskbarSkeleton();
  container.appendChild(sections.root);

  let startMenu: StartMenuApi | null = null;
  if (startMenuFactory) {
    startMenu = startMenuFactory(wm, sections.left);
  }

  wireStartButton(sections, startMenu);
  startClock(sections.clock);

  const updateTaskbar = (): void => {
    renderTaskbarWindows(sections.windowsContainer, wm);
  };

  // Initial render and polling loop for synchronization.
  updateTaskbar();
  pollIntervalId = window.setInterval(updateTaskbar, 300);

  const dispose = (): void => {
    if (pollIntervalId !== undefined) {
      window.clearInterval(pollIntervalId);
      pollIntervalId = undefined;
    }
  };

  console.log("Taskbar initialized");

  return { updateTaskbar, dispose };
}

function createTaskbarSkeleton(): TaskbarSections {
  const root = document.createElement("div");
  root.className = "taskbar";

  const left = document.createElement("div");
  const center = document.createElement("div");
  const right = document.createElement("div");

  left.className = "taskbar-left";
  center.className = "taskbar-center";
  right.className = "taskbar-right";

  const startButton = document.createElement("button");
  startButton.type = "button";
  startButton.className = "start-btn";

  // Use image-based XP-style Start button
  const startImg = document.createElement("img");
  startImg.src = "/assets/icons/start-button.webp";
  startImg.alt = "Start";
  startImg.className = "start-btn__img";

  startButton.appendChild(startImg);

  const windowsContainer = document.createElement("div");
  windowsContainer.className = "taskbar-windows";

  const clock = document.createElement("span");
  clock.className = "clock";

  const systemTray = document.createElement("div");
  systemTray.className = "system-tray";

  const systemIcons = [
    { src: "/assets/icons/welcome.webp", alt: "Welcome", title: "Welcome Center", id: "welcome" },
    { src: "/assets/icons/crt.webp", alt: "Display", title: "Display Settings", id: "display" },
    { src: "/assets/icons/fullscreen.webp", alt: "Fullscreen", title: "Fullscreen Mode", id: "fullscreen" },
  ];

  systemIcons.forEach(iconData => {
    const icon = document.createElement("img");
    icon.src = iconData.src;
    icon.alt = iconData.alt;
    icon.title = iconData.title;
    icon.className = "system-tray-icon";
    icon.width = 16;
    icon.height = 16;
    icon.dataset.iconId = iconData.id;
    
    // Add click handlers
    if (iconData.id === "fullscreen") {
      icon.style.cursor = "pointer";
      icon.addEventListener("click", () => {
        toggleFullscreen();
      });
    } else if (iconData.id === "welcome") {
      icon.style.cursor = "pointer";
      icon.addEventListener("click", () => {
        showWelcomeNotification();
      });
    } else if (iconData.id === "display") {
      icon.style.cursor = "pointer";
      icon.addEventListener("click", () => {
        toggleCRTEffect();
      });
    }
    
    systemTray.appendChild(icon);
  });

  left.appendChild(startButton);
  center.appendChild(windowsContainer);
  right.appendChild(systemTray);
  right.appendChild(clock);

  root.appendChild(left);
  root.appendChild(center);
  root.appendChild(right);

  return { root, left, center, right, startButton, windowsContainer, clock };
}

function wireStartButton(
  sections: TaskbarSections,
  startMenu: StartMenuApi | null,
): void {
  const { startButton } = sections;

  startButton.setAttribute("aria-label", "Start");
  startButton.setAttribute("aria-haspopup", "true");
  startButton.setAttribute("aria-expanded", "false");

  const toggleMenu = (): void => {
    if (!startMenu) return;
    console.debug("start button: toggle");
    startMenu.toggle();
  };

  startButton.addEventListener("click", (event: MouseEvent) => {
    event.stopPropagation();
    toggleMenu();
  });

  startButton.addEventListener("keydown", (event: KeyboardEvent) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleMenu();
    }
  });
}

function startClock(clockEl: HTMLSpanElement): void {
  const update = (): void => {
    const now = new Date();
    let hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, "0");
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;
    clockEl.textContent = `${hours}:${minutes} ${ampm}`;
  };

  update();
  window.setInterval(update, 60_000);
}

function renderTaskbarWindows(
  container: HTMLDivElement,
  wm: WindowManagerInstance,
): void {
  const windows = wm.getWindows();

  const topZIndex = windows.reduce((max: number, win: WindowState) => {
    return win.zIndex > max ? win.zIndex : max;
  }, 0);

  const snapshot: TaskbarSnapshot = {
    windowCount: windows.length,
    topZIndex,
  };

  if (
    snapshot.windowCount === lastSnapshot.windowCount &&
    snapshot.topZIndex === lastSnapshot.topZIndex
  ) {

    return;
  }

  lastSnapshot = snapshot;

  container.innerHTML = "";

  windows.forEach((win) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "taskbar-btn";
    btn.textContent = win.title;

    // TODO: Collapse title to icon on very narrow widths; icons will be wired here.

    if (win.zIndex === topZIndex && !win.minimized) {
      btn.classList.add("active");
    }

    btn.addEventListener("click", () => {
      if (win.minimized) {
        wm.restoreWindow(win.id);
      } else {
        // If already focused, toggle minimize; otherwise focus.
        if (win.zIndex === topZIndex) {
          wm.minimizeWindow(win.id);
        } else {
          wm.focusWindow(win.id);
        }
      }
    });

    btn.addEventListener("contextmenu", (event: MouseEvent) => {
      event.preventDefault();
      // Simple native-context-menu mapping via prompt; can be replaced by custom UI later.
      const choice = window.prompt("Action: m = Minimize, c = Close, f = Focus", "m");
      if (!choice) return;
      const key = choice.toLowerCase();
      if (key === "m") {
        wm.minimizeWindow(win.id);
      } else if (key === "c") {
        wm.closeWindow(win.id);
      } else if (key === "f") {
        wm.focusWindow(win.id);
      }
    });

    container.appendChild(btn);
  });

  console.log("Taskbar updated");
}

function toggleFullscreen(): void {
  if (!document.fullscreenElement) {
    // Enter fullscreen
    document.documentElement.requestFullscreen().catch((err) => {
      console.error(`Error attempting to enable fullscreen: ${err.message}`);
    });
  } else {
    // Exit fullscreen
    if (document.exitFullscreen) {
      document.exitFullscreen();
    }
  }
}

function toggleCRTEffect(): void {
  const desktop = document.querySelector('.desktop') as HTMLElement;
  if (!desktop) return;
  
  const hasCRT = desktop.classList.contains('crt-mode');
  
  if (hasCRT) {
    desktop.classList.remove('crt-mode');
    // Remove CRT overlay if it exists
    const overlay = document.querySelector('.crt-overlay');
    if (overlay) overlay.remove();
  } else {
    desktop.classList.add('crt-mode');
    
    // Create CRT overlay for scanlines effect
    const overlay = document.createElement('div');
    overlay.className = 'crt-overlay';
    desktop.appendChild(overlay);
  }
}
