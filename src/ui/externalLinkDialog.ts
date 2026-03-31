export function showExternalLinkDialog(serviceName: string, url: string): void {
  if (document.querySelector(".xp-link-overlay")) return;

  const overlay = document.createElement("div");
  overlay.className = "xp-link-overlay";

  const dialog = document.createElement("div");
  dialog.className = "xp-link-dialog";
  dialog.setAttribute("role", "dialog");
  dialog.setAttribute("aria-modal", "true");
  dialog.setAttribute("aria-label", `Open ${serviceName} link`);

  const titleBar = document.createElement("div");
  titleBar.className = "xp-link-titlebar";

  const titleLeft = document.createElement("div");
  titleLeft.className = "xp-link-title-left";

  const titleIcon = document.createElement("img");
  titleIcon.src = "/assets/icons/linkedin.webp";
  titleIcon.alt = "";
  titleIcon.className = "xp-link-title-icon";

  const titleText = document.createElement("span");
  titleText.textContent = "Open Link";

  titleLeft.append(titleIcon, titleText);

  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "xp-link-close";
  closeBtn.textContent = "×";

  titleBar.append(titleLeft, closeBtn);

  const body = document.createElement("div");
  body.className = "xp-link-body";

  const bigIcon = document.createElement("img");
  bigIcon.src = serviceName.toLowerCase().includes("github")
    ? "/assets/icons/github.webp"
    : "/assets/icons/linkedin.webp";
  bigIcon.alt = serviceName;
  bigIcon.className = "xp-link-main-icon";

  const heading = document.createElement("div");
  heading.className = "xp-link-heading";
  heading.textContent = "Open Link";

  const message = document.createElement("div");
  message.className = "xp-link-message";
  message.textContent = `Are you sure you want to open "${serviceName}"?`;

  const actions = document.createElement("div");
  actions.className = "xp-link-actions";

  const cancelBtn = document.createElement("button");
  cancelBtn.type = "button";
  cancelBtn.className = "xp-link-btn xp-link-btn--secondary";
  cancelBtn.textContent = "Cancel";

  const visitBtn = document.createElement("button");
  visitBtn.type = "button";
  visitBtn.className = "xp-link-btn xp-link-btn--primary";
  visitBtn.textContent = `Visit ${serviceName}`;

  actions.append(cancelBtn, visitBtn);

  body.append(bigIcon, heading, message, actions);

  dialog.append(titleBar, body);
  overlay.appendChild(dialog);
  document.body.appendChild(overlay);

  const remove = () => {
    overlay.classList.add("xp-link-overlay--closing");
    overlay.addEventListener(
      "transitionend",
      () => overlay.remove(),
      { once: true },
    );
    document.removeEventListener("keydown", onKey);
    overlay.removeEventListener("click", onClickOutside);
  };

  const onKey = (ev: KeyboardEvent) => {
    if (ev.key === "Escape") {
      ev.preventDefault();
      remove();
    }
  };

  const onClickOutside = (ev: MouseEvent) => {
    if (!dialog.contains(ev.target as Node)) {
      remove();
    }
  };

  cancelBtn.addEventListener("click", remove);
  closeBtn.addEventListener("click", remove);

  visitBtn.addEventListener("click", () => {
    window.open(url, "_blank", "noopener,noreferrer");
    remove();
  });

  document.addEventListener("keydown", onKey);
  overlay.addEventListener("click", onClickOutside);

  visitBtn.focus();
}
