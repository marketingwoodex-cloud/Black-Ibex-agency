// Woodex Element Picker — "Add to Chat" (Claude Code Style)
// Click elements to add them as selectable tags

(function () {
  "use strict";

  // Remove existing
  const existing = document.getElementById("element-picker");
  if (existing) existing.remove();

  // Create floating panel
  const panel = document.createElement("div");
  panel.id = "element-picker";
  panel.style.cssText = `
    position: fixed;
    top: 80px;
    right: 20px;
    width: 400px;
    background: #1a1a1a;
    color: #fff;
    border: 1px solid rgba(255,255,255,0.2);
    border-radius: 12px;
    z-index: 99999;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    font-size: 13px;
    overflow: hidden;
    box-shadow: 0 10px 40px rgba(0,0,0,0.5);
    display: flex;
    flex-direction: column;
    max-height: 85vh;
  `;

  panel.innerHTML = `
    <div style="padding: 14px 16px; border-bottom: 1px solid rgba(255,255,255,0.1); display: flex; justify-content: space-between; align-items: center; background: #222; flex-shrink: 0;">
      <div>
        <strong style="font-size: 13px; letter-spacing: 0.05em; display: block;">ELEMENT PICKER</strong>
        <span style="font-size: 11px; color: #666;">Click elements to add to chat</span>
      </div>
      <button id="picker-close" style="background: none; border: none; color: #888; cursor: pointer; font-size: 20px; padding: 0 4px; line-height: 1;">×</button>
    </div>
    
    <div style="padding: 12px 16px; border-bottom: 1px solid rgba(255,255,255,0.1); flex-shrink: 0;">
      <button id="toggle-pick-mode" style="width: 100%; padding: 10px; background: #2563eb; color: #fff; border: none; border-radius: 6px; cursor: pointer; font-size: 13px; font-weight: 500;">
        🖱️ Start Picking (Press P)
      </button>
    </div>
    
    <div id="selected-elements" style="padding: 12px 16px; border-bottom: 1px solid rgba(255,255,255,0.1); flex-shrink: 0;">
      <div style="font-size: 11px; color: #666; margin-bottom: 8px; text-transform: uppercase; letter-spacing: 0.05em;">Selected Elements</div>
      <div id="elements-list" style="display: flex; flex-wrap: wrap; gap: 6px; min-height: 32px;">
        <span style="color: #555; font-size: 12px;">No elements selected yet</span>
      </div>
    </div>
    
    <div id="edit-prompt" style="padding: 12px 16px; border-bottom: 1px solid rgba(255,255,255,0.1); flex-shrink: 0; display: none;">
      <div style="font-size: 11px; color: #666; margin-bottom: 8px; text-transform: uppercase; letter-spacing: 0.05em;">What to change?</div>
      <div style="display: flex; gap: 8px;">
        <input type="text" id="edit-input" placeholder="e.g., Change color to white, Remove button..." style="flex: 1; padding: 8px 12px; background: #222; border: 1px solid rgba(255,255,255,0.2); border-radius: 6px; color: #fff; font-size: 13px; outline: none;">
        <button id="send-edit" style="padding: 8px 16px; background: #16a34a; color: #fff; border: none; border-radius: 6px; cursor: pointer; font-size: 13px; font-weight: 500;">Send</button>
      </div>
    </div>
    
    <div style="padding: 12px 16px; font-size: 11px; color: #555; background: #111; flex-shrink: 0;">
      <strong style="color: #888;">How to use:</strong><br>
      1. Click "Start Picking" or press <kbd style="background: #333; padding: 2px 6px; border-radius: 3px;">P</kbd><br>
      2. Click elements on the page to select them<br>
      3. Selected elements appear as tags<br>
      4. Tell me what to change
    </div>
  `;

  document.body.appendChild(panel);

  // State
  let pickMode = false;
  let selectedElements = [];

  // Close button
  document.getElementById("picker-close").onclick = () => {
    panel.style.display = "none";
    disablePickMode();
  };

  // Toggle pick mode
  const toggleBtn = document.getElementById("toggle-pick-mode");

  function enablePickMode() {
    pickMode = true;
    document.body.style.cursor = "crosshair";
    toggleBtn.innerHTML = "🖱️ Pick Mode ON (Press P to disable)";
    toggleBtn.style.background = "#16a34a";
  }

  function disablePickMode() {
    pickMode = false;
    document.body.style.cursor = "";
    toggleBtn.innerHTML = "🖱️ Start Picking (Press P)";
    toggleBtn.style.background = "#2563eb";

    // Remove highlights
    document.querySelectorAll(".element-highlight").forEach((el) => {
      el.style.outline = "";
      el.style.outlineOffset = "";
    });
  }

  toggleBtn.onclick = () => {
    if (pickMode) {
      disablePickMode();
    } else {
      enablePickMode();
    }
  };

  // Hover to highlight
  document.addEventListener("mouseover", (e) => {
    if (!pickMode) return;

    document.querySelectorAll(".element-highlight").forEach((el) => {
      el.style.outline = "";
    });

    const target = e.target;
    if (target !== document.body && target !== document.documentElement) {
      target.classList.add("element-highlight");
      target.style.outline = "2px solid #3b82f6";
      target.style.outlineOffset = "1px";
    }
  });

  // Click to select
  document.addEventListener("click", (e) => {
    if (!pickMode) return;

    e.stopPropagation();
    const target = e.target;

    if (
      target !== document.body &&
      target !== document.documentElement &&
      !target.classList.contains("element-highlight") &&
      !target.closest("#element-picker")
    ) {
      toggleSelectElement(target);
    }
  });

  // Toggle element selection
  function toggleSelectElement(el) {
    const index = selectedElements.indexOf(el);

    if (index > -1) {
      // Deselect
      selectedElements.splice(index, 1);
      el.style.outline = "";
      el.classList.remove("element-selected");
    } else {
      // Select
      selectedElements.push(el);
      el.classList.add("element-selected");
      el.style.outline = "2px solid #22c55e";
    }

    updateElementList();
  }

  // Update element list display
  function updateElementList() {
    const list = document.getElementById("elements-list");
    const prompt = document.getElementById("edit-prompt");

    if (selectedElements.length === 0) {
      list.innerHTML =
        '<span style="color: #555; font-size: 12px;">No elements selected yet</span>';
      prompt.style.display = "none";
      return;
    }

    list.innerHTML = "";

    selectedElements.forEach((el, index) => {
      const selector = getSelector(el);
      const tagName = el.tagName.toLowerCase();

      const chip = document.createElement("div");
      chip.style.cssText = `
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4px 10px;
        background: #2563eb;
        border-radius: 6px;
        font-size: 12px;
        font-family: monospace;
        cursor: pointer;
        transition: background 0.2s;
      `;
      chip.innerHTML = `
        <span style="color: #f472b6;">&lt;</span>${tagName}<span style="color: #60a5fa;">${el.id ? "#" + el.id : ""}${el.className && typeof el.className === "string" ? "." + el.className.split(" ")[0] : ""}</span><span style="color: #f472b6;">&gt;</span>
        <span style="color: rgba(255,255,255,0.5); margin-left: 4px;">×</span>
      `;

      chip.onclick = () => {
        selectedElements.splice(index, 1);
        el.style.outline = "";
        el.classList.remove("element-selected");
        updateElementList();
      };

      list.appendChild(chip);
    });

    // Show edit prompt when elements selected
    if (selectedElements.length > 0) {
      prompt.style.display = "block";
    }
  }

  // Generate CSS selector
  function getSelector(el) {
    if (el.id) return `#${el.id}`;

    const parts = [];
    let current = el;
    while (current && current.nodeType === 1 && parts.length < 5) {
      let selector = current.tagName.toLowerCase();
      if (current.id) {
        selector += `#${current.id}`;
        parts.unshift(selector);
        break;
      }
      if (current.className && typeof current.className === "string") {
        const classes = current.className
          .trim()
          .split(" ")
          .filter((c) => c)
          .slice(0, 2);
        if (classes.length > 0) {
          selector += classes.map((c) => `.${c}`).join("");
        }
      }
      parts.unshift(selector);
      current = current.parentElement;
    }
    return parts.join(" > ");
  }

  // Send edit to chat
  document.getElementById("send-edit").onclick = () => {
    const input = document.getElementById("edit-input");
    const editText = input.value.trim();

    if (selectedElements.length === 0) return;

    // Build message
    const elements = selectedElements
      .map((el) => {
        const selector = getSelector(el);
        const tagName = el.tagName.toLowerCase();
        return `${tagName} [${selector}]`;
      })
      .join(", ");

    const message = `I selected: ${elements}\n\nPlease change: ${editText}`;

    // Show confirmation
    const confirmation = document.createElement("div");
    confirmation.style.cssText = `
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
    `;
    confirmation.innerHTML = `
      <div style="margin-bottom: 12px;">
        <strong style="color: #22c55e;">✓ Ready to send to chat:</strong>
      </div>
      <div style="background: #222; padding: 12px; border-radius: 8px; font-family: monospace; font-size: 12px; color: #888; margin-bottom: 12px;">
        ${message.replace(/</g, "&lt;").replace(/>/g, "&gt;")}
      </div>
      <div style="display: flex; gap: 8px; justify-content: flex-end;">
        <button id="confirm-cancel" style="padding: 8px 16px; background: #333; color: #fff; border: none; border-radius: 6px; cursor: pointer; font-size: 13px;">Cancel</button>
        <button id="confirm-send" style="padding: 8px 16px; background: #2563eb; color: #fff; border: none; border-radius: 6px; cursor: pointer; font-size: 13px;">Send to Chat</button>
      </div>
    `;

    document.body.appendChild(confirmation);

    // Cancel
    document.getElementById("confirm-cancel").onclick = () =>
      confirmation.remove();

    // Send (copy to clipboard and show message)
    document.getElementById("confirm-send").onclick = () => {
      navigator.clipboard.writeText(message).then(() => {
        confirmation.innerHTML = `
          <div style="text-align: center; padding: 20px;">
            <div style="font-size: 32px; margin-bottom: 12px;">✅</div>
            <div style="font-size: 16px; font-weight: 500; margin-bottom: 8px;">Copied to clipboard!</div>
            <div style="font-size: 13px; color: #888;">Paste in chat to send to agent</div>
          </div>
        `;
        setTimeout(() => confirmation.remove(), 2000);
      });
    };

    input.value = "";
  };

  // Enter key to send
  document.getElementById("edit-input").addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      document.getElementById("send-edit").click();
    }
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    // P to toggle pick mode
    if (e.key === "p" || e.key === "P") {
      if (
        document.activeElement.tagName === "INPUT" ||
        document.activeElement.tagName === "TEXTAREA"
      )
        return;
      if (pickMode) {
        disablePickMode();
      } else {
        enablePickMode();
      }
    }

    // I to toggle panel
    if (e.key === "i" || e.key === "I") {
      if (
        document.activeElement.tagName === "INPUT" ||
        document.activeElement.tagName === "TEXTAREA"
      )
        return;
      panel.style.display = panel.style.display === "none" ? "block" : "none";
    }

    // Escape to disable pick mode
    if (e.key === "Escape") {
      disablePickMode();
    }
  });

  // Floating toggle button
  const toggleBtn2 = document.createElement("button");
  toggleBtn2.id = "element-picker-toggle";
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
  toggleBtn2.innerHTML = "🎯";
  toggleBtn2.title = "Open Element Picker (Press I)";
  toggleBtn2.onclick = () => {
    panel.style.display = panel.style.display === "none" ? "block" : "none";
  };
  document.body.appendChild(toggleBtn2);

  console.log(
    "%c🎯 Woodex Element Picker Loaded",
    "color: #fff; background: #111; padding: 8px 12px; border-radius: 4px;",
  );
  console.log('Press "I" to toggle panel | Press "P" to enable pick mode');
})();
