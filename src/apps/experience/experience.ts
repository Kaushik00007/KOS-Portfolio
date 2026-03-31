import "../../styles/xp.css";
import "./experience.css";

type WorkExperience = {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  duration: string;
  logo: string;
  logoColor: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
  achievements: string[];
  type: "Full-time" | "Part-time" | "Internship" | "Freelance";
  industry: string;
  companyUrl?: string;
};

const WORK_EXPERIENCES: WorkExperience[] = [
  {
    id: "exp1",
    company: "EyeQ Dot Net Pvt Ltd ",
    position: "Full Stack Developer Intern",
    location: "Mangalore, India",
    startDate: "Jan 2026",
    endDate: "Jun 2026",
    duration: "6 months",
    logo: "https://yt3.googleusercontent.com/Rdup0d44uBKbH7QNflEiHLaJ3gnjq0kA_mgIvGg2f0vYRxffWMA3VVNps-Ayka4oyyRBBIY5=s900-c-k-c0x00ffffff-no-rj",
    logoColor: "#000000ff",
    description: "Leading the development of enterprise-scale web applications using modern technologies.",
    responsibilities: [
      "Working as a Full Stack Developer Intern on real-world web applications.",
      "Developing and maintaining front-end features using modern UI frameworks.",
      "Building and integrating backend APIs and handling database operations.",
      "Collaborating with team members to implement features, fix bugs, and improve performance."
    ],
    technologies: ["React", "TypeScript", "Node.js", "AWS", "Docker", "GraphQL"],
    achievements: [
      "Reduced application load time by 45% through optimization",
      "Successfully delivered 3 major product releases ahead of schedule",
      "Implemented automated testing increasing code coverage to 85%"
    ],
    type: "Internship",
    industry: "Technology",
    companyUrl: "https://www.eyeqdotnet.com/"
  },
  {
    id: "exp2",
    company: "Google Cloud Skills Boost",
    position: "Google Cloud Arcade Participant",
    location: "Mangalore, India",
    startDate: "Jan 2025",
    endDate: "Dec 2025",
    duration: "1 year",
    logo: "https://tse1.mm.bing.net/th/id/OIP.PQpdihG3_G8wf37h3Z2uPwHaF-?rs=1&pid=ImgDetMain&o=7&rm=3",
    logoColor: "#c87800ff",
    description: "Participated in the Google Cloud Arcade Facilitator Program 2025, completing a series of hands-on labs, quests, and skill challenges on Google Cloud Skills Boost. Earned the Google Cloud Arcade Legend badge for outstanding performance and consistency.",
    responsibilities: [
      "Gained practical experience with core cloud services including Compute Engine, BigQuery, Cloud Storage, and AI/ML APIs.",
      "Developed problem-solving and deployment skills through real-time cloud challenges.",
    ],
    technologies: ["GCP", "Cloud Computing", "BigQuery", "Cloud Storage", "Looker", "AI/ML APIs"],
    achievements: [
      "Achieved the highest milestone in the Google Cloud Arcade program by completing multiple hands-on labs and real-world cloud challenges.",
      " Demonstrated advanced skills in cloud infrastructure, serverless computing, IAM, BigQuery, Cloud Functions, and deployment strategies on GCP. ",
    ],
    type: "Part-time",
    industry: "Software Development"
  },
  {
  id: "exp3",
  company: "Edunet Foundation (in collaboration with AICTE)",
  position: "Artificial Intelligence & Machine Learning Intern",
  location: "Remote",
  startDate: "18 Jun 2025",
  endDate: "30 Jul 2025",
  duration: "6 weeks",
  logo: "https://pbs.twimg.com/profile_images/1498894772735414274/enu4Xq3F_400x400.jpg",
  logoColor: "#2F5BEA",
  description: "Completed a 6-week internship focused on core concepts and practical exposure in Artificial Intelligence and Machine Learning.",
  responsibilities: [
    "Learned fundamentals of Artificial Intelligence and Machine Learning",
    "Worked on hands-on exercises and guided projects",
    "Explored real-world applications of AI and ML concepts",
    "Participated actively in training sessions and assessments"
  ],
  technologies: [
    "Python",
    "Machine Learning",
    "Artificial Intelligence",
    "Data Analysis",
    "Basic Model Training"
  ],
  achievements: [
    "Successfully completed AI & ML internship certified by Edunet Foundation",
    "Internship conducted in collaboration with AICTE",
    "Demonstrated consistent participation and engagement throughout the program"
  ],
  type: "Internship",
  industry: "Education & Training"
  },

  {
  id: "exp4",
  company: "Softionik",
  position: "Full-Stack Web Development Intern",
  location: "Mangaluru, Karnataka, India",
  startDate: "May 2025",
  endDate: "Jun 2025",
  duration: "2 months",
  type: "Internship",
  logo: "https://media.licdn.com/dms/image/v2/C510BAQFPdvNT6jwiYw/company-logo_200_200/company-logo_200_200/0/1630568683884/softionik_logo?e=2147483647&v=beta&t=b5_PLvrLlBpDWQckMB5CrrjOo3_Ui2ZUfQv-3Q5M9Uk",
  logoColor: "#fbfbfcff",
  description: "Worked as a Full-Stack Web Development Intern, contributing to the development of a task management platform using modern web technologies.",
  responsibilities: [
    "Developed a task management platform using the MERN stack and Next.js with dynamic and responsive UI/UX",
    "Built and tested RESTful APIs using Node.js, Express, and Postman",
    "Collaborated in agile-style sprints on real-time dashboards and user authentication features",
    "Integrated frontend and backend components and performed component-level debugging",
    "Conducted database testing and optimization"
  ],
  technologies: [
    "MongoDB",
    "Express.js",
    "React",
    "Node.js",
    "Next.js",
    "REST APIs",
    "Postman",
    "JavaScript"
  ],
  achievements: [
    "Improved MongoDB query performance by approximately 30%",
    "Contributed to a production-ready task management platform",
    "Gained hands-on experience in full-stack development and agile workflows"
  ],
  industry: "Software Development"
},
{
  id: "exp5",
  company: "EY Global Delivery Services (in collaboration with Edunet Foundation & AICTE)",
  position: "Web Development Intern (MERN Stack)",
  location: "Remote",
  startDate: "Feb 2025",
  endDate: "Mar 2025",
  duration: "6 weeks",
  type: "Internship",
  logo: "data:image/png;base64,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",
  logoColor: "#FFD500",
  description: "Successfully completed a 6-week internship focused on building modern web applications using the MERN stack under the Next Gen Employability Program.",
  responsibilities: [
    "Built modern web applications using the MERN stack",
    "Worked on full-stack development including frontend, backend, and database integration",
    "Learned industry-aligned development practices through guided training",
    "Applied concepts of scalable and maintainable web application design"
  ],
  technologies: [
    "MongoDB",
    "Express.js",
    "React",
    "Node.js",
    "JavaScript",
    "REST APIs"
  ],
  achievements: [
    "Awarded Certificate of Appreciation for successful internship completion",
    "Internship conducted in collaboration with EY Global Delivery Services and AICTE",
    "Completed training under the Next Gen Employability Program"
  ],
  industry: "Software Development"
}
];

