import { computeDefaultSize as computeResumeSize } from "../apps/resume/pdfViewer";
import { mountCertificationsApp } from "../apps/certifications/certifications";
import { mountProjectsApp } from "../apps/projects/projectsApp";
import { mountEducationApp } from "../apps/education/education";
import { showExternalLinkDialog } from "./externalLinkDialog";

export type StartMenuWindowManager = {
  openWindow: (cfg: {
    id: string;
    title: string;
    content: HTMLElement | ((root: HTMLElement) => void | Promise<void>);
    width?: number;
    height?: number;
    x?: number;
    y?: number;
    icon?: string;
  }) => void;

  getWindows?: () => Array<{ id: string; zIndex?: number; minimized?: boolean }>;
  closeWindow?: (id: string) => void;
};

export interface StartMenuApi {
  root: HTMLElement;
  show(): void;
  hide(): void;
  toggle(): void;
}

export type StartMenuFactory = (wm: StartMenuWindowManager) => StartMenuApi;

/* --- Data types for the menu content --- */
export type AppItem = {
  id: string;
  label: string;
  icon?: string; 
  widthHint?: number;
  subtitle?: string;
};

export type ExternalLink = {
  id: string;
  label: string;
  icon?: string;
  url: string;
};

/* --- Example internal apps --- */
export const appItems: AppItem[] = [
  { id: "about", label: "About Me", icon: "about.webp" },
  { id: "experience", label: "Work Experience", icon: "experience.webp", subtitle: "Career journey" },
  { id: "projects", label: "My Projects", icon: "projects.webp", subtitle: "View my work" },
  { id: "education", label: "Education", icon: "education.webp", subtitle: "Academic background" },
  { id: "certifications", label: "Certifications", icon: "certifications.webp" },
  { id: "resume", label: "My Resume", icon: "resume.webp" },
  { id: "contact", label: "Contact Me", icon: "contact.webp", subtitle: "Send me a message" },
];

/* --- Example external links (socials) --- */
export const externalLinks: ExternalLink[] = [
  { id: "github", label: "GitHub", icon: "github.webp", url: "https://github.com/Kaushik00007" },
  { id: "linkedin", label: "LinkedIn", icon: "linkedin.webp", url: "https://www.linkedin.com/in/kaushik-k-dev" },
];

/* --- Demo recently used list (IDs of internal apps) --- */
export const recentAppIds: string[] = ["projects", "resume", "about"];

