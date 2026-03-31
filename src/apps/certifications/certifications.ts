import "../../styles/xp.css";
import "./certifications.css";

type Certification = {
  name: string;
  issuer: string;
  date: string;
  topics: string[];
  providerTag: string;
  id?: string;
  verifyUrl?: string;
  badgeImage?: string;
  description?: string;
};

const CERTIFICATIONS: Certification[] = [
  {
    name: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
    issuer: "Oracle",
    date: "09/2025",
    topics: ["OCI", "Generative AI", "LLMs"],
    providerTag: "Oracle",
    badgeImage: "https://brm-workforce.oracle.com/pdf/certview/images/OCI25GAIOCP.png",
    description: "Demonstrates expertise in Oracle Cloud Infrastructure's generative AI capabilities and large language models.",
    verifyUrl:
      "https://catalog-education.oracle.com/ords/certview/sharebadge?id=7B160F9051DAEAD195E362CB77DCDFCEA100B2ECF633D3BD1A861EC6D68E3E5D",
  },
  {
    name: "Neo4j Certified Professional",
    issuer: "Neo4j",
    date: "07/2025",
    topics: ["Graphs", "Cypher", "Data Modeling"],
    providerTag: "Neo4j",
    badgeImage: "https://dist.neo4j.com/wp-content/uploads/20240513110808/Neo4j-logo-social-preview.png",
    description: "Certified in graph database design, Cypher query language, and advanced data modeling techniques.",
    verifyUrl: "https://graphacademy.neo4j.com/c/d7f5723a-9af0-417f-b542-ed6fd0f6ee81/",
  },
  {
    name: "Get Started with Looker Skill Badge",
    issuer: "Google Cloud",
    date: "03/2025",
    topics: ["Looker", "Data Visualization", "Data Analysis"],
    providerTag: "Google Cloud",
    badgeImage: "https://duluthcider.com/wp-content/uploads/2019/01/google-g-logo-768x576.jpg",
    description: "Learn how to analyze, visualize, and curate data using Looker Studio and Looker.",
    verifyUrl: "https://www.credly.com/badges/b507fc60-9d5d-4d59-9e94-bae945570710/linked_in_profile",
  },
  {
    name: "Artificial Intelligence Fundamentals",
    issuer: "IBM",
    date: "02/2025",
    topics: ["AI Basics", "ML", "Ethics"],
    providerTag: "IBM",
    badgeImage: "https://cdn.shopify.com/s/files/1/0558/6413/1764/files/Rewrite_IBM_Logo_Design_History_Evolution_7_1024x1024.jpg?v=1695273904",
    description: "Foundation-level certification covering AI concepts, machine learning principles, and ethical considerations.",
    verifyUrl: "https://www.credly.com/badges/9ceaf560-a281-42cf-90a1-9b3a87903fe4/linked_in_profile",
  },
  {
    name: "AWS Academy Graduate - Cloud Foundations",
    issuer: "Amazon Web Services",
    date: "08/2024",
    topics: ["Cloud Computing", "AWS", "Foundations"],
    providerTag: "Amazon Web Services",
    badgeImage: "https://images.credly.com/size/680x680/images/e3541a0c-dd4a-4820-8052-5001006efc85/blob",
    description: " Acquired foundational knowledge of cloud computing, AWS services, and deployment best practices. ",
    verifyUrl: "https://www.credly.com/badges/56aad1c0-774a-4300-9078-9e2541bade90/linked_in_profile",
  },
  {
    name: "IT Specialist: Databases Certification",
    issuer: "CERTIPORT",
    date: "08/2024",
    topics: ["Databases", "SQL", "Data Security"],
    providerTag: "CERTIPORT",
    badgeImage: "https://images.credly.com/images/49a492cd-5f72-4c9d-aafa-06649e4853fb/MicrosoftTeams-image__5_.png",
    description: "Validated understanding of database concepts, relational and non-relational models, SQL operations, anddata security principles.",
    verifyUrl: "https://www.certiport.com/Portal/Pages/CredentialVerification.aspx?code=d9V6-Dwzr",
  },
  {
    name: "Getting Started with AI",
    issuer: "NVIDIA",
    date: "09/2024",
    topics: ["AI Overview", "GPU", "Deep Learning"],
    providerTag: "NVIDIA",
    badgeImage: "https://tse3.mm.bing.net/th/id/OIP.5lvK2esigr_VFcouzvNhwQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
    description: "Introduction to AI technologies, GPU acceleration, and deep learning fundamentals from NVIDIA.",
    verifyUrl: "https://learn.nvidia.com/certificates?id=4GI7pOyrTfKEBgBKGnKXqw",
  },
  
];

