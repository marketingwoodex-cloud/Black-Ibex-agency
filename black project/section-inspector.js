// Woodex Section Inspector Tool
// Add this to the preview to see and edit sections

(function () {
  "use strict";

  // Create floating panel
  const panel = document.createElement("div");
  panel.id = "woodex-inspector";
  panel.style.cssText = `
    position: fixed;
    top: 80px;
    right: 20px;
    width: 320px;
    max-height: 80vh;
    background: #111;
    color: #fff;
    border: 1px solid rgba(255,255,255,0.2);
    border-radius: 12px;
    z-index: 99999;
    font-family: -apple-system, sans-serif;
    font-size: 13px;
    overflow: hidden;
    box-shadow: 0 10px 40px rgba(0,0,0,0.5);
    transition: transform 0.3s ease;
  `;

  // Header
  panel.innerHTML = `
    <div style="padding: 16px; border-bottom: 1px solid rgba(255,255,255,0.1); display: flex; justify-content: space-between; align-items: center;">
      <strong style="font-size: 14px; letter-spacing: 0.05em;">SECTION INSPECTOR</strong>
      <button id="inspector-close" style="background: none; border: none; color: #888; cursor: pointer; font-size: 18px; padding: 0 4px;">×</button>
    </div>
    <div id="inspector-list" style="padding: 12px; overflow-y: auto; max-height: calc(80vh - 60px);"></div>
    <div style="padding: 12px; border-top: 1px solid rgba(255,255,255,0.1); font-size: 11px; color: #666; text-align: center;">
      Click a section to jump → Scroll to edit
    </div>
  `;

  document.body.appendChild(panel);

  // Close button
  document.getElementById("inspector-close").onclick = () => panel.remove();

  // Find all sections
  const sections = [
    { id: "top", name: "Hero", selector: ".hero, #top" },
    { id: "approach", name: "Approach", selector: ".approach, #approach" },
    { id: "services", name: "Services", selector: ".svc, #services" },
    { id: "work", name: "Portfolio/3D→Reality", selector: ".wipe, #work" },
    { id: "portfolio", name: "Portfolio Grid", selector: ".pf, #portfolio" },
    { id: "process", name: "Process", selector: ".proc, #process" },
    { id: "journal", name: "Journal", selector: ".jr, #journal" },
    { id: "contact", name: "Footer/Contact", selector: ".foot, #contact" },
  ];

  const list = document.getElementById("inspector-list");

  sections.forEach((sec) => {
    const el = document.querySelector(sec.selector);
    if (!el) return;

    const item = document.createElement("div");
    item.style.cssText = `
      padding: 12px;
      margin-bottom: 8px;
      background: rgba(255,255,255,0.05);
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.2s;
    `;
    item.innerHTML = `
      <div style="font-weight: 500; margin-bottom: 4px;">${sec.name}</div>
      <div style="font-size: 11px; color: #888; font-family: monospace;">${sec.id}</div>
    `;
    item.onmouseenter = () => {
      el.style.outline = "2px solid #fff";
      el.style.outlineOffset = "2px";
    };
    item.onmouseleave = () => {
      el.style.outline = "none";
    };
    item.onclick = () => {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      el.style.transition = "background 0.3s";
      el.style.background = "rgba(255,255,255,0.1)";
      setTimeout(() => {
        el.style.background = "";
      }, 1000);
    };
    list.appendChild(item);
  });

  // Add toggle button
  const toggleBtn = document.createElement("button");
  toggleBtn.id = "inspector-toggle";
  toggleBtn.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    width: 44px;
    height: 44px;
    background: #111;
    color: #fff;
    border: 1px solid rgba(255,255,255,0.3);
    border-radius: 50%;
    cursor: pointer;
    z-index: 99998;
    font-size: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4px 12px rgba(0,0,0,0.3);
    transition: transform 0.2s;
  `;
  toggleBtn.innerHTML = "🔍";
  toggleBtn.onclick = () => {
    panel.style.transform =
      panel.style.transform === "scale(0.95)" ? "scale(1)" : "scale(0.95)";
    panel.style.opacity =
      panel.style.opacity === "0" ? "1" : panel.style.opacity;
  };
  document.body.appendChild(toggleBtn);

  // Keyboard shortcut: press 'I' to toggle
  document.addEventListener("keydown", (e) => {
    if (e.key === "i" || e.key === "I") {
      if (
        document.activeElement.tagName === "INPUT" ||
        document.activeElement.tagName === "TEXTAREA"
      )
        return;
      panel.style.display = panel.style.display === "none" ? "block" : "none";
    }
  });

  console.log(
    "%c🔍 Woodex Section Inspector Loaded",
    "color: #fff; background: #111; padding: 8px 12px; border-radius: 4px;",
  );
  console.log('Press "I" to toggle the inspector panel');
})();
