interface ManagedWindow {
  id: string;
  el: HTMLElement;
  zIndex: number;
  minimized: boolean;
  maximized?: boolean;
  prevBounds?: { left: number; top: number; width: number; height: number };
  // ...existing fields
}

const managedWindows: ManagedWindow[] = []; 

function findWindowById(id: string): ManagedWindow | undefined {
  return managedWindows.find((w) => w.id === id);
}

function bringToFront(_win: ManagedWindow): void {
  // placeholder: z-index management is handled elsewhere
}

function clampToViewport(bounds: {
  left: number;
  top: number;
  width: number;
  height: number;
}): { left: number; top: number; width: number; height: number } {
  const vw = Math.max(
    document.documentElement.clientWidth,
    window.innerWidth || 0,
  );
  const vh = Math.max(
    document.documentElement.clientHeight,
    window.innerHeight || 0,
  );

  const width = Math.min(bounds.width, vw - 16);
  const height = Math.min(bounds.height, vh - 16);

  const left = Math.min(
    Math.max(bounds.left, 0),
    Math.max(vw - width, 0),
  );
  const top = Math.min(
    Math.max(bounds.top, 0),
    Math.max(vh - height, 0),
  );

  return { left, top, width, height };
}

function maximizeWindow(id: string): void {
  const win = findWindowById(id);
  if (!win || win.maximized) return;

  const rect = win.el.getBoundingClientRect();
  win.prevBounds = clampToViewport({
    left: rect.left,
    top: rect.top,
    width: rect.width,
    height: rect.height,
  });

  console.debug("wm.maximizeWindow", { id, prevBounds: win.prevBounds });

  win.el.classList.add("maximized");
  win.el.style.left = "";
  win.el.style.top = "";
  win.el.style.width = "";
  win.el.style.height = "";

  win.maximized = true;
  bringToFront(win);
  updateMaximizeButtonState(id);
}

function restoreWindow(id: string): void {
  const win = findWindowById(id);
  if (!win || !win.maximized || !win.prevBounds) return;

  const { left, top, width, height } = clampToViewport(win.prevBounds);

  console.debug("wm.restoreWindow", { id, prevBounds: win.prevBounds });

  win.el.classList.remove("maximized");
  win.el.style.left = `${left}px`;
  win.el.style.top = `${top}px`;
  win.el.style.width = `${width}px`;
  win.el.style.height = `${height}px`;

  win.maximized = false;
  win.prevBounds = undefined;
  bringToFront(win);
  updateMaximizeButtonState(id);
}

function updateMaximizeButtonState(id: string): void {
  const win = findWindowById(id);
  if (!win) return;
  const btn = win.el.querySelector<HTMLButtonElement>(".maximize-btn");
  if (!btn) return;
  if (win.maximized) {
    btn.textContent = "🗗"; 
    btn.title = "Restore";
    btn.setAttribute("aria-label", "Restore window");
  } else {
    btn.textContent = "▢"; 
    btn.title = "Maximize";
    btn.setAttribute("aria-label", "Maximize window");
  }
}

// Expose on the public manager instance
export function createWindowManager(_root: HTMLElement) {
  // ...existing code building wm
  const wm = {
    // existing API methods...
    maximizeWindow,
    restoreWindow,
  };
  return wm;
}

// keep maximized windows consistent on resize
window.addEventListener("resize", () => {
  managedWindows.forEach((w) => {
    if (w.maximized) {
      w.el.classList.add("maximized");
    }
  });
});