/* --- Helper to open an internal app by id using the provided wm --- */
export function openStartAppById(wm: StartMenuWindowManager, id: string): void {
  if (!wm || typeof wm.openWindow !== "function") {
    throw new Error("StartMenu: invalid window manager provided to openStartAppById");
  }

  switch (id) {
    case "about": {
      const { width, height } = computeDefaultSize(920, 640); 
      void wm.openWindow({
        id: "about",
        title: "About Me",
        icon: "about.webp",
        width,
        height,
        content: async (root: HTMLElement) => {
          const mod = await import("../apps/about/about");
          (mod as any).mountAboutApp(root);
        },
      });
      break;
    }

    case "projects": {
      wm.openWindow({
        id: "projects",
        title: "My Projects",
        icon: "projects.webp",
        width: 900,
        height: 650,
        content: async (root: HTMLElement) => {
          await mountProjectsApp(root);
        },
      });
      break;
    }

    case "contact": {
      void wm.openWindow({
        id: "contact",
        title: "Contact Me",
        icon: "contact.webp",
        content: async (root: HTMLElement): Promise<void> => {
          console.debug("openStartAppById: mounting contact (dynamic import)");
          try {
            const mod = await import("../apps/contact/contact");
            if (typeof (mod as any).mountContactApp === "function") {
              await (mod as any).mountContactApp(root);
              return;
            }
            if (typeof (mod as any).default === "function") {
              await (mod as any).default(root);
              return;
            }
            throw new Error("contact module does not export mountContactApp");
          } catch (err) {
            console.error("Failed to load contact app", err);
            root.innerHTML = "<div style='padding:8px;color:red'>Failed to load contact app. Please try again later.</div>";
          }
        },
        width: 760,
        height: 420,
      });
      break;
    }


    case "resume": {
      const { width, height } = computeResumeSize(900, 820);
      wm.openWindow({
        id: "resume",
        title: "My Resume",
        icon: "resume.webp",
        content: (root: HTMLElement) => {
          root.innerHTML = "";
          root.classList.add("resume-window-container");

          // Create XP-style resume window
          const container = document.createElement("div");
          container.className = "resume-app";

          // Menu bar
          const menubar = document.createElement("div");
          menubar.className = "resume-menubar";
          
          const menuItems = ["File", "View", "Help"];
          menuItems.forEach((item, index) => {
            const menuItem = document.createElement("div");
            menuItem.className = "menu-item";
            if (index === 2) {
              menuItem.style.color = "#999"; // Help is grayed out
            }
            menuItem.textContent = item;
            menubar.appendChild(menuItem);
          });

          // Toolbar
          const toolbar = document.createElement("div");
          toolbar.className = "resume-toolbar";

          const createToolBtn = (iconText: string, label: string) => {
            const btn = document.createElement("button");
            btn.className = "resume-tool-btn";
            btn.title = label;
            
            const icon = document.createElement("span");
            icon.className = "tool-icon";
            icon.textContent = iconText;
            
            const text = document.createElement("span");
            text.className = "tool-label";
            text.textContent = label;
            
            btn.appendChild(icon);
            btn.appendChild(text);
            return btn;
          };

          const zoomBtn = createToolBtn("🔍", "Zoom");
          const saveBtn = createToolBtn("💾", "Save");
          const printBtn = createToolBtn("🖨", "Print");
          const contactBtn = createToolBtn("✉️", "Contact Me");

          toolbar.appendChild(zoomBtn);
          toolbar.appendChild(saveBtn);
          toolbar.appendChild(printBtn);
          toolbar.appendChild(contactBtn);

          // PDF viewer area
          const viewerArea = document.createElement("div");
          viewerArea.className = "resume-viewer-area";

          const iframe = document.createElement("iframe");
          iframe.src = "https://drive.google.com/file/d/1GJud4tjQCpVs2q8cpIXSzkFAaMKB_KCA/preview";
          iframe.title = "Resume";
          iframe.className = "resume-iframe";

          viewerArea.appendChild(iframe);

          // Assemble
          container.appendChild(menubar);
          container.appendChild(toolbar);
          container.appendChild(viewerArea);
          root.appendChild(container);

          // Add functionality
          contactBtn.addEventListener("click", () => {
            openStartAppById(wm, "contact");
          });

          printBtn.addEventListener("click", () => {
            iframe.contentWindow?.print();
          });

          saveBtn.addEventListener("click", () => {
            window.open("https://drive.google.com/file/d/1GJud4tjQCpVs2q8cpIXSzkFAaMKB_KCA/view", "_blank");
          });
        },
        width,
        height,
      });
      break;
    }

    case "certifications": {
      wm.openWindow({
        id: "certifications",
        title: "Certifications",
        icon: "certifications.webp",
        width: 780,
        height: 520,
        content: (root: HTMLElement) => {
          mountCertificationsApp(root);
        },
      });
      break;
    }

    case "experience": {
      wm.openWindow({
        id: "experience",
        title: "Work Experience",
        icon: "experience.webp",
        width: 820,
        height: 600,
        content: async (root: HTMLElement) => {
          const mod = await import("../apps/experience/experience");
          (mod as any).mountExperienceApp(root);
        },
      });
      break;
    }

    case "education": {
      wm.openWindow({
        id: "education",
        title: "Education",
        icon: "education.webp",
        width: 860,
        height: 640,
        content: async (root: HTMLElement) => {
          await mountEducationApp(root);
        },
      });
      break;
    }

    case "cmd":
    case "terminal": {
      wm.openWindow({
        id: "cmd",
        title: "Command Prompt",
        icon: "cmd.webp",
        width: 560,
        height: 380,
        content: async (root: HTMLElement) => {
          // Import CSS
          const link = document.createElement("link");
          link.rel = "stylesheet";
          link.href = "/src/apps/cmd/terminal.css";
          document.head.appendChild(link);

          const mod = await import("../apps/cmd/terminalApp");
          (mod as any).mountTerminalApp(root);
        },
      });
      break;
    }

    default: {
      const container = document.createElement("div");
      container.textContent = `App ${id} is not implemented yet.`;
      wm.openWindow({ id: id, title: id, content: container, width: 480, height: 320 });
      break;
    }
  }
}

