import "../../styles/xp.css";
import "./education.css";

type Education = {
  degree: string;
  institution: string;
  location: string;
  duration: string;
  graduationDate: string;
  gpa?: string;
  major?: string;
  minor?: string;
  honors?: string[];
  coursework?: string[];
  activities?: string[];
  logo?: string;
  banner?: string;
  description?: string;
};

const EDUCATION_DATA: Education[] = [
  {
    degree: "Bachelor of Technology in Computer Science and Engineering",
    institution: "Srinivas University Institute of Engineering and Technology",
    location: "Mangalore, Karnataka",
    duration: "2022 - 2026",
    graduationDate: "May 2026",
    gpa: "8.63/10.0",
    major: "Computer Science",
    minor: "Data Science",
    honors: [
      "Dean's List (All Semesters)",
      "Academic Excellence Award",
      "Best Project Award 2023"
    ],
    coursework: [
      "Data Structures & Algorithms",
      "Database Management Systems",
      "Machine Learning",
      "Cloud Computing",
      "Software Engineering",
      "Operating Systems",
      "Computer Networks",
      "Artificial Intelligence"
    ],
    logo: "https://tse2.mm.bing.net/th/id/OIP.avu6N_CPo3y7ASRHVAXiHwHaHc?rs=1&pid=ImgDetMain&o=7&rm=3",
    banner: "https://tse3.mm.bing.net/th/id/OIP.4ZUG7AwoGyTkI9Si4LikVQHaC0?rs=1&pid=ImgDetMain&o=7&rm=3",
    description: "Specialized in software development, cloud technologies, and artificial intelligence with hands-on experience in building scalable applications."
  }
];

