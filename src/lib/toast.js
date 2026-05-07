// src/lib/toast.js
// Notification Agent — Toast system

var Toast = (() => {
  let container = null;

  function ensureContainer() {
    if (!container) {
      container = document.createElement("div");
      container.id = "toast-container";
      container.style.cssText = `
        position: fixed;
        top: 24px;
        right: 24px;
        z-index: 9999;
        display: flex;
        flex-direction: column;
        gap: 12px;
        pointer-events: none;
      `;
      document.body.appendChild(container);
    }
    return container;
  }

  function show(message, type = "info", duration = 3500) {
    const c = ensureContainer();

    const icons = {
      success: `<svg width="20" height="20" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="rgba(74,222,128,0.2)"/><path d="M7.5 12l3 3 6-6" stroke="#4ade80" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      error:   `<svg width="20" height="20" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="rgba(248,113,113,0.2)"/><path d="M15 9l-6 6M9 9l6 6" stroke="#f87171" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      info:    `<svg width="20" height="20" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="rgba(96,165,250,0.2)"/><path d="M12 8v4m0 4h.01" stroke="#60a5fa" stroke-width="2" stroke-linecap="round"/></svg>`,
    };

    const colors = {
      success: { border: "#4ade80", glow: "rgba(74,222,128,0.15)" },
      error:   { border: "#f87171", glow: "rgba(248,113,113,0.15)" },
      info:    { border: "#60a5fa", glow: "rgba(96,165,250,0.15)" },
    };

    const color = colors[type] || colors.info;
    const icon  = icons[type]  || icons.info;

    const toast = document.createElement("div");
    toast.style.cssText = `
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 14px 20px;
      background: rgba(15, 15, 25, 0.92);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border: 1px solid ${color.border}40;
      border-left: 3px solid ${color.border};
      border-radius: 12px;
      box-shadow: 0 8px 32px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.03), inset 0 0 30px ${color.glow};
      color: #e2e8f0;
      font-family: 'Inter', system-ui, sans-serif;
      font-size: 14px;
      font-weight: 500;
      max-width: 360px;
      min-width: 280px;
      pointer-events: all;
      cursor: pointer;
      transform: translateX(120%);
      opacity: 0;
      transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease;
    `;
    toast.innerHTML = `${icon}<span>${message}</span>`;
    toast.addEventListener("click", () => dismiss(toast));

    c.appendChild(toast);

    // Animate in
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        toast.style.transform = "translateX(0)";
        toast.style.opacity = "1";
      });
    });

    const timer = setTimeout(() => dismiss(toast), duration);
    toast._timer = timer;
  }

  function dismiss(toast) {
    clearTimeout(toast._timer);
    toast.style.transform = "translateX(120%)";
    toast.style.opacity = "0";
    setTimeout(() => toast.remove(), 400);
  }

  return {
    success: (msg, duration) => show(msg, "success", duration),
    error:   (msg, duration) => show(msg, "error",   duration),
    info:    (msg, duration) => show(msg, "info",     duration),
  };
})();
