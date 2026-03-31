import "./projects.css";

export interface Project {
  id: string;
  title: string;
  category: string;
  type: string;
  thumbnail?: string;
  items?: number;
  url?: string;
}

const PROJECTS: Project[] = [
  {
    id: "nexora",
    title: "NEXORA",
    category: "Personal Work",
    type: "Web",
    thumbnail: "/assets/projects/nexora.png",
    items: 4,
    url: "https://github.com/Kaushik00007/NEXORA",
  },
  {
    id: "keepthescore",
    title: "SkillMatch AI",
    category: "Internship Project",
    type: "AIML",
    thumbnail: "/assets/projects/resumerank.png",
    items: 4,
    url: "https://github.com/Kaushik00007/SkillMatch_AI"
  },
  {
    id: "gamedaygraphics",
    title: "Sci-fi Galactic Warfare",
    category: "Personal Work",
    type: "Game",
    thumbnail: "/assets/projects/scifi.png",
    items: 4,
    url: "https://github.com/Kaushik00007/space-shooter-game"
  },
  {
    id: "kaushiksxp",
    title: "Chatbot NLP",
    category: "Internship Project",
    type: "AIML",
    thumbnail: "/assets/projects/chatbot.png",
    items: 5,
    url: "https://chatbot-nlp-kaushik.streamlit.app/"
  },
];

type FilterType = "All" | "Full Stack" | "AIML" | "Game" | "Cloud";

export function mountProjectsApp(root: HTMLElement): void {
  root.innerHTML = "";
  root.className = "projects-root";

  const wrapper = document.createElement("div");
  wrapper.className = "projects-app";

  // Menu Bar
  const menubar = document.createElement("div");
  menubar.className = "projects-menubar";
  
  ["File", "View", "Tools", "Help"].forEach((item, index) => {
    const menuItem = document.createElement("div");
    menuItem.className = "menu-item";
    if (index >= 2) menuItem.style.color = "#999";
    menuItem.textContent = item;
    menubar.appendChild(menuItem);
  });

  // Navigation Bar
  const navbar = document.createElement("div");
  navbar.className = "projects-navbar";

  const homeBtn = createNavBtnWithIcon("/assets/icons/home.webp", "Home");
  const backBtn = createNavBtnWithIcon("/assets/icons/back.webp", "Back");
  const fwdBtn = createNavBtnWithIcon("/assets/icons/forward.webp", "Forward");
  backBtn.disabled = true;
  fwdBtn.disabled = true;

  const favBtn = document.createElement("button");
  favBtn.className = "nav-button fav-button";
  favBtn.textContent = "⭐ Favorites";

  const lightDarkBtn = document.createElement("button");
  lightDarkBtn.className = "nav-button light-dark-button";
  const lightDarkIcon = document.createElement("img");
  lightDarkIcon.src = "/assets/icons/views.webp";
  lightDarkIcon.alt = "";
  lightDarkIcon.style.width = "16px";
  lightDarkIcon.style.height = "16px";
  lightDarkBtn.appendChild(lightDarkIcon);
  lightDarkBtn.appendChild(document.createTextNode("Light/Dark"));

  navbar.appendChild(homeBtn);
  navbar.appendChild(backBtn);
  navbar.appendChild(fwdBtn);
  navbar.appendChild(favBtn);
  navbar.appendChild(lightDarkBtn);

  // Address Bar
  const addressBar = document.createElement("div");
  addressBar.className = "projects-address-bar";

  const addrLabel = document.createElement("span");
  addrLabel.textContent = "Address";
  addrLabel.style.fontSize = "11px";
  addrLabel.style.marginRight = "8px";

  const addrIcon = document.createElement("img");
  addrIcon.src = "/assets/icons/go.webp";
  addrIcon.alt = "";
  addrIcon.style.width = "16px";
  addrIcon.style.height = "16px";
  addrIcon.style.marginRight = "4px";

  const addrInput = document.createElement("input");
  addrInput.type = "text";
  addrInput.value = "https://www.myprojects.com";
  addrInput.readOnly = true;
  addrInput.className = "address-input";

  addressBar.appendChild(addrLabel);
  addressBar.appendChild(addrIcon);
  addressBar.appendChild(addrInput);

  // Main Content
  const mainContent = document.createElement("div");
  mainContent.className = "projects-main-content";

  // Header
  const header = document.createElement("div");
  header.className = "projects-header";

  const logo = document.createElement("div");
  logo.className = "projects-logo";
  logo.innerHTML = `
    <div class="logo-icon">👤</div>
    <div class="logo-text">MyProjects</div>
  `;

  const searchBox = document.createElement("div");
  searchBox.className = "projects-search-box";
  const searchInput = document.createElement("input");
  searchInput.type = "text";
  searchInput.placeholder = "Search";
  searchInput.className = "search-input";
  const searchBtn = document.createElement("button");
  searchBtn.className = "search-button";
  const searchIcon = document.createElement("img");
  searchIcon.src = "/assets/icons/l_search.webp";
  searchIcon.alt = "Search";
  searchIcon.style.width = "16px";
  searchIcon.style.height = "16px";
  searchBtn.appendChild(searchIcon);
  searchBox.appendChild(searchInput);
  searchBox.appendChild(searchBtn);

  const socialLinks = document.createElement("div");
  socialLinks.className = "social-links";
  
  const linkedinLink = document.createElement("a");
  linkedinLink.href = "#";
  linkedinLink.className = "social-icon";
  const linkedinIcon = document.createElement("img");
  linkedinIcon.src = "/assets/icons/l_linked.webp";
  linkedinIcon.alt = "LinkedIn";
  linkedinIcon.style.width = "20px";
  linkedinIcon.style.height = "20px";
  linkedinLink.appendChild(linkedinIcon);
  
  const githubLink = document.createElement("a");
  githubLink.href = "#";
  githubLink.className = "social-icon";
  const githubIcon = document.createElement("img");
  githubIcon.src = "/assets/icons/l_github.webp";
  githubIcon.alt = "GitHub";
  githubIcon.style.width = "20px";
  githubIcon.style.height = "20px";
  githubLink.appendChild(githubIcon);
  
  socialLinks.appendChild(linkedinLink);
  socialLinks.appendChild(githubLink);

  header.appendChild(logo);
  header.appendChild(searchBox);
  header.appendChild(socialLinks);

  // Content Area
  const contentArea = document.createElement("div");
  contentArea.className = "projects-content-area";

  // Sidebar
  const sidebar = document.createElement("div");
  sidebar.className = "projects-sidebar";

  const filters: Array<{ type: FilterType; icon: string; label: string }> = [
    { type: "All", icon: "/assets/icons/l_home.webp", label: "All" },
    { type: "Full Stack", icon: "/assets/icons/l_web.webp", label: "Full Stack" },
    { type: "AIML", icon: "/assets/icons/l_personal.webp", label: "AIML" },
    { type: "Game", icon: "/assets/icons/l_github.webp", label: "Game" },
    { type: "Cloud", icon: "/assets/icons/l_client.webp", label: "Cloud" },
  ];

  filters.forEach((filter, index) => {
    const filterBtn = document.createElement("button");
    filterBtn.className = "filter-button" + (index === 0 ? " active" : "");
    filterBtn.dataset.filter = filter.type;
    
    const iconImg = document.createElement("img");
    iconImg.src = filter.icon;
    iconImg.alt = "";
    iconImg.className = "filter-icon";
    
    const labelSpan = document.createElement("span");
    labelSpan.className = "filter-label";
    labelSpan.textContent = filter.label;
    
    filterBtn.appendChild(iconImg);
    filterBtn.appendChild(labelSpan);
    sidebar.appendChild(filterBtn);
  });

  // Projects Grid
  const projectsGrid = document.createElement("div");
  projectsGrid.className = "projects-grid";

  contentArea.appendChild(sidebar);
  contentArea.appendChild(projectsGrid);

  mainContent.appendChild(header);
  mainContent.appendChild(contentArea);

  // Assemble
  wrapper.appendChild(menubar);
  wrapper.appendChild(navbar);
  wrapper.appendChild(addressBar);
  wrapper.appendChild(mainContent);
  root.appendChild(wrapper);

  renderProjects(projectsGrid, "All");

  // Dark/Light mode 
  const THEME_KEY = "xp-projects-theme";
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === "dark") {
    wrapper.classList.add("projects-dark-mode");
  }

  lightDarkBtn.addEventListener("click", () => {
    const isDark = wrapper.classList.toggle("projects-dark-mode");
    localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
  });

  // Filter 
  sidebar.querySelectorAll(".filter-button").forEach((btn) => {
    btn.addEventListener("click", () => {
      sidebar.querySelectorAll(".filter-button").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = (btn as HTMLElement).dataset.filter as FilterType;
      renderProjects(projectsGrid, filter);
    });
  });
}

