import "../../styles/about.css";

export function mountAboutApp(root: HTMLElement): void {
  root.innerHTML = "";
  root.classList.add("about-app-root");

  const wrapper = document.createElement("div");
  wrapper.className = "about-app";

  // Menu Bar
  const menubar = document.createElement("div");
  menubar.className = "about-menubar";
  
  ["File", "View", "Help"].forEach((item, index) => {
    const menuItem = document.createElement("div");
    menuItem.className = "menu-item";
    if (index === 2) menuItem.style.color = "#999";
    menuItem.textContent = item;
    menubar.appendChild(menuItem);
  });

  // Navigation Bar
  const navbar = document.createElement("div");
  navbar.className = "about-navbar";

  const backBtn = createNavButton("◀", "Back");
  const fwdBtn = createNavButton("▶", "Forward");
  backBtn.disabled = true;
  fwdBtn.disabled = true;

  const ieIcon = document.createElement("img");
  ieIcon.src = "/assets/icons/projects.webp";
  ieIcon.alt = "IE";
  ieIcon.style.width = "24px";
  ieIcon.style.height = "24px";
  ieIcon.style.marginLeft = "8px";

  const projTab = createTab("My Projects", false);
  const resumeTab = createTab("My Resume", false);
  const folderIcon = document.createElement("span");
  folderIcon.textContent = "📁";
  folderIcon.style.fontSize = "20px";
  folderIcon.style.marginLeft = "8px";

  navbar.appendChild(backBtn);
  navbar.appendChild(fwdBtn);
  navbar.appendChild(ieIcon);
  navbar.appendChild(projTab);
  navbar.appendChild(resumeTab);
  navbar.appendChild(folderIcon);

  // Address Bar
  const addressBar = document.createElement("div");
  addressBar.className = "about-address-bar";

  const addrLabel = document.createElement("span");
  addrLabel.textContent = "Address";
  addrLabel.style.color = "#000";
  addrLabel.style.fontSize = "11px";
  addrLabel.style.marginRight = "8px";

  const addrInput = document.createElement("input");
  addrInput.type = "text";
  addrInput.value = "About Me";
  addrInput.readOnly = true;
  addrInput.className = "address-input";

  const goBtn = document.createElement("button");
  goBtn.textContent = "Go";
  goBtn.className = "go-button";

  addressBar.appendChild(addrLabel);
  addressBar.appendChild(addrInput);
  addressBar.appendChild(goBtn);

  // Main Content Area
  const mainContent = document.createElement("div");
  mainContent.className = "about-main-content";

  // Left Sidebar
  const sidebar = document.createElement("div");
  sidebar.className = "about-sidebar";

  // Social Links Panel
  const socialPanel = createSidebarPanel("Social Links", [
    { icon: "/assets/icons/github.webp", label: "Github", isImage: true },
    { icon: "/assets/icons/linkedin.webp", label: "LinkedIn", isImage: true },
  ]);

  // Skills Panel
  const skillsPanel = createSidebarPanel("Skills", [
    { icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg", label: "Java", isImage: true },
    { icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", label: "Python", isImage: true },
    { icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", label: "SQL", isImage: true },
    { icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg", label: "HTML/CSS", isImage: true },
    { icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg", label: "Google Cloud Platform", isImage: true },
    { icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg", label: "Git/GitHub", isImage: true },
    { icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg", label: "MongoDB", isImage: true },
    { icon: "🌐", label: "Web Design" },
    { icon: "✏️", label: "UX/UI Design" },
    { icon: "👁️", label: "Attention to Detail" },
    { icon: "💡", label: "Creative Thinking" },
    { icon: "🧩", label: "Problem Solving" },
  ]);

  // Software Panel
  const softwarePanel = createSidebarPanel("Software", [
    { icon: "/assets/icons/vscode.webp", label: "VS Code", isImage: true },
    { icon: "/assets/icons/cursor.webp", label: "Cursor", isImage: true },
    { icon: "/assets/icons/claude.webp", label: "Claude", isImage: true },
    { icon: "/assets/icons/chatgpt.webp", label: "ChatGPT", isImage: true },
    { icon: "/assets/icons/copilot.webp", label: "Git/GitHub Copilot", isImage: true },
    { icon: "/assets/icons/docker.webp", label: "Docker", isImage: true },
    { icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/blender/blender-original.svg", label: "Blender", isImage: true },
  ]);

  sidebar.appendChild(socialPanel);
  sidebar.appendChild(skillsPanel);
  sidebar.appendChild(softwarePanel);

  // Right Content Area
  const contentArea = document.createElement("div");
  contentArea.className = "about-content-area";

  const heading = document.createElement("h1");
  heading.className = "about-main-heading";
  heading.textContent = "About Me";

  const avatar1 = document.createElement("div");
  avatar1.className = "about-avatar";
  avatar1.textContent = "👋";

  const para1 = document.createElement("p");
  para1.className = "about-paragraph";
  para1.innerHTML = `<strong>I'm Kaushik K, a Software Developer from Mangalore, India.</strong> I’m a computer science undergraduate who enjoys turning ideas into clean, functional software. I work across the stack using React, Node.js, MongoDB, and Python, and I have a growing interest in AI and cloud technologies. I like building things that feel intuitive to use and solid under the hood, whether it’s a full-stack web app or a machine learning project.`;

  const para2 = document.createElement("p");
  para2.className = "about-paragraph";
  para2.innerHTML = `I’ve gained hands-on experience through internships and programs like Google Cloud Arcade and IBM SkillsBuild, where I worked on scalable cloud solutions and AI-driven systems. I learn best by building, experimenting, and improving, and I’m motivated by the challenge of creating technology that actually solves problems.`;

  contentArea.appendChild(heading);
  contentArea.appendChild(avatar1);
  contentArea.appendChild(para1);
  contentArea.appendChild(para2);

  mainContent.appendChild(sidebar);
  mainContent.appendChild(contentArea);

  // Status Bar
  const statusBar = document.createElement("div");
  statusBar.className = "about-status-bar";
  statusBar.textContent = "Learn more about Kaushik";

  // Assemble
  wrapper.appendChild(menubar);
  wrapper.appendChild(navbar);
  wrapper.appendChild(addressBar);
  wrapper.appendChild(mainContent);
  wrapper.appendChild(statusBar);
  root.appendChild(wrapper);

  // Event listeners
  projTab.addEventListener("click", () => {
    window.dispatchEvent(new CustomEvent("xp-open-app", { detail: { id: "projects" } }));
  });

  resumeTab.addEventListener("click", () => {
    window.dispatchEvent(new CustomEvent("xp-open-app", { detail: { id: "resume" } }));
  });
}

function createNavButton(text: string, label: string): HTMLButtonElement {
  const btn = document.createElement("button");
  btn.className = "nav-button";
  btn.textContent = text;
  btn.title = label;
  return btn;
}

function createTab(text: string, active: boolean): HTMLDivElement {
  const tab = document.createElement("div");
  tab.className = "nav-tab" + (active ? " active" : "");
  tab.textContent = text;
  return tab;
}

function createSidebarPanel(title: string, items: Array<{icon: string, label: string, color?: string, isImage?: boolean}>): HTMLElement {
  const panel = document.createElement("div");
  panel.className = "sidebar-panel";

  const header = document.createElement("div");
  header.className = "sidebar-panel-header";
  
  const titleEl = document.createElement("span");
  titleEl.textContent = title;
  
  const toggle = document.createElement("span");
  toggle.className = "panel-toggle";
  toggle.textContent = "▲";
  
  header.appendChild(titleEl);
  header.appendChild(toggle);

  const body = document.createElement("div");
  body.className = "sidebar-panel-body";

  items.forEach(item => {
    const itemEl = document.createElement("div");
    itemEl.className = "sidebar-item";
    
    if (item.isImage) {
      const iconImg = document.createElement("img");
      iconImg.className = "sidebar-icon";
      iconImg.src = item.icon;
      iconImg.alt = item.label;
      iconImg.style.width = "16px";
      iconImg.style.height = "16px";
      iconImg.style.objectFit = "contain";
      itemEl.appendChild(iconImg);
    } else {
      const icon = document.createElement("span");
      icon.className = "sidebar-icon";
      icon.textContent = item.icon;
      if (item.color) {
        icon.style.color = item.color;
      }
      itemEl.appendChild(icon);
    }
    
    const label = document.createElement("span");
    label.textContent = item.label;
    
    itemEl.appendChild(label);
    body.appendChild(itemEl);
  });

  panel.appendChild(header);
  panel.appendChild(body);

  // Toggle functionality
  let expanded = true;
  header.addEventListener("click", () => {
    expanded = !expanded;
    body.style.display = expanded ? "block" : "none";
    toggle.textContent = expanded ? "▲" : "▼";
  });

  return panel;
}

