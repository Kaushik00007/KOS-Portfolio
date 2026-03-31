
export function showPowerOverlay(): void {

  if (document.querySelector(".xp-power-overlay")) return;

  const overlay = document.createElement("div");
  overlay.className = "xp-power-overlay";

  const dialog = document.createElement("div");
  dialog.className = "xp-power-dialog";
  dialog.setAttribute("role", "dialog");
  dialog.setAttribute("aria-modal", "true");
  dialog.setAttribute("aria-label", "Turn off Kaushik XP");

  const titleBar = document.createElement("div");
  titleBar.className = "xp-power-titlebar";

  const titleText = document.createElement("div");
  titleText.className = "xp-power-title";
  titleText.textContent = "Turn off Kaushik XP";

  const flag = document.createElement("img");
  flag.src = "/assets/icons/K-logo.webp"; 
  flag.alt = "";
  flag.className = "xp-power-flag";

  titleBar.append(titleText, flag);

  const body = document.createElement("div");
  body.className = "xp-power-body";

  const options = document.createElement("div");
  options.className = "xp-power-options";

  const createOption = (
    _kind: "restart" | "shutdown",
    label: string,
    icon: string,
    action: () => void,
  ) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "xp-power-option";

    const img = document.createElement("img");
    img.src = `/assets/icons/${icon}.webp`;
    img.alt = "";
    img.className = "xp-power-icon";

    const text = document.createElement("div");
    text.className = "xp-power-label";
    text.textContent = label;

    btn.append(img, text);
    btn.addEventListener("click", () => {
      action();
      removeOverlay();
    });

    return btn;
  };

  const restartBtn = createOption("restart", "Restart", "restart", () => {
    window.location.reload();
  });

  const shutdownBtn = createOption("shutdown", "Shut Down", "shutdown", () => {
    document.body.style.transition = "background-color 400ms ease-out";
    document.body.style.backgroundColor = "#000000";
  });

  options.append(restartBtn, shutdownBtn);

  const footer = document.createElement("div");
  footer.className = "xp-power-footer";

  const cancelBtn = document.createElement("button");
  cancelBtn.type = "button";
  cancelBtn.className = "xp-power-cancel";
  cancelBtn.textContent = "Cancel";
  cancelBtn.addEventListener("click", () => removeOverlay());

  footer.appendChild(cancelBtn);

  body.appendChild(options);
  dialog.append(titleBar, body, footer);
  overlay.appendChild(dialog);
  document.body.appendChild(overlay);

  const removeOverlay = () => {
    overlay.classList.add("xp-power-overlay--closing");
    overlay.addEventListener(
      "transitionend",
      () => {
        overlay.remove();
      },
      { once: true },
    );
    document.removeEventListener("keydown", onKey);
    overlay.removeEventListener("click", onClickOutside);
  };

  const onKey = (ev: KeyboardEvent) => {
    if (ev.key === "Escape") {
      ev.preventDefault();
      removeOverlay();
    }
  };
  const onClickOutside = (ev: MouseEvent) => {
    if (!dialog.contains(ev.target as Node)) {
      removeOverlay();
    }
  };

  document.addEventListener("keydown", onKey);
  overlay.addEventListener("click", onClickOutside);

  cancelBtn.focus();
}