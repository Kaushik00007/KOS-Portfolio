// Window manager for XP Dev Portfolio desktop.
// Responsible for creating, tracking, and persisting basic windows.

export type MountFn = (container: HTMLElement) => void | Promise<void>;

export interface WindowState {
  id: string;
  title: string;
  zIndex: number;
  minimized: boolean;
  position: { x: number; y: number };
  size: { width: number; height: number };
  content: HTMLElement | MountFn; // Either a prebuilt node or a mount function
}

interface InternalWindowRecord extends WindowState {
  rootElement: HTMLDivElement;
  titlebar: HTMLDivElement;
  contentHost: HTMLDivElement;
}

export interface WindowConfig {
  id: string;
  title: string;
  content: HTMLElement | MountFn;
  width?: number;
  height?: number;
  x?: number;
  y?: number;
  icon?: string;
}

interface StoredWindowLayout {
  position: { x: number; y: number };
  size: { width: number; height: number };
}

interface WindowManagerApi {
  openWindow: (config: WindowConfig) => Promise<void>;
  closeWindow: (id: string) => void;
  minimizeWindow: (id: string) => void;
  focusWindow: (id: string) => void;
  restoreWindow: (id: string) => void;
  getWindows: () => WindowState[];
}

const STORAGE_KEY_PREFIX = "xp-dev-window-";
const INITIAL_Z_INDEX = 10;

function isMountFn(x: unknown): x is MountFn {
  return typeof x === "function";
}

// Safely access localStorage without breaking in non-browser environments.
function getStorage(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function loadStoredLayout(id: string): StoredWindowLayout | null {
  const storage = getStorage();
  if (!storage) return null;

  const raw = storage.getItem(STORAGE_KEY_PREFIX + id);
  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw) as StoredWindowLayout;
    if (
      typeof parsed.position?.x === "number" &&
      typeof parsed.position?.y === "number" &&
      typeof parsed.size?.width === "number" &&
      typeof parsed.size?.height === "number"
    ) {
      return parsed;
    }
  } catch {
    // Ignore malformed data.
  }

  return null;
}

function saveStoredLayout(id: string, layout: StoredWindowLayout): void {
  const storage = getStorage();
  if (!storage) return;

  try {
    storage.setItem(STORAGE_KEY_PREFIX + id, JSON.stringify(layout));
  } catch {
    // Ignore quota / serialization errors.
  }
}

