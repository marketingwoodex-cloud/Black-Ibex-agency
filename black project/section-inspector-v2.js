// Woodex Section Inspector v2
// Paste this into browser console or load as bookmarklet

(function () {
  "use strict";

  // Remove existing inspector if any
  const existing = document.getElementById("woodex-inspector");
  if (existing) existing.remove();

  // Create floating panel
  const panel = document.createElement("div");
  panel.id = "woodex-inspector";
  panel.style.cssText = `
    position: fixed;
    top: 80px;
    right: 20px;
    width: 340px;
    max-height: 85vh;
    background: #111;
    color: #fff;
    border: 1px solid rgba(255,255,255,0.2);
    border-radius: 12px;
    z-index: 99999;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    font-size: 13px;
    overflow: hidden;
    box-shadow: 0 10px 40px rgba(0,0,0,0.5);
    transition: all 0.3s ease;
  `;

  // Panel content
  panel.innerHTML = `
    <div style="padding: 16px; border-bottom: 1px solid rgba(255,255,255,0.1); display: flex; justify-content: space-between; align-items: center; background: #1a1a1a;">
      <div>
        <strong style="font-size: 14px; letter-spacing: 0.05em; display: block;">SECTION INSPECTOR</strong>
        <span style="font-size: 11px; color: #666;">Click to jump • Hover to highlight</span>
      </div>
      <button id="inspector-close" style="background: none; border: none; color: #888; cursor: pointer; font-size: 20px; padding: 0 4px; line-height: 1;">×</button>
    </div>
    <div id="inspector-list" style="padding: 12px; overflow-y: auto; max-height: calc(85vh - 80px);"></div>
    <div style="padding: 12px; border-top: 1px solid rgba(255,255,255,0.1); font-size: 11px; color: #555; text-align: center; background: #0a0a0a;">
      Press <kbd style="background: #333; padding: 2px 6px; border-radius: 3px;">I</kbd> to toggle • Click section to edit
    </div>
  `;

  document.body.appendChild(panel);

  // Close button
  document.getElementById("inspector-close").onclick = () => {
    panel.style.display = "none";
    document.getElementById("inspector-toggle").style.display = "flex";
  };

  // Define sections to inspect
  const sections = [
    {
      id: "top",
      name: "Hero",
      selector: ".hero, #top",
      tag: "Full viewport intro",
    },
    {
      id: "approach",
      name: "Approach",
      selector: ".approach, #approach",
      tag: "3-proof grid",
    },
    {
      id: "services",
      name: "Services",
      selector: ".svc, #services",
      tag: "Service switcher",
    },
    {
      id: "work",
      name: "3D → Reality",
      selector: ".wipe, #work",
      tag: "Before/after compare",
    },
    {
      id: "portfolio",
      name: "Portfolio",
      selector: ".pf, #portfolio",
      tag: "Project grid",
    },
    {
      id: "process",
      name: "Process",
      selector: ".proc, #process",
      tag: "6 steps",
    },
    {
      id: "journal",
      name: "Journal",
      selector: ".jr, #journal",
      tag: "Blog articles",
    },
    {
      id: "contact",
      name: "Footer",
      selector: ".foot, #contact",
      tag: "Contact CTA",
    },
  ];

  const list = document.getElementById("inspector-list");

  sections.forEach((sec) => {
    const el = document.querySelector(sec.selector);
    if (!el) return;

    const item = document.createElement("div");
    item.style.cssText = `
      padding: 14px;
      margin-bottom: 8px;
      background: rgba(255,255,255,0.03);
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.2s ease;
    `;
    item.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
        <strong style="font-size: 14px;">${sec.name}</strong>
        <span style="font-size: 10px; color: #666; font-family: monospace;">#${sec.id}</span>
      </div>
      <div style="font-size: 11px; color: #888;">${sec.tag}</div>
    `;

    // Hover effects
    item.onmouseenter = () => {
      el.style.outline = "2px solid #fff";
      el.style.outlineOffset = "2px";
      el.style.transition = "outline 0.2s";
      item.style.background = "rgba(255,255,255,0.08)";
      item.style.borderColor = "rgba(255,255,255,0.3)";
    };
    item.onmouseleave = () => {
      el.style.outline = "none";
      item.style.background = "rgba(255,255,255,0.03)";
      item.style.borderColor = "rgba(255,255,255,0.08)";
    };

    // Click to jump
    item.onclick = () => {
      el.scrollIntoView({ behavior: "smooth", block: "start" });

      // Flash effect
      el.style.transition = "background 0.3s";
      el.style.background = "rgba(255,255,255,0.15)";
      setTimeout(() => {
        el.style.background = "";
      }, 800);

      // Show edit prompt
      showEditPrompt(sec.name, sec.id);
    };

    list.appendChild(item);
  });

  // Show edit prompt when section clicked
  function showEditPrompt(name, id) {
    const existingPrompt = document.getElementById("edit-prompt");
    if (existingPrompt) existingPrompt.remove();

    const prompt = document.createElement("div");
    prompt.id = "edit-prompt";
    prompt.style.cssText = `
      position: fixed;
      bottom: 30px;
      left: 50%;
      transform: translateX(-50%);
      background: #111;
      color: #fff;
      border: 1px solid rgba(255,255,255,0.3);
      border-radius: 12px;
      padding: 16px 24px;
      z-index: 99999;
      font-size: 14px;
      box-shadow: 0 8px 32px rgba(0,0,0,0.5);
      display: flex;
      align-items: center;
      gap: 12px;
      animation: slideUp 0.3s ease;
    `;
    prompt.innerHTML = `
      <span style="font-weight: 500;">Editing: <strong style="color: #888;">${name}</strong></span>
      <span style="color: #555;">|</span>
      <span style="color: #888;">Tell me what to change</span>
    `;

    // Add animation
    const style = document.createElement("style");
    style.textContent = `
      @keyframes slideUp {
        from { transform: translateX(-50%) translateY(20px); opacity: 0; }
        to { transform: translateX(-50%) translateY(0); opacity: 1; }
      }
    `;
    document.head.appendChild(style);

    document.body.appendChild(prompt);

    // Auto-hide after 4 seconds
    setTimeout(() => {
      prompt.style.opacity = "0";
      prompt.style.transition = "opacity 0.3s";
      setTimeout(() => prompt.remove(), 300);
    }, 4000);
  }

  // Toggle button
  const toggleBtn = document.createElement("button");
  toggleBtn.id = "inspector-toggle";
  toggleBtn.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    width: 48px;
    height: 48px;
    background: #111;
    color: #fff;
    border: 1px solid rgba(255,255,255,0.3);
    border-radius: 50%;
    cursor: pointer;
    z-index: 99998;
    font-size: 22px;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4px 16px rgba(0,0,0,0.4);
    transition: all 0.2s ease;
  `;
  toggleBtn.innerHTML = "🔍";
  toggleBtn.title = "Open Section Inspector (Press I)";
  toggleBtn.onclick = () => {
    panel.style.display = panel.style.display === "none" ? "block" : "none";
    toggleBtn.style.transform =
      panel.style.display === "none" ? "scale(0.9)" : "scale(1)";
  };
  document.body.appendChild(toggleBtn);

  // Keyboard shortcut: press 'I' to toggle
  document.addEventListener("keydown", (e) => {
    if (e.key === "i" || e.key === "I") {
      // Don't toggle if typing in input
      if (
        document.activeElement.tagName === "INPUT" ||
        document.activeElement.tagName === "TEXTAREA" ||
        document.activeElement.isContentEditable
      )
        return;

      panel.style.display = panel.style.display === "none" ? "block" : "none";
      toggleBtn.style.transform =
        panel.style.display === "none" ? "scale(0.9)" : "scale(1)";
    }
  });

  // Log for debugging
  console.log(
    "%c🔍 Woodex Section Inspector v2 Loaded",
    "color: #fff; background: #111; padding: 8px 12px; border-radius: 4px; font-size: 12px;",
  );
  console.log('Press "I" to toggle the inspector panel');
  console.log("Click any section to jump and edit");
})();