export function createStartMenu(wm: StartMenuWindowManager): StartMenuApi {
  if (!wm || typeof wm.openWindow !== "function") {
    throw new Error("createStartMenu: invalid StartMenuWindowManager provided");
  }

  const root = document.createElement("div");
  root.className = "start-menu";
  root.tabIndex = -1; 
  root.style.display = "none";

  const profile = document.createElement("div");
  profile.className = "start-menu__profile";
  const avatar = document.createElement("img");
  avatar.src = "/assets/icons/avatar.webp";
  avatar.alt = "Profile";
  avatar.className = "start-menu__avatar";
  avatar.style.width = "48px";
  avatar.style.height = "48px";
  avatar.style.borderRadius = "4px";
  const nameWrap = document.createElement("div");
  nameWrap.innerHTML = `<div style="font-weight:700;font-size:16px">Kaushik K</div>`;
  profile.appendChild(avatar);
  profile.appendChild(nameWrap);

  const columns = document.createElement("div");
  columns.className = "start-menu__columns";

  const left = document.createElement("div");
  left.className = "start-menu__left";
  appItems.forEach((app) => {
    const item = document.createElement("div");
    item.className = "start-menu__item";
    item.tabIndex = 0;
    item.setAttribute("role", "button");
    const img = document.createElement("img");
    img.src = `/assets/icons/${app.icon ?? `${app.id}.webp`}`;
    img.alt = app.label;
    img.className = "startmenu-icon";
    img.style.width = "32px";
    img.style.height = "32px";
    
    const textWrap = document.createElement("div");
    textWrap.className = "startmenu-text";
    
    const label = document.createElement("div");
    label.className = "startmenu-label";
    label.textContent = app.label;
    textWrap.appendChild(label);
    
    if (app.subtitle) {
      const subtitle = document.createElement("div");
      subtitle.className = "startmenu-subtitle";
      subtitle.textContent = app.subtitle;
      textWrap.appendChild(subtitle);
    }

    item.appendChild(img);
    item.appendChild(textWrap);

    item.addEventListener("click", () => {
      console.debug("startmenu: open app", app.id);
      openStartAppById(wm, app.id);
    });
    item.addEventListener("keydown", (ev: KeyboardEvent) => {
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        openStartAppById(wm, app.id);
      }
    });

    left.appendChild(item);
  });

  // Add All Programs section with expandable submenu
  const allProgramsWrapper = document.createElement("div");
  allProgramsWrapper.className = "start-menu__all-programs-wrapper";
  allProgramsWrapper.style.marginTop = "8px";
  allProgramsWrapper.style.borderTop = "1px solid #d0d4e4";
  allProgramsWrapper.style.paddingTop = "8px";

  const allProgramsToggle = document.createElement("div");
  allProgramsToggle.className = "start-menu__all-programs";
  allProgramsToggle.tabIndex = 0;
  allProgramsToggle.setAttribute("role", "button");
  allProgramsToggle.style.display = "flex";
  allProgramsToggle.style.alignItems = "center";
  allProgramsToggle.style.gap = "6px";
  allProgramsToggle.style.padding = "4px 6px";
  allProgramsToggle.style.cursor = "pointer";
  allProgramsToggle.innerHTML = `
    <span style="font-weight: 600; font-size: 12px;">All Programs</span>
    <img src="/assets/icons/arrow.webp" alt="expand" style="width: 12px; height: 12px; margin-left: auto; transform: rotate(0deg); transition: transform 0.2s;" class="all-programs-arrow">
  `;

  const allProgramsSubmenu = document.createElement("div");
  allProgramsSubmenu.className = "start-menu__all-programs-submenu";
  allProgramsSubmenu.style.display = "none";
  allProgramsSubmenu.style.paddingLeft = "12px";
  allProgramsSubmenu.style.marginTop = "4px";

  // Define Windows apps to add to All Programs
  const windowsApps = [
    { id: "paint", label: "Paint", icon: "paint.webp" },
    { id: "photos", label: "Photos", icon: "photos.webp" },
    { id: "mediaPlayer", label: "Windows Media Player", icon: "mediaPlayer.webp" },
    { id: "music", label: "Music Player", icon: "music.webp" },
  ];

  windowsApps.forEach((app) => {
    const item = document.createElement("div");
    item.className = "start-menu__item";
    item.tabIndex = 0;
    item.setAttribute("role", "button");
    item.style.fontSize = "12px";
    
    const img = document.createElement("img");
    img.src = `/assets/icons/${app.icon}`;
    img.alt = app.label;
    img.className = "startmenu-icon";
    img.style.width = "28px";
    img.style.height = "28px";
    
    const label = document.createElement("div");
    label.className = "startmenu-label";
    label.textContent = app.label;

    item.appendChild(img);
    item.appendChild(label);

    item.addEventListener("click", () => {
      console.debug("startmenu: open app", app.id);
      // Open window with placeholder content
      const container = document.createElement("div");
      container.style.padding = "20px";
      container.style.textAlign = "center";
      container.innerHTML = `
        <img src="/assets/icons/${app.icon}" alt="${app.label}" style="width: 64px; height: 64px; margin-bottom: 12px;">
        <h3>${app.label}</h3>
        <p>This is a demo window.</p>
      `;
      wm.openWindow({ 
        id: app.id, 
        title: app.label, 
        content: container, 
        width: 480, 
        height: 360 
      });
    });
    
    item.addEventListener("keydown", (ev: KeyboardEvent) => {
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        item.click();
      }
    });

    allProgramsSubmenu.appendChild(item);
  });

  // Toggle submenu on click
  let isExpanded = false;
  const toggleSubmenu = () => {
    isExpanded = !isExpanded;
    allProgramsSubmenu.style.display = isExpanded ? "block" : "none";
    const arrow = allProgramsToggle.querySelector(".all-programs-arrow") as HTMLElement;
    if (arrow) {
      arrow.style.transform = isExpanded ? "rotate(90deg)" : "rotate(0deg)";
    }
  };

  allProgramsToggle.addEventListener("click", toggleSubmenu);
  allProgramsToggle.addEventListener("keydown", (ev: KeyboardEvent) => {
    if (ev.key === "Enter" || ev.key === " ") {
      ev.preventDefault();
      toggleSubmenu();
    }
  });

  allProgramsWrapper.appendChild(allProgramsToggle);
  allProgramsWrapper.appendChild(allProgramsSubmenu);
  left.appendChild(allProgramsWrapper);

  const right = document.createElement("div");
  right.className = "start-menu__right";

  const socialGroup = document.createElement("div");
  socialGroup.style.marginBottom = "10px";
  externalLinks.forEach((link) => {
    const item = document.createElement("div");
    item.className = "start-menu__item";
    item.tabIndex = 0;
    item.setAttribute("role", "link");
    const img = document.createElement("img");
    img.src = `/assets/icons/${link.icon ?? `${link.id}.webp`}`;
    img.alt = link.label;
    img.className = "startmenu-icon";
    img.style.width = "32px";
    img.style.height = "32px";
    const label = document.createElement("div");
    label.className = "startmenu-label";
    label.textContent = link.label;

    item.appendChild(img);
    item.appendChild(label);

    const openWithConfirm = () => {
      showExternalLinkDialog(link.label, link.url);
    };

    item.addEventListener("click", openWithConfirm);
    item.addEventListener("keydown", (ev: KeyboardEvent) => {
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        openWithConfirm();
      }
    });

    socialGroup.appendChild(item);
  });
  right.appendChild(socialGroup);

  const recentWrap = document.createElement("div");
  const recentTitle = document.createElement("div");
  recentTitle.style.fontWeight = "600";
  recentTitle.style.marginBottom = "6px";
  recentTitle.style.fontSize = "11px";
  recentTitle.style.color = "#000";
  recentTitle.style.display = "flex";
  recentTitle.style.alignItems = "center";
  recentTitle.style.justifyContent = "space-between";
  recentTitle.innerHTML = `Recently Used <span style="font-size: 10px;">▶</span>`;
  recentWrap.appendChild(recentTitle);

  // Add specific apps to Recently Used section
  const recentlyUsedApps = [
    { id: "cmd", label: "Command Prompt", icon: "cmd.webp" },
    { id: "photos", label: "Image Viewer", icon: "photos.webp" },
    { id: "resume", label: "My Resume", icon: "resume.webp" },
  ];

  recentlyUsedApps.forEach((app) => {
    const a = document.createElement("div");
    a.className = "start-menu__item";
    a.tabIndex = 0;
    a.setAttribute("role", "button");

    const img = document.createElement("img");
    img.className = "startmenu-icon";
    img.style.width = "32px";
    img.style.height = "32px";
    img.src = `/assets/icons/${app.icon}`;
    img.alt = app.label;

    const label = document.createElement("div");
    label.className = "startmenu-label";
    label.textContent = app.label;

    a.appendChild(img);
    a.appendChild(label);

    a.addEventListener("click", () => {
      if (app.id === "resume") {
        openStartAppById(wm, "resume");
      } else if (app.id === "photos") {
        openStartAppById(wm, "projects");
      } else if (app.id === "cmd") {
        openStartAppById(wm, "cmd");
      } else {
        console.log(`${app.label} clicked`);
      }
    });
    a.addEventListener("keydown", (ev: KeyboardEvent) => {
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        if (app.id === "resume") {
          openStartAppById(wm, "resume");
        } else if (app.id === "photos") {
          openStartAppById(wm, "projects");
        } else if (app.id === "cmd") {
          openStartAppById(wm, "cmd");
        }
      }
    });
    recentWrap.appendChild(a);
  });

  right.appendChild(recentWrap);

  const powerRow = document.createElement("div");
  powerRow.className = "start-menu__power";

  // XP-style power buttons using webp icons
  const createPowerButton = (icon: string, label: string, onClick: () => void) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "start-menu__power-btn";

    const img = document.createElement("img");
    img.src = `/assets/icons/${icon}.webp`;
    img.alt = label;
    img.className = "startmenu-icon";
    img.style.width = "20px";
    img.style.height = "20px";
    img.style.marginRight = "6px";

    const text = document.createElement("span");
    text.textContent = label;

    btn.append(img, text);
    btn.addEventListener("click", onClick);
    return btn;
  };

  const logOffBtn = createPowerButton("logoff", "Log Off", () => {
    console.debug("startmenu: log off (demo)");
    alert("Log Off (demo)");
  });

  const shutDownBtn = createPowerButton("shutdown", "Shut Down", () => {
    console.debug("startmenu: shut down (demo)");
    alert("Shut Down (demo)");
  });

  powerRow.appendChild(logOffBtn);
  powerRow.appendChild(shutDownBtn);

  columns.appendChild(left);
  columns.appendChild(right);

  root.appendChild(profile);
  root.appendChild(columns);
  root.appendChild(powerRow);

  document.body.appendChild(root);

  let outsideHandlerAttached = false;
  const outsideHandler = (ev: MouseEvent): void => {
    if (!root.contains(ev.target as Node)) {
      api.hide();
    }
  };

  const api: StartMenuApi = {
    root,
    show(): void {
      console.debug("startmenu: show");
      root.style.display = "block";
      root.focus();
      if (!outsideHandlerAttached) {
        window.addEventListener("mousedown", outsideHandler);
        outsideHandlerAttached = true;
      }
    },
    hide(): void {
      console.debug("startmenu: hide");
      root.style.display = "none";
      if (outsideHandlerAttached) {
        window.removeEventListener("mousedown", outsideHandler);
        outsideHandlerAttached = false;
      }
      window.dispatchEvent(new CustomEvent("xp-startmenu-closed"));
    },
    toggle(): void {
      const visible = root.style.display !== "none" && root.style.display !== "";
      if (visible) {
        this.hide();
      } else {
        this.show();
      }
    },
  };

  root.addEventListener("keydown", (ev: KeyboardEvent) => {
    if (ev.key === "Escape") {
      ev.preventDefault();
      api.hide();
    }
  });

  return api;
}