export async function mountPdfViewer(
  container: HTMLElement,
  pdfPath = "/resume.pdf",
): Promise<void> {
  // Clear previous content
  container.innerHTML = "";
  container.classList.add("pdf-resume-container");

  // controls row at the top
  const controls = document.createElement("div");
  controls.className = "pdf-controls";

  const zoomOutBtn = document.createElement("button");
  zoomOutBtn.type = "button";
  zoomOutBtn.textContent = "-";

  const zoomInBtn = document.createElement("button");
  zoomInBtn.type = "button";
  zoomInBtn.textContent = "+";

  const zoomPct = document.createElement("span");
  zoomPct.className = "pdf-zoom-pct";
  zoomPct.textContent = "100%";

  const printBtn = document.createElement("button");
  printBtn.type = "button";
  printBtn.textContent = "Print";

  const downloadLink = document.createElement("a");
  downloadLink.href = pdfPath;
  downloadLink.textContent = "Download";
  downloadLink.target = "_blank";
  downloadLink.rel = "noopener noreferrer";

  controls.appendChild(zoomOutBtn);
  controls.appendChild(zoomInBtn);
  controls.appendChild(zoomPct);
  controls.appendChild(printBtn);
  controls.appendChild(downloadLink);

  // content wrapper (scrollable)
  const viewerWrap = document.createElement("div");
  viewerWrap.className = "pdf-viewer-wrap";

  const canvas = document.createElement("canvas");
  canvas.className = "pdf-canvas";

  viewerWrap.appendChild(canvas);

  container.appendChild(controls);
  container.appendChild(viewerWrap);

  const rawCtx = canvas.getContext("2d");
  if (!rawCtx) {
    throw new Error("Canvas 2D context not available");
  }
  const ctx = rawCtx as CanvasRenderingContext2D;

  try {
    const pdfjsLib = (await import("pdfjs-dist/legacy/build/pdf")) as typeof import("pdfjs-dist/legacy/build/pdf");

    (pdfjsLib as any).GlobalWorkerOptions.workerSrc =
      "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/5.4.394/pdf.worker.min.js";

    const loadingTask = (pdfjsLib as any).getDocument(pdfPath);
    const pdf = await loadingTask.promise;

    const pageNum = 1;
    const page = await pdf.getPage(pageNum);

    const DPR = window.devicePixelRatio || 1;

    let baseScale = 1.0;

    async function renderPage() {
      const unscaled = page.getViewport({ scale: 1 });
      const availableWidth = Math.max(100, viewerWrap.clientWidth);
      const fitScale = (availableWidth / unscaled.width) * baseScale;
      const renderScale = fitScale * DPR;
      const viewport = page.getViewport({ scale: renderScale });

      canvas.width = Math.round(viewport.width);
      canvas.height = Math.round(viewport.height);

      canvas.style.width = Math.round(viewport.width / DPR) + "px";
      canvas.style.height = Math.round(viewport.height / DPR) + "px";

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(DPR, DPR);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      await page.render({
        canvasContext: ctx,
        viewport,
      }).promise;

      zoomPct.textContent = Math.round(fitScale * 100) + "%";
    }

    await renderPage();

    zoomInBtn.addEventListener("click", () => {
      baseScale = Math.min(baseScale + 0.25, 3.0);
      void renderPage();
    });
    zoomOutBtn.addEventListener("click", () => {
      baseScale = Math.max(baseScale - 0.25, 0.5);
      void renderPage();
    });

    printBtn.addEventListener("click", () => {
      window.open(pdfPath, "_blank");
    });

    const ResizeObs = (window as any).ResizeObserver || window.ResizeObserver;
    if (ResizeObs) {
      const ro = new ResizeObs(() => {
        void renderPage();
      });
      try {
        ro.observe(viewerWrap);
      } catch {
        window.addEventListener("resize", () => void renderPage());
      }
    } else {
      window.addEventListener("resize", () => void renderPage());
    }
  } catch (err) {
    console.error("Failed to load PDF viewer", err);
    container.innerHTML = "";
    const message = document.createElement("p");
    message.textContent =
      "Unable to display the PDF preview right now. You can still download the resume below.";
    const link = document.createElement("a");
    link.href = pdfPath;
    link.textContent = "Download resume.pdf";
    link.target = "_blank";
    container.appendChild(message);
    container.appendChild(link);
  }
}

// Helper for opening the resume window from desktop
export function computeDefaultSize(
  desiredWidth = 900,
  desiredHeight = 700,
): { width: number; height: number } {
  const vw = Math.max(
    document.documentElement.clientWidth,
    window.innerWidth || 0,
  );
  const vh = Math.max(
    document.documentElement.clientHeight,
    window.innerHeight || 0,
  );

  const maxWidth = Math.floor(vw * 0.92);
  const maxHeight = Math.floor(vh * 0.78);

  return {
    width: Math.min(desiredWidth, maxWidth),
    height: Math.min(desiredHeight, maxHeight),
  };
}
