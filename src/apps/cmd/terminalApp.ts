export function mountTerminalApp(root: HTMLElement): void {
  root.innerHTML = "";
  root.classList.add("terminal-window");

  const app = document.createElement("div");
  app.className = "terminal-app";

  const output = document.createElement("div");
  output.className = "terminal-output";
  output.setAttribute("role", "log");
  output.setAttribute("aria-live", "polite");
  output.setAttribute("aria-atomic", "false");

  const inputLine = document.createElement("div");
  inputLine.className = "terminal-input-line";

  const prompt = document.createElement("span");
  prompt.className = "terminal-prompt";
  prompt.textContent = "C:\\>";

  const input = document.createElement("input");
  input.type = "text";
  input.className = "terminal-input";
  input.spellcheck = false;
  input.autocomplete = "off";

  inputLine.appendChild(prompt);
  inputLine.appendChild(input);

  app.appendChild(output);
  app.appendChild(inputLine);
  root.appendChild(app);

  // Command history
  const history: string[] = [];
  let historyIndex = -1;

  // Print welcome message
  printWelcome(output);

  // Focus input
  input.focus();
  root.addEventListener("click", () => {
    input.focus();
  });

  // Handle input
  input.addEventListener("keydown", (e: KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      const command = input.value.trim();
      
      if (command) {
        // Add to history
        history.push(command);
        historyIndex = history.length;

        // Print command
        printLine(output, `C:\\>${command}`, "terminal-command-echo");

        // Execute command
        executeCommand(output, command.toLowerCase());
      } else {
        printLine(output, "C:\\>", "terminal-command-echo");
      }

      // Clear input
      input.value = "";
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (historyIndex > 0) {
        historyIndex--;
        input.value = history[historyIndex];
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex < history.length - 1) {
        historyIndex++;
        input.value = history[historyIndex];
      } else {
        historyIndex = history.length;
        input.value = "";
      }
    }
  });
}

function printWelcome(output: HTMLElement): void {
const welcome = `<div class="terminal-line terminal-header">Kaushik XP v8.0 (Jan 2026)</div>
<div class="terminal-line terminal-subtitle">Inspired by Windows XP</div>
<div class="terminal-line">&nbsp;</div>
<div class="terminal-line">Type 'help' for a list of commands.</div>
<div class="terminal-line">Press ENTER to execute commands.</div>`;
  output.innerHTML = welcome;
}

function printLine(output: HTMLElement, text: string, className?: string): void {
  const line = document.createElement("div");
  line.className = `terminal-line ${className || ""}`;
  line.textContent = text;
  output.appendChild(line);
  
  // Auto-scroll to bottom
  output.scrollTop = output.scrollHeight;
}

function printHTML(output: HTMLElement, html: string): void {
  const wrapper = document.createElement("div");
  wrapper.innerHTML = html;
  output.appendChild(wrapper);
  
  // Auto-scroll to bottom
  output.scrollTop = output.scrollHeight;
}