export function mountEducationApp(root: HTMLElement): void {
  root.innerHTML = "";
  root.classList.add("education-app-root");

  const shell = document.createElement("div");
  shell.className = "education-app";

  // Menu Bar
  const menubar = document.createElement("div");
  menubar.className = "education-menubar";
  
  const menuItems = ["File", "Edit", "View", "Favorites", "Tools", "Help"];
  menuItems.forEach((item) => {
    const menuItem = document.createElement("div");
    menuItem.className = "menu-item";
    menuItem.textContent = item;
    menubar.appendChild(menuItem);
  });

  // Navigation Bar
  const navbar = document.createElement("div");
  navbar.className = "education-navbar";

  const createNavBtn = (iconSrc: string, label: string, disabled = false) => {
    const btn = document.createElement("button");
    btn.className = "nav-button";
    btn.disabled = disabled;
    const img = document.createElement("img");
    img.src = iconSrc;
    img.alt = label;
    img.style.width = "16px";
    img.style.height = "16px";
    btn.appendChild(img);
    btn.title = label;
    return btn;
  };

  navbar.appendChild(createNavBtn("/assets/icons/back.webp", "Back", true));
  navbar.appendChild(createNavBtn("/assets/icons/forward.webp", "Forward", true));
  navbar.appendChild(createNavBtn("/assets/icons/home.webp", "Home"));

  const separator1 = document.createElement("div");
  separator1.className = "nav-separator";
  navbar.appendChild(separator1);

  const searchBtn = document.createElement("button");
  searchBtn.className = "nav-button search-button";
  const searchIcon = document.createElement("img");
  searchIcon.src = "/assets/icons/search.webp";
  searchIcon.style.width = "14px";
  searchIcon.style.height = "14px";
  searchBtn.appendChild(searchIcon);
  searchBtn.appendChild(document.createTextNode(" Search"));
  navbar.appendChild(searchBtn);

  // Toolbar
  const toolbar = document.createElement("div");
  toolbar.className = "education-toolbar";

  const toolButtons = [
    { icon: "📚", label: "Degrees" },
    { icon: "🎓", label: "Honors" },
    { icon: "📖", label: "Courses" },
    { icon: "🏆", label: "Activities" },
    { icon: "📊", label: "Timeline" },
    { icon: "🔍", label: "Details" }
  ];

  toolButtons.forEach(({ icon, label }) => {
    const btn = document.createElement("button");
    btn.className = "education-tool-btn";
    btn.innerHTML = `<span class="tool-icon">${icon}</span><span class="tool-label">${label}</span>`;
    toolbar.appendChild(btn);
  });

  // Address Bar
  const addressBar = document.createElement("div");
  addressBar.className = "education-address-bar";

  const addrLabel = document.createElement("span");
  addrLabel.textContent = "Address";
  addrLabel.className = "addr-label";

  const addrIcon = document.createElement("img");
  addrIcon.src = "/assets/icons/go.webp";
  addrIcon.alt = "";
  addrIcon.style.width = "14px";
  addrIcon.style.height = "14px";

  const addrInput = document.createElement("input");
  addrInput.type = "text";
  addrInput.value = "https://www.myeducation.com/academic-journey";
  addrInput.readOnly = true;
  addrInput.className = "address-input";

  const goBtn = document.createElement("button");
  goBtn.className = "go-button";
  goBtn.textContent = "Go";

  addressBar.appendChild(addrLabel);
  addressBar.appendChild(addrIcon);
  addressBar.appendChild(addrInput);
  addressBar.appendChild(goBtn);

  // Content Area
  const contentArea = document.createElement("div");
  contentArea.className = "education-content";

  // Header
  const header = document.createElement("div");
  header.className = "education-header";

  const headerTitle = document.createElement("h1");
  headerTitle.textContent = "🎓 Academic Journey";
  headerTitle.className = "education-title";

  const headerSubtitle = document.createElement("p");
  headerSubtitle.className = "education-subtitle";
  headerSubtitle.textContent = "Educational background, achievements, and academic excellence";

  header.appendChild(headerTitle);
  header.appendChild(headerSubtitle);

  // Education Cards Container
  const cardsContainer = document.createElement("div");
  cardsContainer.className = "education-cards-container";

  EDUCATION_DATA.forEach((edu, index) => {
    const card = document.createElement("div");
    card.className = "education-card";
    card.style.animationDelay = `${index * 0.15}s`;

    // Card Header with Logo and Banner
    const cardHeader = document.createElement("div");
    cardHeader.className = "education-card-header";

    // Banner Image (if available)
    if (edu.banner) {
      const bannerContainer = document.createElement("div");
      bannerContainer.className = "education-banner-container";
      
      const banner = document.createElement("img");
      // Check if it's a URL or local path
      banner.src = edu.banner.startsWith('http') ? edu.banner : `/assets/icons/${edu.banner}`;
      banner.alt = `${edu.institution} Banner`;
      banner.className = "education-banner";
      banner.onerror = () => {
        bannerContainer.style.display = "none";
      };
      bannerContainer.appendChild(banner);
      cardHeader.appendChild(bannerContainer);
    }

    // Content wrapper for logo and info
    const headerContent = document.createElement("div");
    headerContent.className = "education-header-content";

    const logoContainer = document.createElement("div");
    logoContainer.className = "education-logo-container";
    
    if (edu.logo) {
      const logo = document.createElement("img");
      // Check if it's a URL or local path
      logo.src = edu.logo.startsWith('http') ? edu.logo : `/assets/icons/${edu.logo}`;
      logo.alt = edu.institution;
      logo.className = "education-logo";
      logo.onerror = () => {
        logo.style.display = "none";
        const fallback = document.createElement("div");
        fallback.className = "education-logo-fallback";
        fallback.textContent = edu.institution.charAt(0);
        logoContainer.appendChild(fallback);
      };
      logoContainer.appendChild(logo);
    } else {
      const fallback = document.createElement("div");
      fallback.className = "education-logo-fallback";
      fallback.textContent = edu.institution.charAt(0);
      logoContainer.appendChild(fallback);
    }

    const headerInfo = document.createElement("div");
    headerInfo.className = "education-header-info";

    const institutionName = document.createElement("h2");
    institutionName.className = "institution-name";
    institutionName.textContent = edu.institution;

    const locationBadge = document.createElement("div");
    locationBadge.className = "location-badge";
    locationBadge.innerHTML = `📍 ${edu.location}`;

    headerInfo.appendChild(institutionName);
    headerInfo.appendChild(locationBadge);

    headerContent.appendChild(logoContainer);
    headerContent.appendChild(headerInfo);
    cardHeader.appendChild(headerContent);

    // Card Body
    const cardBody = document.createElement("div");
    cardBody.className = "education-card-body";

    // Degree Section
    const degreeSection = document.createElement("div");
    degreeSection.className = "degree-section";

    const degreeTitle = document.createElement("h3");
    degreeTitle.className = "degree-title";
    degreeTitle.textContent = edu.degree;

    const degreeDetails = document.createElement("div");
    degreeDetails.className = "degree-details";

    const durationSpan = document.createElement("span");
    durationSpan.className = "duration-badge";
    durationSpan.innerHTML = `📅 ${edu.duration}`;

    if (edu.gpa) {
      const gpaSpan = document.createElement("span");
      gpaSpan.className = "gpa-badge";
      gpaSpan.innerHTML = `📈 GPA: ${edu.gpa}`;
      degreeDetails.appendChild(durationSpan);
      degreeDetails.appendChild(gpaSpan);
    } else {
      degreeDetails.appendChild(durationSpan);
    }

    degreeSection.appendChild(degreeTitle);
    degreeSection.appendChild(degreeDetails);

    if (edu.major || edu.minor) {
      const majorMinor = document.createElement("div");
      majorMinor.className = "major-minor-section";
      if (edu.major) {
        const majorSpan = document.createElement("span");
        majorSpan.innerHTML = `<strong>Major:</strong> ${edu.major}`;
        majorMinor.appendChild(majorSpan);
      }
      if (edu.minor) {
        const minorSpan = document.createElement("span");
        minorSpan.innerHTML = `<strong>Minor:</strong> ${edu.minor}`;
        majorMinor.appendChild(minorSpan);
      }
      degreeSection.appendChild(majorMinor);
    }

    if (edu.description) {
      const description = document.createElement("p");
      description.className = "education-description";
      description.textContent = edu.description;
      degreeSection.appendChild(description);
    }

    cardBody.appendChild(degreeSection);

    // Tabs Section
    const tabsContainer = document.createElement("div");
    tabsContainer.className = "education-tabs-container";

    const tabButtons = document.createElement("div");
    tabButtons.className = "education-tab-buttons";

    const tabContents = document.createElement("div");
    tabContents.className = "education-tab-contents";

    // Create tabs
    const tabs = [
      { id: "honors", label: "🏅 Honors", content: edu.honors },
      { id: "coursework", label: "📚 Coursework", content: edu.coursework },
      { id: "activities", label: "🎯 Activities", content: edu.activities }
    ];

    tabs.forEach((tab, tabIndex) => {
      if (tab.content && tab.content.length > 0) {
        // Tab button
        const tabBtn = document.createElement("button");
        tabBtn.className = `education-tab-btn ${tabIndex === 0 ? "active" : ""}`;
        tabBtn.textContent = tab.label;
        tabBtn.dataset.tab = tab.id;

        // Tab content
        const tabContent = document.createElement("div");
        tabContent.className = `education-tab-content ${tabIndex === 0 ? "active" : ""}`;
        tabContent.dataset.tab = tab.id;

        const contentList = document.createElement("ul");
        contentList.className = "education-list";
        
        tab.content.forEach((item) => {
          const li = document.createElement("li");
          li.textContent = item;
          contentList.appendChild(li);
        });

        tabContent.appendChild(contentList);

        tabButtons.appendChild(tabBtn);
        tabContents.appendChild(tabContent);

        // Tab click handler
        tabBtn.addEventListener("click", () => {
          // Remove active from all tabs
          tabButtons.querySelectorAll(".education-tab-btn").forEach(btn => btn.classList.remove("active"));
          tabContents.querySelectorAll(".education-tab-content").forEach(content => content.classList.remove("active"));
          
          // Add active to clicked tab
          tabBtn.classList.add("active");
          tabContent.classList.add("active");
        });
      }
    });

    tabsContainer.appendChild(tabButtons);
    tabsContainer.appendChild(tabContents);
    cardBody.appendChild(tabsContainer);

    card.appendChild(cardHeader);
    card.appendChild(cardBody);
    cardsContainer.appendChild(card);
  });

  contentArea.appendChild(header);
  contentArea.appendChild(cardsContainer);

  // Status Bar
  const statusBar = document.createElement("div");
  statusBar.className = "education-status-bar";
  statusBar.innerHTML = `
    <div class="status-left">
      <span>✅ Done</span>
    </div>
    <div class="status-right">
      <span>Internet</span>
      <img src="/assets/icons/views.webp" alt="" style="width: 14px; height: 14px; margin-left: 8px;">
    </div>
  `;

  shell.appendChild(menubar);
  shell.appendChild(navbar);
  shell.appendChild(toolbar);
  shell.appendChild(addressBar);
  shell.appendChild(contentArea);
  shell.appendChild(statusBar);

  root.appendChild(shell);
}