export async function mountContactApp(root: HTMLElement): Promise<HTMLElement> {
  console.debug("[ContactApp] mountContactApp called", { root });

  root.innerHTML = "";
  root.classList.add("contact-window");

  const app = document.createElement("div");
  app.className = "contact-app";
  app.setAttribute("role", "form");
  app.setAttribute("aria-label", "Contact form");

  const titleBar = document.createElement("div");
  titleBar.className = "contact-titlebar";

  const title = document.createElement("div");
  title.className = "contact-title";
  title.textContent = "Contact Me";

  const controls = document.createElement("div");
  controls.className = "contact-title-controls";

  const btnMinimize = createTitleButton("_", "Minimize window");
  const btnMaximize = createTitleButton("□", "Maximize window");
  const btnClose = createTitleButton("✕", "Close window");

  controls.append(btnMinimize, btnMaximize, btnClose);
  titleBar.append(title, controls);

  const toolbar = document.createElement("div");
  toolbar.className = "contact-toolbar";

  toolbar.append(
    createToolbarButton("✉️", "Send Message"),
    createToolbarButton("📝", "New Message"),
    createToolbarButton("in", "LinkedIn")
  );

  const body = document.createElement("div");
  body.className = "contact-body";

  const form = document.createElement("form");
  form.className = "contact-form";
  form.noValidate = true;

  const statusBanner = document.createElement("div");
  statusBanner.className = "contact-status";
  statusBanner.setAttribute("aria-live", "polite");
  hideElement(statusBanner);

  const toInput = document.createElement("input");
  toInput.type = "text";
  toInput.readOnly = true;
  toInput.value = "Kaushik K <kaushi00007@gmail.com>";
  toInput.className = "contact-input contact-input-readonly";
  const toRow = createFieldRow("To:", toInput);

  const fromInput = document.createElement("input");
  fromInput.type = "email";
  fromInput.placeholder = "Your email address";
  fromInput.className = "contact-input";
  fromInput.required = true;
  const fromError = createErrorMessage();
  const fromRow = createFieldRow("From:", fromInput, fromError);

  const subjectInput = document.createElement("input");
  subjectInput.type = "text";
  subjectInput.placeholder = "Subject";
  subjectInput.className = "contact-input";
  const subjectRow = createFieldRow("Subject:", subjectInput);

  const messageInput = document.createElement("textarea");
  messageInput.placeholder = "Write your message here";
  messageInput.className = "contact-textarea";
  messageInput.rows = 6;
  const messageError = createErrorMessage();
  const messageRow = createFieldRow("Message:", messageInput, messageError, true);

  const footer = document.createElement("div");
  footer.className = "contact-footer";

  const statusLine = document.createElement("div");
  statusLine.className = "contact-status-line";
  statusLine.textContent = "Ready";

  const actions = document.createElement("div");
  actions.className = "contact-actions";

  const sendButton = document.createElement("button");
  sendButton.type = "button";
  sendButton.className = "contact-btn contact-btn-primary";
  sendButton.textContent = "Send";
  sendButton.setAttribute("aria-label", "Send message");

  const cancelButton = document.createElement("button");
  cancelButton.type = "button";
  cancelButton.className = "contact-btn contact-btn-secondary";
  cancelButton.textContent = "Cancel";
  cancelButton.setAttribute("aria-label", "Cancel and close contact window");

  actions.append(sendButton, cancelButton);
  footer.append(statusLine, actions);

  form.append(statusBanner, toRow, fromRow, subjectRow, messageRow, footer);
  body.append(form);

  app.append(titleBar, toolbar, body);
  root.appendChild(app);

  const closeWindow = () => {
    console.debug("[ContactApp] closeWindow called");
    window.dispatchEvent(new CustomEvent("xp-close-window"));
  };

  btnClose.addEventListener("click", (e) => {
    e.preventDefault();
    closeWindow();
  });

  cancelButton.addEventListener("click", (e) => {
    e.preventDefault();
    closeWindow();
  });

  app.addEventListener("keydown", (e: KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      closeWindow();
    }
  });

  const preventEnter = (event: KeyboardEvent) => {
    if (event.key === "Enter" && !event.ctrlKey) {
      event.preventDefault();
    }
  };

  fromInput.addEventListener("keydown", preventEnter);
  subjectInput.addEventListener("keydown", preventEnter);

  messageInput.addEventListener("keydown", (e: KeyboardEvent) => {
    if (e.key === "Enter" && e.ctrlKey) {
      e.preventDefault();
      sendButton.click();
    }
  });

  sendButton.addEventListener("click", (e) => {
    e.preventDefault();
    console.debug("[ContactApp] Send button clicked");

    clearError(fromInput, fromError);
    clearError(messageInput, messageError);

    const fromValue = fromInput.value.trim();
    const subjectValue = subjectInput.value.trim();
    const messageValue = messageInput.value.trim();

    const errors: Array<HTMLElement> = [];

    if (!isValidEmail(fromValue)) {
      console.debug("[ContactApp] From validation error", { fromValue });
      setError(
        fromInput,
        fromError,
        "Please enter a valid email address."
      );
      errors.push(fromInput);
    }

    if (messageValue.length < 10) {
      console.debug("[ContactApp] Message validation error", { length: messageValue.length });
      setError(
        messageInput,
        messageError,
        "Message must be at least 10 characters."
      );
      errors.push(messageInput);
    }

    if (errors.length > 0) {
      const first = errors[0];
      (first as HTMLElement).focus();
      statusLine.textContent = "Validation errors occurred.";
      showElement(statusBanner);
      statusBanner.textContent = "Please fix the highlighted fields.";
      return;
    }

   
    const mailtoTo = encodeURIComponent(toInput.value);
    const mailtoSubject = encodeURIComponent(subjectValue || "Portfolio contact");
    const bodyLines = [
      `From: ${fromValue}`,
      "",
      messageValue,
    ];
    const mailtoBody = encodeURIComponent(bodyLines.join("\n"));
    const href = `mailto:${mailtoTo}?subject=${mailtoSubject}&body=${mailtoBody}`;

    console.debug("[ContactApp] Opening mail client", { href });

    try {
      window.location.href = href;
      statusBanner.textContent = "Message ready to send — opened email client.";
    } catch (err) {
      console.debug("[ContactApp] Failed to open mail client", err);
      statusBanner.textContent = "Message saved (demo mode).";
    }

    showElement(statusBanner);
    statusLine.textContent = "Message prepared.";

    fromInput.value = "";
    subjectInput.value = "";
    messageInput.value = "";
    fromInput.focus();
  });

  fromInput.focus();

  console.debug("[ContactApp] mountContactApp finished, UI ready");
  return root;
}