export function mountExperienceApp(root: HTMLElement): void {
  root.innerHTML = "";
  root.classList.add("exp-app-root");

  const shell = document.createElement("div");
  shell.className = "exp-app";

  // XP-style Menu Bar
  const menubar = document.createElement("div");
  menubar.className = "exp-menubar";
  
  const menuItems = ["File", "Edit", "View", "Favorites", "Tools", "Help"];
  menuItems.forEach((item, idx) => {
    const menuItem = document.createElement("div");
    menuItem.className = "menu-item";
    menuItem.textContent = item;
    if (idx >= 4) menuItem.style.color = "#999";
    menubar.appendChild(menuItem);
  });

  // XP-style Toolbar
  const toolbar = document.createElement("div");
  toolbar.className = "exp-toolbar";

  const createToolBtn = (label: string, icon: string) => {
    const btn = document.createElement("button");
    btn.className = "exp-tool-btn";
    btn.innerHTML = `<span class="tool-icon">${icon}</span><span class="tool-label">${label}</span>`;
    return btn;
  };

  toolbar.appendChild(createToolBtn("Timeline", "📅"));
  toolbar.appendChild(createToolBtn("Companies", "🏢"));
  toolbar.appendChild(createToolBtn("Export", "💾"));
  toolbar.appendChild(createToolBtn("Print", "🖨️"));

  // Header section
  const header = document.createElement("header");
  header.className = "exp-header";

  const titleRow = document.createElement("div");
  titleRow.className = "exp-header-row";

  const title = document.createElement("h1");
  title.textContent = "Work Experience";

  const statsContainer = document.createElement("div");
  statsContainer.className = "exp-stats";
  
  const totalYears = WORK_EXPERIENCES.reduce((acc, exp) => {
    const years = parseFloat(exp.duration);
    return acc + (isNaN(years) ? 0 : years);
  }, 0);

  statsContainer.innerHTML = `
    <span class="exp-stat-pill">${WORK_EXPERIENCES.length} Positions</span>
    <span class="exp-stat-pill">${totalYears.toFixed(1)} Years</span>
  `;

  titleRow.appendChild(title);
  titleRow.appendChild(statsContainer);

  const subtitle = document.createElement("p");
  subtitle.className = "exp-subtitle";
  subtitle.textContent = "Professional journey across diverse tech companies and roles.";

  header.appendChild(titleRow);
  header.appendChild(subtitle);

  // Filter buttons
  const filterBar = document.createElement("div");
  filterBar.className = "exp-filter-bar";

  const filters = ["All", "Full-time", "Internship", "Freelance"];
  let activeFilter = "All";

  filters.forEach(filter => {
    const btn = document.createElement("button");
    btn.className = "exp-filter-btn";
    if (filter === activeFilter) btn.classList.add("active");
    btn.textContent = filter;
    btn.addEventListener("click", () => {
      document.querySelectorAll(".exp-filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = filter;
      renderExperiences(filter);
    });
    filterBar.appendChild(btn);
  });

  // Content area
  const contentArea = document.createElement("div");
  contentArea.className = "exp-content-area";

  const timeline = document.createElement("div");
  timeline.className = "exp-timeline";

  function renderExperiences(filter: string) {
    timeline.innerHTML = "";
    
    const filtered = filter === "All" 
      ? WORK_EXPERIENCES 
      : WORK_EXPERIENCES.filter(exp => exp.type === filter);

    if (filtered.length === 0) {
      const noResults = document.createElement("div");
      noResults.className = "exp-no-results";
      noResults.textContent = `No ${filter} positions found.`;
      timeline.appendChild(noResults);
      return;
    }

    filtered.forEach((exp, index) => {
      const card = document.createElement("article");
      card.className = "exp-card";
      card.tabIndex = 0;
      card.style.animationDelay = `${index * 0.15}s`;

      // Timeline connector
      const connector = document.createElement("div");
      connector.className = "exp-connector";
      
      const dot = document.createElement("div");
      dot.className = "exp-dot";
      dot.style.background = exp.logoColor;

      connector.appendChild(dot);
      card.appendChild(connector);

      // Card content
      const cardContent = document.createElement("div");
      cardContent.className = "exp-card-content";

      // Header with company logo
      const cardHeader = document.createElement("div");
      cardHeader.className = "exp-card-header";

      const logoWrapper = document.createElement("div");
      logoWrapper.className = "exp-logo-wrapper";
      logoWrapper.style.background = `linear-gradient(135deg, ${exp.logoColor}dd, ${exp.logoColor})`;

      const logo = document.createElement("img");
      logo.src = exp.logo;
      logo.alt = `${exp.company} logo`;
      logo.className = "exp-logo";
      logo.onerror = () => {
        logo.style.display = "none";
        const fallback = document.createElement("div");
        fallback.className = "exp-logo-fallback";
        fallback.textContent = exp.company.charAt(0);
        logoWrapper.appendChild(fallback);
      };
      logoWrapper.appendChild(logo);

      const headerInfo = document.createElement("div");
      headerInfo.className = "exp-header-info";

      const companyName = document.createElement("h2");
      companyName.className = "exp-company";
      
      if (exp.companyUrl) {
        const link = document.createElement("a");
        link.href = exp.companyUrl;
        link.target = "_blank";
        link.textContent = exp.company;
        link.className = "exp-company-link";
        companyName.appendChild(link);
      } else {
        companyName.textContent = exp.company;
      }

      const position = document.createElement("h3");
      position.className = "exp-position";
      position.textContent = exp.position;

      const metaInfo = document.createElement("div");
      metaInfo.className = "exp-meta";
      metaInfo.innerHTML = `
        <span class="exp-meta-item"><span class="exp-icon">📍</span>${exp.location}</span>
        <span class="exp-meta-item"><span class="exp-icon">📅</span>${exp.startDate} - ${exp.endDate}</span>
        <span class="exp-meta-item"><span class="exp-icon">⏱️</span>${exp.duration}</span>
        <span class="exp-type-badge" style="background: ${exp.logoColor}22; color: ${exp.logoColor};">${exp.type}</span>
      `;

      headerInfo.appendChild(companyName);
      headerInfo.appendChild(position);
      headerInfo.appendChild(metaInfo);

      cardHeader.appendChild(logoWrapper);
      cardHeader.appendChild(headerInfo);

      // Description
      const description = document.createElement("p");
      description.className = "exp-description";
      description.textContent = exp.description;

      // Sections container
      const sections = document.createElement("div");
      sections.className = "exp-sections";

      // Responsibilities
      if (exp.responsibilities.length > 0) {
        const respSection = document.createElement("div");
        respSection.className = "exp-section";
        
        const respTitle = document.createElement("h4");
        respTitle.className = "exp-section-title";
        respTitle.textContent = "Key Responsibilities";
        
        const respList = document.createElement("ul");
        respList.className = "exp-list";
        exp.responsibilities.forEach(item => {
          const li = document.createElement("li");
          li.textContent = item;
          respList.appendChild(li);
        });

        respSection.appendChild(respTitle);
        respSection.appendChild(respList);
        sections.appendChild(respSection);
      }

      // Achievements
      if (exp.achievements.length > 0) {
        const achSection = document.createElement("div");
        achSection.className = "exp-section";
        
        const achTitle = document.createElement("h4");
        achTitle.className = "exp-section-title";
        achTitle.innerHTML = `<span class="exp-icon">🏆</span> Achievements`;
        
        const achList = document.createElement("ul");
        achList.className = "exp-list exp-achievements";
        exp.achievements.forEach(item => {
          const li = document.createElement("li");
          li.textContent = item;
          achList.appendChild(li);
        });

        achSection.appendChild(achTitle);
        achSection.appendChild(achList);
        sections.appendChild(achSection);
      }

      // Technologies
      if (exp.technologies.length > 0) {
        const techSection = document.createElement("div");
        techSection.className = "exp-section";
        
        const techTitle = document.createElement("h4");
        techTitle.className = "exp-section-title";
        techTitle.textContent = "Technologies & Tools";
        
        const techTags = document.createElement("div");
        techTags.className = "exp-tech-tags";
        exp.technologies.forEach(tech => {
          const tag = document.createElement("span");
          tag.className = "exp-tech-tag";
          tag.textContent = tech;
          tag.style.borderColor = exp.logoColor;
          tag.style.color = exp.logoColor;
          techTags.appendChild(tag);
        });

        techSection.appendChild(techTitle);
        techSection.appendChild(techTags);
        sections.appendChild(techSection);
      }

      cardContent.appendChild(cardHeader);
      cardContent.appendChild(description);
      cardContent.appendChild(sections);
      card.appendChild(cardContent);

      timeline.appendChild(card);

      // Add hover effect
      card.addEventListener("mouseenter", () => {
        card.style.transform = "translateX(8px)";
      });
      
      card.addEventListener("mouseleave", () => {
        card.style.transform = "translateX(0)";
      });
    });
  }

  // Initial render
  renderExperiences("All");

  contentArea.appendChild(timeline);

  // Assemble the app
  shell.appendChild(menubar);
  shell.appendChild(toolbar);
  shell.appendChild(header);
  shell.appendChild(filterBar);
  shell.appendChild(contentArea);

  root.appendChild(shell);

  // Add scroll reveal animation
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("exp-card-visible");
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll(".exp-card").forEach((card) => {
    observer.observe(card);
  });
}
