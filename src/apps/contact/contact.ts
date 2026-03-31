
export async function mountContactApp(root: HTMLElement): Promise<HTMLElement> {
  console.debug("mountContactApp called, root:", root);


  if (typeof (window as any).emailjs !== 'undefined') {
    (window as any).emailjs.init('hbvt9Ct6mX6AHUjZ8'); 
  }

  root.innerHTML = "";
  root.classList.add("contact-app-root");

  const container = document.createElement("div");
  container.className = "contact-app";

  const menubar = document.createElement("div");
  menubar.className = "contact-menubar";
  
  const menuItems = ["File", "Edit", "View", "Tools", "Help"];
  menuItems.forEach((item, index) => {
    const menuItem = document.createElement("div");
    menuItem.className = "menu-item";
    if (index >= 2) {
      menuItem.style.color = "#999"; 
    }
    menuItem.textContent = item;
    menubar.appendChild(menuItem);
  });

  const helpIcon = document.createElement("div");
  helpIcon.className = "menu-help-icon";
  helpIcon.innerHTML = "?";
  helpIcon.style.marginLeft = "auto";
  menubar.appendChild(helpIcon);

  const toolbar = document.createElement("div");
  toolbar.className = "contact-toolbar";

  const toolButton = (text: string, iconSrc?: string, isSpecial = false) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "tool-btn";
    b.title = text;

    if (iconSrc) {
      const img = document.createElement("img");
      img.src = iconSrc;
      img.alt = text;
      img.style.width = "16px";
      img.style.height = "16px";
      b.appendChild(img);
    } else {
      const span = document.createElement("span");
      span.style.fontSize = "14px";
      span.textContent = "📧";
      b.appendChild(span);
    }

    const label = document.createElement("span");
    label.textContent = text;
    label.style.marginLeft = "4px";
    label.style.fontSize = "11px";
    b.appendChild(label);

    if (isSpecial) {
      b.style.marginLeft = "auto";
      b.style.background = "#f0f8ff";
      b.style.border = "1px solid #5b9dd9";
    }

    return b;
  };

  const sendBtn = toolButton("Send Message");
  const newBtn = toolButton("New Message");
  
  // Separator icons (scissors, clipboard, etc.)
  const createIconBtn = (emoji: string) => {
    const b = document.createElement("button");
    b.className = "tool-icon-btn";
    b.innerHTML = emoji;
    b.style.fontSize = "16px";
    return b;
  };

  const sep1 = document.createElement("div");
  sep1.className = "toolbar-separator";
  
  const scissorsBtn = createIconBtn("✂️");
  const clipboardBtn = createIconBtn("📋");
  const pasteBtn = createIconBtn("📄");

  const linkedinBtn = document.createElement("button");
  linkedinBtn.className = "tool-btn linkedin-btn";
  linkedinBtn.style.marginLeft = "auto";
  linkedinBtn.style.background = "#0077b5";
  linkedinBtn.style.color = "white";
  linkedinBtn.style.border = "1px solid #005582";
  linkedinBtn.style.display = "flex";
  linkedinBtn.style.alignItems = "center";
  linkedinBtn.style.gap = "6px";
  linkedinBtn.style.padding = "4px 12px";

  const linkedinIcon = document.createElement("img");
  linkedinIcon.src = "/assets/icons/linkedin.webp";
  linkedinIcon.alt = "LinkedIn";
  linkedinIcon.style.width = "20px";
  linkedinIcon.style.height = "20px";

  const linkedinText = document.createElement("span");
  linkedinText.textContent = "LinkedIn";
  linkedinText.style.fontSize = "11px";
  linkedinText.style.fontWeight = "600";

  linkedinBtn.appendChild(linkedinIcon);
  linkedinBtn.appendChild(linkedinText);

  toolbar.appendChild(sendBtn);
  toolbar.appendChild(newBtn);
  toolbar.appendChild(sep1);
  toolbar.appendChild(scissorsBtn);
  toolbar.appendChild(clipboardBtn);
  toolbar.appendChild(pasteBtn);
  toolbar.appendChild(linkedinBtn);

  const body = document.createElement("div");
  body.className = "contact-body";

  const form = document.createElement("form");
  form.className = "contact-form";
  form.action = "#";

  const mkRow = (labelText: string, control: HTMLElement) => {
    const row = document.createElement("div");
    row.className = "form-row";
    
    const label = document.createElement("label");
    label.textContent = labelText;
    label.className = "form-label";
    
    row.appendChild(label);
    row.appendChild(control);
    return row;
  };

  // To field
  const toInput = document.createElement("input");
  toInput.type = "text";
  toInput.value = "Kaushik K <kaushi00007@gmail.com>";
  toInput.readOnly = true;
  toInput.className = "contact-input";
  const toRow = mkRow("To:", toInput);

  // From field
  const fromInput = document.createElement("input");
  fromInput.type = "email";
  fromInput.placeholder = "Your email address";
  fromInput.className = "contact-input";
  const fromRow = mkRow("From:", fromInput);

  // Subject field
  const subjInput = document.createElement("input");
  subjInput.type = "text";
  subjInput.placeholder = "Subject of your message";
  subjInput.className = "contact-input";
  const subjRow = mkRow("Subject:", subjInput);

  // Message area with label
  const msgRow = document.createElement("div");
  msgRow.className = "form-row textarea-row";
  
  const msgLabel = document.createElement("label");
  msgLabel.textContent = "Message:";
  msgLabel.className = "form-label";
  
  const msgArea = document.createElement("textarea");
  msgArea.placeholder = "Write your message here";
  msgArea.className = "contact-textarea";
  
  msgRow.appendChild(msgLabel);
  msgRow.appendChild(msgArea);

  form.appendChild(toRow);
  form.appendChild(fromRow);
  form.appendChild(subjRow);
  form.appendChild(msgRow);

  body.appendChild(form);

  const statusbar = document.createElement("div");
  statusbar.className = "contact-statusbar";
  statusbar.textContent = "Compose a message to kaushik";

  container.appendChild(menubar);
  container.appendChild(toolbar);
  container.appendChild(body);
  container.appendChild(statusbar);
  root.appendChild(container);

  // focus root for keyboard handling
  setTimeout(() => {
    try {
      root.focus();
    } catch {}
  }, 0);


  async function doSend(): Promise<void> {
    const fromVal = (fromInput.value || "").trim();
    const subjectVal = (subjInput.value || "").trim();
    const bodyVal = (msgArea.value || "").trim();

    if (!fromVal) {
      alert("Please provide your email address.");
      fromInput.focus();
      return;
    }
    if (!bodyVal) {
      alert("Please write a message before sending.");
      msgArea.focus();
      return;
    }

    // Disable send button and show loading state
    sendBtn.disabled = true;
    const originalText = sendBtn.textContent;
    sendBtn.textContent = "Sending...";
    statusbar.textContent = "Sending message...";

    console.debug("contact: send", { from: fromVal, subject: subjectVal });

    try {
      // Sending email using EmailJS
      if (typeof (window as any).emailjs !== 'undefined') {
        const templateParams = {
          from_email: fromVal,
          subject: subjectVal || "No Subject",
          message: bodyVal,
          to_email: "kaushi00007@gmail.com"
        };

        await (window as any).emailjs.send(
          'service_5i0mn47',      // Replace with your EmailJS Service ID
          'template_ng7pmv7',     // Replace with your EmailJS Template ID
          templateParams
        );

        statusbar.textContent = "Message sent successfully!";
        statusbar.style.color = "#008000";
        
        alert("Message sent successfully! Thank you for contacting me.");
        
        subjInput.value = "";
        fromInput.value = "";
        msgArea.value = "";
        
        setTimeout(() => {
          window.dispatchEvent(new CustomEvent("xp-close-window", { detail: { id: "contact" } }));
        }, 1500);
      } else {
        throw new Error("EmailJS not loaded");
      }
    } catch (error) {
      console.error("Failed to send email:", error);
      statusbar.textContent = "Failed to send message. Please try again.";
      statusbar.style.color = "#ff0000";
      alert("Failed to send message. Please try again or contact me directly at kaushi00007@gmail.com");
    } finally {
      sendBtn.disabled = false;
      sendBtn.textContent = originalText || "Send Message";
      
      setTimeout(() => {
        statusbar.textContent = "Compose a message to kaushik";
        statusbar.style.color = "";
      }, 3000);
    }
  }

  sendBtn.addEventListener("click", () => {
    void doSend();
  });

  newBtn.addEventListener("click", () => {
    subjInput.value = "";
    fromInput.value = "";
    msgArea.value = "";
    fromInput.focus();
  });

  linkedinBtn.addEventListener("click", () => {
    window.open("https://www.linkedin.com/in/kaushik-k-dev/", "_blank", "noopener,noreferrer");
  });

  console.debug("mountContactApp finished, appended UI elements");
  return root;
}