function createTitleButton(symbol: string, ariaLabel: string): HTMLButtonElement {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "contact-title-btn";
  btn.textContent = symbol;
  btn.setAttribute("aria-label", ariaLabel);
  return btn;
}

function createToolbarButton(icon: string, label: string): HTMLButtonElement {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "contact-toolbar-btn";
  btn.setAttribute("aria-label", label);

  const iconSpan = document.createElement("span");
  iconSpan.className = "contact-toolbar-icon";
  iconSpan.textContent = icon;

  const labelSpan = document.createElement("span");
  labelSpan.className = "contact-toolbar-label";
  labelSpan.textContent = label;

  btn.append(iconSpan, labelSpan);
  return btn;
}

function createFieldRow(
  labelText: string,
  control: HTMLInputElement | HTMLTextAreaElement,
  errorEl?: HTMLDivElement,
  grow?: boolean
): HTMLDivElement {
  const row = document.createElement("div");
  row.className = "contact-row" + (grow ? " contact-row-grow" : "");

  const label = document.createElement("label");
  label.className = "contact-label";
  label.textContent = labelText;

  const field = document.createElement("div");
  field.className = "contact-field";

  const id = `contact-${labelText.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}-${Math.random()
    .toString(36)
    .slice(2, 8)}`;
  control.id = id;
  label.htmlFor = id;

  field.append(control);
  if (errorEl) {
    field.append(errorEl);
  }

  row.append(label, field);
  return row;
}

