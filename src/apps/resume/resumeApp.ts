
import { mountPdfViewer } from "./pdfViewer";
import {
  fetchGitHubMetrics,
  type GitHubMetrics,
  type GitHubMetricsResult,
} from "./useGitHubMetrics";

export function createResumeApp(): HTMLElement {
  const root = document.createElement("div");
  root.className = "resume-app";

  const header = document.createElement("header");
  header.className = "resume-header";

  const title = document.createElement("h2");
  title.textContent = "Resume";

  header.appendChild(title);

  const metricsPanel = document.createElement("div");
  metricsPanel.className = "metrics";
  metricsPanel.textContent = "Loading GitHub activity...";

  const viewerContainer = document.createElement("div");
  viewerContainer.className = "resume-viewer";

  const controls = document.createElement("div");
  controls.className = "resume-controls";

  const viewButton = document.createElement("button");
  viewButton.type = "button";
  viewButton.textContent = "View Resume";

  const exportButton = document.createElement("button");
  exportButton.type = "button";
  exportButton.textContent = "Export resume w/ metrics (TODO)";

  exportButton.addEventListener("click", () => {
    // TODO: Implement server-side or client-side PDF export with metrics baked in.
    console.log("Export resume with metrics triggered (stub)");
  });

  controls.appendChild(viewButton);
  controls.appendChild(exportButton);

  root.appendChild(header);
  root.appendChild(metricsPanel);
  root.appendChild(controls);
  root.appendChild(viewerContainer);

  // Lazy-load PDF viewer when the user explicitly asks for it.
  viewButton.addEventListener("click", () => {
    viewButton.disabled = true;
    void mountPdfViewer(viewerContainer).finally(() => {
      viewButton.disabled = false;
    });
  });

  // Fetch metrics in the background.
  void loadMetricsIntoPanel(metricsPanel);

  return root;
}

async function loadMetricsIntoPanel(panel: HTMLElement): Promise<void> {
  panel.textContent = "Loading GitHub activity...";

  let result: GitHubMetricsResult;
  try {
    result = await fetchGitHubMetrics();
  } catch (error) {
    console.error("Unexpected metrics error", error);
    renderMetricsError(panel);
    return;
  }

  if (result.error || !result.metrics) {
    renderMetricsError(panel, result.error ?? undefined);
    return;
  }

  renderMetrics(panel, result.metrics);
}

function renderMetrics(panel: HTMLElement, metrics: GitHubMetrics): void {
  panel.innerHTML = "";

  const list = document.createElement("ul");

  const commitsItem = document.createElement("li");
  commitsItem.textContent = `Total commits (recent): ${metrics.totalCommits.toLocaleString()}`;

  const prItem = document.createElement("li");
  prItem.textContent = `Merged PRs: ${metrics.mergedPRs.toLocaleString()}`;

  const ciItem = document.createElement("li");
  const ciPercent = Math.round(metrics.ciPassing * 100);
  ciItem.textContent = `CI passing: ${ciPercent}%`;

  const langsItem = document.createElement("li");
  const langsLabel = document.createElement("span");
  langsLabel.textContent = "Top languages: ";

  const langsList = document.createElement("span");
  langsList.textContent = metrics.topLanguages
    .map((lang) => `${lang.name} (${lang.percent.toFixed(0)}%)`)
    .join(", ");

  langsItem.appendChild(langsLabel);
  langsItem.appendChild(langsList);

  list.appendChild(commitsItem);
  list.appendChild(prItem);
  list.appendChild(ciItem);
  list.appendChild(langsItem);

  panel.appendChild(list);
}

function renderMetricsError(panel: HTMLElement, message?: string): void {
  panel.innerHTML = "";

  const errorText = document.createElement("p");
  errorText.textContent =
    message ??
    "GitHub metrics are currently unavailable. The resume is still accessible below.";

  const link = document.createElement("a");
  link.href = "/resume.pdf"; 
  link.textContent = "Download Kaushik K - Resume";
  link.target = "_blank";

  panel.appendChild(errorText);
  panel.appendChild(link);
}
