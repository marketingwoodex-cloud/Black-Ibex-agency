// Hermes Element Inspector — Inject into any page
// Paste this into browser console or add as bookmarklet

(function() {
  'use strict';
  
  // Remove existing
  const existing = document.getElementById('hermes-inspector');
  if (existing) existing.remove();
  
  const existingToggle = document.getElementById('inspector-toggle');
  if (existingToggle) existingToggle.remove();
  
  // Create panel
  const panel = document.createElement('div');
  panel.id = 'hermes-inspector';
  panel.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    width: 380px;
    background: #1a1a1a;
    color: #fff;
    border: 1px solid rgba(255,255,255,0.2);
    border-radius: 12px;
    z-index: 999999;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    font-size: 13px;
    overflow: hidden;
    box-shadow: 0 10px 40px rgba(0,0,0,0.6);
    display: none;
    flex-direction: column;
    max-height: 90vh;
  `;
  
  panel.innerHTML = `
    <div style="padding: 14px 16px; border-bottom: 1px solid rgba(255,255,255,0.1); display: flex; justify-content: space-between; align-items: center; background: #222; flex-shrink: 0;">
      <div style="font-size: 13px; font-weight: 600; letter-spacing: 0.05em;">HERMES INSPECTOR</div>
      <div id="inspector-status" style="font-size: 10px; padding: 3px 8px; border-radius: 12px; background: rgba(255,255,255,0.1); color: #888;">OFF</div>
      <button id="inspector-close" style="background: none; border: none; color: #888; cursor: pointer; font-size: 20px; padding: 0 4px; line-height: 1;">×</button>
    </div>
    
    <div style="padding: 12px 16px; overflow-y: auto; flex: 1;">
      <div id="selected-element-info" style="display: none;">
        <div style="background: rgba(255,255,255,0.05); border-radius: 8px; padding: 12px; margin-bottom: 12px;">
          <div id="element-tag" style="font-family: monospace; font-size: 11px; color: #60a5fa; margin-bottom: 4px;">Click an element</div>
          <div id="element-selector" style="font-family: monospace; font-size: 10px; color: #888; word-break: break-all;"></div>
          <div id="element-text" style="font-size: 12px; color: #aaa; margin-top: 8px; line-height: 1.4; max-height: 60px; overflow: hidden; text-overflow: ellipsis;"></div>
        </div>
      </div>
      
      <div id="change-request-section" style="display: none;">
        <div style="font-size: 11px; color: #666; margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.05em;">What to change?</div>
        <input type="text" id="change-input" placeholder="e.g., Make text larger, Change color..." style="width: 100%; padding: 8px 12px; background: #222; border: 1px solid rgba(255,255,255,0.2); border-radius: 6px; color: #fff; font-size: 13px; outline: none;">
        <button id="send-to-chat" style="width: 100%; padding: 10px; background: #16a34a; color: #fff; border: none; border-radius: 6px; cursor: pointer; font-size: 13px; font-weight: 500; margin-top: 8px;">💬 Send to Hermes Chat</button>
      </div>
    </div>
    
    <div style="padding: 12px 16px; border-top: 1px solid rgba(255,255,255,0.1); flex-shrink: 0;">
      <button id="toggle-pick-mode" style="width: 100%; padding: 10px; background: #2563eb; color: #fff; border: none; border-radius: 6px; cursor: pointer; font-size: 13px; font-weight: 500;">🖱️ Start Picking (Press P)</button>
    </div>
    
    <div style="padding: 10px 16px; border-top: 1px solid rgba(255,255,255,0.1); font-size: 11px; color: #666; background: #111; flex-shrink: 0;">
      <strong style="color: #888;">How to use:</strong><br>
      1. Click "Start Picking" or press P<br>
      2. Click elements to select them<br>
      3. Describe change and click Send<br>
      4. Paste in Hermes chat (Ctrl+V)
    </div>
  `;
  
  document.body.appendChild(panel);
  
  // Toggle button
  const toggleBtn = document.createElement('button');
  toggleBtn.id = 'inspector-toggle';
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
    z-index: 999998;
    font-size: 22px;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4px 16px rgba(0,0,0,0.4);
    transition: all 0.2s ease;
  `;
  toggleBtn.textContent = '🔍';
  toggleBtn.title = 'Open Element Inspector (I)';
  document.body.appendChild(toggleBtn);
  
  // Toast
  const toast = document.createElement('div');
  toast.id = 'inspector-toast';
  toast.style.cssText = `
    position: fixed;
    bottom: 30px;
    left: 50%;
    transform: translateX(-50%) translateY(100px);
    background: #222;
    color: #fff;
    padding: 12px 24px;
    border-radius: 8px;
    font-size: 13px;
    opacity: 0;
    transition: all 0.3s ease;
    z-index: 1000000;
    border: 1px solid rgba(255,255,255,0.1);
  `;
  document.body.appendChild(toast);
  
  // State
  let pickMode = false;
  let selectedElement = null;
  
  // Functions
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
      if (current.className && typeof current.className === 'string') {
        const classes = current.className.trim().split(' ').filter(c => c).slice(0, 2);
        if (classes.length > 0) {
          selector += classes.map(c => `.${c}`).join('');
        }
      }
      parts.unshift(selector);
      current = current.parentElement;
    }
    return parts.join(' > ');
  }
  
  function showToast(msg) {
    toast.textContent = msg;
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(-50%) translateY(100px)';
    }, 3000);
  }
  
  function selectElement(el) {
    selectedElement = el;
    
    document.querySelectorAll('.chalk-selected').forEach(e => e.classList.remove('chalk-selected'));
    el.classList.add('chalk-selected');
    
    const selector = getSelector(el);
    const tagName = el.tagName.toLowerCase();
    const text = el.textContent ? el.textContent.trim().substring(0, 150) : '';
    
    document.getElementById('element-tag').textContent = `<${tagName}>`;
    document.getElementById('element-selector').textContent = selector;
    document.getElementById('element-text').textContent = text || '(no text content)';
    
    document.getElementById('selected-element-info').style.display = 'block';
    document.getElementById('change-request-section').style.display = 'block';
    document.getElementById('change-input').value = '';
    document.getElementById('change-input').focus();
    
    showToast(`Selected: ${tagName}`);
  }
  
  function sendToChat() {
    if (!selectedElement) return;
    
    const selector = getSelector(selectedElement);
    const tagName = selectedElement.tagName.toLowerCase();
    const text = selectedElement.textContent ? selectedElement.textContent.trim().substring(0, 100) : '';
    const change = document.getElementById('change-input').value.trim();
    
    let message = `I selected: ${tagName} [${selector}]\n\nContent: "${text}"`;
    if (change) {
      message += `\n\nChange: ${change}`;
    } else {
      message += '\n\nWhat should I change about this element?';
    }
    
    navigator.clipboard.writeText(message).then(() => {
      showToast('✅ Copied! Paste in Hermes chat with Ctrl+V');
    });
    
    if (pickMode) togglePickMode();
  }
  
  function togglePickMode() {
    pickMode = !pickMode;
    
    const statusEl = document.getElementById('inspector-status');
    const toggleBtn = document.getElementById('toggle-pick-mode');
    
    if (pickMode) {
      document.body.style.cursor = 'crosshair';
      statusEl.textContent = 'ON';
      statusEl.style.background = 'rgba(34,197,94,0.2)';
      statusEl.style.color = '#22c55e';
      toggleBtn.textContent = '🛑 Stop Picking (Press P)';
      toggleBtn.style.background = '#16a34a';
      showToast('Picking mode ON — click elements');
    } else {
      document.body.style.cursor = '';
      statusEl.textContent = 'OFF';
      statusEl.style.background = 'rgba(255,255,255,0.1)';
      statusEl.style.color = '#888';
      toggleBtn.textContent = '🖱️ Start Picking (Press P)';
      toggleBtn.style.background = '#2563eb';
      document.querySelectorAll('.chalk-highlight').forEach(el => el.classList.remove('chalk-highlight'));
      showToast('Picking mode OFF');
    }
  }
  
  // Event listeners
  document.getElementById('toggle-pick-mode').addEventListener('click', togglePickMode);
  document.getElementById('inspector-close').addEventListener('click', () => {
    panel.style.display = 'none';
    toggleBtn.style.display = 'flex';
    if (pickMode) togglePickMode();
  });
  toggleBtn.addEventListener('click', () => {
    panel.style.display = 'flex';
    toggleBtn.style.display = 'none';
  });
  document.getElementById('send-to-chat').addEventListener('click', sendToChat);
  document.getElementById('change-input').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendToChat();
  });
  
  document.addEventListener('mouseover', (e) => {
    if (!pickMode) return;
    document.querySelectorAll('.chalk-highlight').forEach(el => el.classList.remove('chalk-highlight'));
    const target = e.target;
    if (target !== document.body && target !== document.documentElement) {
      target.classList.add('chalk-highlight');
    }
  });
  
  document.addEventListener('click', (e) => {
    if (!pickMode) return;
    e.stopPropagation();
    const target = e.target;
    if (target !== document.body && target !== document.documentElement && !target.classList.contains('chalk-selected')) {
      selectElement(target);
    }
  });
  
  document.addEventListener('keydown', (e) => {
    if (e.key === 'p' || e.key === 'P') {
      if (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA') return;
      togglePickMode();
    }
    if (e.key === 'i' || e.key === 'I') {
      if (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA') return;
      const isVisible = panel.style.display !== 'none';
      panel.style.display = isVisible ? 'none' : 'flex';
      toggleBtn.style.display = isVisible ? 'flex' : 'none';
    }
    if (e.key === 'Escape') {
      if (pickMode) togglePickMode();
      panel.style.display = 'none';
      toggleBtn.style.display = 'flex';
    }
  });
  
  console.log('%c🔍 Hermes Element Inspector Loaded', 'color: #fff; background: #2563eb; padding: 8px 12px; border-radius: 4px;');
  console.log('Press P to start picking, I to toggle panel');
})();