function createErrorMessage(): HTMLDivElement {
  const error = document.createElement("div");
  error.className = "contact-error";
  error.setAttribute("aria-live", "polite");
  hideElement(error);
  return error;
}

function isValidEmail(value: string): boolean {
  if (!value) return false;
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(value);
}

function setError(
  control: HTMLInputElement | HTMLTextAreaElement,
  errorEl: HTMLDivElement,
  message: string
): void {
  control.setAttribute("aria-invalid", "true");
  errorEl.textContent = message;
  showElement(errorEl);
}

function clearError(
  control: HTMLInputElement | HTMLTextAreaElement,
  errorEl: HTMLDivElement
): void {
  control.removeAttribute("aria-invalid");
  hideElement(errorEl);
}

function hideElement(el: HTMLElement): void {
  el.style.display = "none";
}

function showElement(el: HTMLElement): void {
  el.style.display = "block";
}

function computeDefaultSize(defaultWidth: number, defaultHeight: number) {
  return { width: defaultWidth, height: defaultHeight };
}

function createIconElement(iconId: string, extraClass?: string): HTMLElement {
  const wrapper = document.createElement("span");
  if (extraClass) wrapper.className = extraClass;

  const img = document.createElement("img");
  img.alt = "";
  img.decoding = "async";
  img.loading = "lazy";
  img.src = `/assets/icons/${iconId}.webp`; 
  img.style.width = "18px";
  img.style.height = "18px";
  img.style.objectFit = "contain";
  img.style.background = "transparent";
  img.style.borderRadius = "0";

  wrapper.appendChild(img);
  return wrapper;
}