export function mountCertificationsApp(root: HTMLElement): void {
  root.innerHTML = "";
  root.classList.add("certs-app-root");

  const shell = document.createElement("div");
  shell.className = "certs-app";

  // Menu Bar
  const menubar = document.createElement("div");
  menubar.className = "certs-menubar";
  
  const menuItems = ["File", "View", "Favorites", "Tools", "Help"];
  menuItems.forEach((item) => {
    const menuItem = document.createElement("div");
    menuItem.className = "menu-item";
    menuItem.textContent = item;
    menubar.appendChild(menuItem);
  });

  // Navigation Bar (similar to projects)
  const navbar = document.createElement("div");
  navbar.className = "certs-navbar";

  const createNavBtnWithIcon = (iconSrc: string, label: string) => {
    const btn = document.createElement("button");
    btn.className = "nav-button";
    const img = document.createElement("img");
    img.src = iconSrc;
    img.alt = label;
    img.style.width = "16px";
    img.style.height = "16px";
    btn.appendChild(img);
    btn.title = label;
    return btn;
  };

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
  lightDarkIcon.style.width = "14px";
  lightDarkIcon.style.height = "14px";
  lightDarkBtn.appendChild(lightDarkIcon);
  lightDarkBtn.appendChild(document.createTextNode("Light/Dark"));

  navbar.appendChild(homeBtn);
  navbar.appendChild(backBtn);
  navbar.appendChild(fwdBtn);
  navbar.appendChild(favBtn);
  navbar.appendChild(lightDarkBtn);

  // Address Bar
  const addressBar = document.createElement("div");
  addressBar.className = "certs-address-bar";

  const addrLabel = document.createElement("span");
  addrLabel.textContent = "Address";
  addrLabel.style.fontSize = "11px";
  addrLabel.style.marginRight = "8px";

  const addrIcon = document.createElement("img");
  addrIcon.src = "/assets/icons/go.webp";
  addrIcon.alt = "";
  addrIcon.style.width = "14px";
  addrIcon.style.height = "14px";
  addrIcon.style.marginRight = "4px";

  const addrInput = document.createElement("input");
  addrInput.type = "text";
  addrInput.value = "https://www.mycertifications.com";
  addrInput.readOnly = true;
  addrInput.className = "address-input";

  addressBar.appendChild(addrLabel);
  addressBar.appendChild(addrIcon);
  addressBar.appendChild(addrInput);

  // Header section
  const header = document.createElement("header");
  header.className = "certs-header";

  const titleRow = document.createElement("div");
  titleRow.className = "certs-header-row";

  const title = document.createElement("h1");
  title.textContent = "Certifications";

  const pill = document.createElement("span");
  pill.className = "certs-header-pill";
  pill.textContent = `${CERTIFICATIONS.length} CREDENTIALS`; 

  titleRow.appendChild(title);
  titleRow.appendChild(pill);

  const subtitle = document.createElement("p");
  subtitle.className = "certs-subtitle";
  subtitle.textContent = "A curated board of credentials across cloud, data, and AI.";

  header.appendChild(titleRow);
  header.appendChild(subtitle);

  // Content area with scrolling
  const contentArea = document.createElement("div");
  contentArea.className = "certs-content-area";

  const body = document.createElement("div");
  body.className = "certs-grid";

  CERTIFICATIONS.forEach((cert, index) => {
    const card = document.createElement("article");
    card.className = "cert-card";
    card.tabIndex = 0;
    card.style.animationDelay = `${index * 0.1}s`;

    // Card header with badge image
    const cardHeader = document.createElement("div");
    cardHeader.className = "cert-card-header";

    const badgeWrapper = document.createElement("div");
    badgeWrapper.className = "cert-badge-wrapper";
    
    if (cert.badgeImage) {
      const badge = document.createElement("img");
      badge.src = cert.badgeImage;
      badge.alt = `${cert.issuer} Badge`;
      badge.className = "cert-badge-img";
      badge.onerror = () => {
        badge.style.display = "none";
        const fallback = document.createElement("div");
        fallback.className = "cert-badge-fallback";
        fallback.textContent = cert.providerTag.charAt(0);
        badgeWrapper.appendChild(fallback);
      };
      badgeWrapper.appendChild(badge);
    } else {
      const fallback = document.createElement("div");
      fallback.className = "cert-badge-fallback";
      fallback.textContent = cert.providerTag.charAt(0);
      badgeWrapper.appendChild(fallback);
    }

    const headerInfo = document.createElement("div");
    headerInfo.className = "cert-header-info";

    const issuerBadge = document.createElement("div");
    issuerBadge.className = "cert-issuer-badge";
    issuerBadge.textContent = cert.providerTag;

    const dateBadge = document.createElement("div");
    dateBadge.className = "cert-date-badge";
    dateBadge.textContent = cert.date;

    headerInfo.appendChild(issuerBadge);
    headerInfo.appendChild(dateBadge);

    cardHeader.appendChild(badgeWrapper);
    cardHeader.appendChild(headerInfo);

    // Card body
    const cardBody = document.createElement("div");
    cardBody.className = "cert-card-body";

    const name = document.createElement("h2");
    name.className = "cert-card-title";
    name.textContent = cert.name;

    const issuerText = document.createElement("div");
    issuerText.className = "cert-card-issuer";
    issuerText.innerHTML = `<strong>Issued by:</strong> ${cert.issuer}`;

    if (cert.description) {
      const description = document.createElement("p");
      description.className = "cert-card-description";
      description.textContent = cert.description;
      cardBody.appendChild(name);
      cardBody.appendChild(issuerText);
      cardBody.appendChild(description);
    } else {
      cardBody.appendChild(name);
      cardBody.appendChild(issuerText);
    }

    // Topics section
    const topicsSection = document.createElement("div");
    topicsSection.className = "cert-topics-section";
    
    const topicsLabel = document.createElement("div");
    topicsLabel.className = "cert-topics-label";
    topicsLabel.textContent = "Skills:";
    
    const topicRow = document.createElement("div");
    topicRow.className = "cert-card-topics";
    cert.topics.forEach((topic) => {
      const chip = document.createElement("span");
      chip.className = "cert-chip";
      chip.textContent = topic;
      topicRow.appendChild(chip);
    });

    topicsSection.appendChild(topicsLabel);
    topicsSection.appendChild(topicRow);

    // Card footer with action button
    const footer = document.createElement("div");
    footer.className = "cert-card-footer";

    if (cert.verifyUrl) {
      const button = document.createElement("button");
      button.className = "cert-card-cta";
      button.type = "button";
      button.innerHTML = `<span class="cta-icon"></span><span>View Certificate</span>`;

      const open = () => window.open(cert.verifyUrl!, "_blank", "noopener,noreferrer");
      button.addEventListener("click", open);
      button.addEventListener("keydown", (ev: KeyboardEvent) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          open();
        }
      });

      footer.appendChild(button);
    }

    card.appendChild(cardHeader);
    card.appendChild(cardBody);
    card.appendChild(topicsSection);
    card.appendChild(footer);

    // Add hover effect
    card.addEventListener("mouseenter", () => {
      card.style.transform = "translateY(-4px)";
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "translateY(0)";
    });

    body.appendChild(card);
  });

  contentArea.appendChild(header);
  contentArea.appendChild(body);

  shell.appendChild(menubar);
  shell.appendChild(navbar);
  shell.appendChild(addressBar);
  shell.appendChild(contentArea);
  root.appendChild(shell);
}
