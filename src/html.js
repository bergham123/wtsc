export const HTML_PAGE = `<!DOCTYPE html>
<html lang="en" dir="ltr" data-theme="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>WA-Pulse AI — NovaChat Automation & AI Command Center</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />

  <style>
    /* ============================================================
       1. NOVACHAT DESIGN TOKENS & THEME VARIABLES
       ============================================================ */
    :root {
      --font-sans: 'Inter', 'Cairo', system-ui, -apple-system, sans-serif;
      --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;

      --sidebar-width: 268px;
      --radius-sm: 10px;
      --radius-md: 14px;
      --radius-lg: 20px;
      --radius-pill: 999px;
      --transition: 0.22s cubic-bezier(0.4, 0, 0.2, 1);

      /* NovaChat Indigo / Blue / Violet Palette */
      --accent: #6366f1;
      --accent-blue: #3b82f6;
      --accent-violet: #8b5cf6;
      --accent-soft: rgba(99, 102, 241, 0.14);
      --accent-border: rgba(99, 102, 241, 0.30);
      --accent-gradient: linear-gradient(135deg, #6366f1 0%, #3b82f6 52%, #8b5cf6 100%);
      --ai-gradient: linear-gradient(135deg, #6366f1 0%, #8b5cf6 55%, #3b82f6 100%);
    }

    [data-theme="dark"] {
      --bg-app: #0b0e14;
      --bg-sidebar: rgba(18, 22, 32, 0.94);
      --bg-surface: rgba(26, 31, 46, 0.80);
      --bg-elevated: #1a1f2e;
      --bg-hover: rgba(255, 255, 255, 0.06);
      --bg-input: #121620;
      --bg-user-bubble: #1e2538;
      --bg-code: #080a0f;
      --bg-overlay: rgba(5, 7, 12, 0.74);

      --text-primary: #f1f5f9;
      --text-secondary: #94a3b8;
      --text-muted: #64748b;

      --border-subtle: #2a3142;
      --border-strong: rgba(148, 163, 184, 0.24);

      --success: #10b981;
      --success-soft: rgba(16, 185, 129, 0.14);
      --danger: #ef4444;
      --danger-soft: rgba(239, 68, 68, 0.14);
      --warning: #f59e0b;
      --warning-soft: rgba(245, 158, 11, 0.14);
      --info: #3b82f6;
      --info-soft: rgba(59, 130, 246, 0.14);

      --shadow-sm: 0 4px 16px rgba(0, 0, 0, 0.32);
      --shadow-lg: 0 20px 60px rgba(0, 0, 0, 0.58);
    }

    [data-theme="light"] {
      --bg-app: #f8fafc;
      --bg-sidebar: rgba(255, 255, 255, 0.96);
      --bg-surface: rgba(255, 255, 255, 0.92);
      --bg-elevated: #ffffff;
      --bg-hover: rgba(99, 102, 241, 0.06);
      --bg-input: #ffffff;
      --bg-user-bubble: #eef2ff;
      --bg-code: #0f172a;
      --bg-overlay: rgba(15, 23, 42, 0.45);

      --text-primary: #0f172a;
      --text-secondary: #475569;
      --text-muted: #94a3b8;

      --border-subtle: #e2e8f0;
      --border-strong: #cbd5e1;

      --success: #059669;
      --success-soft: rgba(5, 150, 105, 0.10);
      --danger: #dc2626;
      --danger-soft: rgba(220, 38, 38, 0.10);
      --warning: #d97706;
      --warning-soft: rgba(217, 119, 6, 0.10);
      --info: #2563eb;
      --info-soft: rgba(37, 99, 235, 0.10);

      --shadow-sm: 0 4px 16px rgba(15, 23, 42, 0.06);
      --shadow-lg: 0 20px 50px rgba(15, 23, 42, 0.14);
    }

    /* ============================================================
       2. RESET & BASE STYLES
       ============================================================ */
    * { box-sizing: border-box; margin: 0; padding: 0; }

    html, body {
      height: 100%;
      width: 100%;
      font-family: var(--font-sans);
      background-color: var(--bg-app);
      color: var(--text-primary);
      overflow: hidden;
      transition: background-color var(--transition), color var(--transition);
    }

    html[dir="rtl"] body {
      font-family: 'Cairo', 'Inter', system-ui, sans-serif;
    }

    button, input, textarea, select { font-family: inherit; color: inherit; }
    button { cursor: pointer; background: none; border: none; }

    .ltr {
      direction: ltr;
      unicode-bidi: isolate;
      font-family: 'Inter', var(--font-mono), sans-serif;
    }

    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: var(--border-strong); border-radius: 99px; }

    .app-shell {
      display: flex;
      height: 100dvh;
      width: 100%;
      position: relative;
      overflow: hidden;
      background-image:
        radial-gradient(circle at 12% 10%, rgba(99, 102, 241, 0.10), transparent 38%),
        radial-gradient(circle at 88% 90%, rgba(139, 92, 246, 0.09), transparent 40%);
    }

    /* ============================================================
       3. SIDEBAR (ADAPTS TO LTR & RTL)
       ============================================================ */
    .sidebar {
      width: var(--sidebar-width);
      min-width: var(--sidebar-width);
      background: var(--bg-sidebar);
      backdrop-filter: blur(18px);
      border-inline-end: 1px solid var(--border-subtle);
      display: flex;
      flex-direction: column;
      height: 100%;
      z-index: 40;
      transition: margin-inline-start var(--transition), transform var(--transition);
    }

    .sidebar.collapsed {
      margin-inline-start: calc(var(--sidebar-width) * -1);
    }

    .sidebar-header {
      padding: 16px 16px 12px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 800;
      font-size: 1.06rem;
      letter-spacing: -0.02em;
    }

    .brand-icon {
      width: 34px;
      height: 34px;
      border-radius: 10px;
      background: var(--accent-gradient);
      display: grid;
      place-items: center;
      color: #ffffff;
      box-shadow: 0 4px 14px rgba(99, 102, 241, 0.40);
      flex-shrink: 0;
    }

    .brand-tag {
      font-size: 0.65rem;
      font-weight: 700;
      padding: 2px 6px;
      border-radius: 6px;
      background: var(--accent-soft);
      color: var(--accent);
    }

    .icon-btn {
      width: 36px;
      height: 36px;
      border-radius: var(--radius-sm);
      display: grid;
      place-items: center;
      color: var(--text-secondary);
      transition: background-color 0.15s, color 0.15s;
      flex-shrink: 0;
    }
    .icon-btn:hover { background-color: var(--bg-hover); color: var(--text-primary); }

    .nav-section {
      padding: 4px 12px 10px;
      display: flex;
      flex-direction: column;
      gap: 3px;
    }

    .nav-btn {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      width: 100%;
      padding: 10px 12px;
      border-radius: var(--radius-sm);
      font-size: 0.9rem;
      font-weight: 600;
      color: var(--text-secondary);
      transition: all 0.15s ease;
    }
    .nav-btn-left { display: flex; align-items: center; gap: 10px; }
    .nav-btn:hover { background: var(--bg-hover); color: var(--text-primary); }
    .nav-btn.active { background: var(--accent-soft); color: var(--accent); }

    .nav-badge {
      font-size: 0.72rem;
      font-weight: 700;
      padding: 2px 7px;
      border-radius: var(--radius-pill);
      background: var(--bg-elevated);
      color: var(--text-secondary);
      border: 1px solid var(--border-subtle);
    }
    .nav-btn.active .nav-badge {
      background: var(--accent);
      color: #ffffff;
      border-color: transparent;
    }

    .sidebar-divider { height: 1px; background: var(--border-subtle); margin: 6px 14px 10px; }

    .new-chat-btn {
      margin: 0 12px 10px;
      padding: 9px 12px;
      border-radius: var(--radius-sm);
      background: var(--bg-elevated);
      border: 1px dashed var(--border-strong);
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      font-size: 0.86rem;
      font-weight: 600;
      color: var(--text-primary);
      transition: all 0.15s ease;
    }
    .new-chat-btn:hover {
      border-color: var(--accent);
      background: var(--accent-soft);
      color: var(--accent);
    }

    .section-label {
      padding: 2px 16px 6px;
      font-size: 0.72rem;
      font-weight: 700;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }
    html[dir="rtl"] .section-label { text-transform: none; letter-spacing: 0; }

    .chat-history {
      flex: 1;
      overflow-y: auto;
      padding: 0 10px 10px;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .history-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 8px 10px;
      border-radius: var(--radius-sm);
      font-size: 0.84rem;
      color: var(--text-secondary);
      cursor: pointer;
      transition: all 0.15s ease;
    }
    .history-item:hover { background: var(--bg-hover); color: var(--text-primary); }
    .history-item.active { background: var(--bg-hover); color: var(--text-primary); font-weight: 600; }
    .history-title { flex: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .history-del { opacity: 0; color: var(--text-muted); padding: 3px; border-radius: 6px; }
    .history-item:hover .history-del { opacity: 1; }
    .history-del:hover { color: var(--danger); background: var(--danger-soft); }

    .sidebar-footer { border-top: 1px solid var(--border-subtle); padding: 10px 12px; }

    .profile-card {
      display: flex;
      align-items: center;
      gap: 10px;
      width: 100%;
      padding: 8px 10px;
      border-radius: var(--radius-md);
      text-align: start;
      transition: background 0.15s;
    }
    .profile-card:hover { background: var(--bg-hover); }

    .avatar {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      background: var(--ai-gradient);
      color: #fff;
      display: grid;
      place-items: center;
      font-weight: 700;
      font-size: 0.88rem;
      flex-shrink: 0;
    }
    .profile-info { flex: 1; min-width: 0; }
    .profile-name { font-size: 0.86rem; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .profile-sub { font-size: 0.72rem; color: var(--text-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

    .sidebar-backdrop { display: none; position: fixed; inset: 0; background: rgba(0, 0, 0, 0.55); z-index: 30; }
    .sidebar-backdrop.show { display: block; }

    /* ============================================================
       4. MAIN AREA & TOP BAR
       ============================================================ */
    .main-area { flex: 1; display: flex; flex-direction: column; height: 100%; min-width: 0; position: relative; }

    .top-bar {
      height: 62px;
      padding: 0 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid var(--border-subtle);
      background: var(--bg-surface);
      backdrop-filter: blur(14px);
      z-index: 10;
      gap: 10px;
    }

    .top-bar-start, .top-bar-end { display: flex; align-items: center; gap: 8px; }
    .view-title { font-size: 1rem; font-weight: 700; white-space: nowrap; }

    .status-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px;
      border-radius: var(--radius-pill);
      font-size: 0.75rem;
      font-weight: 600;
      background: var(--accent-soft);
      color: var(--accent);
      border: 1px solid var(--accent-border);
    }
    .status-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 8px var(--accent); }

    .lang-toggle-btn {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 6px 11px;
      border-radius: var(--radius-sm);
      background: var(--bg-elevated);
      border: 1px solid var(--border-subtle);
      font-size: 0.78rem;
      font-weight: 700;
      color: var(--text-primary);
      transition: border-color 0.15s, background 0.15s;
    }
    .lang-toggle-btn:hover { border-color: var(--accent); background: var(--accent-soft); color: var(--accent); }

    .btn-primary-sm {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 14px;
      border-radius: var(--radius-sm);
      background: var(--accent-gradient);
      color: #ffffff;
      font-weight: 700;
      font-size: 0.83rem;
      box-shadow: 0 4px 12px rgba(99, 102, 241, 0.30);
      transition: transform 0.15s, opacity 0.15s;
      white-space: nowrap;
    }
    .btn-primary-sm:hover { transform: translateY(-1px); opacity: 0.95; }

    .view-panel { display: none; flex: 1; flex-direction: column; min-height: 0; overflow: hidden; }
    .view-panel.active { display: flex; }

    .page-scroll { flex: 1; overflow-y: auto; padding: 24px 20px 36px; }
    .page-inner { max-width: 960px; margin: 0 auto; }

    /* ============================================================
       5. CHAT VIEW
       ============================================================ */
    .chat-scroll { flex: 1; overflow-y: auto; padding: 22px 18px 24px; scroll-behavior: smooth; }
    .chat-inner { max-width: 840px; margin: 0 auto; display: flex; flex-direction: column; gap: 20px; }

    .welcome-box {
      text-align: center;
      padding: 36px 16px 20px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 14px;
      animation: fadeUp 0.35s ease;
    }
    .welcome-icon {
      width: 58px;
      height: 58px;
      border-radius: 18px;
      background: var(--accent-gradient);
      color: #ffffff;
      display: grid;
      place-items: center;
      box-shadow: 0 12px 32px rgba(99, 102, 241, 0.35);
    }
    .welcome-title { font-size: clamp(1.45rem, 3.5vw, 2rem); font-weight: 800; letter-spacing: -0.02em; }
    .welcome-sub { color: var(--text-secondary); font-size: 0.95rem; max-width: 540px; line-height: 1.6; }
    .slash-hint-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 14px;
      border-radius: var(--radius-pill);
      background: var(--bg-elevated);
      border: 1px solid var(--border-subtle);
      font-size: 0.82rem;
      color: var(--text-secondary);
    }
    .slash-hint-pill kbd {
      background: var(--accent-soft);
      color: var(--accent);
      font-family: var(--font-mono);
      font-weight: 700;
      padding: 1px 7px;
      border-radius: 6px;
    }

    .quick-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 12px; width: 100%; margin-top: 8px; }
    .quick-card {
      text-align: start;
      padding: 14px 16px;
      border-radius: var(--radius-md);
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      backdrop-filter: blur(10px);
      transition: all 0.16s ease;
    }
    .quick-card:hover { border-color: var(--accent); transform: translateY(-2px); background: var(--bg-elevated); }
    .quick-card-head { display: flex; align-items: center; gap: 8px; font-weight: 700; font-size: 0.9rem; margin-bottom: 4px; color: var(--text-primary); }
    .quick-card p { font-size: 0.8rem; color: var(--text-secondary); line-height: 1.45; }

    /* Message Bubbles */
    .msg-row { display: flex; gap: 12px; animation: fadeUp 0.25s ease; }
    .msg-avatar {
      width: 34px;
      height: 34px;
      border-radius: 10px;
      display: grid;
      place-items: center;
      flex-shrink: 0;
      font-size: 0.8rem;
      font-weight: 700;
    }
    .msg-avatar.ai { background: var(--accent-gradient); color: #ffffff; }
    .msg-avatar.user { background: var(--bg-elevated); border: 1px solid var(--border-strong); color: var(--text-primary); }

    .msg-content { display: flex; flex-direction: column; gap: 4px; max-width: 85%; }
    .msg-bubble {
      font-size: 0.94rem;
      line-height: 1.68;
      padding: 12px 16px;
      border-radius: 16px;
      word-wrap: break-word;
    }
    .msg-row.user .msg-bubble {
      background: var(--bg-user-bubble);
      border: 1px solid var(--accent-border);
      border-start-start-radius: 4px;
    }
    .msg-row.ai .msg-bubble {
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      border-start-start-radius: 4px;
    }
    .msg-time {
      font-size: 0.7rem;
      color: var(--text-muted);
      padding-inline: 4px;
    }

    .msg-img {
      max-width: 260px;
      max-height: 220px;
      border-radius: 12px;
      border: 1px solid var(--border-strong);
      margin-bottom: 8px;
      display: block;
      object-fit: cover;
    }

    .code-wrap {
      margin: 10px 0;
      border-radius: 12px;
      overflow: hidden;
      background: var(--bg-code);
      border: 1px solid var(--border-subtle);
      direction: ltr;
      text-align: left;
    }
    .code-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 6px 12px;
      background: rgba(255, 255, 255, 0.05);
      font-size: 0.75rem;
      color: #94a3b8;
      font-family: var(--font-mono);
    }
    .copy-btn { font-size: 0.72rem; color: #e2e8f0; padding: 3px 9px; border-radius: 6px; background: rgba(255, 255, 255, 0.1); }
    .copy-btn:hover { background: rgba(255, 255, 255, 0.2); }
    .code-wrap pre { padding: 12px 14px; overflow-x: auto; font-family: var(--font-mono); font-size: 0.83rem; color: #e2e8f0; line-height: 1.55; }

    .typing-dots { display: inline-flex; gap: 5px; padding: 6px 2px; }
    .typing-dots span { width: 7px; height: 7px; border-radius: 50%; background: var(--accent); animation: bounce 1.3s infinite ease-in-out both; }
    .typing-dots span:nth-child(1) { animation-delay: -0.32s; }
    .typing-dots span:nth-child(2) { animation-delay: -0.16s; }

    /* ============================================================
       6. COMPOSER & SLASH COMMAND POPOVER
       ============================================================ */
    .composer-zone { padding: 8px 18px 16px; position: relative; }
    .composer-outer { max-width: 840px; margin: 0 auto; position: relative; }

    .slash-menu {
      position: absolute;
      bottom: calc(100% + 10px);
      inset-inline-start: 0;
      width: min(420px, 100%);
      background: var(--bg-elevated);
      border: 1px solid var(--border-strong);
      border-radius: var(--radius-md);
      box-shadow: var(--shadow-lg);
      padding: 8px;
      display: none;
      flex-direction: column;
      gap: 3px;
      z-index: 60;
      animation: fadeUp 0.16s ease;
    }
    .slash-menu.show { display: flex; }
    .slash-menu-header {
      padding: 4px 10px 6px;
      font-size: 0.72rem;
      font-weight: 700;
      color: var(--text-muted);
      display: flex;
      justify-content: space-between;
      border-bottom: 1px solid var(--border-subtle);
      margin-bottom: 4px;
    }
    .slash-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 9px 10px;
      border-radius: var(--radius-sm);
      text-align: start;
      cursor: pointer;
      transition: background 0.12s;
    }
    .slash-item.active, .slash-item:hover { background: var(--accent-soft); }
    .slash-icon {
      width: 34px;
      height: 34px;
      border-radius: 9px;
      background: var(--bg-hover);
      display: grid;
      place-items: center;
      font-size: 1rem;
      flex-shrink: 0;
    }
    .slash-item.active .slash-icon { background: var(--accent); color: #ffffff; }
    .slash-meta { flex: 1; min-width: 0; }
    .slash-title-row { display: flex; align-items: center; gap: 8px; font-weight: 700; font-size: 0.87rem; }
    .slash-cmd { font-family: var(--font-mono); font-size: 0.75rem; color: var(--accent); background: var(--accent-soft); padding: 1px 6px; border-radius: 5px; }
    .slash-desc { font-size: 0.76rem; color: var(--text-secondary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

    .composer-box {
      background: var(--bg-input);
      border: 1px solid var(--border-subtle);
      border-radius: 22px;
      padding: 10px 12px;
      box-shadow: var(--shadow-sm);
      transition: border-color 0.15s, box-shadow 0.15s;
    }
    .composer-box:focus-within { border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-soft); }
    .composer-box.drag-over { border: 2px dashed var(--accent); background: var(--accent-soft); }

    .img-preview-bar { display: none; align-items: center; gap: 10px; padding: 2px 4px 10px; }
    .img-preview-bar.show { display: flex; }
    .thumb-wrap { position: relative; display: inline-block; }
    .thumb-img { width: 62px; height: 62px; object-fit: cover; border-radius: 10px; border: 1px solid var(--border-strong); }
    .thumb-remove {
      position: absolute;
      top: -6px;
      inset-inline-end: -6px;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: var(--danger);
      color: #fff;
      font-size: 12px;
      display: grid;
      place-items: center;
    }

    .composer-row { display: flex; align-items: flex-end; gap: 8px; }
    .composer-textarea {
      flex: 1;
      background: transparent;
      border: none;
      outline: none;
      resize: none;
      font-size: 0.94rem;
      line-height: 1.5;
      max-height: 150px;
      padding: 6px 4px;
    }
    .send-btn {
      width: 38px;
      height: 38px;
      border-radius: 50%;
      background: var(--accent-gradient);
      color: #ffffff;
      display: grid;
      place-items: center;
      flex-shrink: 0;
      transition: transform 0.15s, opacity 0.15s;
    }
    .send-btn:disabled { opacity: 0.35; cursor: not-allowed; }
    .send-btn:hover:not(:disabled) { transform: scale(1.05); }
    .composer-footer-note { text-align: center; font-size: 0.72rem; color: var(--text-muted); margin-top: 7px; }

    /* ============================================================
       7. DASHBOARD VIEWS (TASKS, CONTACTS, TEMPLATES)
       ============================================================ */
    .stats-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 14px; margin-bottom: 22px; }
    .stat-card {
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-md);
      padding: 16px 18px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .stat-label { font-size: 0.8rem; color: var(--text-secondary); font-weight: 600; }
    .stat-value { font-size: 1.55rem; font-weight: 800; }

    .toolbar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 16px; }
    .toolbar-group { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }

    .card-list { display: grid; gap: 12px; }
    .data-card {
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-md);
      padding: 16px 18px;
      display: flex;
      flex-wrap: wrap;
      align-items: flex-start;
      justify-content: space-between;
      gap: 14px;
      transition: border-color 0.15s;
    }
    .data-card:hover { border-color: var(--accent-border); }
    .data-card-main { flex: 1; min-width: 220px; }
    .data-card-title { font-weight: 700; font-size: 0.96rem; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 4px; }
    .data-card-text { font-size: 0.86rem; color: var(--text-secondary); line-height: 1.55; white-space: pre-wrap; }
    .data-card-meta { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 8px; font-size: 0.76rem; color: var(--text-muted); }

    .badge { display: inline-flex; align-items: center; gap: 5px; padding: 3px 9px; border-radius: var(--radius-pill); font-size: 0.72rem; font-weight: 700; }
    .badge-accent { background: var(--accent-soft); color: var(--accent); }
    .badge-green  { background: var(--success-soft); color: var(--success); }
    .badge-amber  { background: var(--warning-soft); color: var(--warning); }
    .badge-blue   { background: var(--info-soft); color: var(--info); }
    .badge-red    { background: var(--danger-soft); color: var(--danger); }

    .table-wrap { overflow-x: auto; background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); }
    table { width: 100%; border-collapse: collapse; text-align: start; font-size: 0.88rem; }
    th, td { padding: 12px 16px; border-bottom: 1px solid var(--border-subtle); }
    th { font-size: 0.76rem; font-weight: 700; color: var(--text-muted); background: rgba(255, 255, 255, 0.02); text-transform: uppercase; letter-spacing: 0.03em; }
    html[dir="rtl"] th { text-transform: none; letter-spacing: 0; }
    tr:last-child td { border-bottom: none; }

    /* ============================================================
       8. MODALS & FORMS
       ============================================================ */
    .modal-overlay {
      position: fixed;
      inset: 0;
      background: var(--bg-overlay);
      backdrop-filter: blur(5px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 16px;
      z-index: 100;
    }
    .modal-overlay.show { display: flex; }
    .modal-card {
      width: 100%;
      max-width: 500px;
      max-height: 92dvh;
      overflow-y: auto;
      background: var(--bg-elevated);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-lg);
      animation: scaleIn 0.18s ease;
    }
    .modal-head { padding: 16px 20px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--border-subtle); }
    .modal-title { font-size: 1.02rem; font-weight: 700; }
    .modal-body { padding: 18px 20px 22px; display: flex; flex-direction: column; gap: 14px; }

    .form-group { display: flex; flex-direction: column; gap: 6px; }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .form-label { font-size: 0.82rem; font-weight: 600; color: var(--text-secondary); }
    .form-input, .form-select, .form-textarea {
      width: 100%;
      padding: 9px 12px;
      border-radius: var(--radius-sm);
      background: var(--bg-input);
      border: 1px solid var(--border-subtle);
      font-size: 0.9rem;
      outline: none;
    }
    .form-input:focus, .form-select:focus, .form-textarea:focus { border-color: var(--accent); }

    .preset-pills { display: flex; flex-wrap: wrap; gap: 6px; }
    .preset-btn {
      font-size: 0.76rem;
      font-weight: 600;
      padding: 5px 10px;
      border-radius: var(--radius-pill);
      background: var(--bg-hover);
      border: 1px solid var(--border-subtle);
      color: var(--text-secondary);
    }
    .preset-btn:hover { border-color: var(--accent); color: var(--accent); }

    .toggle-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 10px 12px;
      border-radius: var(--radius-sm);
      background: var(--bg-hover);
      border: 1px solid var(--border-subtle);
      font-size: 0.85rem;
      font-weight: 600;
    }

    .btn-primary {
      width: 100%;
      padding: 11px 16px;
      border-radius: var(--radius-sm);
      background: var(--accent-gradient);
      color: #ffffff;
      font-weight: 700;
      font-size: 0.92rem;
      box-shadow: 0 4px 14px rgba(99, 102, 241, 0.30);
    }
    .btn-secondary {
      padding: 8px 14px;
      border-radius: var(--radius-sm);
      background: var(--bg-hover);
      border: 1px solid var(--border-subtle);
      color: var(--text-primary);
      font-weight: 600;
      font-size: 0.83rem;
    }
    .btn-secondary:hover { border-color: var(--accent-border); }
    .btn-danger {
      padding: 9px 14px;
      border-radius: var(--radius-sm);
      background: var(--danger-soft);
      color: var(--danger);
      font-weight: 700;
      font-size: 0.83rem;
      border: 1px solid rgba(239, 68, 68, 0.25);
    }
    .btn-danger:hover { background: var(--danger); color: #fff; }

    .progress-track { width: 100%; height: 10px; border-radius: 99px; background: var(--bg-hover); overflow: hidden; }
    .progress-fill { height: 100%; width: 0%; background: var(--accent-gradient); transition: width 0.3s ease; }
    .send-log {
      max-height: 150px;
      overflow-y: auto;
      background: var(--bg-code);
      border-radius: 10px;
      padding: 10px;
      font-family: var(--font-mono);
      font-size: 0.76rem;
      color: #cbd5e1;
      direction: ltr;
      text-align: left;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .toast {
      position: fixed;
      bottom: 24px;
      left: 50%;
      transform: translateX(-50%) translateY(20px);
      background: var(--bg-elevated);
      border: 1px solid var(--accent);
      color: var(--text-primary);
      padding: 10px 18px;
      border-radius: var(--radius-pill);
      font-size: 0.85rem;
      font-weight: 700;
      box-shadow: var(--shadow-lg);
      opacity: 0;
      pointer-events: none;
      transition: all 0.22s ease;
      z-index: 200;
    }
    .toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }

    @keyframes fadeUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes scaleIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
    @keyframes bounce { 0%, 80%, 100% { transform: scale(0.6); opacity: 0.45; } 40% { transform: scale(1); opacity: 1; } }

    @media (max-width: 820px) {
      .sidebar { position: fixed; top: 0; inset-inline-start: 0; bottom: 0; margin-inline-start: 0; transform: translateX(0); }
      .sidebar.collapsed { margin-inline-start: 0; transform: translateX(-100%); }
      html[dir="rtl"] .sidebar.collapsed { transform: translateX(100%); }
      .form-row { grid-template-columns: 1fr; }
      .msg-content { max-width: 92%; }
      .status-pill { display: none; }
    }
  .auth-step{display:none}
.auth-step.active{display:block}
.auth-link{color:var(--cyan);font-size:11px;cursor:pointer;background:none;border:none;font-family:inherit;margin-top:12px;transition:opacity .2s}
.auth-link:hover{opacity:.7}
.auth-back{color:var(--text-3);font-size:11px;cursor:pointer;background:none;border:none;font-family:inherit;margin-top:10px;display:inline-flex;align-items:center;gap:4px}
.auth-back:hover{color:var(--text-1)}
.auth-success-icon{font-size:48px;color:var(--green);margin-bottom:10px;animation:popIn .4s ease}
@keyframes popIn{0%{transform:scale(0);opacity:0}100%{transform:scale(1);opacity:1}}
.auth-loader{display:inline-block;width:16px;height:16px;border:2px solid var(--glass-border);border-top-color:var(--cyan);border-radius:50%;animation:spin .6s linear infinite;vertical-align:middle;margin-right:6px}
/* AUTH */
#authScreen{position:fixed;inset:0;z-index:9998;background:var(--bg-deep);display:none;align-items:center;justify-content:center;padding:20px}
#authScreen.show{display:flex}
.auth-card{background:var(--bg-card);backdrop-filter:blur(var(--glass-blur));border:1px solid var(--glass-border);border-radius:20px;padding:36px;width:380px;max-width:100%;text-align:center;box-shadow:var(--glow-cyan),var(--glow-purple)}
.auth-card h2{font-size:18px;color:var(--cyan);margin-bottom:6px}
.auth-card p{color:var(--text-2);font-size:12px;margin-bottom:20px}
.auth-input{width:100%;background:var(--bg-input);border:1px solid var(--glass-border);border-radius:10px;padding:13px 16px;color:var(--text-1);font-family:'Orbitron';font-size:12px;letter-spacing:2px;text-align:center;outline:none;transition:border .3s,box-shadow .3s}
.auth-input:focus{border-color:var(--cyan);box-shadow:var(--glow-cyan)}
.auth-btn{width:100%;margin-top:14px;padding:13px;background:linear-gradient(135deg,var(--cyan),var(--purple));border:none;border-radius:10px;color:#fff;font-family:'Orbitron';font-size:12px;font-weight:700;cursor:pointer;letter-spacing:2px;transition:transform .2s,box-shadow .2s}
.auth-btn:hover{transform:scale(1.03);box-shadow:var(--glow-cyan),var(--glow-purple)}
.auth-err{color:var(--red);font-size:11px;margin-top:10px;min-height:16px}

/* GLASS */
.glass{background:var(--bg-card);backdrop-filter:blur(var(--glass-blur));border:1px solid var(--glass-border);border-radius:14px;padding:20px;transition:border-color .3s}
.glass:hover{border-color:rgba(0,240,255,0.2)}
.glass-sm{padding:16px;border-radius:12px}
.g-hdr{display:flex;align-items:center;gap:9px;margin-bottom:5px}
.g-hdr i{font-size:15px}
.g-hdr h2{font-size:13px;font-weight:700;letter-spacing:.3px}
.g-hint{color:var(--text-3);font-size:11px;margin-bottom:12px}

/* STATS GRID */
.sg{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:14px;margin-bottom:20px}
.sc{background:var(--bg-card);backdrop-filter:blur(var(--glass-blur));border:1px solid var(--glass-border);border-radius:12px;padding:16px;position:relative;overflow:hidden;transition:transform .2s}
.sc:hover{transform:translateY(-2px)}
.sc::before{content:'';position:absolute;top:-10px;left:-10px;width:60px;height:60px;border-radius:50%;filter:blur(30px);opacity:.25}
.sc.c1::before{background:var(--cyan)}.sc.c2::before{background:var(--green)}.sc.c3::before{background:var(--red)}.sc.c4::before{background:var(--purple)}
.si{width:36px;height:36px;border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:14px;margin-bottom:10px}
.si.c1{background:rgba(0,240,255,.1);color:var(--cyan)}.si.c2{background:rgba(0,255,136,.1);color:var(--green)}
.si.c3{background:rgba(255,56,96,.1);color:var(--red)}.si.c4{background:rgba(184,41,255,.1);color:var(--purple)}
.sv{font-family:'Orbitron';font-size:22px;font-weight:900;margin-bottom:3px}
.sl{color:var(--text-2);font-size:10px;font-weight:600;letter-spacing:.5px;text-transform:uppercase}

/* BUTTONS */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:9px 16px;border-radius:9px;font-family:inherit;font-size:12px;font-weight:600;cursor:pointer;transition:all .2s;border:1px solid var(--glass-border);background:var(--bg-input);color:var(--text-1);white-space:nowrap}
.btn:hover{border-color:var(--cyan);color:var(--cyan)}
.btn:disabled{opacity:.3;cursor:not-allowed;pointer-events:none}
.btn-c{background:linear-gradient(135deg,rgba(0,240,255,.15),rgba(0,240,255,.04));border-color:rgba(0,240,255,.25);color:var(--cyan)}
.btn-c:hover{background:linear-gradient(135deg,rgba(0,240,255,.25),rgba(0,240,255,.08));box-shadow:var(--glow-cyan)}
.btn-p{background:linear-gradient(135deg,rgba(184,41,255,.15),rgba(184,41,255,.04));border-color:rgba(184,41,255,.25);color:var(--purple)}
.btn-p:hover{box-shadow:var(--glow-purple)}
.btn-g{background:linear-gradient(135deg,rgba(0,255,136,.15),rgba(0,255,136,.04));border-color:rgba(0,255,136,.25);color:var(--green)}
.btn-g:hover{box-shadow:var(--glow-green)}
.btn-r{background:linear-gradient(135deg,rgba(255,56,96,.15),rgba(255,56,96,.04));border-color:rgba(255,56,96,.25);color:var(--red)}
.btn-r:hover{box-shadow:var(--glow-red)}
.btn-o{background:linear-gradient(135deg,rgba(255,140,66,.15),rgba(255,140,66,.04));border-color:rgba(255,140,66,.25);color:var(--orange)}
.btn-sm{padding:6px 11px;font-size:11px;border-radius:7px}

/* INPUTS */
.ci{background:var(--bg-input);border:1px solid var(--glass-border);border-radius:8px;padding:9px 12px;color:var(--text-1);font-family:inherit;font-size:12px;outline:none;width:100%;transition:border .3s}
.ci:focus{border-color:var(--cyan)}
textarea.ci{min-height:110px;resize:vertical;font-family:'Consolas',monospace;direction:ltr;text-align:left}
select.ci{cursor:pointer}

/* RUN DOT */
.rd{display:inline-flex;align-items:center;gap:5px;font-size:10px;font-weight:700;padding:3px 10px;border-radius:20px}
.rd.on{background:rgba(0,255,136,.08);color:var(--green)}.rd.off{background:rgba(120,120,170,.08);color:var(--text-3)}
.rd .d{width:6px;height:6px;border-radius:50%;background:currentColor}
.rd.on .d{animation:pulse 1.2s ease-in-out infinite}
@keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.3;transform:scale(.5)}}

/* MYLIST */
.ml-add{display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;background:var(--bg-input);padding:12px;border-radius:10px;border:1px solid var(--glass-border);margin-bottom:12px}
.ml-add label{display:flex;flex-direction:column;gap:3px;font-size:10px;color:var(--text-2);flex:1;min-width:90px}
.ml-filters{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:12px}
.ml-wrap{max-height:320px;overflow-y:auto;border-radius:10px;border:1px solid var(--glass-border);margin-bottom:12px}
.ml-tbl{width:100%;border-collapse:collapse;font-size:11px}
.ml-tbl th{text-align:left;padding:9px 10px;background:var(--bg-input);color:var(--text-2);border-bottom:1px solid var(--glass-border);position:sticky;top:0;z-index:2;font-size:10px;font-weight:600}
.ml-tbl td{padding:7px 10px;border-bottom:1px solid var(--glass-border)}
.ml-tbl tr:hover td{background:rgba(0,240,255,.02)}
.ml-tbl .edt{background:var(--bg-deep);color:var(--text-1);border:1px solid var(--cyan);border-radius:4px;padding:3px 7px;font-family:inherit;font-size:11px;width:100%}
.gb{display:inline-block;padding:2px 8px;border-radius:10px;font-size:9px;font-weight:700}
.gb.m{background:rgba(0,240,255,.1);color:var(--cyan)}.gb.f{background:rgba(184,41,255,.1);color:var(--purple)}.gb.u{background:rgba(120,120,170,.1);color:var(--text-3)}

/* STATS TABLE */
.st-tbl{width:100%;border-collapse:collapse;font-size:12px}
.st-tbl th{text-align:left;padding:10px;background:var(--bg-input);color:var(--text-2);border-bottom:1px solid var(--glass-border);font-weight:600}
.st-tbl td{padding:10px;border-bottom:1px solid var(--glass-border)}

/* LOGS */
.lf{display:flex;gap:6px;flex-wrap:wrap}
.lfb{background:var(--bg-input);border:1px solid var(--glass-border);color:var(--text-2);padding:7px 12px;border-radius:7px;cursor:pointer;font-size:11px;font-family:inherit;transition:all .2s}
.lfb:hover{border-color:var(--cyan);color:var(--cyan)}
.lfb.active{background:rgba(0,240,255,.12);border-color:var(--cyan);color:var(--cyan);font-weight:700}
.lv{background:var(--bg-deep);border:1px solid var(--glass-border);border-radius:10px;padding:14px;min-height:260px;max-height:450px;overflow-y:auto;font-family:'Consolas',monospace;font-size:11px;color:var(--text-2);white-space:pre-wrap;word-break:break-all}

/* IMAGES */
.ig{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px}
.ic{position:relative;width:90px;height:90px;border-radius:10px;overflow:hidden;border:1px solid var(--glass-border)}
.ic img{width:100%;height:100%;object-fit:cover}
.ic .del{position:absolute;top:3px;right:3px;width:20px;height:20px;border-radius:50%;background:var(--red);border:none;color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:9px;opacity:0;transition:opacity .2s}
.ic:hover .del{opacity:1}

/* QR */
.qr-box{width:180px;height:180px;border:2px solid var(--cyan);border-radius:10px;overflow:hidden;box-shadow:var(--glow-cyan);flex-shrink:0}
.qr-box img{width:100%;height:100%;object-fit:contain}

/* SCHEDULE */
.ss{display:inline-block;padding:3px 10px;border-radius:7px;font-size:10px;font-weight:700;margin-bottom:8px}
.ss.on{background:rgba(0,255,136,.1);color:var(--green);border:1px solid rgba(0,255,136,.2)}
.ss.off{background:rgba(255,56,96,.1);color:var(--red);border:1px solid rgba(255,56,96,.2)}

/* 2-COL GRID */
.g2{display:grid;grid-template-columns:1fr 1fr;gap:16px}


:root,[data-theme]{--bg-deep:var(--bg-app);--bg-card:var(--bg-elevated);--text-1:var(--text-primary);--text-2:var(--text-secondary);--text-3:var(--text-muted);--glass-border:var(--border-subtle);--glass-blur:12px;--cyan:var(--accent);--purple:var(--accent-violet);--pink:#ec4899;--green:var(--success);--red:var(--danger);--orange:var(--warning);--yellow:var(--warning);--blue:var(--accent-blue);--glow-cyan:none;--glow-purple:none;--glow-green:none;--glow-red:none}
.cs{display:none}.cs.active{display:block}.font-orb{font-family:var(--font-sans)}
.tabs{display:flex;gap:6px;overflow-x:auto;margin-bottom:16px}.nav-i{padding:8px 14px;border-radius:999px;cursor:pointer;white-space:nowrap;color:var(--text-2);border:1px solid var(--glass-border)}.nav-i.active{color:#fff;background:var(--accent)}
@media(max-width:700px){.g2{grid-template-columns:1fr}}
</style>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/toastify-js/1.12.0/toastify.min.css">
<script src="https://cdnjs.cloudflare.com/ajax/libs/toastify-js/1.12.0/toastify.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.1"></script>
<script src="https://cdn.jsdelivr.net/npm/sweetalert2@11.14.5"></script>
</head>
<body>
  <div id="authScreen" class="show">
  <div class="auth-card">

    <!-- STEP: LOGIN -->
    <div class="auth-step active" id="authLogin">
      <div style="font-size:36px;margin-bottom:14px"><i class="fas fa-shield-halved" style="color:var(--cyan)"></i></div>
      <h2 class="font-orb">QUANTUM GATEWAY</h2>
      <p>Enter your password to proceed</p>
      <input type="password" class="auth-input" id="authPwd" placeholder="Password" autocomplete="off">
      <button class="auth-btn" id="authLoginBtn"><i class="fas fa-key"></i> UNLOCK</button>
      <div class="auth-err" id="authErr"></div>
      <button class="auth-link" id="authForgotBtn">Forgot password?</button>
    </div>

    <!-- STEP: SETUP (first time) -->
    <div class="auth-step" id="authSetup">
      <div style="font-size:36px;margin-bottom:14px"><i class="fas fa-user-shield" style="color:var(--purple)"></i></div>
      <h2 class="font-orb">INITIAL SETUP</h2>
      <p>Set your access password for the first time</p>
      <input type="password" class="auth-input" id="setupPwd" placeholder="Create password" autocomplete="off">
      <input type="password" class="auth-input" id="setupPwd2" placeholder="Confirm password" autocomplete="off" style="margin-top:10px">
      <button class="auth-btn" id="authSetupBtn"><i class="fas fa-lock"></i> SET PASSWORD</button>
      <div class="auth-err" id="setupErr"></div>
    </div>

    <!-- STEP: RESET REQUEST -->
    <div class="auth-step" id="authResetReq">
      <div style="font-size:36px;margin-bottom:14px"><i class="fas fa-paper-plane" style="color:var(--orange)"></i></div>
      <h2 class="font-orb">RESET PASSWORD</h2>
      <p>A 6-digit code will be sent to your Telegram</p>
      <button class="auth-btn" id="sendCodeBtn"><i class="fab fa-telegram"></i> SEND CODE TO TELEGRAM</button>
      <div class="auth-err" id="resetReqErr"></div>
      <button class="auth-back" id="backToLogin1"><i class="fas fa-arrow-left"></i> Back to login</button>
    </div>

    <!-- STEP: RESET VERIFY -->
    <div class="auth-step" id="authResetVerify">
      <div style="font-size:36px;margin-bottom:14px"><i class="fas fa-check-double" style="color:var(--yellow)"></i></div>
      <h2 class="font-orb">VERIFY CODE</h2>
      <p>Enter the code sent to Telegram + your new password</p>
      <input type="text" class="auth-input" id="resetCode" placeholder="6-digit code" maxlength="6" autocomplete="off" style="letter-spacing:8px;font-size:18px">
      <input type="password" class="auth-input" id="newPwd" placeholder="New password" autocomplete="off" style="margin-top:10px">
      <input type="password" class="auth-input" id="newPwd2" placeholder="Confirm new password" autocomplete="off" style="margin-top:10px">
      <button class="auth-btn" id="verifyCodeBtn"><i class="fas fa-check"></i> VERIFY & RESET</button>
      <div class="auth-err" id="resetVerErr"></div>
      <button class="auth-back" id="backToResetReq"><i class="fas fa-arrow-left"></i> Back</button>
    </div>

    <!-- STEP: SUCCESS -->
    <div class="auth-step" id="authSuccess">
      <div class="auth-success-icon"><i class="fas fa-check-circle"></i></div>
      <h2 class="font-orb" style="color:var(--green)">ACCESS GRANTED</h2>
      <p style="margin-top:8px">Redirecting to dashboard...</p>
    </div>

  </div>
</div>

<div class="app-shell">
    <div class="sidebar-backdrop" id="sidebarBackdrop"></div>

    <!-- SIDEBAR -->
    <aside class="sidebar" id="sidebar">
      <div class="sidebar-header">
        <div class="brand">
          <div class="brand-icon">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z"/>
            </svg>
          </div>
          <span>WA-Pulse</span>
          <span class="brand-tag">AI</span>
        </div>
        <button class="icon-btn" id="closeSidebarBtn" title="Toggle Sidebar">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="3" x2="9" y2="21"/>
          </svg>
        </button>
      </div>

      <nav class="nav-section">
        <button class="nav-btn active" data-view="chat">
          <span class="nav-btn-left">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            <span data-i18n="nav_chat">AI Chat</span>
          </span>
        </button>
        <button class="nav-btn" data-view="tasks">
          <span class="nav-btn-left">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            <span data-i18n="nav_tasks">Scheduled Tasks</span>
          </span>
          <span class="nav-badge" id="badgeTasks">0</span>
        </button>
        <button class="nav-btn" data-view="contacts">
          <span class="nav-btn-left">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            <span data-i18n="nav_contacts">Contacts</span>
          </span>
          <span class="nav-badge" id="badgeContacts">0</span>
        </button>
        <button class="nav-btn" data-view="control"><span class="nav-btn-left">⚙️ <span data-i18n="nav_control">Control Center</span></span></button>
        <button class="nav-btn" data-view="templates">
          <span class="nav-btn-left">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
            <span data-i18n="nav_templates">Templates</span>
          </span>
          <span class="nav-badge" id="badgeTemplates">0</span>
        </button>
      </nav>

      <div class="sidebar-divider"></div>

      <button class="new-chat-btn" id="newChatBtn">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        <span data-i18n="new_chat">New Chat</span>
      </button>

      <div class="section-label" data-i18n="chat_history">Chat History</div>
      <div class="chat-history" id="chatHistoryList"></div>

      <div class="sidebar-footer">
        <button class="profile-card" id="openLoginBtn">
          <div class="avatar" id="userAvatar">M</div>
          <div class="profile-info">
            <div class="profile-name" id="userName">Demo Account</div>
            <div class="profile-sub ltr" id="userSub">Sign In</div>
          </div>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--text-muted)"><polyline points="9 18 15 12 9 6"/></svg>
        </button>
      </div>
    </aside>

    <!-- MAIN AREA -->
    <main class="main-area">
      <header class="top-bar">
        <div class="top-bar-start">
          <button class="icon-btn" id="openSidebarBtn" title="Menu">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          </button>
          <span class="view-title" id="topViewTitle">AI Chat</span>
          <span class="status-pill">
            <span class="status-dot"></span>
            <span id="topModelLabel">Gemini Pro</span>
          </span>
        </div>

        <div class="top-bar-end">
          <button class="lang-toggle-btn" id="langToggleBtn" title="Switch Language">
            <span id="langToggleLabel">العربية</span>
          </button>
          <button class="btn-primary-sm" id="quickCampaignBtn">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            <span data-i18n="new_campaign">New Campaign</span>
          </button>
          <button class="icon-btn" id="themeToggleBtn" title="Toggle Theme">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
          </button>
          <button class="icon-btn" id="openSettingsBtn" title="Settings">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
          </button>
        </div>
      </header>

      <!-- VIEW 1: CHAT AI -->
      <section class="view-panel" id="view-control"><div class="page-scroll"><div class="page-inner"><div class="tabs">
      <div class="nav-i active" data-s="sec-dash"><i class="fas fa-gauge-high"></i> Dashboard</div>
      <div class="nav-i" data-s="sec-msg"><i class="fas fa-comment-dots"></i> Messages</div>
      <div class="nav-i" data-s="sec-qr"><i class="fas fa-qrcode"></i> QR Link</div>
      <div class="nav-i" data-s="sec-media"><i class="fas fa-images"></i> Media Vault</div>
      <div class="nav-i" data-s="sec-reply"><i class="fas fa-robot"></i> Auto Reply AI</div>
      <div class="nav-i" data-s="sec-data"><i class="fas fa-database"></i> Data Center</div>
      <div class="nav-i" data-s="sec-analytics"><i class="fas fa-chart-line"></i> Analytics</div>
      <div class="nav-i" data-s="sec-logs"><i class="fas fa-terminal"></i> System Logs</div>
      <div class="nav-i" data-s="sec-settings"><i class="fas fa-gear"></i> Settings</div>
    </div><!-- DASHBOARD -->
      <div class="cs active" id="sec-dash">
        <div class="glass" style="margin-bottom:18px;background:linear-gradient(135deg,rgba(0,240,255,.05),rgba(184,41,255,.05))">
          <h2 class="font-orb" style="font-size:16px;background:linear-gradient(90deg,var(--cyan),var(--purple));-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:3px">WHATSAPP NEXUS AI</h2>
          <p style="color:var(--text-2);font-size:12px">Control center — manage and track everything</p>
        </div>
        <div class="sg">
          <div class="sc c1"><div class="si c1"><i class="fas fa-paper-plane"></i></div><div class="sv" id="dSent">0</div><div class="sl">Sent</div></div>
          <div class="sc c2"><div class="si c2"><i class="fas fa-check-circle"></i></div><div class="sv" id="dOk">0</div><div class="sl">Success</div></div>
          <div class="sc c3"><div class="si c3"><i class="fas fa-times-circle"></i></div><div class="sv" id="dFail">0</div><div class="sl">Failed</div></div>
          <div class="sc c4"><div class="si c4"><i class="fas fa-signal"></i></div><div class="sv" id="dAct">0</div><div class="sl">Active</div></div>
        </div>
        <div class="g2">
          <div class="glass glass-sm">
            <div class="g-hdr"><i class="fas fa-paper-plane" style="color:var(--cyan)"></i><h2>Send Messages</h2></div>
            <div id="sendRD" class="rd off" style="margin-bottom:10px"><span class="d"></span> Idle</div>
            <div style="display:flex;gap:8px"><button class="btn btn-c" id="sendRunBtn" style="flex:1"><i class="fas fa-play"></i> Send</button><button class="btn btn-r" id="sendStopBtn" disabled style="flex:1"><i class="fas fa-stop"></i> Stop</button></div>
          </div>
          <div class="glass glass-sm">
            <div class="g-hdr"><i class="fas fa-robot" style="color:var(--purple)"></i><h2>Auto Reply AI</h2></div>
            <div id="replyRD" class="rd off" style="margin-bottom:10px"><span class="d"></span> Idle</div>
            <div style="display:flex;gap:8px"><button class="btn btn-p" id="replyRunBtn" style="flex:1"><i class="fas fa-brain"></i> Activate</button><button class="btn btn-r" id="replyStopBtn" disabled style="flex:1"><i class="fas fa-stop"></i> Stop</button></div>
          </div>
        </div>
      </div>

      <!-- MESSAGES -->
      <div class="cs" id="sec-msg">
        <div class="g2">
          <div class="glass">
            <div class="g-hdr"><i class="fas fa-comment-dots" style="color:var(--cyan)"></i><h2>Messages</h2></div>
            <div class="g-hint">One message per line</div>
            <textarea class="ci" id="msgArea" placeholder="Type one message per line..."></textarea>
            <div style="display:flex;gap:8px;margin-top:12px"><button class="btn btn-c btn-sm" id="loadMsgBtn"><i class="fas fa-download"></i> Load</button><button class="btn btn-g btn-sm" id="saveMsgBtn"><i class="fas fa-save"></i> Save</button></div>
          </div>
          <div class="glass">
            <div class="g-hdr"><i class="fas fa-address-book" style="color:var(--purple)"></i><h2>Contacts</h2></div>
            <div class="g-hint">One number per line</div>
            <textarea class="ci" id="ctArea" placeholder="Type one number per line..."></textarea>
            <div style="display:flex;gap:8px;margin-top:12px"><button class="btn btn-c btn-sm" id="loadCtBtn"><i class="fas fa-download"></i> Load</button><button class="btn btn-g btn-sm" id="saveCtBtn"><i class="fas fa-save"></i> Save</button></div>
          </div>
        </div>
      </div>

      <!-- QR LINK -->
      <div class="cs" id="sec-qr">
        <div class="glass" style="max-width:480px">
          <div class="g-hdr"><i class="fas fa-qrcode" style="color:var(--cyan)"></i><h2>QR Link Session</h2></div>
          <div class="g-hint">Link WhatsApp session by scanning QR code</div>
          <div style="display:flex;gap:20px;align-items:center;flex-wrap:wrap">
            <div>
              <div style="margin-bottom:10px;font-size:13px"><strong>Status:</strong> <span id="sessTxt" style="color:var(--text-2)">Unknown</span></div>
              <div style="display:flex;gap:8px;flex-wrap:wrap">
                <button class="btn btn-c btn-sm" id="qrRunBtn"><i class="fas fa-play"></i> Run QR</button>
                <button class="btn btn-r btn-sm" id="qrStopBtn"><i class="fas fa-stop"></i> Stop QR</button>
                <button class="btn btn-sm" id="sessRefBtn"><i class="fas fa-sync"></i> Refresh</button>
              </div>
            </div>
            <div class="qr-box"><img id="qrImg" src="" alt="QR" style="display:none"></div>
          </div>
        </div>
      </div>

      <!-- MEDIA VAULT -->
      <div class="cs" id="sec-media">
        <div class="glass">
          <div class="g-hdr"><i class="fas fa-images" style="color:var(--pink)"></i><h2>Media Vault</h2></div>
          <div class="g-hint">Maximum 3 images</div>
          <div style="background:var(--bg-input);padding:12px;border-radius:10px;border:1px dashed var(--glass-border);margin-bottom:12px">
            <input type="file" id="imgInput" accept="image/*" multiple style="width:100%;margin-bottom:8px">
            <div id="imgPreview" style="display:flex;flex-wrap:wrap;gap:8px"></div>
          </div>
          <div style="display:flex;gap:8px;margin-bottom:12px">
            <button class="btn btn-g btn-sm" id="upImgBtn"><i class="fas fa-upload"></i> Upload</button>
            <button class="btn btn-sm" id="refImgBtn"><i class="fas fa-sync"></i> Refresh</button>
          </div>
          <div id="imgGal" style="display:none">
            <div style="font-size:11px;color:var(--text-2);margin-bottom:8px">Stored (<span id="imgCnt">0</span>/3)</div>
            <div class="ig" id="imgList"></div>
          </div>
        </div>
      </div>

      <!-- AUTO REPLY AI -->
      <div class="cs" id="sec-reply">
        <div class="glass" style="max-width:480px">
          <div class="g-hdr"><i class="fas fa-robot" style="color:var(--purple)"></i><h2>Auto Reply AI Configurator</h2></div>
          <div class="g-hint">Toggle AI-powered auto reply on/off</div>
          <div id="replyRD2" class="rd off" style="margin-bottom:14px"><span class="d"></span> Idle</div>
          <div style="display:flex;gap:8px">
            <button class="btn btn-p" id="replyRunBtn2" style="flex:1"><i class="fas fa-brain"></i> Activate</button>
            <button class="btn btn-r" id="replyStopBtn2" disabled style="flex:1"><i class="fas fa-stop"></i> Stop</button>
          </div>
        </div>
      </div>

      <!-- DATA CENTER -->
      <div class="cs" id="sec-data">
        <div class="glass">
          <div class="g-hdr"><i class="fas fa-database" style="color:var(--orange)"></i><h2>Data Center — Mylist</h2></div>
          <div class="g-hint">Manage numbers with age/gender filters — data/mylist.json</div>
          <div class="ml-add">
            <label>Number<input type="text" class="ci" id="mlNum" placeholder="212600000000"></label>
            <label>Age<input type="number" class="ci" id="mlAge" placeholder="25" min="0" max="120"></label>
            <label>Gender<select class="ci" id="mlGen"><option value="Male">Male</option><option value="Female">Female</option></select></label>
            <button class="btn btn-g btn-sm" id="mlAddBtn" style="align-self:flex-end"><i class="fas fa-plus"></i> Add</button>
          </div>
          <div class="ml-filters">
            <select class="ci" id="mlFG" style="width:auto"><option value="all">Gender: All</option><option value="Male">Male</option><option value="Female">Female</option></select>
            <select class="ci" id="mlFA" style="width:auto"><option value="all">Age: All</option><option value="0-17">Under 18</option><option value="18-25">18-25</option><option value="25-35">25-35</option><option value="35-45">35-45</option><option value="46-200">45+</option><option value="custom">Custom</option></select>
            <span id="cAgeW" style="display:none;align-items:center;gap:4px"><input type="number" class="ci" id="mlMinA" placeholder="Min" style="width:60px;text-align:center"><span style="color:var(--text-3)">-</span><input type="number" class="ci" id="mlMaxA" placeholder="Max" style="width:60px;text-align:center"></span>
            <select class="ci" id="mlSort" style="width:auto"><option value="index-asc">Added</option><option value="age-asc">Age Asc</option><option value="age-desc">Age Desc</option><option value="number-asc">Num Asc</option><option value="number-desc">Num Desc</option></select>
            <button class="btn btn-o btn-sm" id="mlFiltBtn"><i class="fas fa-filter"></i> Filter</button>
          </div>
          <div class="ml-wrap">
            <table class="ml-tbl"><thead><tr><th style="width:32px">#</th><th>Number</th><th>Age</th><th>Gender</th><th style="width:80px">Actions</th></tr></thead><tbody id="mlBody"><tr><td colspan="5" style="text-align:center;color:var(--text-3);padding:24px">Click Load</td></tr></tbody></table>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
            <span id="mlCnt" style="font-size:11px;color:var(--text-2)">Total: 0 | Showing: 0</span>
            <div style="display:flex;gap:8px">
              <button class="btn btn-sm" id="mlLoadBtn"><i class="fas fa-download"></i> Load</button>
              <button class="btn btn-c btn-sm" id="mlCopyBtn"><i class="fas fa-copy"></i> Copy Shown Numbers</button>
            </div>
          </div>
        </div>
      </div>

      <!-- ANALYTICS -->
      <div class="cs" id="sec-analytics">
        <div class="glass">
          <div class="g-hdr"><i class="fas fa-chart-line" style="color:var(--cyan)"></i><h2>Analytics</h2></div>
          <div style="margin-bottom:14px"><button class="btn btn-c btn-sm" id="loadStBtn"><i class="fas fa-database"></i> Load Statistics</button></div>
          <div id="stCon" style="display:none">
            <div style="max-height:220px;overflow-y:auto;border-radius:10px;border:1px solid var(--glass-border);margin-bottom:16px">
              <table class="st-tbl"><thead><tr><th>Date</th><th>Attempted</th><th>Success</th><th>Failed</th></tr></thead><tbody id="stBody"></tbody></table>
            </div>
            <div style="background:var(--bg-deep);border-radius:10px;border:1px solid var(--glass-border);padding:16px;height:280px"><canvas id="stChart"></canvas></div>
          </div>
        </div>
      </div>

      <!-- SYSTEM LOGS -->
      <div class="cs" id="sec-logs">
        <div class="glass">
          <div class="g-hdr"><i class="fas fa-terminal" style="color:var(--green)"></i><h2>System Logs</h2></div>
          <div class="lf" id="logFiles" style="margin-bottom:12px"><span style="color:var(--text-3);font-size:11px">Click to load log files...</span></div>
          <div class="lv" id="logView">Select a log file to view content...</div>
        </div>
      </div>

      <!-- SETTINGS -->
      <div class="cs" id="sec-settings">
        <div class="g2">
          <div class="glass">
            <div class="g-hdr"><i class="fas fa-clock" style="color:var(--yellow)"></i><h2>Schedule</h2></div>
            <div class="g-hint">Morocco time (GMT)</div>
            <div><span class="ss off" id="schInd">Inactive</span><span id="cronDisp" style="font-size:10px;color:var(--text-3);display:block;margin-top:3px"></span></div>
            <div style="display:flex;gap:10px;margin-bottom:10px;justify-content:center">
              <label style="display:flex;flex-direction:column;gap:3px;font-size:10px;color:var(--text-2);align-items:center">Hour<input type="number" class="ci" id="hIn" min="0" max="23" value="10" style="width:65px;text-align:center"></label>
              <label style="display:flex;flex-direction:column;gap:3px;font-size:10px;color:var(--text-2);align-items:center">Min<input type="number" class="ci" id="mIn" min="0" max="59" value="0" style="width:65px;text-align:center"></label>
            </div>
            <div style="display:flex;gap:8px">
              <button class="btn btn-sm" id="loadSchBtn"><i class="fas fa-history"></i> Load</button>
              <button class="btn btn-o btn-sm" id="updSchBtn"><i class="fas fa-sync-alt"></i> Update</button>
            </div>
          </div>
          <div class="glass">
            <div class="g-hdr"><i class="fas fa-file-image" style="color:var(--pink)"></i><h2>Image List (images.json)</h2></div>
            <div class="g-hint">One path per line</div>
            <textarea class="ci" id="ilArea" placeholder="images/123_photo.jpg ..."></textarea>
            <div style="display:flex;gap:8px;margin-top:12px">
              <button class="btn btn-c btn-sm" id="loadIlBtn"><i class="fas fa-download"></i> Load</button>
              <button class="btn btn-g btn-sm" id="saveIlBtn"><i class="fas fa-save"></i> Save</button>
            </div>
          </div>
        </div>
      </div></div></div></section>
<section class="view-panel active" id="view-chat">
        <div class="chat-scroll" id="chatScroll">
          <div class="chat-inner" id="chatContainer"></div>
        </div>

        <div class="composer-zone">
          <div class="composer-outer">
            <div class="slash-menu" id="slashMenu">
              <div class="slash-menu-header">
                <span data-i18n="slash_header">Quick WhatsApp Commands</span>
                <span class="ltr">↑ ↓ • Enter</span>
              </div>
              <div id="slashMenuItems"></div>
            </div>

            <div class="composer-box" id="dropZone">
              <div class="img-preview-bar" id="imgPreviewBar">
                <div class="thumb-wrap">
                  <img id="thumbImg" class="thumb-img" alt="Preview" />
                  <button class="thumb-remove" id="thumbRemoveBtn">&times;</button>
                </div>
                <span style="font-size:0.8rem; color:var(--text-secondary);" id="thumbName">product.jpg</span>
              </div>

              <div class="composer-row">
                <input type="file" id="imageInput" accept="image/*" hidden />
                <button class="icon-btn" id="uploadBtn" title="Attach product image">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                </button>
                <button class="icon-btn" id="slashTriggerBtn" title="Open Slash Menu /" style="font-family:var(--font-mono); font-weight:700; color:var(--accent);">/</button>

                <textarea id="messageInput" class="composer-textarea" rows="1" placeholder="Type a message or press / for schedule, contacts, send & copy commands..."></textarea>

                <button class="send-btn" id="sendBtn" disabled title="Send">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                </button>
              </div>
            </div>
            <div class="composer-footer-note" id="composerNote"></div>
          </div>
        </div>
      </section>

      <!-- VIEW 2: SCHEDULED TASKS QUEUE -->
      <section class="view-panel" id="view-tasks">
        <div class="page-scroll">
          <div class="page-inner">
            <div class="stats-row" id="tasksStats"></div>
            <div class="toolbar">
              <h2 style="font-size:1.15rem;" data-i18n="tasks_heading">Scheduled Campaigns & Queue</h2>
              <button class="btn-primary-sm" onclick="openScheduleModal()" data-i18n="btn_schedule_new">+ Schedule New Task</button>
            </div>
            <div class="card-list" id="tasksList"></div>
          </div>
        </div>
      </section>

      <!-- VIEW 3: CONTACTS MANAGER -->
      <section class="view-panel" id="view-contacts">
        <div class="page-scroll">
          <div class="page-inner">
            <div class="toolbar">
              <div class="toolbar-group">
                <input id="contactSearch" class="form-input" style="width:220px;" placeholder="Search name or phone..." />
                <select id="contactGroupFilter" class="form-select" style="width:190px;">
                  <option value="all">All Groups</option>
                  <option value="New Leads">New Leads</option>
                  <option value="Interested">Interested</option>
                  <option value="Pending Payment">Pending Payment</option>
                </select>
              </div>
              <div class="toolbar-group">
                <input type="file" id="csvInput" accept=".csv,.txt" hidden />
                <button class="btn-secondary" id="importCsvBtn" data-i18n="btn_import_csv">Import CSV</button>
                <button class="btn-primary-sm" onclick="openContactsModal()" data-i18n="btn_add_contacts">+ Add / Bulk Paste</button>
              </div>
            </div>
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th data-i18n="th_name">Name</th>
                    <th data-i18n="th_phone">WhatsApp Number</th>
                    <th data-i18n="th_group">Group</th>
                    <th data-i18n="th_action">Action</th>
                  </tr>
                </thead>
                <tbody id="contactsTableBody"></tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <!-- VIEW 4: TEMPLATES -->
      <section class="view-panel" id="view-templates">
        <div class="page-scroll">
          <div class="page-inner">
            <div class="toolbar">
              <h2 style="font-size:1.15rem;" id="templatesHeading">Ready Templates (with {{name}})</h2>
              <button class="btn-primary-sm" onclick="openTemplateModal()" data-i18n="btn_new_template">+ New Template</button>
            </div>
            <div class="card-list" id="templatesList"></div>
          </div>
        </div>
      </section>
    </main>
  </div>

  <!-- MODAL: SCHEDULE TASK -->
  <div class="modal-overlay" id="scheduleModal">
    <div class="modal-card">
      <div class="modal-head">
        <div class="modal-title" data-i18n="modal_sch_title">📅 Schedule WhatsApp Task</div>
        <button class="icon-btn" data-close="scheduleModal">&times;</button>
      </div>
      <div class="modal-body">
        <div class="form-group">
          <label class="form-label" data-i18n="lbl_campaign_title">Campaign Title</label>
          <input id="schTitle" class="form-input" placeholder="e.g. Weekend Flash Sale" />
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label" data-i18n="lbl_target_group">Target Group</label>
            <select id="schGroup" class="form-select">
              <option value="All">All Saved Contacts</option>
              <option value="New Leads">New Leads</option>
              <option value="Interested">Interested</option>
              <option value="Pending Payment">Pending Payment</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" data-i18n="lbl_send_time">Send Date & Time</label>
            <input id="schDateTime" type="datetime-local" class="form-input ltr" />
          </div>
        </div>
        <div class="preset-pills">
          <button type="button" class="preset-btn" onclick="setSchedulePreset(2)" data-i18n="preset_2h">In 2 Hours</button>
          <button type="button" class="preset-btn" onclick="setSchedulePreset(24)" data-i18n="preset_24h">Tomorrow (24h)</button>
          <button type="button" class="preset-btn" onclick="setSchedulePreset(48)" data-i18n="preset_48h">In 48 Hours (2 Days)</button>
        </div>
        <div class="form-group">
          <label class="form-label"><span data-i18n="lbl_antiban">Anti-Ban Random Delay</span>: <strong id="schDelayVal" class="ltr" style="color:var(--accent)">15-45s</strong></label>
          <input id="schDelayRange" type="range" min="15" max="60" value="45" style="accent-color:var(--accent);" oninput="document.getElementById('schDelayVal').textContent='15-'+this.value+'s'" />
        </div>
        <div class="toggle-row">
          <span data-i18n="lbl_followup">Auto follow-up after 48 hours (if no reply)</span>
          <input id="schFollowUp" type="checkbox" checked style="width:18px; height:18px; accent-color:var(--accent);" />
        </div>
        <div class="form-group">
          <label class="form-label" data-i18n="lbl_message">Message (use {{name}} variable)</label>
          <textarea id="schMessage" class="form-textarea" rows="3" placeholder="Hi {{name}}, we have an exclusive offer for you today..."></textarea>
        </div>
        <button class="btn-primary" id="saveScheduleBtn" data-i18n="btn_save_schedule">Save & Schedule Task</button>
      </div>
    </div>
  </div>

  <!-- MODAL: ADD CONTACTS -->
  <div class="modal-overlay" id="contactsModal">
    <div class="modal-card">
      <div class="modal-head">
        <div class="modal-title" data-i18n="modal_contacts_title">📇 Add Contacts</div>
        <button class="icon-btn" data-close="contactsModal">&times;</button>
      </div>
      <div class="modal-body">
        <div class="form-group">
          <label class="form-label" data-i18n="lbl_group">Group</label>
          <select id="bulkGroup" class="form-select">
            <option value="New Leads">New Leads</option>
            <option value="Interested">Interested</option>
            <option value="Pending Payment">Pending Payment</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label" data-i18n="lbl_bulk_paste">Bulk Paste (Name, Phone or Phone per line)</label>
          <textarea id="bulkNumbersInput" class="form-textarea ltr" rows="5" placeholder="John Doe, +212612345678&#10;Salma, +212698765432&#10;+212655443322"></textarea>
        </div>
        <button class="btn-primary" id="saveBulkContactsBtn" data-i18n="btn_add_to_list">Add Contacts to List</button>
      </div>
    </div>
  </div>

  <!-- MODAL: INSTANT SEND -->
  <div class="modal-overlay" id="sendNowModal">
    <div class="modal-card">
      <div class="modal-head">
        <div class="modal-title" data-i18n="modal_send_title">⚡ Send Messages Now</div>
        <button class="icon-btn" data-close="sendNowModal">&times;</button>
      </div>
      <div class="modal-body">
        <div class="form-row">
          <div class="form-group">
            <label class="form-label" data-i18n="lbl_target_group">Target Group</label>
            <select id="nowGroup" class="form-select">
              <option value="All">All Saved Contacts</option>
              <option value="New Leads">New Leads</option>
              <option value="Interested">Interested</option>
              <option value="Pending Payment">Pending Payment</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" data-i18n="lbl_antiban">Anti-Ban Random Delay</label>
            <input id="nowDelay" class="form-input ltr" value="15-45s" readonly />
          </div>
        </div>
        <div class="form-group">
          <label class="form-label" data-i18n="lbl_message">Message</label>
          <textarea id="nowMessage" class="form-textarea" rows="3" placeholder="Hi {{name}}, limited-time offer available now..."></textarea>
        </div>
        <div id="sendProgressWrap" style="display:none; flex-direction:column; gap:8px;">
          <div style="display:flex; justify-content:space-between; font-size:0.8rem; font-weight:700;">
            <span id="sendProgressText">Preparing...</span>
            <span id="sendProgressPct" class="ltr">0%</span>
          </div>
          <div class="progress-track"><div class="progress-fill" id="sendProgressFill"></div></div>
          <div class="send-log" id="sendLog"></div>
        </div>
        <button class="btn-primary" id="startSendNowBtn" data-i18n="btn_start_send">Start Instant Send</button>
      </div>
    </div>
  </div>

  <!-- MODAL: AI PRODUCT COPYWRITER -->
  <div class="modal-overlay" id="copywriterModal">
    <div class="modal-card">
      <div class="modal-head">
        <div class="modal-title" data-i18n="modal_copy_title">✨ Product Copy & Price Generator</div>
        <button class="icon-btn" data-close="copywriterModal">&times;</button>
      </div>
      <div class="modal-body">
        <div id="copyImgNotice" style="display:none; padding:10px; border-radius:10px; background:var(--accent-soft); font-size:0.82rem; color:var(--accent); font-weight:600;" data-i18n="copy_img_notice">
          Product image detected in chat — copy will reference it!
        </div>
        <div class="form-group">
          <label class="form-label" data-i18n="lbl_prod_name">Product Name</label>
          <input id="prodName" class="form-input" placeholder="e.g. Ultra Pro Smartwatch" />
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label" data-i18n="lbl_prod_price">Price</label>
            <input id="prodPrice" class="form-input" placeholder="e.g. $29 / 249 MAD" />
          </div>
          <div class="form-group">
            <label class="form-label" data-i18n="lbl_prod_tone">Language / Tone</label>
            <select id="prodTone" class="form-select">
              <option value="english">English Persuasive Sales</option>
              <option value="darija">Moroccan Darija</option>
              <option value="arabic">Modern Standard Arabic</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label" data-i18n="lbl_prod_specs">Key Features</label>
          <textarea id="prodSpecs" class="form-textarea" rows="2" placeholder="Waterproof, 5-day battery, free delivery..."></textarea>
        </div>
        <button class="btn-primary" id="generateCopyBtn" data-i18n="btn_gen_copy">Generate Sales Copy in Chat</button>
      </div>
    </div>
  </div>

  <!-- MODAL: TEMPLATE -->
  <div class="modal-overlay" id="templateModal">
    <div class="modal-card">
      <div class="modal-head">
        <div class="modal-title" data-i18n="modal_tpl_title">📝 Create / Edit Template</div>
        <button class="icon-btn" data-close="templateModal">&times;</button>
      </div>
      <div class="modal-body">
        <input type="hidden" id="tplEditId" />
        <div class="form-group">
          <label class="form-label" data-i18n="lbl_tpl_name">Template Name</label>
          <input id="tplTitle" class="form-input" placeholder="e.g. Welcome Offer" />
        </div>
        <div class="form-group">
          <label class="form-label" data-i18n="lbl_message">Message Text</label>
          <textarea id="tplBody" class="form-textarea" rows="4" placeholder="Hi {{name}}, thanks for reaching out..."></textarea>
        </div>
        <button class="btn-primary" id="saveTemplateBtn" data-i18n="btn_save_tpl">Save Template</button>
      </div>
    </div>
  </div>

  <!-- MODAL: QUICK TEMPLATE PICKER -->
  <div class="modal-overlay" id="templatePickerModal">
    <div class="modal-card">
      <div class="modal-head">
        <div class="modal-title" data-i18n="modal_picker_title">📎 Choose a Template</div>
        <button class="icon-btn" data-close="templatePickerModal">&times;</button>
      </div>
      <div class="modal-body" id="templatePickerList"></div>
    </div>
  </div>

  <!-- MODAL: SETTINGS -->
  <div class="modal-overlay" id="settingsModal">
    <div class="modal-card">
      <div class="modal-head">
        <div class="modal-title" data-i18n="modal_settings_title">⚙️ Settings</div>
        <button class="icon-btn" data-close="settingsModal">&times;</button>
      </div>
      <div class="modal-body">
        <div class="form-row">
          <div class="form-group">
            <label class="form-label" data-i18n="lbl_ai_model">AI Model</label>
            <select id="setModel" class="form-select">
              <option value="Gemini Pro">Gemini Pro</option>
              <option value="GPT-4o">GPT-4o</option>
              <option value="DeepSeek R1">DeepSeek R1</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" data-i18n="lbl_language">Language</label>
            <select id="setLang" class="form-select">
              <option value="en">English (LTR)</option>
              <option value="ar">العربية (RTL)</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label" data-i18n="lbl_theme">Theme</label>
          <select id="setTheme" class="form-select">
            <option value="dark">Dark (NovaChat Obsidian)</option>
            <option value="light">Light (Clean Slate)</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label" data-i18n="lbl_system_prompt">System Prompt</label>
          <textarea id="setSystem" class="form-textarea" rows="2"></textarea>
        </div>
        <button class="btn-primary" id="saveSettingsBtn" data-i18n="btn_save_settings">Save Settings</button>
        <button class="btn-danger" id="clearAllDataBtn" data-i18n="btn_clear_all">Clear All Data & Reset</button>
      </div>
    </div>
  </div>

  <!-- MODAL: LOGIN -->
  <div class="modal-overlay" id="loginModal">
    <div class="modal-card">
      <div class="modal-head">
        <div class="modal-title" data-i18n="modal_login_title">👤 Account</div>
        <button class="icon-btn" data-close="loginModal">&times;</button>
      </div>
      <div class="modal-body" id="loginModalBody"></div>
    </div>
  </div>

  <div class="toast" id="toast"></div>

  <script>
    /* ============================================================
       1. I18N DICTIONARY (ENGLISH DEFAULT & ARABIC)
       ============================================================ */
    const I18N = {
      en: {
        nav_chat: 'AI Chat',
        nav_tasks: 'Scheduled Tasks',
        nav_contacts: 'Contacts',
        nav_templates: 'Templates',
        new_chat: 'New Chat',
        chat_history: 'Chat History',
        new_campaign: 'New Campaign',
        slash_header: 'Quick WhatsApp Commands',
        tasks_heading: 'Scheduled Campaigns & Queue',
        btn_schedule_new: '+ Schedule New Task',
        btn_import_csv: 'Import CSV',
        btn_add_contacts: '+ Add / Bulk Paste',
        th_name: 'Name',
        th_phone: 'WhatsApp Number',
        th_group: 'Group',
        th_action: 'Action',
        btn_new_template: '+ New Template',
        templates_heading: 'Ready Templates (with {{name}})',
        modal_sch_title: '📅 Schedule WhatsApp Task',
        lbl_campaign_title: 'Campaign Title',
        lbl_target_group: 'Target Group',
        lbl_send_time: 'Send Date & Time',
        preset_2h: 'In 2 Hours',
        preset_24h: 'Tomorrow (24h)',
        preset_48h: 'In 48 Hours (2 Days)',
        lbl_antiban: 'Anti-Ban Random Delay',
        lbl_followup: 'Auto follow-up after 48 hours (if no reply)',
        lbl_message: 'Message (use {{name}} variable)',
        btn_save_schedule: 'Save & Schedule Task',
        modal_contacts_title: '📇 Add Contacts',
        lbl_group: 'Group',
        lbl_bulk_paste: 'Bulk Paste (Name, Phone or Phone per line)',
        btn_add_to_list: 'Add Contacts to List',
        modal_send_title: '⚡ Send Messages Now',
        btn_start_send: 'Start Instant Send',
        modal_copy_title: '✨ Product Copy & Price Generator',
        copy_img_notice: 'Product image detected in chat — copy will reference it!',
        lbl_prod_name: 'Product Name',
        lbl_prod_price: 'Price',
        lbl_prod_tone: 'Language / Tone',
        lbl_prod_specs: 'Key Features',
        btn_gen_copy: 'Generate Sales Copy in Chat',
        modal_tpl_title: '📝 Create / Edit Template',
        lbl_tpl_name: 'Template Name',
        btn_save_tpl: 'Save Template',
        modal_picker_title: '📎 Choose a Template',
        modal_settings_title: '⚙️ Settings',
        lbl_ai_model: 'AI Model',
        lbl_language: 'Language',
        lbl_theme: 'Theme',
        lbl_system_prompt: 'System Prompt',
        btn_save_settings: 'Save Settings',
        btn_clear_all: 'Clear All Data & Reset',
        modal_login_title: '👤 Account',
        composer_placeholder: 'Type a message or press / for schedule, contacts, send & copy commands...',
        composer_note: 'Type <strong style="color:var(--accent)">/</strong> anytime to open the command menu — drag & drop images supported',
        welcome_title: 'Welcome to WA-Pulse AI',
        welcome_sub: 'Your NovaChat-powered WhatsApp automation & AI command center. Upload a product photo to generate sales copy, organize contacts, and schedule campaigns with Anti-Ban protection.',
        slash_pill: 'Press <kbd>/</kbd> to open quick commands',
        qc_sch_t: '📅 Schedule Campaign',
        qc_sch_d: 'Send tomorrow or in 48 hours with automatic follow-up.',
        qc_con_t: '📇 Add Contacts',
        qc_con_d: 'Bulk paste numbers or import CSV and organize into groups.',
        qc_cop_t: '✨ Product Copy & Price',
        qc_cop_d: 'Generate persuasive WhatsApp sales copy in English or Arabic.',
        no_chats: 'No conversations yet.',
        lang_switch_label: 'العربية',
        sign_in: 'Sign In',
        guest: 'Guest',
        delete: 'Delete',
        edit: 'Edit',
        insert: 'Insert in Chat',
        mark_sent: 'Mark Sent',
        cancel: 'Cancel',
        stat_total: 'Total Campaigns',
        stat_pending: 'Pending / Follow-up',
        stat_sent: 'Completed',
        stat_contacts: 'Saved Contacts',
        status_sent: 'Sent',
        status_followup: 'Follow-up 48h',
        status_pending: 'Pending'
      },
      ar: {
        nav_chat: 'المحادثة الذكية',
        nav_tasks: 'المهام المجدولة',
        nav_contacts: 'إدارة الأرقام',
        nav_templates: 'القوالب الجاهزة',
        new_chat: 'محادثة جديدة',
        chat_history: 'سجل المحادثات',
        new_campaign: 'حملة جديدة',
        slash_header: 'أوامر واتساب السريعة',
        tasks_heading: 'المهام والحملات المجدولة',
        btn_schedule_new: '+ جدولة مهمة جديدة',
        btn_import_csv: 'استيراد CSV',
        btn_add_contacts: '+ إضافة / لصق أرقام',
        th_name: 'الاسم',
        th_phone: 'رقم الواتساب',
        th_group: 'المجموعة',
        th_action: 'إجراء',
        btn_new_template: '+ قالب جديد',
        templates_heading: 'القوالب الجاهزة (مع متغير {{الاسم}})',
        modal_sch_title: '📅 جدولة مهمة واتساب',
        lbl_campaign_title: 'عنوان الحملة',
        lbl_target_group: 'المجموعة المستهدفة',
        lbl_send_time: 'تاريخ ووقت الإرسال',
        preset_2h: 'بعد ساعتين',
        preset_24h: 'غداً (24 ساعة)',
        preset_48h: 'خلال 48 ساعة (يومين)',
        lbl_antiban: 'فاصل الحماية من الحظر (Anti-Ban)',
        lbl_followup: 'متابعة أوتوماتيكية بعد 48 ساعة (في حال عدم الرد)',
        lbl_message: 'نص الرسالة (استخدم {{الاسم}})',
        btn_save_schedule: 'حفظ وجدولة المهمة',
        modal_contacts_title: '📇 إضافة أرقام جديدة',
        lbl_group: 'المجموعة',
        lbl_bulk_paste: 'لصق جماعي (الاسم، الرقم في كل سطر)',
        btn_add_to_list: 'إضافة الأرقام إلى القائمة',
        modal_send_title: '⚡ إرسال رسائل الآن',
        btn_start_send: 'بدء الإرسال الآن',
        modal_copy_title: '✨ تصميم وصف وثمن للمنتج',
        copy_img_notice: 'تم اكتشاف صورة منتج مرفقة في الشات — سيتم توليد الوصف بناءً عليها!',
        lbl_prod_name: 'اسم المنتج',
        lbl_prod_price: 'الثمن',
        lbl_prod_tone: 'اللغة / الأسلوب',
        lbl_prod_specs: 'أهم المميزات',
        btn_gen_copy: 'توليد وصف بيعي في الشات',
        modal_tpl_title: '📝 إنشاء / تعديل قالب',
        lbl_tpl_name: 'اسم القالب',
        btn_save_tpl: 'حفظ القالب',
        modal_picker_title: '📎 اختر قالباً جاهزاً',
        modal_settings_title: '⚙️ الإعدادات',
        lbl_ai_model: 'نموذج الذكاء الاصطناعي',
        lbl_language: 'اللغة',
        lbl_theme: 'المظهر',
        lbl_system_prompt: 'تعليمات النظام (System Prompt)',
        btn_save_settings: 'حفظ الإعدادات',
        btn_clear_all: 'مسح جميع البيانات وإعادة الضبط',
        modal_login_title: '👤 حساب المستخدم',
        composer_placeholder: 'اكتب رسالتك أو اضغط / لعرض أوامر الجدولة والأرقام ووصف المنتجات...',
        composer_note: 'اكتب <strong style="color:var(--accent)">/</strong> في أي وقت لفتح قائمة الأوامر — يدعم السحب والإفلات للصور',
        welcome_title: 'مرحباً بك في WA-Pulse AI',
        welcome_sub: 'مركز قيادة أتمتة واتساب بتصميم NovaChat. ارفع صورة منتج لتصميم وصف بيعي، نظّم أرقامك، وجدول حملاتك مع حماية من الحظر.',
        slash_pill: 'اضغط <kbd>/</kbd> لفتح قائمة الأوامر السريعة',
        qc_sch_t: '📅 جدولة حملة',
        qc_sch_d: 'أرسل رسائلك غداً أو خلال 48 ساعة مع متابعة أوتوماتيكية.',
        qc_con_t: '📇 إضافة أرقام',
        qc_con_d: 'ألصق لائحة أرقام أو استورد CSV وقسّمها إلى مجموعات.',
        qc_cop_t: '✨ وصف وثمن منتج',
        qc_cop_d: 'صمّم رسالة بيعية بالإنجليزية أو العربية أو الدارجة.',
        no_chats: 'لا توجد محادثات بعد.',
        lang_switch_label: 'EN',
        sign_in: 'تسجيل الدخول',
        guest: 'ضيف',
        delete: 'حذف',
        edit: 'تعديل',
        insert: 'استخدام في الشات',
        mark_sent: 'تم الإرسال',
        cancel: 'إلغاء',
        stat_total: 'إجمالي الحملات',
        stat_pending: 'قيد الانتظار / متابعة',
        stat_sent: 'مهام مكتملة',
        stat_contacts: 'الأرقام المحفوظة',
        status_sent: 'تم الإرسال',
        status_followup: 'متابعة 48h',
        status_pending: 'قيد الانتظار'
      }
    };

    /* ============================================================
       2. STATE & SEED DATA (localStorage)
       ============================================================ */
    const STORAGE_KEY = 'wa_pulse_novachat_v2';

    function futureDateISO(hoursAhead) {
      const d = new Date(Date.now() + hoursAhead * 3600 * 1000);
      d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
      return d.toISOString().slice(0, 16);
    }

    function nowTimeStr() {
      return new Date().toLocaleTimeString(state.lang === 'ar' ? 'ar-MA' : 'en-US', { hour: '2-digit', minute: '2-digit' });
    }

    const DEFAULT_STATE = {
      theme: 'dark',
      lang: 'en',
      model: 'Gemini Pro',
      systemPrompt: 'You are an AI assistant specializing in WhatsApp automation, marketing copy, and product descriptions.',
      user: { name: 'Marouane Tazi', phone: '+212 6 12 34 56 78' },
      activeView: 'chat',
      activeChatId: null,
      chats: [],
      contacts: [
        { id: 'c1', name: 'Youssef Bennani', phone: '+212612345678', group: 'New Leads' },
        { id: 'c2', name: 'Salma El Idrissi', phone: '+212698765432', group: 'Interested' },
        { id: 'c3', name: 'Amine Alaoui', phone: '+212655112233', group: 'Pending Payment' },
        { id: 'c4', name: 'Khadija Mrabet', phone: '+212661998877', group: 'Interested' }
      ],
      templates: [
        {
          id: 't1',
          title: 'Welcome Offer',
          body: 'Hi {{name}} 👋, welcome! Enjoy 15% off your first order today. Would you like to see our latest deals?'
        },
        {
          id: 't2',
          title: '48-Hour Follow-up',
          body: 'Hey {{name}}, just checking in—are you still interested in the offer we shared two days ago? Stock is running low ⏳.'
        }
      ],
      tasks: [
        {
          id: 'tsk1',
          title: 'Interested Leads Follow-up',
          group: 'Interested',
          recipients: 2,
          scheduledFor: futureDateISO(48),
          delay: '15-45s',
          followUp48h: true,
          statusKey: 'followup',
          message: 'Hey {{name}}, your exclusive offer is still available with free delivery!'
        }
      ]
    };

    let state = loadState();
    let pendingImage = null;
    let isGenerating = false;

    function loadState() { return Object.assign(structuredClone(DEFAULT_STATE), { chats: [], tasks: [], contacts: [], user: null, activeChatId: null, activeView: 'chat' }); }
    let loaded = false, saveTimer, saving = Promise.resolve();
    function saveState() {
      updateBadges();
      if (!loaded) return;
      clearTimeout(saveTimer);
      saveTimer = setTimeout(() => {
        const data = { ...state, user: null, chats: state.chats.slice(0, 20).map(c => ({ ...c, messages: c.messages.slice(-50).map(m => ({ ...m, image: null })) })) };
        saving = saving.then(() => fetch('/api/state', { method: 'POST', body: JSON.stringify(data) }))
          .then(r => r.json()).then(d => { if (!d.ok) toast(d.error); }).catch(e => toast(e.message));
      }, 1500);
    }

    function t(key) {
      return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
    }

    /* ============================================================
       3. SLASH COMMANDS (DYNAMIC BY LANGUAGE)
       ============================================================ */
    function getSlashCommands() {
      if (state.lang === 'ar') {
        return [
          { cmd: '/جدولة', alt: '/schedule', title: 'جدولة مهام', desc: 'إرسال خلال وقت محدد أو بعد 48 ساعة مع Anti-Ban', icon: '📅', action: () => openScheduleModal() },
          { cmd: '/ارقام', alt: '/contacts', title: 'إضافة أرقام', desc: 'لصق مجموعة أرقام وتقسيمها لكروبات', icon: '📇', action: () => openContactsModal() },
          { cmd: '/ارسال', alt: '/send', title: 'إرسال رسائل الآن', desc: 'إرسال فوري مع شريط تقدم ومحاكاة فاصل الأمان', icon: '⚡', action: () => openSendNowModal() },
          { cmd: '/وصف', alt: '/copy', title: 'تصميم وصف وثمن للمنتج', desc: 'توليد رسالة بيعية من الصورة والثمن والمميزات', icon: '✨', action: () => openCopywriterModal() },
          { cmd: '/قالب', alt: '/template', title: 'إدراج قالب جاهز', desc: 'اختيار قالب محفوظ مع متغير {{الاسم}}', icon: '📝', action: () => openTemplatePicker() }
        ];
      }
      return [
        { cmd: '/schedule', alt: '/جدولة', title: 'Schedule Task', desc: 'Pick date/time or 48h follow-up with Anti-Ban delay', icon: '📅', action: () => openScheduleModal() },
        { cmd: '/contacts', alt: '/ارقام', title: 'Add Contacts', desc: 'Bulk paste numbers or import CSV into groups', icon: '📇', action: () => openContactsModal() },
        { cmd: '/send', alt: '/ارسال', title: 'Send Now', desc: 'Instant send simulation with progress bar & log', icon: '⚡', action: () => openSendNowModal() },
        { cmd: '/copy', alt: '/وصف', title: 'Product Copy & Price', desc: 'Generate sales copy from image, price & features', icon: '✨', action: () => openCopywriterModal() },
        { cmd: '/template', alt: '/قالب', title: 'Insert Template', desc: 'Pick a saved template with {{name}} variable', icon: '📝', action: () => openTemplatePicker() }
      ];
    }

    let slashActiveIndex = 0;
    let slashFiltered = [];

    /* ============================================================
       4. HELPERS & LANGUAGE / THEME APPLICATION
       ============================================================ */
    const $ = (id) => document.getElementById(id);

    function toast(msg) {
      const el = $('toast');
      el.textContent = msg;
      el.classList.add('show');
      setTimeout(() => el.classList.remove('show'), 2500);
    }

    function escapeHtml(str = '') {
      return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    function formatMarkdown(text) {
      const parts = text.split(/\`\`\`(\\w*)\\n?([\\s\\S]*?)\`\`\`/g);
      let html = '';
      for (let i = 0; i < parts.length; i += 3) {
        let prose = escapeHtml(parts[i] || '');
        prose = prose.replace(/\`([^\`]+)\`/g, '<code class="ltr" style="background:var(--bg-elevated);padding:1px 6px;border-radius:5px;border:1px solid var(--border-subtle)">$1</code>');
        prose = prose.replace(/\\*\\*([^*]+)\\*\\*/g, '<strong>$1</strong>');
        prose = prose.replace(/\\n/g, '<br />');
        html += prose;
        if (i + 2 < parts.length) {
          const lang = parts[i + 1] || 'text';
          const code = escapeHtml((parts[i + 2] || '').trim());
          html += \`
            <div class="code-wrap">
              <div class="code-head">
                <span>\${lang}</span>
                <button class="copy-btn" onclick="copyCode(this)">Copy</button>
              </div>
              <pre><code>\${code}</code></pre>
            </div>\`;
        }
      }
      return html;
    }

    window.copyCode = (btn) => {
      const text = btn.closest('.code-wrap').querySelector('code').textContent;
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      btn.textContent = 'Copied!';
      setTimeout(() => (btn.textContent = 'Copy'), 1400);
    };

    function openModal(id) { $(id).classList.add('show'); }
    function closeModal(id) { $(id).classList.remove('show'); }
    document.querySelectorAll('[data-close]').forEach(btn => btn.addEventListener('click', () => closeModal(btn.dataset.close)));
    document.querySelectorAll('.modal-overlay').forEach(ov => ov.addEventListener('click', (e) => { if (e.target === ov) ov.classList.remove('show'); }));

    function updateBadges() {
      $('badgeTasks').textContent = state.tasks.length;
      $('badgeContacts').textContent = state.contacts.length;
      $('badgeTemplates').textContent = state.templates.length;
    }

    function applyTheme(theme) {
      state.theme = theme;
      document.documentElement.setAttribute('data-theme', theme);
      saveState();
    }

    function applyLanguage(lang) {
      state.lang = lang;
      const dir = lang === 'ar' ? 'rtl' : 'ltr';
      document.documentElement.lang = lang;
      document.documentElement.dir = dir;

      document.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = t(el.dataset.i18n);
      });
      $('langToggleLabel').textContent = t('lang_switch_label');
      $('messageInput').placeholder = t('composer_placeholder');
      $('composerNote').innerHTML = t('composer_note');
      $('templatesHeading').textContent = t('templates_heading');
      $('topViewTitle').textContent = t('nav_' + state.activeView);

      updateUserUI();
      renderChatHistory();
      renderChatMessages();
      if (state.activeView === 'tasks') renderTasks();
      if (state.activeView === 'contacts') renderContacts();
      if (state.activeView === 'templates') renderTemplates();
      saveState();
    }

    function updateUserUI() {
      if (state.user) {
        $('userAvatar').textContent = state.user.name.trim()[0] || 'M';
        $('userName').textContent = state.user.name;
        $('userSub').textContent = state.user.phone || '';
      } else {
        $('userAvatar').textContent = '?';
        $('userName').textContent = t('guest');
        $('userSub').textContent = t('sign_in');
      }
    }

    /* ============================================================
       5. NAVIGATION & SIDEBAR
       ============================================================ */
    function switchView(view) {
      state.activeView = view;
      document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.view === view));
      document.querySelectorAll('.view-panel').forEach(p => p.classList.toggle('active', p.id === \`view-\${view}\`));
      $('topViewTitle').textContent = t('nav_' + view);
      if (view === 'tasks') renderTasks();
      if (view === 'contacts') renderContacts();
      if (view === 'templates') renderTemplates();
      if (window.innerWidth <= 820) toggleSidebar(true);
      saveState();
    }

    document.querySelectorAll('.nav-btn').forEach(btn => btn.addEventListener('click', () => switchView(btn.dataset.view)));

    function toggleSidebar(forceClose = false) {
      const sb = $('sidebar');
      const bd = $('sidebarBackdrop');
      if (forceClose) { sb.classList.add('collapsed'); bd.classList.remove('show'); return; }
      sb.classList.toggle('collapsed');
      if (window.innerWidth <= 820) bd.classList.toggle('show', !sb.classList.contains('collapsed'));
    }

    $('openSidebarBtn').addEventListener('click', () => toggleSidebar());
    $('closeSidebarBtn').addEventListener('click', () => toggleSidebar(true));
    $('sidebarBackdrop').addEventListener('click', () => toggleSidebar(true));
    $('themeToggleBtn').addEventListener('click', () => applyTheme(state.theme === 'dark' ? 'light' : 'dark'));
    $('langToggleBtn').addEventListener('click', () => applyLanguage(state.lang === 'en' ? 'ar' : 'en'));
    $('quickCampaignBtn').addEventListener('click', () => openScheduleModal());

    /* ============================================================
       6. CHAT HISTORY & RENDERING
       ============================================================ */
    function getActiveChat() { return state.chats.find(c => c.id === state.activeChatId) || null; }

    function createNewChat() {
      state.activeChatId = null;
      pendingImage = null;
      renderImagePreview();
      switchView('chat');
      renderChatHistory();
      renderChatMessages();
      $('messageInput').focus();
    }
    $('newChatBtn').addEventListener('click', createNewChat);

    function renderChatHistory() {
      const list = $('chatHistoryList');
      list.innerHTML = '';
      if (!state.chats.length) {
        list.innerHTML = \`<div style="padding:10px; font-size:0.78rem; color:var(--text-muted);">\${t('no_chats')}</div>\`;
        return;
      }
      state.chats.forEach(c => {
        const el = document.createElement('div');
        el.className = \`history-item \${c.id === state.activeChatId ? 'active' : ''}\`;
        el.innerHTML = \`<span class="history-title">\${escapeHtml(c.title)}</span><button class="history-del" title="\${t('delete')}">&times;</button>\`;
        el.addEventListener('click', () => {
          state.activeChatId = c.id;
          switchView('chat');
          renderChatHistory();
          renderChatMessages();
        });
        el.querySelector('.history-del').addEventListener('click', (e) => {
          e.stopPropagation();
          state.chats = state.chats.filter(x => x.id !== c.id);
          if (state.activeChatId === c.id) state.activeChatId = state.chats[0]?.id || null;
          saveState();
          renderChatHistory();
          renderChatMessages();
        });
        list.appendChild(el);
      });
    }

    function renderChatMessages() {
      const box = $('chatContainer');
      const chat = getActiveChat();
      box.innerHTML = '';

      if (!chat || !chat.messages.length) {
        box.innerHTML = \`
          <div class="welcome-box">
            <div class="welcome-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z"/></svg>
            </div>
            <h1 class="welcome-title">\${t('welcome_title')}</h1>
            <p class="welcome-sub">\${t('welcome_sub')}</p>
            <div class="slash-hint-pill">\${t('slash_pill')}</div>
            <div class="quick-grid">
              <button class="quick-card" onclick="openScheduleModal()">
                <div class="quick-card-head">\${t('qc_sch_t')}</div>
                <p>\${t('qc_sch_d')}</p>
              </button>
              <button class="quick-card" onclick="openContactsModal()">
                <div class="quick-card-head">\${t('qc_con_t')}</div>
                <p>\${t('qc_con_d')}</p>
              </button>
              <button class="quick-card" onclick="openCopywriterModal()">
                <div class="quick-card-head">\${t('qc_cop_t')}</div>
                <p>\${t('qc_cop_d')}</p>
              </button>
            </div>
          </div>\`;
        return;
      }

      chat.messages.forEach(m => appendMessage(m.role, m.text, m.image, false, m.time));
      $('chatScroll').scrollTop = $('chatScroll').scrollHeight;
    }

    function appendMessage(role, text, image = null, streaming = false, time = null) {
      const row = document.createElement('div');
      row.className = \`msg-row \${role}\`;
      const avatarHtml = role === 'ai'
        ? \`<div class="msg-avatar ai">AI</div>\`
        : \`<div class="msg-avatar user">\${escapeHtml((state.user?.name || 'M')[0])}</div>\`;
      const imgHtml = image ? \`<img src="\${image}" class="msg-img" alt="Attached" />\` : '';
      const ts = time || nowTimeStr();
      row.innerHTML = \`
        \${avatarHtml}
        <div class="msg-content">
          <div class="msg-bubble">\${imgHtml}\${streaming ? '<div class="typing-dots"><span></span><span></span><span></span></div>' : formatMarkdown(text)}</div>
          <div class="msg-time ltr">\${ts}</div>
        </div>
      \`;
      $('chatContainer').appendChild(row);
      $('chatScroll').scrollTop = $('chatScroll').scrollHeight;
      return row.querySelector('.msg-bubble');
    }

    function ensureActiveChat(firstText = 'New Chat') {
      if (!state.activeChatId) {
        const chat = { id: 'ch_' + Date.now(), title: firstText.slice(0, 28), messages: [] };
        state.chats.unshift(chat);
        state.activeChatId = chat.id;
        $('chatContainer').innerHTML = '';
        renderChatHistory();
      }
      return getActiveChat();
    }

    function streamReply(bubbleEl, imgHtml, fullText, onDone) {
      let i = 0;
      const timer = setInterval(() => {
        i += 4;
        bubbleEl.innerHTML = imgHtml + formatMarkdown(fullText.slice(0, i));
        $('chatScroll').scrollTop = $('chatScroll').scrollHeight;
        if (i >= fullText.length) { clearInterval(timer); onDone(); }
      }, 16);
    }

    function sendChatMessage(customText = null) {
      if (isGenerating) return;
      const input = $('messageInput');
      const text = (customText !== null ? customText : input.value).trim();
      const image = pendingImage ? pendingImage.dataUrl : null;
      if (!text && !image) return;

      hideSlashMenu();
      const time = nowTimeStr();
      const chat = ensureActiveChat(text || 'Product Image');
      chat.messages.push({ role: 'user', text, image, time });
      appendMessage('user', text, image, false, time);

      if (customText === null) { input.value = ''; input.style.height = 'auto'; }
      pendingImage = null;
      renderImagePreview();
      isGenerating = true;
      updateSendBtn();
      saveState();

      const aiBubble = appendMessage('ai', '', null, true, time);
      fetch('/api/ai', { method: 'POST', body: JSON.stringify({ system: state.systemPrompt || '', text: text || 'Product image' }) })
        .then(r => r.json()).then(d => d.ok ? d.reply : '⚠️ ' + d.error).catch(e => '⚠️ ' + e.message)
        .then(reply => streamReply(aiBubble, '', reply, () => {
          chat.messages.push({ role: 'ai', text: reply, time: nowTimeStr() });
          isGenerating = false; updateSendBtn(); saveState();
        }));
    }

    /* ============================================================
       7. IMAGE UPLOAD & DRAG/DROP
       ============================================================ */
    function handleImage(file) {
      if (!file || !file.type.startsWith('image/')) return toast('Please select a valid image file.');
      const reader = new FileReader();
      reader.onload = (e) => {
        pendingImage = { dataUrl: e.target.result, name: file.name };
        renderImagePreview();
        updateSendBtn();
      };
      reader.readAsDataURL(file);
    }

    function renderImagePreview() {
      if (pendingImage) {
        $('thumbImg').src = pendingImage.dataUrl;
        $('thumbName').textContent = pendingImage.name;
        $('imgPreviewBar').classList.add('show');
      } else {
        $('imgPreviewBar').classList.remove('show');
        $('imageInput').value = '';
      }
    }

    $('uploadBtn').addEventListener('click', () => $('imageInput').click());
    $('imageInput').addEventListener('change', (e) => handleImage(e.target.files[0]));
    $('thumbRemoveBtn').addEventListener('click', () => { pendingImage = null; renderImagePreview(); updateSendBtn(); });

    const dz = $('dropZone');
    ['dragenter', 'dragover'].forEach(ev => dz.addEventListener(ev, e => { e.preventDefault(); dz.classList.add('drag-over'); }));
    ['dragleave', 'drop'].forEach(ev => dz.addEventListener(ev, e => { e.preventDefault(); dz.classList.remove('drag-over'); }));
    dz.addEventListener('drop', e => handleImage(e.dataTransfer.files[0]));

    /* ============================================================
       8. INTERACTIVE SLASH COMMAND MENU (/)
       ============================================================ */
    function renderSlashMenu(query = '') {
      const q = query.toLowerCase();
      slashFiltered = getSlashCommands().filter(c =>
        c.cmd.toLowerCase().includes(q) || c.alt.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q) || c.desc.toLowerCase().includes(q)
      );
      if (!slashFiltered.length) return hideSlashMenu();

      slashActiveIndex = Math.min(slashActiveIndex, slashFiltered.length - 1);
      const wrap = $('slashMenuItems');
      wrap.innerHTML = '';
      slashFiltered.forEach((item, idx) => {
        const el = document.createElement('div');
        el.className = \`slash-item \${idx === slashActiveIndex ? 'active' : ''}\`;
        el.innerHTML = \`
          <div class="slash-icon">\${item.icon}</div>
          <div class="slash-meta">
            <div class="slash-title-row"><span>\${item.title}</span><span class="slash-cmd">\${item.cmd}</span></div>
            <div class="slash-desc">\${item.desc}</div>
          </div>\`;
        el.addEventListener('mouseenter', () => {
          slashActiveIndex = idx;
          wrap.querySelectorAll('.slash-item').forEach((n, i) => n.classList.toggle('active', i === idx));
        });
        el.addEventListener('click', () => executeSlashItem(item));
        wrap.appendChild(el);
      });
      $('slashMenu').classList.add('show');
    }

    function hideSlashMenu() { $('slashMenu').classList.remove('show'); }

    function executeSlashItem(item) {
      const input = $('messageInput');
      input.value = input.value.replace(/(^|\\s)\\/\\S*$/, '$1').trim();
      hideSlashMenu();
      updateSendBtn();
      item.action();
    }

    $('slashTriggerBtn').addEventListener('click', () => {
      const inp = $('messageInput');
      inp.focus();
      if (!inp.value.endsWith('/')) inp.value = (inp.value ? inp.value + ' ' : '') + '/';
      slashActiveIndex = 0;
      renderSlashMenu('');
    });

    function updateSendBtn() {
      $('sendBtn').disabled = isGenerating || (!$('messageInput').value.trim() && !pendingImage);
    }

    $('messageInput').addEventListener('input', (e) => {
      const inp = e.target;
      inp.style.height = 'auto';
      inp.style.height = Math.min(inp.scrollHeight, 150) + 'px';
      updateSendBtn();

      const match = inp.value.match(/(?:^|\\s)\\/(\\S*)$/);
      if (match) { slashActiveIndex = 0; renderSlashMenu(match[1]); }
      else hideSlashMenu();
    });

    $('messageInput').addEventListener('keydown', (e) => {
      const menuOpen = $('slashMenu').classList.contains('show');
      if (menuOpen) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          slashActiveIndex = (slashActiveIndex + 1) % slashFiltered.length;
          renderSlashMenu($('messageInput').value.match(/(?:^|\\s)\\/(\\S*)$/)?.[1] || '');
          return;
        }
        if (e.key === 'ArrowUp') {
          e.preventDefault();
          slashActiveIndex = (slashActiveIndex - 1 + slashFiltered.length) % slashFiltered.length;
          renderSlashMenu($('messageInput').value.match(/(?:^|\\s)\\/(\\S*)$/)?.[1] || '');
          return;
        }
        if (e.key === 'Enter' || e.key === 'Tab') {
          e.preventDefault();
          executeSlashItem(slashFiltered[slashActiveIndex]);
          return;
        }
        if (e.key === 'Escape') { hideSlashMenu(); return; }
      }
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendChatMessage(); }
    });

    $('sendBtn').addEventListener('click', () => sendChatMessage());

    /* ============================================================
       9. TASKS / SCHEDULING
       ============================================================ */
    window.setSchedulePreset = (hours) => { $('schDateTime').value = futureDateISO(hours); };
    window.openScheduleModal = () => { $('schDateTime').value = futureDateISO(48); openModal('scheduleModal'); };

    $('saveScheduleBtn').addEventListener('click', () => {
      const title = $('schTitle').value.trim() || (state.lang === 'ar' ? 'حملة واتساب مجدولة' : 'Scheduled WhatsApp Campaign');
      const group = $('schGroup').value;
      const scheduledFor = $('schDateTime').value || futureDateISO(24);
      const delay = '15-' + $('schDelayRange').value + 's';
      const followUp48h = $('schFollowUp').checked;
      const message = $('schMessage').value.trim() || 'Hi {{name}}, we have a special offer for you today!';
      const count = group === 'All' ? state.contacts.length : state.contacts.filter(c => c.group === group).length;

      state.tasks.unshift({
        id: 'tsk_' + Date.now(), title, group, recipients: count, scheduledFor, delay, followUp48h,
        statusKey: followUp48h ? 'followup' : 'pending', message
      });
      saveState();
      closeModal('scheduleModal');
      $('schTitle').value = '';
      $('schMessage').value = '';
      toast(state.lang === 'ar' ? \`تمت جدولة المهمة (\${count} رقم)!\` : \`Task scheduled for \${count} contacts!\`);
      if (state.activeView === 'tasks') renderTasks();
    });

    function renderTasks() {
      const pending = state.tasks.filter(x => x.statusKey !== 'sent').length;
      const sent = state.tasks.filter(x => x.statusKey === 'sent').length;
      $('tasksStats').innerHTML = \`
        <div class="stat-card"><span class="stat-label">\${t('stat_total')}</span><span class="stat-value">\${state.tasks.length}</span></div>
        <div class="stat-card"><span class="stat-label">\${t('stat_pending')}</span><span class="stat-value" style="color:var(--warning)">\${pending}</span></div>
        <div class="stat-card"><span class="stat-label">\${t('stat_sent')}</span><span class="stat-value" style="color:var(--success)">\${sent}</span></div>
        <div class="stat-card"><span class="stat-label">\${t('stat_contacts')}</span><span class="stat-value" style="color:var(--accent)">\${state.contacts.length}</span></div>
      \`;

      const list = $('tasksList');
      if (!state.tasks.length) {
        list.innerHTML = \`<div class="data-card"><span class="data-card-text">No scheduled tasks yet.</span></div>\`;
        return;
      }
      list.innerHTML = state.tasks.map(task => {
        const badgeClass = task.statusKey === 'sent' ? 'badge-green' : task.statusKey === 'followup' ? 'badge-accent' : 'badge-amber';
        const statusLabel = t('status_' + (task.statusKey || 'pending'));
        return \`
          <div class="data-card">
            <div class="data-card-main">
              <div class="data-card-title">
                <span>\${escapeHtml(task.title)}</span>
                <span class="badge \${badgeClass}">\${statusLabel}</span>
              </div>
              <div class="data-card-text">\${escapeHtml(task.message)}</div>
              <div class="data-card-meta">
                <span>👥 \${escapeHtml(task.group)} (\${task.recipients})</span>
                <span class="ltr">🕒 \${escapeHtml(task.scheduledFor.replace('T', ' '))}</span>
                <span class="ltr">🛡️ Anti-Ban: \${escapeHtml(task.delay)}</span>
              </div>
            </div>
            <div style="display:flex; gap:6px;">
              \${task.statusKey !== 'sent' ? \`<button class="btn-secondary" onclick="markTaskSent('\${task.id}')">\${t('mark_sent')}</button>\` : ''}
              <button class="btn-danger" onclick="deleteTask('\${task.id}')">\${t('cancel')}</button>
            </div>
          </div>\`;
      }).join('');
    }

    window.markTaskSent = (id) => { const x = state.tasks.find(k => k.id === id); if (x) x.statusKey = 'sent'; saveState(); renderTasks(); };
    window.deleteTask = (id) => { state.tasks = state.tasks.filter(k => k.id !== id); saveState(); renderTasks(); };

    /* ============================================================
       10. CONTACTS MANAGER
       ============================================================ */
    window.openContactsModal = () => openModal('contactsModal');

    function addBulkLines(text, group) {
      const lines = text.split(/\\r?\\n/).map(l => l.trim()).filter(Boolean);
      let added = 0;
      lines.forEach(line => {
        const parts = line.split(/[,;\\t]/).map(s => s.trim());
        const name = parts.length > 1 ? parts[0] : 'Lead';
        const phone = parts.length > 1 ? parts[1] : parts[0];
        if (phone.replace(/\\D/g, '').length >= 7) {
          state.contacts.unshift({ id: 'c_' + Date.now() + Math.random(), name, phone, group });
          added++;
        }
      });
      if (added) { saveState(); if (state.activeView === 'contacts') renderContacts(); }
      return added;
    }

    $('saveBulkContactsBtn').addEventListener('click', () => {
      const added = addBulkLines($('bulkNumbersInput').value, $('bulkGroup').value);
      $('bulkNumbersInput').value = '';
      closeModal('contactsModal');
      toast(added ? \`Added \${added} contact(s)!\` : 'No valid numbers found.');
    });

    $('importCsvBtn').addEventListener('click', () => $('csvInput').click());
    $('csvInput').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => { toast(\`Imported \${addBulkLines(ev.target.result, 'New Leads')} contact(s)!\`); };
      reader.readAsText(file);
    });

    function renderContacts() {
      const q = $('contactSearch').value.trim().toLowerCase();
      const grp = $('contactGroupFilter').value;
      const rows = state.contacts.filter(c => (grp === 'all' || c.group === grp) && (!q || c.name.toLowerCase().includes(q) || c.phone.toLowerCase().includes(q)));
      const tbody = $('contactsTableBody');
      if (!rows.length) { tbody.innerHTML = \`<tr><td colspan="4" style="text-align:center; color:var(--text-muted);">No matching contacts.</td></tr>\`; return; }
      tbody.innerHTML = rows.map(c => \`
        <tr>
          <td><strong>\${escapeHtml(c.name)}</strong></td>
          <td class="ltr">\${escapeHtml(c.phone)}</td>
          <td><span class="badge badge-accent">\${escapeHtml(c.group)}</span></td>
          <td><button class="btn-danger" style="padding:4px 10px;" onclick="deleteContact('\${c.id}')">\${t('delete')}</button></td>
        </tr>\`).join('');
    }
    window.deleteContact = (id) => { state.contacts = state.contacts.filter(x => x.id !== id); saveState(); renderContacts(); };
    $('contactSearch').addEventListener('input', renderContacts);
    $('contactGroupFilter').addEventListener('change', renderContacts);

    /* ============================================================
       11. INSTANT SEND SIMULATION
       ============================================================ */
    window.openSendNowModal = () => {
      $('sendProgressWrap').style.display = 'none';
      $('sendLog').innerHTML = '';
      $('startSendNowBtn').disabled = false;
      openModal('sendNowModal');
    };

    $('startSendNowBtn').addEventListener('click', () => {
      const group = $('nowGroup').value, message = $('nowMessage').value.trim();
      if (!message) return toast('Write a message first.');
      fetch('/api/send-now', { method: 'POST', body: JSON.stringify({ group, message, contacts: state.contacts }) })
        .then(r => r.json()).then(d => {
          if (!d.ok) return toast(d.error);
          toast('send.yaml started: ' + d.count);
          closeModal('sendNowModal'); chkSendNow();
        }).catch(e => toast(e.message));
    });
    function chkSendNow() { if (window.refreshSend) window.refreshSend(); }

    /* ============================================================
       12. AI PRODUCT COPYWRITER
       ============================================================ */
    window.openCopywriterModal = () => {
      $('copyImgNotice').style.display = pendingImage ? 'block' : 'none';
      openModal('copywriterModal');
    };

    $('generateCopyBtn').addEventListener('click', () => {
      const name = $('prodName').value.trim() || 'Featured Product';
      const price = $('prodPrice').value.trim() || '$29';
      const specs = $('prodSpecs').value.trim() || 'Premium quality, fast delivery, warranty included';
      const tone = $('prodTone').value;

      let copy = '';
      if (tone === 'darija') {
        copy = \`🔥 **\${name}** وصل وبثمن خيالي!\\n\\n✨ المميزات:\\n- \${specs}\\n\\n💰 الثمن: **\${price}** فقط!\\n🚚 التوصيل متاح لجميع المدن والدفع عند الاستلام.\\n\\n📩 جاوبني بـ **"بغيت"** دابا باش نأكد لك الطلب!\`;
      } else if (tone === 'arabic') {
        copy = \`✨ اكتشف **\${name}** الجديد!\\n\\nأهم المميزات:\\n- \${specs}\\n\\n💰 السعر الحصري: **\${price}**\\n🚚 توصيل سريع مع الدفع عند الاستلام.\\n\\n📩 أرسل كلمة **"طلب"** الآن للحجز!\`;
      } else {
        copy = \`🔥 **\${name}** is here at an unbeatable price!\\n\\n✨ Why you'll love it:\\n- \${specs}\\n\\n💰 Price: **\${price}** only!\\n🚚 Fast delivery with cash on delivery available.\\n\\n📩 Reply **"ORDER"** now to reserve yours before stock runs out!\`;
      }

      closeModal('copywriterModal');
      switchView('chat');
      const time = nowTimeStr();
      const chat = ensureActiveChat(\`Copy: \${name}\`);
      const img = pendingImage ? pendingImage.dataUrl : null;
      const promptLine = \`/copy \${name} (\${price})\`;
      chat.messages.push({ role: 'user', text: promptLine, image: img, time });
      appendMessage('user', promptLine, img, false, time);
      pendingImage = null;
      renderImagePreview();

      const aiBubble = appendMessage('ai', '', null, true, time);
      setTimeout(() => {
        streamReply(aiBubble, '', copy, () => {
          chat.messages.push({ role: 'ai', text: copy, time: nowTimeStr() });
          saveState();
        });
      }, 420);
    });

    /* ============================================================
       13. TEMPLATES
       ============================================================ */
    window.openTemplateModal = (id = null) => {
      const tpl = id ? state.templates.find(x => x.id === id) : null;
      $('tplEditId').value = tpl ? tpl.id : '';
      $('tplTitle').value = tpl ? tpl.title : '';
      $('tplBody').value = tpl ? tpl.body : '';
      openModal('templateModal');
    };

    $('saveTemplateBtn').addEventListener('click', () => {
      const id = $('tplEditId').value;
      const title = $('tplTitle').value.trim();
      const body = $('tplBody').value.trim();
      if (!title || !body) return toast('Please fill both fields.');
      if (id) { const tpl = state.templates.find(x => x.id === id); if (tpl) { tpl.title = title; tpl.body = body; } }
      else state.templates.unshift({ id: 't_' + Date.now(), title, body });
      saveState();
      closeModal('templateModal');
      if (state.activeView === 'templates') renderTemplates();
      toast('Template saved!');
    });

    function renderTemplates() {
      const list = $('templatesList');
      if (!state.templates.length) { list.innerHTML = \`<div class="data-card"><span class="data-card-text">No templates saved yet.</span></div>\`; return; }
      list.innerHTML = state.templates.map(tpl => \`
        <div class="data-card">
          <div class="data-card-main">
            <div class="data-card-title">\${escapeHtml(tpl.title)}</div>
            <div class="data-card-text">\${escapeHtml(tpl.body)}</div>
          </div>
          <div style="display:flex; gap:6px;">
            <button class="btn-secondary" onclick="insertTemplateToChat('\${tpl.id}')">\${t('insert')}</button>
            <button class="btn-secondary" onclick="openTemplateModal('\${tpl.id}')">\${t('edit')}</button>
            <button class="btn-danger" onclick="deleteTemplate('\${tpl.id}')">\${t('delete')}</button>
          </div>
        </div>\`).join('');
    }
    window.deleteTemplate = (id) => { state.templates = state.templates.filter(x => x.id !== id); saveState(); renderTemplates(); };
    window.insertTemplateToChat = (id) => {
      const tpl = state.templates.find(x => x.id === id);
      if (!tpl) return;
      switchView('chat');
      $('messageInput').value = tpl.body;
      $('messageInput').focus();
      updateSendBtn();
      closeModal('templatePickerModal');
      toast('Template inserted into chat!');
    };

    function openTemplatePicker() {
      const body = $('templatePickerList');
      body.innerHTML = state.templates.length
        ? state.templates.map(tpl => \`
            <div class="data-card" style="cursor:pointer;" onclick="insertTemplateToChat('\${tpl.id}')">
              <div class="data-card-main">
                <div class="data-card-title">\${escapeHtml(tpl.title)}</div>
                <div class="data-card-text">\${escapeHtml(tpl.body)}</div>
              </div>
            </div>\`).join('')
        : \`<div style="color:var(--text-muted); font-size:0.86rem;">No templates yet.</div>\`;
      openModal('templatePickerModal');
    }

    /* ============================================================
       14. SETTINGS & LOGIN
       ============================================================ */
    $('openSettingsBtn').addEventListener('click', () => {
      $('setModel').value = state.model;
      $('setLang').value = state.lang;
      $('setTheme').value = state.theme;
      $('setSystem').value = state.systemPrompt || '';
      openModal('settingsModal');
    });

    $('saveSettingsBtn').addEventListener('click', () => {
      state.model = $('setModel').value;
      state.systemPrompt = $('setSystem').value.trim();
      $('topModelLabel').textContent = state.model;
      applyTheme($('setTheme').value);
      applyLanguage($('setLang').value);
      closeModal('settingsModal');
      toast('Settings saved!');
    });

    $('clearAllDataBtn').addEventListener('click', () => {
      
      state = structuredClone(DEFAULT_STATE);
      closeModal('settingsModal');
      applyTheme(state.theme);
      applyLanguage(state.lang);
      updateBadges();
      toast('All data reset.');
    });


    const rawFetch = window.fetch.bind(window);
    window.fetch = (u, o = {}) => String(u).startsWith('/api/') ? rawFetch(u, { ...o, headers: { ...o.headers, Authorization: 'Bearer ' + (localStorage.getItem('nexus_token') || '') } }) : rawFetch(u, o);
    I18N.en.nav_control = 'Control Center'; I18N.ar.nav_control = 'لوحة التحكم';
    function bootState() {
      fetch('/api/state').then(r => r.json()).then(d => {
        if (!d.ok) throw new Error(d.error);
        if (d.data) state = { ...state, ...d.data };
        loaded = true;
        $('topModelLabel').textContent = state.model;
        applyTheme(state.theme); applyLanguage(state.lang); updateBadges(); switchView(state.activeView || 'chat');
      }).catch(e => toast(e.message));
    }
    $('openLoginBtn').addEventListener('click', () => { if (confirm('Sign out?')) { localStorage.removeItem('nexus_token'); location.reload(); } });
    (function () {
/* AUTH HELPERS */
function showStep(id){document.querySelectorAll(".auth-step").forEach(function(s){s.classList.remove("active");});document.getElementById(id).classList.add("active");}
function authErr(el,msg){el.textContent=msg;el.style.color="var(--red)";setTimeout(function(){el.textContent="";},3000);}
function enterApp(token){localStorage.setItem("nexus_token",token);showStep("authSuccess");setTimeout(function(){document.getElementById("authScreen").classList.remove("show");initApp();},800);}

/* CHECK SESSION ON LOAD */
function checkSession(){
  var token=localStorage.getItem("nexus_token");
  if(!token){fetchAuthStatus();return;}
  fetch("/api/auth/check?token="+token).then(function(r){return r.json();}).then(function(d){
    if(d.ok&&d.valid){enterApp(token);}
    else{localStorage.removeItem("nexus_token");fetchAuthStatus();}
  }).catch(function(){fetchAuthStatus();});
}

/* FETCH AUTH STATUS (setup needed?) */
function fetchAuthStatus(){
  fetch("/api/auth/status").then(function(r){return r.json();}).then(function(d){
    if(d.ok&&d.setup){showStep("authLogin");}
    else{showStep("authSetup");}
  }).catch(function(){showStep("authLogin");});
}

/* LOGIN */
document.getElementById("authLoginBtn").onclick=function(){
  var pwd=document.getElementById("authPwd").value;
  if(!pwd){authErr(document.getElementById("authErr"),"Enter your password");return;}
  var btn=this;btn.disabled=true;btn.innerHTML='<span class="auth-loader"></span> VERIFYING';
  fetch("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:pwd})}).then(function(r){return r.json();}).then(function(d){
    if(d.ok){enterApp(d.token);}
    else{authErr(document.getElementById("authErr"),d.error||"Invalid password");document.getElementById("authPwd").style.borderColor="var(--red)";setTimeout(function(){document.getElementById("authPwd").style.borderColor="";},2000);}
    btn.disabled=false;btn.innerHTML='<i class="fas fa-key"></i> UNLOCK';
  }).catch(function(e){authErr(document.getElementById("authErr"),"Error: "+e.message);btn.disabled=false;btn.innerHTML='<i class="fas fa-key"></i> UNLOCK';});
};
document.getElementById("authPwd").addEventListener("keydown",function(e){if(e.key==="Enter")document.getElementById("authLoginBtn").click();});

/* SETUP */
document.getElementById("authSetupBtn").onclick=function(){
  var p1=document.getElementById("setupPwd").value,p2=document.getElementById("setupPwd2").value;
  if(!p1){authErr(document.getElementById("setupErr"),"Enter a password");return;}
  if(p1.length<4){authErr(document.getElementById("setupErr"),"Minimum 4 characters");return;}
  if(p1!==p2){authErr(document.getElementById("setupErr"),"Passwords do not match");return;}
  var btn=this;btn.disabled=true;btn.innerHTML='<span class="auth-loader"></span> SETTING UP';
  fetch("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:p1})}).then(function(r){return r.json();}).then(function(d){
    if(d.ok){enterApp(d.token);}
    else{authErr(document.getElementById("setupErr"),d.error);}
    btn.disabled=false;btn.innerHTML='<i class="fas fa-lock"></i> SET PASSWORD';
  }).catch(function(e){authErr(document.getElementById("setupErr"),"Error: "+e.message);btn.disabled=false;btn.innerHTML='<i class="fas fa-lock"></i> SET PASSWORD';});
};

/* FORGOT -> RESET REQUEST */
document.getElementById("authForgotBtn").onclick=function(){showStep("authResetReq");};
document.getElementById("backToLogin1").onclick=function(){showStep("authLogin");};
document.getElementById("sendCodeBtn").onclick=function(){
  var btn=this;btn.disabled=true;btn.innerHTML='<span class="auth-loader"></span> SENDING';
  fetch("/api/auth/reset-request",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({})}).then(function(r){return r.json();}).then(function(d){
    if(d.ok){showStep("authResetVerify");}
    else{authErr(document.getElementById("resetReqErr"),d.error);}
    btn.disabled=false;btn.innerHTML='<i class="fab fa-telegram"></i> SEND CODE TO TELEGRAM';
  }).catch(function(e){authErr(document.getElementById("resetReqErr"),"Error: "+e.message);btn.disabled=false;btn.innerHTML='<i class="fab fa-telegram"></i> SEND CODE TO TELEGRAM';});
};

/* RESET VERIFY */
document.getElementById("verifyCodeBtn").onclick=function(){
  var code=document.getElementById("resetCode").value.trim();
  var p1=document.getElementById("newPwd").value,p2=document.getElementById("newPwd2").value;
  if(!code){authErr(document.getElementById("resetVerErr"),"Enter the code");return;}
  if(!p1){authErr(document.getElementById("resetVerErr"),"Enter new password");return;}
  if(p1.length<4){authErr(document.getElementById("resetVerErr"),"Minimum 4 characters");return;}
  if(p1!==p2){authErr(document.getElementById("resetVerErr"),"Passwords do not match");return;}
  var btn=this;btn.disabled=true;btn.innerHTML='<span class="auth-loader"></span> VERIFYING';
  fetch("/api/auth/reset-verify",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({code:code,newPassword:p1})}).then(function(r){return r.json();}).then(function(d){
    if(d.ok){
      showStep("authLogin");
      document.getElementById("authPwd").value="";
      toast("Password reset successfully! Login with your new password.","ok");
    }else{authErr(document.getElementById("resetVerErr"),d.error);}
    btn.disabled=false;btn.innerHTML='<i class="fas fa-check"></i> VERIFY & RESET';
  }).catch(function(e){authErr(document.getElementById("resetVerErr"),"Error: "+e.message);btn.disabled=false;btn.innerHTML='<i class="fas fa-check"></i> VERIFY & RESET';});
};
document.getElementById("backToResetReq").onclick=function(){showStep("authResetReq");};


/* Navigation clicks */
document.querySelectorAll(".nav-i").forEach(function(n){
  n.onclick=function(){
    document.querySelectorAll(".nav-i").forEach(function(x){x.classList.remove("active");});
    this.classList.add("active");
    document.querySelectorAll(".cs").forEach(function(x){x.classList.remove("active");});
    document.getElementById(this.getAttribute("data-s")).classList.add("active");
    /* On mobile, close sidebar after navigation */
    if(isMobile()){closeSB();}
  };
});
function isMobile(){return false;}
function closeSB(){}
function updNf(){}
/* INIT */
function initApp(){bootState();loadDash();chkSend();chkReply();refSess();loadML();loadImg();loadSch();loadLogF();}

/* FILE IO */
function loadF(t,a){toast("Loading...","info");fetch("/api/load?type="+t).then(function(r){return r.json();}).then(function(d){if(!d.ok)throw new Error(d.error);a.value=d.text;toast("Loaded","ok");}).catch(function(e){toast("Error: "+e.message,"err");});}
function saveF(t,a){toast("Saving...","info");fetch("/api/save",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:t,text:a.value})}).then(function(r){return r.json();}).then(function(d){if(!d.ok)throw new Error(d.error);toast("Saved","ok");}).catch(function(e){toast("Error: "+e.message,"err");});}
document.getElementById("loadMsgBtn").onclick=function(){loadF("messages",document.getElementById("msgArea"));};
document.getElementById("saveMsgBtn").onclick=function(){saveF("messages",document.getElementById("msgArea"));};
document.getElementById("loadCtBtn").onclick=function(){loadF("contacts",document.getElementById("ctArea"));};
document.getElementById("saveCtBtn").onclick=function(){saveF("contacts",document.getElementById("ctArea"));};
document.getElementById("loadIlBtn").onclick=function(){loadF("images",document.getElementById("ilArea"));};
document.getElementById("saveIlBtn").onclick=function(){saveF("images",document.getElementById("ilArea"));};

/* SEND */
var sendRun=false;
function bindS(rid,sid){document.getElementById(rid).onclick=function(){var b=this;b.disabled=true;toast("Starting send...","info");fetch("/api/send/run",{method:"POST"}).then(function(r){return r.json();}).then(function(d){if(!d.ok)throw new Error(d.error);toast("Send started","ok");setTimeout(chkSend,5000);}).catch(function(e){toast("Error: "+e.message,"err");b.disabled=false;});};document.getElementById(sid).onclick=function(){var b=this;b.disabled=true;toast("Stopping send...","info");fetch("/api/send/stop",{method:"POST"}).then(function(r){return r.json();}).then(function(d){if(!d.ok)throw new Error(d.error);toast("Send stopped","ok");}).catch(function(e){toast("Error: "+e.message,"err");b.disabled=false;});};}
bindS("sendRunBtn","sendStopBtn");
function chkSend(){fetch("/api/send/status").then(function(r){return r.json();}).then(function(d){sendRun=d.ok&&d.running;setRD(document.getElementById("sendRD"),sendRun,"Sending...","Idle");document.getElementById("sendRunBtn").disabled=sendRun;document.getElementById("sendStopBtn").disabled=!sendRun;updNf();if(sendRun)setTimeout(chkSend,15000);}).catch(function(){document.getElementById("sendRunBtn").disabled=false;});}

/* REPLY */
var replyRun=false;
function bindR(rid,sid){document.getElementById(rid).onclick=function(){var b=this;b.disabled=true;toast("Activating reply AI...","info");fetch("/api/reply/run",{method:"POST"}).then(function(r){return r.json();}).then(function(d){if(!d.ok)throw new Error(d.error);toast("Reply AI activated","ok");setTimeout(chkReply,5000);}).catch(function(e){toast("Error: "+e.message,"err");b.disabled=false;});};document.getElementById(sid).onclick=function(){var b=this;b.disabled=true;toast("Stopping reply AI...","info");fetch("/api/reply/stop",{method:"POST"}).then(function(r){return r.json();}).then(function(d){if(!d.ok)throw new Error(d.error);toast("Reply AI stopped","ok");}).catch(function(e){toast("Error: "+e.message,"err");b.disabled=false;});};}
bindR("replyRunBtn","replyStopBtn");bindR("replyRunBtn2","replyStopBtn2");
function chkReply(){fetch("/api/reply/status").then(function(r){return r.json();}).then(function(d){replyRun=d.ok&&d.running;setRD(document.getElementById("replyRD"),replyRun,"AI Active","Idle");setRD(document.getElementById("replyRD2"),replyRun,"AI Active","Idle");document.getElementById("replyRunBtn").disabled=replyRun;document.getElementById("replyStopBtn").disabled=!replyRun;document.getElementById("replyRunBtn2").disabled=replyRun;document.getElementById("replyStopBtn2").disabled=!replyRun;updNf();if(replyRun)setTimeout(chkReply,15000);}).catch(function(){document.getElementById("replyRunBtn").disabled=false;document.getElementById("replyRunBtn2").disabled=false;});}

/* DASH */
function loadDash(){fetch("/api/stats").then(function(r){return r.json();}).then(function(d){if(!d.ok||!d.data||!d.data.length)return;var l=d.data[d.data.length-1];document.getElementById("dSent").textContent=l.attempted||0;document.getElementById("dOk").textContent=l.success||0;document.getElementById("dFail").textContent=l.failed||0;document.getElementById("dAct").textContent=(sendRun?1:0)+(replyRun?1:0);}).catch(function(){});}

/* QR/SESSION */
function refSess(){fetch("/api/session/status").then(function(r){return r.json();}).then(function(d){if(d.ok){var s=d.status||"Unknown",el=document.getElementById("sessTxt");el.textContent=s;el.style.color=s==="connected"?"var(--green)":s==="waiting_scan"?"var(--yellow)":"var(--text-2)";document.getElementById("nfQDot").style.background=s==="connected"?"var(--green)":"var(--text-3)";document.getElementById("nfQTxt").textContent="Session: "+s;}}).catch(function(){});fetch("/api/session/qr").then(function(r){return r.json();}).then(function(d){var img=document.getElementById("qrImg");if(d.ok&&d.qr){img.src=d.qr;img.style.display="block";}else img.style.display="none";}).catch(function(){});}
document.getElementById("sessRefBtn").onclick=refSess;
document.getElementById("qrRunBtn").onclick=function(){toast("Starting QR...","info");fetch("/api/qr/run",{method:"POST"}).then(function(r){return r.json();}).then(function(d){if(!d.ok)throw new Error(d.error);toast("QR started","ok");setTimeout(refSess,3000);}).catch(function(e){toast("Error: "+e.message,"err");});};
document.getElementById("qrStopBtn").onclick=function(){toast("Stopping QR...","info");fetch("/api/qr/stop",{method:"POST"}).then(function(r){return r.json();}).then(function(d){if(!d.ok)throw new Error(d.error);toast("QR stopped","ok");setTimeout(refSess,2000);}).catch(function(e){toast("Error: "+e.message,"err");});};
setInterval(refSess,30000);

/* IMAGES */
var selFiles=[],imgIn=document.getElementById("imgInput");
imgIn.addEventListener("change",function(){selFiles=Array.from(this.files);renderPrev();});
function renderPrev(){var a=document.getElementById("imgPreview");a.innerHTML="";selFiles.forEach(function(f,i){var r=new FileReader();r.onload=function(ev){var d=document.createElement("div");d.style.cssText="width:65px;height:65px;border-radius:8px;overflow:hidden;position:relative;border:1px solid var(--glass-border)";d.innerHTML='<img src="'+ev.target.result+'" style="width:100%;height:100%;object-fit:cover"><button data-i="'+i+'" style="position:absolute;top:2px;right:2px;background:var(--red);color:#fff;border:none;border-radius:50%;width:16px;height:16px;cursor:pointer;font-size:8px">X</button>';a.appendChild(d);d.querySelector("button").onclick=function(){selFiles.splice(i,1);renderPrev();};};r.readAsDataURL(f);});}
function loadImg(){var gal=document.getElementById("imgGal"),list=document.getElementById("imgList"),cnt=document.getElementById("imgCnt");fetch("/api/images").then(function(r){return r.json();}).then(function(d){if(!d.ok)throw new Error(d.error);var files=d.files||[];cnt.textContent=files.length;if(!files.length){gal.style.display="none";return;}gal.style.display="block";list.innerHTML="";files.forEach(function(f){var d=document.createElement("div");d.className="ic";var img=document.createElement("img");img.src=f.download_url;var del=document.createElement("button");del.className="del";del.innerHTML='<i class="fas fa-trash"></i>';del.onclick=function(){Swal.fire({title:"Delete image?",text:f.name,icon:"warning",showCancelButton:true,confirmButtonText:"Delete",cancelButtonText:"Cancel",confirmButtonColor:"#ff3860",background:"var(--bg-card)",color:"var(--text-1)"}).then(function(res){if(!res.isConfirmed)return;fetch("/api/delete-image",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({filename:f.name})}).then(function(r){return r.json();}).then(function(dd){if(!dd.ok)throw new Error(dd.error);d.remove();var nc=parseInt(cnt.textContent)-1;cnt.textContent=nc;if(!nc)gal.style.display="none";toast("Deleted","ok");}).catch(function(e){toast("Error: "+e.message,"err");});});};d.appendChild(img);d.appendChild(del);list.appendChild(d);});}).catch(function(){gal.style.display="none";});}
document.getElementById("refImgBtn").onclick=loadImg;
document.getElementById("upImgBtn").onclick=function(){if(!selFiles.length){toast("Select images first","err");return;}fetch("/api/images").then(function(r){return r.json();}).then(function(d){var cc=d.files?d.files.length:0;if(cc>=3){toast("Max 3 images","err");return;}var rem=3-cc;if(selFiles.length>rem){toast("Only "+rem+" more allowed","err");return;}var ok=0,ch=Promise.resolve();selFiles.forEach(function(f){ch=ch.then(function(){return new Promise(function(res){var r=new FileReader();r.onload=function(){res(r.result.split(",")[1]);};r.readAsDataURL(f);});}).then(function(b64){return fetch("/api/upload-image",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({filename:f.name,dataBase64:b64})}).then(function(r){return r.json();});}).then(function(d){if(d.ok)ok++;});});ch.then(function(){toast(ok+"/"+selFiles.length+" uploaded",ok===selFiles.length?"ok":"err");if(ok===selFiles.length){selFiles=[];imgIn.value="";renderPrev();}loadImg();});}).catch(function(e){toast("Error: "+e.message,"err");});};

/* MYLIST */
var mlFull=[],mlFilt=[],mlBody=document.getElementById("mlBody");
document.getElementById("mlFA").onchange=function(){document.getElementById("cAgeW").style.display=this.value==="custom"?"inline-flex":"none";};
function getMLP(){var p=new URLSearchParams();p.set("gender",document.getElementById("mlFG").value);var av=document.getElementById("mlFA").value;if(av==="custom"){var mn=document.getElementById("mlMinA").value,mx=document.getElementById("mlMaxA").value;if(mn!=="")p.set("minAge",mn);if(mx!=="")p.set("maxAge",mx);}else if(av!=="all"){var pts=av.split("-");p.set("minAge",pts[0]);p.set("maxAge",pts[1]);}var sv=document.getElementById("mlSort").value,sp=sv.split("-");p.set("sort",sp[0]);p.set("order",sp[1]);return p;}
function renderML(data){if(!data||!data.length){mlBody.innerHTML='<tr><td colspan="5" style="text-align:center;color:var(--text-3);padding:24px">No data</td></tr>';return;}mlBody.innerHTML="";data.forEach(function(it,i){var tr=document.createElement("tr");tr.setAttribute("data-index",it._index);tr.innerHTML='<td style="color:var(--text-3)">'+(i+1)+'</td><td style="direction:ltr;text-align:left;font-family:Consolas,monospace;font-size:11px">'+(it.number||"")+'</td><td>'+(it.age||0)+'</td><td>'+gB(it.gender)+'</td><td><button class="btn btn-c btn-sm me" data-idx="'+it._index+'"><i class="fas fa-pen"></i></button> <button class="btn btn-r btn-sm md" data-idx="'+it._index+'"><i class="fas fa-trash"></i></button></td>';mlBody.appendChild(tr);});mlBody.querySelectorAll(".md").forEach(function(b){b.onclick=function(){var idx=parseInt(this.getAttribute("data-idx"));Swal.fire({title:"Delete this number?",icon:"warning",showCancelButton:true,confirmButtonText:"Delete",cancelButtonText:"Cancel",confirmButtonColor:"#ff3860",background:"var(--bg-card)",color:"var(--text-1)"}).then(function(res){if(!res.isConfirmed)return;fetch("/api/mylist",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"delete",index:idx})}).then(function(r){return r.json();}).then(function(d){if(!d.ok)throw new Error(d.error);toast("Deleted","ok");loadML();}).catch(function(e){toast("Error: "+e.message,"err");});});};});mlBody.querySelectorAll(".me").forEach(function(b){b.onclick=function(){var idx=parseInt(this.getAttribute("data-idx")),it=mlFull[idx];if(!it)return;var tr=this.closest("tr");tr.innerHTML='<td style="color:var(--text-3)">'+(Array.from(mlBody.children).indexOf(tr)+1)+'</td><td><input class="edt" id="eN" value="'+(it.number||"")+'"></td><td><input class="edt" type="number" id="eA" value="'+(it.age||0)+'" min="0" max="120" style="width:65px"></td><td><select class="edt" id="eG" style="width:75px"><option value="Male"'+(it.gender==="Male"?" selected":"")+'>Male</option><option value="Female"'+(it.gender==="Female"?" selected":"")+'>Female</option></select></td><td><button class="btn btn-g btn-sm ms" data-idx="'+idx+'"><i class="fas fa-check"></i></button> <button class="btn btn-sm mc"><i class="fas fa-times"></i></button></td>';tr.querySelector(".ms").onclick=function(){fetch("/api/mylist",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"update",index:idx,number:document.getElementById("eN").value,age:document.getElementById("eA").value,gender:document.getElementById("eG").value})}).then(function(r){return r.json();}).then(function(d){if(!d.ok)throw new Error(d.error);toast("Updated","ok");loadML();}).catch(function(e){toast("Error: "+e.message,"err");});};tr.querySelector(".mc").onclick=function(){loadML();};};});}
function loadML(){var params=getMLP();fetch("/api/mylist?"+params.toString()).then(function(r){return r.json();}).then(function(d){if(!d.ok)throw new Error(d.error);mlFilt=d.data||[];return fetch("/api/mylist?sort=index&order=asc").then(function(r2){return r2.json();});}).then(function(d2){mlFull=d2.data||[];renderML(mlFilt);document.getElementById("mlCnt").textContent="Total: "+mlFull.length+" | Showing: "+mlFilt.length;}).catch(function(e){toast("Error: "+e.message,"err");});}
document.getElementById("mlAddBtn").onclick=function(){var num=document.getElementById("mlNum").value.trim();var age=parseInt(document.getElementById("mlAge").value)||0;var gen=document.getElementById("mlGen").value;if(!num){toast("Enter a number","err");return;}toast("Adding...","info");fetch("/api/mylist",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"add",number:num,age:age,gender:gen})}).then(function(r){return r.json();}).then(function(d){if(!d.ok)throw new Error(d.error);toast("Added","ok");document.getElementById("mlNum").value="";document.getElementById("mlAge").value="";loadML();}).catch(function(e){toast("Error: "+e.message,"err");});};
document.getElementById("mlFiltBtn").onclick=loadML;
document.getElementById("mlLoadBtn").onclick=loadML;
document.getElementById("mlCopyBtn").onclick=function(){if(!mlFilt.length){toast("No numbers to copy","err");return;}var nums=mlFilt.map(function(it){return it.number;}).join(String.fromCharCode(10));navigator.clipboard.writeText(nums).then(function(){toast("Copied "+mlFilt.length+" numbers","ok");}).catch(function(){toast("Copy failed","err");});};

/* SCHEDULE */
function loadSch(){fetch("/api/schedule").then(function(r){return r.json();}).then(function(d){if(d.ok){var p=(d.cron||"0 10").split(" ");document.getElementById("hIn").value=p[1];document.getElementById("mIn").value=p[0];document.getElementById("schInd").className="ss "+(d.hasSchedule?"on":"off");document.getElementById("schInd").textContent=d.hasSchedule?"Active":"Inactive";document.getElementById("cronDisp").textContent=d.cron||"";}}).catch(function(){});}
document.getElementById("loadSchBtn").onclick=loadSch;
document.getElementById("updSchBtn").onclick=function(){var h=parseInt(document.getElementById("hIn").value)||0;var m=parseInt(document.getElementById("mIn").value)||0;toast("Updating schedule...","info");fetch("/api/schedule",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"update",cron:m+" "+h+" * * *"})}).then(function(r){return r.json();}).then(function(d){if(!d.ok)throw new Error(d.error);toast("Schedule updated","ok");loadSch();}).catch(function(e){toast("Error: "+e.message,"err");});};

/* LOG FILES */
function loadLogF(){fetch("/api/logs").then(function(r){return r.json();}).then(function(d){if(!d.ok||!d.files||!d.files.length){document.getElementById("logFiles").innerHTML='<span style="color:var(--text-3);font-size:11px">No log files found</span>';return;}var cont=document.getElementById("logFiles");cont.innerHTML="";d.files.forEach(function(f){var btn=document.createElement("button");btn.className="lfb";btn.textContent=f.name;btn.onclick=function(){cont.querySelectorAll(".lfb").forEach(function(b){b.classList.remove("active");});this.classList.add("active");toast("Loading log...","info");fetch("/api/log-content?file="+encodeURIComponent(f.name)).then(function(r){return r.json();}).then(function(d2){if(!d2.ok)throw new Error(d2.error);document.getElementById("logView").textContent=d2.content||"(empty)";toast("Log loaded","ok");}).catch(function(e){toast("Error: "+e.message,"err");});};cont.appendChild(btn);});}).catch(function(){document.getElementById("logFiles").innerHTML='<span style="color:var(--text-3);font-size:11px">Failed to load log files</span>';});}

/* ANALYTICS / CHART */
var stCI=null;
document.getElementById("loadStBtn").onclick=function(){toast("Loading statistics...","info");fetch("/api/stats").then(function(r){return r.json();}).then(function(d){if(!d.ok)throw new Error(d.error);var data=d.data||[];if(!data.length){toast("No data","err");return;}document.getElementById("stCon").style.display="block";var tbody=document.getElementById("stBody");tbody.innerHTML="";data.forEach(function(r){var tr=document.createElement("tr");tr.innerHTML="<td>"+(r.date||"")+"</td><td>"+(r.attempted||0)+"</td><td style='color:var(--green)'>"+(r.success||0)+"</td><td style='color:var(--red)'>"+(r.failed||0)+"</td>";tbody.appendChild(tr);});if(stCI){stCI.destroy();stCI=null;}var ctx=document.getElementById("stChart").getContext("2d");var textColor=getComputedStyle(document.body).getPropertyValue("--text-2").trim()||"#7878aa";var gridColor=getComputedStyle(document.body).getPropertyValue("--glass-border").trim()||"rgba(0,240,255,0.12)";stCI=new Chart(ctx,{type:"line",data:{labels:data.map(function(r){return r.date||"";}),datasets:[{label:"Attempted",data:data.map(function(r){return r.attempted||0;}),borderColor:"#00f0ff",backgroundColor:"rgba(0,240,255,0.1)",tension:0.3,fill:true},{label:"Success",data:data.map(function(r){return r.success||0;}),borderColor:"#00ff88",backgroundColor:"rgba(0,255,136,0.1)",tension:0.3,fill:true},{label:"Failed",data:data.map(function(r){return r.failed||0;}),borderColor:"#ff3860",backgroundColor:"rgba(255,56,96,0.1)",tension:0.3,fill:true}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{labels:{color:textColor,font:{size:10}}}},scales:{x:{ticks:{color:textColor,font:{size:9}},grid:{color:gridColor}},y:{ticks:{color:textColor,font:{size:9}},grid:{color:gridColor},beginAtZero:true}}}});toast("Statistics loaded","ok");}).catch(function(e){toast("Error: "+e.message,"err");});};

window.refreshSend = chkSend; checkSession();
})();
    if (window.innerWidth <= 820) $('sidebar').classList.add('collapsed');
    $('topModelLabel').textContent = state.model;
    applyTheme(state.theme);
    applyLanguage(state.lang);
    updateBadges();
    switchView(state.activeView || 'chat');
  </script>
</body>
</html>`;