interface StartItem {
  id: string;
  label: string;
  sublabel?: string;
  icon: string;
  appId?: string;    // id for xp-open-app
  href?: string;     // for external links
}

const START_LEFT_ITEMS: StartItem[] = [
  { id: "projects", label: "My Projects", sublabel: "View my work", icon: "projects", appId: "projects" },
  { id: "contact",  label: "Contact Me", sublabel: "Send me a message", icon: "contact", appId: "contact" },
  { id: "about",    label: "About Me", icon: "about", appId: "about" },
  { id: "doodledev",label: "DoodleDev", icon: "doodledev", appId: "doodledev" },
  { id: "media",    label: "Media Player", icon: "mediaPlayer", appId: "media-player" },
  { id: "wow",      label: "World of Warcraft", icon: "wow", appId: "wow" },
  { id: "music",    label: "Music Player", icon: "music", appId: "music-player" },
];

const START_RIGHT_ITEMS: StartItem[] = [
  { id: "github",    label: "Github", icon: "github", href: "https://github.com/Kaushik00007" },
  { id: "linkedin",  label: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/in/kaushik-k-dev" },
  { id: "recent",    label: "Recently Used", icon: "recently-used" },
  { id: "cmd",       label: "Command Prompt", icon: "cmd", appId: "terminal" },
  { id: "photos",    label: "Image Viewer", icon: "photos", appId: "photos" },
  { id: "resume",    label: "My Resume", icon: "resume", appId: "resume" },
];

const leftCol = document.createElement("div");
leftCol.className = "start-left";

START_LEFT_ITEMS.forEach(item => {
  const row = document.createElement("button");
  row.type = "button";
  row.className = "start-item start-item--left";

  const icon = createIconElement(item.icon, "start-item__icon");
  const textWrap = document.createElement("div");
  textWrap.className = "start-item__text";

  const title = document.createElement("div");
  title.className = "start-item__label";
  title.textContent = item.label;

  textWrap.appendChild(title);
  if (item.sublabel) {
    const sub = document.createElement("div");
    sub.className = "start-item__sublabel";
    sub.textContent = item.sublabel;
    textWrap.appendChild(sub);
  }

  row.append(icon, textWrap);

  if (item.appId) {
    row.addEventListener("click", () => {
      window.dispatchEvent(
        new CustomEvent("xp-open-app", { detail: { id: item.appId } }),
      );
    });
  }

  leftCol.appendChild(row);
});

const rightCol = document.createElement("div");
rightCol.className = "start-right";

START_RIGHT_ITEMS.forEach(item => {
  const row = document.createElement("button");
  row.type = "button";
  row.className = "start-item start-item--right";

  const icon = createIconElement(item.icon, "start-item__icon");
  const label = document.createElement("div");
  label.className = "start-item__label";
  label.textContent = item.label;

  row.append(icon, label);

  if (item.href) {
    row.addEventListener("click", () => {
      window.open(item.href, "_blank", "noopener,noreferrer");
    });
  } else if (item.appId) {
    row.addEventListener("click", () => {
      window.dispatchEvent(
        new CustomEvent("xp-open-app", { detail: { id: item.appId } }),
      );
    });
  }

  rightCol.appendChild(row);
});