function executeCommand(output: HTMLElement, command: string): void {
  const args = command.split(" ");
  const cmd = args[0];

  switch (cmd) {
    case "help":
      printHTML(output, `<div class="terminal-line">Available commands:</div>
<div class="terminal-line">&nbsp;</div>
<div class="terminal-line">  about      - Display information about me</div>
<div class="terminal-line">  projects   - View my projects</div>
<div class="terminal-line">  skills     - List my technical skills</div>
<div class="terminal-line">  contact    - Show contact information</div>
<div class="terminal-line">  experience - Display work experience</div>
<div class="terminal-line">  clear      - Clear the terminal screen</div>
<div class="terminal-line">  dir        - List directory contents</div>
<div class="terminal-line">  date       - Display current date</div>
<div class="terminal-line">  time       - Display current time</div>
<div class="terminal-line">  ver        - Display version information</div>
<div class="terminal-line">  help       - Display this help message</div>
<div class="terminal-line">&nbsp;</div>`);
      break;

    case "about":
      printHTML(output, `<div class="terminal-line">&nbsp;</div>
<div class="terminal-line terminal-success">╔════════════════════════════════════════════════════════╗</div>
<div class="terminal-line terminal-success">║               KAUSHIK K - SOFTWARE DEVELOPER        ║</div>
<div class="terminal-line terminal-success">╚════════════════════════════════════════════════════════╝</div>
<div class="terminal-line">&nbsp;</div>
<div class="terminal-line">Hi! I'm Kaushik, a passionate Software Developer specializing in</div>
<div class="terminal-line">building modern web applications with cutting edge technologies.</div>
<div class="terminal-line">&nbsp;</div>
<div class="terminal-line">🎯 Focus Areas: React, TypeScript, Node.js, Cloud Architecture</div>
<div class="terminal-line">🚀 Currently: Building innovative solutions with AI/ML integration</div>
<div class="terminal-line">💡 Passion: Creating efficient, scalable, and user-friendly apps</div>
<div class="terminal-line">&nbsp;</div>`);
      break;

    case "skills":
      printHTML(output, `<div class="terminal-line">&nbsp;</div>
<div class="terminal-line terminal-success">Technical Skills:</div>
<div class="terminal-line">&nbsp;</div>
<div class="terminal-line">Frontend:  React, TypeScript, JavaScript, HTML5, CSS3</div>
<div class="terminal-line">Backend:   Node.js, Express, Python, RESTful APIs</div>
<div class="terminal-line">Database:  MongoDB, MySQL</div>
<div class="terminal-line">Cloud:     GCP, AWS, Docker, Kubernetes, CI/CD</div>
<div class="terminal-line">AI/ML:     TensorFlow, PyTorch, OpenAI, LangChain</div>
<div class="terminal-line">Tools:     Git, Gitub, VS Code, Postman</div>
<div class="terminal-line">&nbsp;</div>`);
      break;

    case "projects":
      printHTML(output, `<div class="terminal-line">&nbsp;</div>
<div class="terminal-line terminal-success">Featured Projects:</div>
<div class="terminal-line">&nbsp;</div>
<div class="terminal-line">1. AI-Powered Task Manager</div>
<div class="terminal-line">   - Smart task organization with ML recommendations</div>
<div class="terminal-line">   - Stack: React, Node.js, TensorFlow, MongoDB</div>
<div class="terminal-line">&nbsp;</div>
<div class="terminal-line">2. Real-Time Collaboration Platform</div>
<div class="terminal-line">   - WebSocket-based team collaboration tool</div>
<div class="terminal-line">   - Stack: React, Socket.io, Redis, PostgreSQL</div>
<div class="terminal-line">&nbsp;</div>
<div class="terminal-line">3. Cloud-Native E-Commerce</div>
<div class="terminal-line">   - Scalable microservices architecture</div>
<div class="terminal-line">   - Stack: Next.js, Node.js, Docker, AWS</div>
<div class="terminal-line">&nbsp;</div>
<div class="terminal-line">Type 'open projects' to view in Projects window...</div>
<div class="terminal-line">&nbsp;</div>`);
      break;

    case "experience":
      printHTML(output, `<div class="terminal-line">&nbsp;</div>
<div class="terminal-line terminal-success">Work Experience:</div>
<div class="terminal-line">&nbsp;</div>
<div class="terminal-line">Full Stack Developer | Tech Company (2022 - Present)</div>
<div class="terminal-line">- Led development of enterprise web applications</div>
<div class="terminal-line">- Implemented CI/CD pipelines and cloud infrastructure</div>
<div class="terminal-line">&nbsp;</div>
<div class="terminal-line">Software Engineer Intern | Startup (2021 - 2022)</div>
<div class="terminal-line">- Built responsive frontend components with React</div>
<div class="terminal-line">- Optimized database queries and API performance</div>
<div class="terminal-line">&nbsp;</div>
<div class="terminal-line">Type 'open experience' to view detailed timeline...</div>
<div class="terminal-line">&nbsp;</div>`);
      break;

    case "contact":
      printHTML(output, `<div class="terminal-line">&nbsp;</div>
<div class="terminal-line terminal-success">Contact Information:</div>
<div class="terminal-line">&nbsp;</div>
<div class="terminal-line">📧 Email:    kaushi00007@gmail.com</div>
<div class="terminal-line">🔗 LinkedIn: linkedin.com/in/kaushik-k-dev</div>
<div class="terminal-line">💻 GitHub:   github.com/Kaushik00007</div>
<div class="terminal-line">🌐 Portfolio: kaushik.dev</div>
<div class="terminal-line">&nbsp;</div>
<div class="terminal-line">Feel free to reach out for collaborations or opportunities!</div>
<div class="terminal-line">&nbsp;</div>`);
      break;

    case "clear":
    case "cls":
      output.innerHTML = "";
      break;

    case "dir":
      printHTML(output, `<div class="terminal-line">&nbsp;</div>
<div class="terminal-line"> Volume in drive C is PORTFOLIO</div>
<div class="terminal-line"> Volume Serial Number is 1A2B-3C4D</div>
<div class="terminal-line">&nbsp;</div>
<div class="terminal-line"> Directory of C:\\Portfolio</div>
<div class="terminal-line">&nbsp;</div>
<div class="terminal-line">12/01/2025  10:30 AM    &lt;DIR&gt;          Projects</div>
<div class="terminal-line">12/01/2025  10:30 AM    &lt;DIR&gt;          Experience</div>
<div class="terminal-line">12/01/2025  10:30 AM    &lt;DIR&gt;          Certifications</div>
<div class="terminal-line">12/01/2025  10:30 AM    &lt;DIR&gt;          About</div>
<div class="terminal-line">12/01/2025  10:30 AM    &lt;DIR&gt;          Contact</div>
<div class="terminal-line">12/01/2025  10:30 AM         4,096    Resume.pdf</div>
<div class="terminal-line">               1 File(s)          4,096 bytes</div>
<div class="terminal-line">               5 Dir(s)   1,073,741,824 bytes free</div>
<div class="terminal-line">&nbsp;</div>`);
      break;

    case "date":
      const dateStr = new Date().toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      });
      printLine(output, "");
      printLine(output, `The current date is: ${dateStr}`);
      printLine(output, "");
      break;

    case "time":
      const timeStr = new Date().toLocaleTimeString("en-US");
      printLine(output, "");
      printLine(output, `The current time is: ${timeStr}`);
      printLine(output, "");
      break;

    case "ver":
    case "version":
      printLine(output, "");
      printLine(output, "Kaushik XP v8.0 (Jan 2026)");
      printLine(output, "Portfolio Terminal Emulator");
      printLine(output, "Inspired by Windows XP Command Prompt");
      printLine(output, "");
      break;

    case "open":
      if (args[1] === "projects") {
        printLine(output, "");
        printLine(output, "Opening Projects window...");
        printLine(output, "");
        window.dispatchEvent(new CustomEvent("xp-open-app", { detail: { appId: "projects" } }));
      } else if (args[1] === "experience") {
        printLine(output, "");
        printLine(output, "Opening Experience window...");
        printLine(output, "");
        window.dispatchEvent(new CustomEvent("xp-open-app", { detail: { appId: "experience" } }));
      } else if (args[1] === "contact") {
        printLine(output, "");
        printLine(output, "Opening Contact window...");
        printLine(output, "");
        window.dispatchEvent(new CustomEvent("xp-open-app", { detail: { appId: "contact" } }));
      } else {
        printLine(output, "");
        printLine(output, `'${args[1] || ""}' is not recognized. Try: open projects, open experience, or open contact`);
        printLine(output, "");
      }
      break;

    case "exit":
      printLine(output, "");
      printLine(output, "Closing Command Prompt...");
      printLine(output, "");
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent("xp-close-window"));
      }, 500);
      break;

    case "":
      break;

    default:
      printLine(output, "");
      printLine(output, `'${command}' is not recognized as an internal or external command,`);
      printLine(output, `operable program or batch file.`);
      printLine(output, "");
      printLine(output, "Type 'help' for a list of available commands.");
      printLine(output, "");
      break;
  }
}
