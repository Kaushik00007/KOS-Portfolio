import "../styles/xp.css";

export function showWelcomeNotification(): void {
  // Prevent multiple notifications
  const existing = document.querySelector(".xp-notification");
  if (existing) {
    return;
  }

  const notification = document.createElement("div");
  notification.className = "xp-notification";
  notification.setAttribute("role", "dialog");
  notification.setAttribute("aria-labelledby", "notification-title");
  notification.setAttribute("aria-describedby", "notification-desc");

  // Header
  const header = document.createElement("div");
  header.className = "xp-notification__header";

  const icon = document.createElement("img");
  icon.src = "/assets/icons/K-logo.webp";
  icon.alt = "";
  icon.className = "xp-notification__icon";
  icon.width = 16;
  icon.height = 16;

  const title = document.createElement("div");
  title.id = "notification-title";
  title.className = "xp-notification__title";
  title.textContent = "Welcome to Kaushik XP";

  const closeBtn = document.createElement("button");
  closeBtn.className = "xp-notification__close";
  closeBtn.setAttribute("aria-label", "Close");
  closeBtn.textContent = "×";
  closeBtn.addEventListener("click", () => {
    notification.classList.add("xp-notification--closing");
    setTimeout(() => {
      if (notification.parentElement) {
        notification.parentElement.removeChild(notification);
      }
    }, 300);
  });

  header.appendChild(icon);
  header.appendChild(title);
  header.appendChild(closeBtn);

  // Body
  const body = document.createElement("div");
  body.className = "xp-notification__body";
  body.id = "notification-desc";

  const description = document.createElement("p");
  description.textContent =
    "A faithful XP-inspired interface, custom-built to showcase my work and attention to detail.";
  body.appendChild(description);

  const linksRow = document.createElement("div");
  linksRow.className = "xp-notification__links";

  const aboutLink = document.createElement("a");
  aboutLink.href = "#";
  aboutLink.textContent = "About Me";
  aboutLink.addEventListener("click", (e) => {
    e.preventDefault();
    window.dispatchEvent(
      new CustomEvent("xp-open-app", { detail: { id: "about" } })
    );
    closeBtn.click();
  });

  const separator = document.createElement("span");
  separator.textContent = " | ";

  const projectsLink = document.createElement("a");
  projectsLink.href = "#";
  projectsLink.textContent = "My Projects";
  projectsLink.addEventListener("click", (e) => {
    e.preventDefault();
    window.dispatchEvent(
      new CustomEvent("xp-open-app", { detail: { id: "projects" } })
    );
    closeBtn.click();
  });

  linksRow.appendChild(document.createTextNode("Get Started: "));
  linksRow.appendChild(aboutLink);
  linksRow.appendChild(separator);
  linksRow.appendChild(projectsLink);

  body.appendChild(linksRow);

  // Assemble
  notification.appendChild(header);
  notification.appendChild(body);

  document.body.appendChild(notification);

  // Animate in
  requestAnimationFrame(() => {
    notification.classList.add("xp-notification--visible");
  });

  // Auto-close after 10 seconds
  setTimeout(() => {
    if (notification.parentElement) {
      closeBtn.click();
    }
  }, 10000);
}