// Public factory for the window manager.
export function createWindowManager(root: HTMLElement): WindowManagerApi {
  const windows = new Map<string, InternalWindowRecord>();
  let nextZIndex = INITIAL_Z_INDEX;

  const createWindowElement = (config: WindowConfig): InternalWindowRecord => {
    const existingLayout = loadStoredLayout(config.id);

    // Use stored layout if valid, otherwise use config defaults
    const width = (existingLayout?.size.width && existingLayout.size.width > 200) 
      ? existingLayout.size.width 
      : (config.width ?? 860);
    const height = (existingLayout?.size.height && existingLayout.size.height > 150) 
      ? existingLayout.size.height 
      : (config.height ?? 480);

    const positionX = (existingLayout?.position.x !== undefined) 
      ? existingLayout.position.x 
      : (config.x ?? 220);
    const positionY = (existingLayout?.position.y !== undefined) 
      ? existingLayout.position.y 
      : (config.y ?? 80);

    const wrapper = document.createElement("div");
    wrapper.className = "win-window active";
    wrapper.dataset.id = config.id;

    const zIndex = nextZIndex++;
    applyWindowRect(wrapper, {
      x: positionX,
      y: positionY,
      width,
      height,
      zIndex,
    });

    const titlebar = document.createElement("div");
    titlebar.className = "titlebar";

    // Title area with icon
    const titleArea = document.createElement("div");
    titleArea.className = "titlebar-left";

    if (config.icon) {
      const iconImg = document.createElement("img");
      iconImg.src = `/assets/icons/${config.icon}`;
      iconImg.alt = "";
      iconImg.className = "titlebar-icon";
      iconImg.width = 16;
      iconImg.height = 16;
      titleArea.appendChild(iconImg);
    }

    const titleSpan = document.createElement("span");
    titleSpan.className = "title";
    titleSpan.textContent = config.title;
    titleArea.appendChild(titleSpan);

    const controls = document.createElement("div");
    controls.className = "controls";

    const minButton = document.createElement("button");
    minButton.type = "button";
    minButton.className = "min-btn";
    minButton.setAttribute("aria-label", "Minimize");
    const minIcon = document.createElement("img");
    minIcon.src = "/assets/icons/minimize.svg";
    minIcon.className = "btn-icon";
    minIcon.alt = "";
    minButton.appendChild(minIcon);

    const maxButton = document.createElement("button");
    maxButton.type = "button";
    maxButton.className = "max-btn";
    maxButton.setAttribute("aria-label", "Maximize");
    const maxIcon = document.createElement("img");
    maxIcon.src = "/assets/icons/maximize.svg";
    maxIcon.className = "btn-icon";
    maxIcon.alt = "";
    maxButton.appendChild(maxIcon);

    const closeButton = document.createElement("button");
    closeButton.type = "button";
    closeButton.className = "close-btn";
    closeButton.setAttribute("aria-label", "Close");
    const closeIcon = document.createElement("img");
    closeIcon.src = "/assets/icons/close.svg";
    closeIcon.className = "btn-icon";
    closeIcon.alt = "";
    closeButton.appendChild(closeIcon);

    controls.appendChild(minButton);
    controls.appendChild(maxButton);
    controls.appendChild(closeButton);

    titlebar.appendChild(titleArea);
    titlebar.appendChild(controls);

    const contentArea = document.createElement("div");
    contentArea.className = "content-area";

    // Mount content: either an HTMLElement or a mount function.
    const cfgContent = config.content;
    if (cfgContent instanceof HTMLElement) {
      contentArea.appendChild(cfgContent);
    } else if (isMountFn(cfgContent)) {
      const mountRoot = document.createElement("div");
      mountRoot.className = "app-mount-root";
      contentArea.appendChild(mountRoot);

      try {
        const res = cfgContent(mountRoot);
        if (res instanceof Promise) {
          // Fire-and-forget: we don't await here to keep window creation synchronous.
          void res.catch((err) => {
            console.error("mount failed", err);
            mountRoot.innerHTML = "<p>Failed to load app</p>";
          });
        }
      } catch (err) {
        console.error("mount failed", err);
        mountRoot.innerHTML = "<p>Failed to load app</p>";
      }
    }

    wrapper.appendChild(titlebar);
    wrapper.appendChild(contentArea);

    const record: InternalWindowRecord = {
      id: config.id,
      title: config.title,
      zIndex,
      minimized: false,
      position: { x: positionX, y: positionY },
      size: { width, height },
      content: config.content,
      rootElement: wrapper,
      titlebar,
      contentHost: contentArea,
    };

    // Wire interactions
    wrapper.addEventListener("pointerdown", () => {
      focusInternalWindow(record.id);
    });

    let isMaximized = false;
    let prevRect: { x: number; y: number; width: number; height: number } | null = null;

    minButton.addEventListener("click", (event: MouseEvent) => {
      event.stopPropagation();
      minimizeWindow(config.id);
    });

    maxButton.addEventListener("click", (event: MouseEvent) => {
      event.stopPropagation();

      const viewportWidth = root.clientWidth;
      const viewportHeight = root.clientHeight;

      if (!isMaximized) {
        // Save current position before maximizing
        prevRect = {
          x: record.position.x,
          y: record.position.y,
          width: record.size.width,
          height: record.size.height,
        };

        record.position.x = 0;
        record.position.y = 0;
        record.size.width = viewportWidth;
        record.size.height = viewportHeight;

        applyWindowRect(record.rootElement, {
          x: record.position.x,
          y: record.position.y,
          width: record.size.width,
          height: record.size.height,
          zIndex: record.zIndex,
        });

        isMaximized = true;
        wrapper.classList.add('maximized');
        maxIcon.src = "/assets/icons/maximize2.svg";
        maxButton.setAttribute("aria-label", "Restore");
      } else {
        // Restore to previous position
        if (prevRect) {
          record.position.x = prevRect.x;
          record.position.y = prevRect.y;
          record.size.width = prevRect.width;
          record.size.height = prevRect.height;
        }

        applyWindowRect(record.rootElement, {
          x: record.position.x,
          y: record.position.y,
          width: record.size.width,
          height: record.size.height,
          zIndex: record.zIndex,
        });

        isMaximized = false;
        wrapper.classList.remove('maximized');
        maxIcon.src = "/assets/icons/maximize.svg";
        maxButton.setAttribute("aria-label", "Maximize");
        persistWindowLayout(record);
      }
    });

    closeButton.addEventListener("click", (event: MouseEvent) => {
      event.stopPropagation();
      closeWindow(config.id);
    });

    setupDragging(record);

    return record;
  };

  const focusInternalWindow = (id: string): void => {
    const record = windows.get(id);
    if (!record) return;

    // Remove active class from all windows
    windows.forEach((w) => {
      w.rootElement.classList.remove('active');
      w.rootElement.classList.add('inactive');
    });

    // Add active class to focused window
    record.rootElement.classList.remove('inactive');
    record.rootElement.classList.add('active');
    
    record.zIndex = nextZIndex++;
    record.rootElement.style.zIndex = String(record.zIndex);
  };

  /**
   * Opens a window.
   *
   * - If a window with the same id already exists, it is focused (and restored if minimized).
   * - Content can be:
   *    - a prebuilt HTMLElement
   *    - a mount function: (container: HTMLElement) => void | Promise<void>
   *      which receives a fresh .app-mount-root to render into.
   */
  const openWindow = async (config: WindowConfig): Promise<void> => {
    const existing = windows.get(config.id);
    if (existing) {
      // If already exists, just restore + focus it.
      if (existing.minimized) {
        restoreWindow(config.id);
      }
      focusInternalWindow(config.id);
      return;
    }

    const record = createWindowElement(config);
    windows.set(config.id, record);
    root.appendChild(record.rootElement);

    persistWindowLayout(record);
  };

  const closeWindow = (id: string): void => {
    const record = windows.get(id);
    if (!record) return;

    record.rootElement.remove();
    windows.delete(id);
  };

  const minimizeWindow = (id: string): void => {
    const record = windows.get(id);
    if (!record || record.minimized) return;

    record.minimized = true;
    record.rootElement.style.display = "none";
    record.rootElement.classList.remove('active');
    record.rootElement.classList.add('inactive');
  };

  const restoreWindow = (id: string): void => {
    const record = windows.get(id);
    if (!record) return;

    record.minimized = false;
    record.rootElement.style.display = "";
    focusInternalWindow(id);
  };

  const getWindows = (): WindowState[] => {
    const list: WindowState[] = [];
    windows.forEach((record) => {
      list.push({
        id: record.id,
        title: record.title,
        zIndex: record.zIndex,
        minimized: record.minimized,
        position: { ...record.position },
        size: { ...record.size },
        content: record.content,
      });
    });
    return list;
  };

  const persistWindowLayout = (record: InternalWindowRecord): void => {
    saveStoredLayout(record.id, {
      position: { ...record.position },
      size: { ...record.size },
    });
  };

  const setupDragging = (record: InternalWindowRecord): void => {
    let isDragging = false;
    let dragOffsetX = 0;
    let dragOffsetY = 0;

    const handlePointerMove = (event: PointerEvent): void => {
      if (!isDragging) return;

      const newX = event.clientX - dragOffsetX;
      const newY = event.clientY - dragOffsetY;

      record.position.x = newX;
      record.position.y = newY;

      applyWindowRect(record.rootElement, {
        x: record.position.x,
        y: record.position.y,
        width: record.size.width,
        height: record.size.height,
        zIndex: record.zIndex,
      });

      persistWindowLayout(record);
    };

    const handlePointerUp = (): void => {
      if (!isDragging) return;
      isDragging = false;
      window.removeEventListener("pointermove", handlePointerMove as EventListener);
      window.removeEventListener("pointerup", handlePointerUp as EventListener);
    };

    const handlePointerDown = (event: PointerEvent): void => {
      // Only left button
      if (event.button !== 0) return;
      
      // Don't allow dragging if maximized
      if (record.rootElement.classList.contains('maximized')) return;

      isDragging = true;
      focusInternalWindow(record.id);

      const rect = record.rootElement.getBoundingClientRect();
      dragOffsetX = event.clientX - rect.left;
      dragOffsetY = event.clientY - rect.top;

      window.addEventListener("pointermove", handlePointerMove as EventListener);
      window.addEventListener("pointerup", handlePointerUp as EventListener);
    };

    record.titlebar.addEventListener("pointerdown", handlePointerDown as EventListener);
  };

  const applyWindowRect = (element: HTMLDivElement, config: {
    x: number;
    y: number;
    width: number;
    height: number;
    zIndex: number;
  }): void => {
    element.style.position = "absolute";
    element.style.left = `${config.x}px`;
    element.style.top = `${config.y}px`;
    element.style.width = `${config.width}px`;
    element.style.height = `${config.height}px`;
    element.style.zIndex = String(config.zIndex);
  };

  // Return the public API, closing over internal helpers.
  const api: WindowManagerApi = {
    openWindow,
    closeWindow,
    minimizeWindow,
    focusWindow: (id: string) => focusInternalWindow(id),
    restoreWindow,
    getWindows,
  };

  return api;
}
