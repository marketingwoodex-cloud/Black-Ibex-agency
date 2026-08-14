// Woodex Element Inspector — "Add to Chat" Feature
// Similar to Claude Code's element picker

(function () {
  "use strict";

  // Remove existing
  const existing = document.getElementById("element-inspector");
  if (existing) existing.remove();

  // Create panel
  const panel = document.createElement("div");
  panel.id = "element-inspector";
  panel.style.cssText = `
    position: fixed;
    top: 80px;
    right: 20px;
    width: 380px;
    background: #1a1a1a;
    color: #fff;
    border: 1px solid rgba(255,255,255,0.2);
    border-radius: 12px;
    z-index: 99999;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    font-size: 13px;
    overflow: hidden;
    box-shadow: 0 10px 40px rgba(0,0,0,0.5);
  `;

  panel.innerHTML = `
    <div style="padding: 14px 16px; border-bottom: 1px solid rgba(255,255,255,0.1); display: flex; justify-content: space-between; align-items: center; background: #222;">
      <div>
        <strong style="font-size: 13px; letter-spacing: 0.05em; display: block;">ELEMENT INSPECTOR</strong>
        <span style="font-size: 11px; color: #666;">Click mode: <span id="click-mode-status" style="color: #888;">OFF</span></span>
      </div>
      <button id="inspector-close" style="background: none; border: none; color: #888; cursor: pointer; font-size: 20px; padding: 0 4px; line-height: 1;">×</button>
    </div>
    
    <div style="padding: 12px; border-bottom: 1px solid rgba(255,255,255,0.1);">
      <button id="toggle-click-mode" style="width: 100%; padding: 10px; background: #333; color: #fff; border: 1px solid rgba(255,255,255,0.2); border-radius: 6px; cursor: pointer; font-size: 13px; transition: all 0.2s;">
        🖱️ Enable Click Mode (Press C)
      </button>
    </div>
    
    <div id="selected-element" style="padding: 12px; border-bottom: 1px solid rgba(255,255,255,0.1); min-height: 60px;">
      <div style="font-size: 11px; color: #666; margin-bottom: 8px; text-transform: uppercase; letter-spacing: 0.05em;">Selected Element</div>
      <div id="element-info" style="font-family: monospace; font-size: 12px; color: #888;">Click an element to inspect it</div>
    </div>
    
    <div id="element-actions" style="padding: 12px; display: none; border-bottom: 1px solid rgba(255,255,255,0.1);">
      <div style="font-size: 11px; color: #666; margin-bottom: 8px; text-transform: uppercase; letter-spacing: 0.05em;">Actions</div>
      <button id="copy-selector" style="width: 100%; padding: 8px; background: #2563eb; color: #fff; border: none; border-radius: 6px; cursor: pointer; font-size: 12px; margin-bottom: 8px;">📋 Copy CSS Selector</button>
      <button id="send-to-chat" style="width: 100%; padding: 8px; background: #16a34a; color: #fff; border: none; border-radius: 6px; cursor: pointer; font-size: 12px;">💬 Send to Chat</button>
    </div>
    
    <div style="padding: 12px; font-size: 11px; color: #555; background: #111;">
      <strong style="color: #888;">How to use:</strong><br>
      1. Click "Enable Click Mode"<br>
      2. Hover over elements to highlight them<br>
      3. Click to select and inspect<br>
      4. Use "Send to Chat" to tell me what to change
    </div>
  `;

  document.body.appendChild(panel);

  // State
  let clickMode = false;
  let selectedElement = null;

  // Close button
  document.getElementById("inspector-close").onclick = () => {
    panel.style.display = "none";
    disableClickMode();
  };

  // Toggle click mode
  const toggleBtn = document.getElementById("toggle-click-mode");
  const statusSpan = document.getElementById("click-mode-status");

  function enableClickMode() {
    clickMode = true;
    document.body.style.cursor = "crosshair";
    toggleBtn.innerHTML = "🖱️ Click Mode: ON (Press C to disable)";
    toggleBtn.style.background = "#16a34a";
    statusSpan.textContent = "ON";
    statusSpan.style.color = "#16a34a";
  }

  function disableClickMode() {
    clickMode = false;
    document.body.style.cursor = "";
    toggleBtn.innerHTML = "🖱️ Enable Click Mode (Press C)";
    toggleBtn.style.background = "#333";
    statusSpan.textContent = "OFF";
    statusSpan.style.color = "#888";

    // Remove highlights
    document.querySelectorAll(".element-highlight").forEach((el) => {
      el.style.outline = "";
      el.style.outlineOffset = "";
    });
  }

  toggleBtn.onclick = () => {
    if (clickMode) {
      disableClickMode();
    } else {
      enableClickMode();
    }
  };

  // Hover to highlight
  document.addEventListener("mouseover", (e) => {
    if (!clickMode) return;

    // Remove previous highlights
    document.querySelectorAll(".element-highlight").forEach((el) => {
      el.style.outline = "";
    });

    // Add highlight to hovered element
    const target = e.target;
    if (target !== document.body && target !== document.documentElement) {
      target.classList.add("element-highlight");
      target.style.outline = "2px solid #3b82f6";
      target.style.outlineOffset = "1px";
    }
  });

  // Click to select
  document.addEventListener("click", (e) => {
    if (!clickMode) return;

    e.stopPropagation();
    const target = e.target;

    if (
      target !== document.body &&
      target !== document.documentElement &&
      !target.classList.contains("element-highlight")
    ) {
      selectElement(target);
    }
  });

  // Select element
  function selectElement(el) {
    selectedElement = el;

    // Remove previous selection
    document.querySelectorAll(".element-selected").forEach((e) => {
      e.style.outline = "";
      e.classList.remove("element-selected");
    });

    // Add selection
    el.classList.add("element-selected");
    el.style.outline = "2px solid #22c55e";

    // Update info panel
    const info = document.getElementById("element-info");
    const actions = document.getElementById("element-actions");

    const selector = getSelector(el);
    const tagName = el.tagName.toLowerCase();
    const id = el.id ? `#${el.id}` : "";
    const classes =
      el.className && typeof el.className === "string"
        ? el.className
            .split(" ")
            .filter((c) => c)
            .map((c) => `.${c}`)
            .join("")
        : "";
    const text = el.textContent
      ? el.textContent.trim().substring(0, 50) +
        (el.textContent.trim().length > 50 ? "..." : "")
      : "";

    info.innerHTML = `
      <div style="color: #fff; margin-bottom: 6px;"><span style="color: #f472b6;">&lt;</span>${tagName}<span style="color: ${id ? "#60a5fa" : ""};">${id}</span><span style="color: #34d399;">${classes}</span><span style="color: #f472b6;">&gt;</span></div>
      <div style="color: #666; font-size: 11px; margin-bottom: 8px;">${selector}</div>
      <div style="color: #888; font-size: 11px; max-height: 60px; overflow: hidden;">${text}</div>
    `;

    actions.style.display = "block";
  }

  // Generate CSS selector
  function getSelector(el) {
    if (el.id) return `#${el.id}`;

    const parts = [];
    while (el && el.nodeType === 1) {
      let selector = el.tagName.toLowerCase();
      if (el.className && typeof el.className === "string") {
        selector += el.className
          .trim()
          .split(" ")
          .filter((c) => c)
          .map((c) => `.${c}`)
          .join("");
      }
      parts.unshift(selector);
      el = el.parentElement;
    }
    return parts.join(" > ");
  }

  // Copy selector
  document.getElementById("copy-selector").onclick = () => {
    if (!selectedElement) return;
    const selector = getSelector(selectedElement);
    navigator.clipboard.writeText(selector).then(() => {
      const btn = document.getElementById("copy-selector");
      btn.textContent = "✅ Copied!";
      setTimeout(() => {
        btn.textContent = "📋 Copy CSS Selector";
      }, 2000);
    });
  };

  // Send to chat
  document.getElementById("send-to-chat").onclick = () => {
    if (!selectedElement) return;

    const selector = getSelector(selectedElement);
    const tagName = selectedElement.tagName.toLowerCase();
    const text = selectedElement.textContent
      ? selectedElement.textContent.trim().substring(0, 100)
      : "";

    // Create message to send to chat
    const message = `I selected element: ${selector}\nType: <${tagName}>\nContent: "${text}"\n\nWhat should I change about this element?`;

    // Show in a dialog
    const dialog = document.createElement("div");
    dialog.style.cssText = `
      position: fixed;
      bottom: 100px;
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
      max-width: 500px;
      text-align: center;
    `;
    dialog.innerHTML = `
      <div style="margin-bottom: 12px;">
        <strong>Element Selected:</strong> <code style="background: #333; padding: 2px 8px; border-radius: 4px;">${selector}</code>
      </div>
      <div style="color: #888; font-size: 13px; margin-bottom: 12px;">
        This element is now ready for you to tell me what to change
      </div>
      <button onclick="this.parentElement.remove()" style="background: #2563eb; color: #fff; border: none; padding: 8px 20px; border-radius: 6px; cursor: pointer;">Got it!</button>
    `;
    document.body.appendChild(dialog);

    // Also try to add to console
    console.log(
      `%c🎯 Element Selected: ${selector}`,
      "color: #22c55e; font-size: 14px; font-weight: bold;",
    );
    console.log(`Type: <${tagName}>`);
    console.log(`Text: "${text}"`);
  };

  // Keyboard shortcut: C to toggle click mode
  document.addEventListener("keydown", (e) => {
    if (e.key === "c" || e.key === "C") {
      if (
        document.activeElement.tagName === "INPUT" ||
        document.activeElement.tagName === "TEXTAREA"
      )
        return;
      if (clickMode) {
        disableClickMode();
      } else {
        enableClickMode();
      }
    }
  });

  // Escape to disable
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      disableClickMode();
    }
  });

  // Toggle button (floating)
  const toggleBtn2 = document.createElement("button");
  toggleBtn2.id = "element-inspector-toggle";
  toggleBtn2.style.cssText = `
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
  toggleBtn2.innerHTML = "🔍";
  toggleBtn2.title = "Open Element Inspector (Press I)";
  toggleBtn2.onclick = () => {
    panel.style.display = panel.style.display === "none" ? "block" : "none";
  };
  document.body.appendChild(toggleBtn2);

  // Keyboard shortcut: I to toggle panel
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
    "%c🔍 Woodex Element Inspector Loaded",
    "color: #fff; background: #111; padding: 8px 12px; border-radius: 4px;",
  );
  console.log('Press "I" to toggle panel | Press "C" to enable click mode');
})();