function createNavBtnWithIcon(iconSrc: string, label: string): HTMLButtonElement {
  const btn = document.createElement("button");
  btn.className = "nav-button";
  btn.title = label;
  const icon = document.createElement("img");
  icon.src = iconSrc;
  icon.alt = label;
  icon.style.width = "16px";
  icon.style.height = "16px";
  btn.appendChild(icon);
  return btn;
}

function renderProjects(container: HTMLElement, filter: FilterType): void {
  container.innerHTML = "";

  const filtered = PROJECTS.filter((p) => {
    if (filter === "All") return true;
    if (filter === "Full Stack") return p.type === "Web";
    if (filter === "AIML" || filter === "Game" || filter === "Cloud") {
      return p.type === filter;
    }
    return true;
  });

  filtered.forEach((p) => {
    const card = document.createElement("div");
    card.className = "project-card";

    const cardInner = document.createElement("div");
    cardInner.className = "project-card-inner";

    const thumbnail = document.createElement("div");
    thumbnail.className = "project-thumbnail";
    if (p.thumbnail) {
      const img = document.createElement("img");
      img.src = p.thumbnail;
      img.alt = p.title;
      thumbnail.appendChild(img);
    }

    if (p.items) {
      const itemsBadge = document.createElement("div");
      itemsBadge.className = "items-badge";
      itemsBadge.textContent = `${p.items} items`;
      thumbnail.appendChild(itemsBadge);
    }

    const info = document.createElement("div");
    info.className = "project-info";

    const avatar = document.createElement("div");
    avatar.className = "project-avatar";
    avatar.textContent = "👤";

    const details = document.createElement("div");
    details.className = "project-details";

    const title = document.createElement("h3");
    title.className = "project-title";
    title.textContent = p.title;

    const meta = document.createElement("p");
    meta.className = "project-meta";
    meta.textContent = `${p.category} • ${p.type}`;

    details.appendChild(title);
    details.appendChild(meta);

    info.appendChild(avatar);
    info.appendChild(details);

    cardInner.appendChild(thumbnail);
    cardInner.appendChild(info);
    card.appendChild(cardInner);

    if (p.url) {
      card.style.cursor = "pointer";
      card.addEventListener("click", () => {
        window.open(p.url, "_blank", "noopener,noreferrer");
      });
    }

    container.appendChild(card);
  });
}