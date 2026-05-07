// src/data/projects.js
// Data Agent — project data and storage logic

var STORAGE_KEY = "dashboard_custom_projects";
var DELETED_KEY = "dashboard_deleted_projects";

const STATIC_PROJECTS = [
  // ... (keeping the same 10 projects internally)
  { id: 1, name: "Aurora Design System", url: "https://github.com/example/aurora-design", description: "A comprehensive component library built with React and Storybook for enterprise-grade applications.", category: "Design", status: "active", stars: 1240, lang: "TypeScript" },
  { id: 2, name: "Nexus API Gateway", url: "https://github.com/example/nexus-api", description: "High-performance REST & GraphQL API gateway with rate limiting, caching, and auth middleware.", category: "Backend", status: "active", stars: 3870, lang: "Go" },
  { id: 3, name: "Orion Analytics", url: "https://github.com/example/orion-analytics", description: "Real-time data visualization platform with D3.js dashboards and WebSocket streaming.", category: "Data", status: "beta", stars: 890, lang: "Python" },
  { id: 4, name: "Phantom CMS", url: "https://github.com/example/phantom-cms", description: "Headless CMS with a visual editor, content versioning, and multi-language support.", category: "CMS", status: "active", stars: 2150, lang: "JavaScript" },
  { id: 5, name: "Stellar Auth", url: "https://github.com/example/stellar-auth", description: "OAuth 2.0 / OIDC authentication service with support for social logins and MFA.", category: "Security", status: "active", stars: 4300, lang: "Rust" },
  { id: 6, name: "Prism CDN", url: "https://github.com/example/prism-cdn", description: "Edge content delivery network with intelligent caching strategies and global PoPs.", category: "Infrastructure", status: "archived", stars: 560, lang: "C++" },
  { id: 7, name: "Echo Notifications", url: "https://github.com/example/echo-notify", description: "Multi-channel notification service supporting email, SMS, push, and in-app alerts.", category: "Backend", status: "beta", stars: 720, lang: "Node.js" },
  { id: 8, name: "Vega ML Pipeline", url: "https://github.com/example/vega-ml", description: "End-to-end machine learning pipeline with model training, evaluation, and deployment tools.", category: "AI/ML", status: "active", stars: 5100, lang: "Python" },
  { id: 9, name: "Helios Mobile", url: "https://github.com/example/helios-mobile", description: "Cross-platform mobile framework built on React Native with offline-first capabilities.", category: "Mobile", status: "active", stars: 1890, lang: "TypeScript" },
  { id: 10, name: "Cobalt Scheduler", url: "https://github.com/example/cobalt-scheduler", description: "Distributed job scheduler with cron support, retry policies, and real-time monitoring.", category: "Infrastructure", status: "beta", stars: 430, lang: "Java" }
];

var ProjectData = {
  /**
   * Get all projects (static + custom - deleted)
   */
  getAll() {
    let custom = [];
    let deleted = [];
    try {
      const sCustom = localStorage.getItem(STORAGE_KEY);
      if (sCustom) custom = JSON.parse(sCustom);
      
      const sDeleted = localStorage.getItem(DELETED_KEY);
      if (sDeleted) deleted = JSON.parse(sDeleted);
    } catch (e) {
      console.error("Data load error", e);
    }

    // Filter out static ones that are overridden in custom or deleted
    const customIds = new Set(custom.map(p => p.id));
    const deletedIds = new Set(deleted);

    const base = STATIC_PROJECTS.filter(p => !customIds.has(p.id) && !deletedIds.has(p.id));
    
    // Sort custom first, then filtered static
    return [...custom, ...base];
  },

  /**
   * Add new project
   */
  add(project) {
    try {
      const custom = this._getCustom();
      const newProject = {
        ...project,
        id: Date.now(),
        stars: 0,
        status: project.status || 'active'
      };
      custom.unshift(newProject);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(custom));
      return { success: true, project: newProject };
    } catch (e) { return { success: false, message: e.message }; }
  },

  /**
   * Update existing project
   */
  update(id, data) {
    try {
      const custom = this._getCustom();
      const existingIdx = custom.findIndex(p => p.id == id);
      
      if (existingIdx !== -1) {
        // Update existing custom
        custom[existingIdx] = { ...custom[existingIdx], ...data };
      } else {
        // Create override for static
        const staticP = STATIC_PROJECTS.find(p => p.id == id);
        if (staticP) {
          custom.unshift({ ...staticP, ...data });
        }
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(custom));
      return { success: true };
    } catch (e) { return { success: false, message: e.message }; }
  },

  /**
   * Delete project
   */
  delete(id) {
    try {
      // 1. Remove from custom if it exists there
      const custom = this._getCustom();
      const newCustom = custom.filter(p => p.id != id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newCustom));

      // 2. Add to deleted list (if it was static)
      if (id <= 10) {
        const deleted = this._getDeleted();
        if (!deleted.includes(Number(id))) {
          deleted.push(Number(id));
          localStorage.setItem(DELETED_KEY, JSON.stringify(deleted));
        }
      }
      return { success: true };
    } catch (e) { return { success: false, message: e.message }; }
  },

  _getCustom() {
    try {
      const s = localStorage.getItem(STORAGE_KEY);
      return s ? JSON.parse(s) : [];
    } catch(e) { return []; }
  },

  _getDeleted() {
    try {
      const s = localStorage.getItem(DELETED_KEY);
      return s ? JSON.parse(s) : [];
    } catch(e) { return []; }
  }
};

window.ProjectData = ProjectData;
