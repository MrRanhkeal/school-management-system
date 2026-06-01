// src/styles/GlobalStyles.jsx
import React from "react";

const GlobalStyles = () => {
  return (
    <style>{`
      /* ── Reset & Base ───────────────────────────── */
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

      :root {
        /* Colors */
        --color-primary:       #2563EB;
        --color-primary-light: #EFF6FF;
        --color-primary-dark:  #1D4ED8;
        --color-accent:        #F59E0B;
        --color-accent-light:  #FFFBEB;

        --color-success:       #10B981;
        --color-success-light: #ECFDF5;
        --color-danger:        #EF4444;
        --color-danger-light:  #FEF2F2;
        --color-warning:       #F59E0B;
        --color-warning-light: #FFFBEB;
        --color-info:          #3B82F6;
        --color-info-light:    #EFF6FF;

        --bg-base:     #F8FAFC;
        --bg-surface:  #FFFFFF;
        --bg-sidebar:  #0F172A;

        --text-primary:   #0F172A;
        --text-secondary: #64748B;
        --text-muted:     #94A3B8;
        --text-inverse:   #F8FAFC;

        --border-color:  #E2E8F0;
        --border-radius: 12px;
        --border-radius-sm: 8px;
        --border-radius-lg: 16px;

        /* Shadows */
        --shadow-sm: 0 1px 3px rgba(0,0,0,.08), 0 1px 2px rgba(0,0,0,.05);
        --shadow-md: 0 4px 16px rgba(0,0,0,.08);
        --shadow-lg: 0 10px 40px rgba(0,0,0,.12);

        /* Layout */
        --sidebar-width: 260px;
        --sidebar-collapsed-width: 72px;
        --header-height: 64px;

        /* Typography */
        --font-display: 'Sora', sans-serif;
        --font-body: 'DM Sans', sans-serif;

        /* Transitions */
        --transition: 0.2s ease;
      }

      html, body, #root {
        height: 100%;
        font-family: var(--font-body);
        background: var(--bg-base);
        color: var(--text-primary);
        -webkit-font-smoothing: antialiased;
      }

      a { color: inherit; text-decoration: none; }

      button {
        font-family: var(--font-body);
        cursor: pointer;
        border: none;
        outline: none;
        background: none;
      }

      input, select, textarea {
        font-family: var(--font-body);
        outline: none;
      }

      /* ── Scrollbar ──────────────────────────────── */
      ::-webkit-scrollbar { width: 6px; height: 6px; }
      ::-webkit-scrollbar-track { background: transparent; }
      ::-webkit-scrollbar-thumb {
        background: var(--border-color);
        border-radius: 3px;
      }

      /* ── Utility classes ────────────────────────── */
      .card {
        background: var(--bg-surface);
        border-radius: var(--border-radius);
        border: 1px solid var(--border-color);
        box-shadow: var(--shadow-sm);
        padding: 24px;
      }

      .btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 10px 20px;
        border-radius: var(--border-radius-sm);
        font-size: 14px;
        font-weight: 600;
        transition: all var(--transition);
        cursor: pointer;
      }

      .btn-primary {
        background: var(--color-primary);
        color: #fff;
      }
      .btn-primary:hover {
        background: var(--color-primary-dark);
        transform: translateY(-1px);
      }

      .btn-secondary {
        background: var(--color-primary-light);
        color: var(--color-primary);
      }
      .btn-secondary:hover { background: #DBEAFE; }

      .btn-danger {
        background: var(--color-danger-light);
        color: var(--color-danger);
      }
      .btn-danger:hover { background: #FEE2E2; }

      .badge {
        display: inline-flex;
        align-items: center;
        padding: 3px 10px;
        border-radius: 20px;
        font-size: 12px;
        font-weight: 600;
      }
      .badge-success { background: var(--color-success-light); color: var(--color-success); }
      .badge-danger  { background: var(--color-danger-light);  color: var(--color-danger); }
      .badge-warning { background: var(--color-warning-light); color: var(--color-warning); }
      .badge-info    { background: var(--color-info-light);    color: var(--color-info); }

      /* ── Form inputs ─────────────────────────────── */
      .input {
        width: 100%;
        padding: 10px 14px;
        border: 1.5px solid var(--border-color);
        border-radius: var(--border-radius-sm);
        font-size: 14px;
        background: var(--bg-surface);
        color: var(--text-primary);
        transition: border-color var(--transition), box-shadow var(--transition);
      }

      .input:focus {
        border-color: var(--color-primary);
        box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.15);
      }

      .input::placeholder { color: var(--text-muted); }

      /* ── Table ───────────────────────────────────── */
      .table-wrap {
        overflow-x: auto;
        border-radius: var(--border-radius);
        border: 1px solid var(--border-color);
      }

      table {
        width: 100%;
        border-collapse: collapse;
        font-size: 14px;
      }

      thead { background: var(--bg-base); }

      th, td {
        padding: 14px 16px;
        border-bottom: 1px solid var(--border-color);
      }

      th {
        text-align: left;
        font-weight: 600;
        font-size: 12px;
        text-transform: uppercase;
        letter-spacing: .05em;
        color: var(--text-secondary);
      }

      tbody tr:last-child td { border-bottom: none; }
      tbody tr:hover { background: var(--bg-base); }

      /* ── Layout ─────────────────────────────── */
      .page-layout {
        display: flex;
        height: 100vh;
        overflow: hidden;
      }

      .main-content {
        flex: 1;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        margin-left: var(--sidebar-width);
        transition: margin-left var(--transition);
      }

      .main-content.collapsed {
        margin-left: var(--sidebar-collapsed-width);
      }

      .page-body {
        flex: 1;
        overflow-y: auto;
        padding: 28px;
      }

      .page-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 28px;
        flex-wrap: wrap;
        gap: 16px;
      }

      .page-title {
        font-family: var(--font-display);
        font-size: 24px;
        font-weight: 700;
        color: var(--text-primary);
      }

      .page-subtitle {
        font-size: 14px;
        color: var(--text-secondary);
        margin-top: 4px;
      }

      /* ── Stats grid ──────────────────────────────── */
      .stats-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        gap: 20px;
        margin-bottom: 28px;
      }

      /* ── Responsive ──────────────────────────────── */
      @media (max-width: 1024px) {
        .main-content {
          margin-left: var(--sidebar-collapsed-width);
        }
      }

      @media (max-width: 768px) {
        .main-content { margin-left: 0; }
        .page-body { padding: 16px; }
        .page-title { font-size: 20px; }
        .stats-grid { grid-template-columns: repeat(2, 1fr); gap: 12px; }
      }

      @media (max-width: 480px) {
        .stats-grid { grid-template-columns: 1fr 1fr; gap: 10px; }
      }

      /* ── Animations ──────────────────────────────── */
      @keyframes fadeIn {
        from { opacity: 0; transform: translateY(8px); }
        to { opacity: 1; transform: translateY(0); }
      }

      .animate-in {
        animation: fadeIn 0.3s ease forwards;
      }

      @keyframes spin {
        to { transform: rotate(360deg); }
      }

      .spinner {
        width: 20px;
        height: 20px;
        border: 2px solid var(--border-color);
        border-top-color: var(--color-primary);
        border-radius: 50%;
        animation: spin 0.7s linear infinite;
      }
    `}</style>
  );
};

export default GlobalStyles;












// Design tokens & global styles injected as a <style> tag
// Import this once in App.jsx

// const GlobalStyles = () => (
//   <style>{`
//     /* ── Reset & Base ───────────────────────────── */
//     *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

//     :root {
//       /* Colors */
//       --color-primary:       #2563EB;
//       --color-primary-light: #EFF6FF;
//       --color-primary-dark:  #1D4ED8;
//       --color-accent:        #F59E0B;
//       --color-accent-light:  #FFFBEB;

//       --color-success:       #10B981;
//       --color-success-light: #ECFDF5;
//       --color-danger:        #EF4444;
//       --color-danger-light:  #FEF2F2;
//       --color-warning:       #F59E0B;
//       --color-warning-light: #FFFBEB;
//       --color-info:          #3B82F6;
//       --color-info-light:    #EFF6FF;

//       --bg-base:     #F8FAFC;
//       --bg-surface:  #FFFFFF;
//       --bg-sidebar:  #0F172A;

//       --text-primary:   #0F172A;
//       --text-secondary: #64748B;
//       --text-muted:     #94A3B8;
//       --text-inverse:   #F8FAFC;

//       --border-color:  #E2E8F0;
//       --border-radius: 12px;
//       --border-radius-sm: 8px;
//       --border-radius-lg: 16px;

//       /* Shadows */
//       --shadow-sm: 0 1px 3px rgba(0,0,0,.08), 0 1px 2px rgba(0,0,0,.05);
//       --shadow-md: 0 4px 16px rgba(0,0,0,.08);
//       --shadow-lg: 0 10px 40px rgba(0,0,0,.12);

//       /* Layout */
//       --sidebar-width:          260px;
//       --sidebar-collapsed-width: 72px;
//       --header-height:          64px;

//       /* Typography */
//       --font-display: 'Sora', sans-serif;
//       --font-body:    'DM Sans', sans-serif;

//       /* Transitions */
//       --transition: 0.2s ease;
//     }

//     html, body, #root {
//       height: 100%;
//       font-family: var(--font-body);
//       background: var(--bg-base);
//       color: var(--text-primary);
//       -webkit-font-smoothing: antialiased;
//     }

//     a { color: inherit; text-decoration: none; }

//     button {
//       font-family: var(--font-body);
//       cursor: pointer;
//       border: none;
//       outline: none;
//     }

//     input, select, textarea {
//       font-family: var(--font-body);
//       outline: none;
//     }

//     /* ── Scrollbar ──────────────────────────────── */
//     ::-webkit-scrollbar       { width: 6px; height: 6px; }
//     ::-webkit-scrollbar-track { background: transparent; }
//     ::-webkit-scrollbar-thumb { background: var(--border-color); border-radius: 3px; }

//     /* ── Utility classes ────────────────────────── */
//     .card {
//       background: var(--bg-surface);
//       border-radius: var(--border-radius);
//       border: 1px solid var(--border-color);
//       box-shadow: var(--shadow-sm);
//       padding: 24px;
//     }

//     .btn {
//       display: inline-flex;
//       align-items: center;
//       gap: 8px;
//       padding: 10px 20px;
//       border-radius: var(--border-radius-sm);
//       font-size: 14px;
//       font-weight: 600;
//       transition: all var(--transition);
//       cursor: pointer;
//     }
//     .btn-primary {
//       background: var(--color-primary);
//       color: #fff;
//     }
//     .btn-primary:hover { background: var(--color-primary-dark); transform: translateY(-1px); }

//     .btn-secondary {
//       background: var(--color-primary-light);
//       color: var(--color-primary);
//     }
//     .btn-secondary:hover { background: #DBEAFE; }

//     .btn-danger {
//       background: var(--color-danger-light);
//       color: var(--color-danger);
//     }
//     .btn-danger:hover { background: #FEE2E2; }

//     .badge {
//       display: inline-flex;
//       align-items: center;
//       padding: 3px 10px;
//       border-radius: 20px;
//       font-size: 12px;
//       font-weight: 600;
//     }
//     .badge-success { background: var(--color-success-light); color: var(--color-success); }
//     .badge-danger  { background: var(--color-danger-light);  color: var(--color-danger);  }
//     .badge-warning { background: var(--color-warning-light); color: var(--color-warning); }
//     .badge-info    { background: var(--color-info-light);    color: var(--color-info);    }

//     /* ── Form inputs ─────────────────────────────── */
//     .input {
//       width: 100%;
//       padding: 10px 14px;
//       border: 1.5px solid var(--border-color);
//       border-radius: var(--border-radius-sm);
//       font-size: 14px;
//       background: var(--bg-surface);
//       color: var(--text-primary);
//       transition: border-color var(--transition);
//     }
//     .input:focus { border-color: var(--color-primary); }
//     .input::placeholder { color: var(--text-muted); }

//     /* ── Table ───────────────────────────────────── */
//     .table-wrap {
//       overflow-x: auto;
//       border-radius: var(--border-radius);
//       border: 1px solid var(--border-color);
//     }
//     table { width: 100%; border-collapse: collapse; font-size: 14px; }
//     thead tr { background: var(--bg-base); }
//     th {
//       padding: 12px 16px;
//       text-align: left;
//       font-weight: 600;
//       color: var(--text-secondary);
//       font-size: 12px;
//       text-transform: uppercase;
//       letter-spacing: .05em;
//       border-bottom: 1px solid var(--border-color);
//     }
//     td {
//       padding: 14px 16px;
//       border-bottom: 1px solid var(--border-color);
//       color: var(--text-primary);
//     }
//     tbody tr:last-child td { border-bottom: none; }
//     tbody tr:hover { background: var(--bg-base); }

//     /* ── Page layout ─────────────────────────────── */
//     .page-layout {
//       display: flex;
//       height: 100vh;
//       overflow: hidden;
//     }

//     .main-content {
//       flex: 1;
//       display: flex;
//       flex-direction: column;
//       overflow: hidden;
//       margin-left: var(--sidebar-width);
//       transition: margin-left var(--transition);
//     }

//     .main-content.collapsed {
//       margin-left: var(--sidebar-collapsed-width);
//     }

//     .page-body {
//       flex: 1;
//       overflow-y: auto;
//       padding: 28px;
//     }

//     .page-header {
//       display: flex;
//       align-items: center;
//       justify-content: space-between;
//       margin-bottom: 28px;
//       flex-wrap: wrap;
//       gap: 16px;
//     }

//     .page-title {
//       font-family: var(--font-display);
//       font-size: 24px;
//       font-weight: 700;
//       color: var(--text-primary);
//     }

//     .page-subtitle {
//       font-size: 14px;
//       color: var(--text-secondary);
//       margin-top: 4px;
//     }

//     /* ── Stats grid ──────────────────────────────── */
//     .stats-grid {
//       display: grid;
//       grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
//       gap: 20px;
//       margin-bottom: 28px;
//     }

//     /* ── Responsive ──────────────────────────────── */
//     @media (max-width: 1024px) {
//       .main-content {
//         margin-left: var(--sidebar-collapsed-width);
//       }
//     }

//     @media (max-width: 768px) {
//       .main-content {
//         margin-left: 0;
//       }
//       .page-body {
//         padding: 16px;
//       }
//       .page-title { font-size: 20px; }
//       .stats-grid { grid-template-columns: repeat(2, 1fr); gap: 12px; }
//     }

//     @media (max-width: 480px) {
//       .stats-grid { grid-template-columns: 1fr 1fr; gap: 10px; }
//     }

//     /* ── Animations ──────────────────────────────── */
//     @keyframes fadeIn {
//       from { opacity: 0; transform: translateY(8px); }
//       to   { opacity: 1; transform: translateY(0); }
//     }
//     .animate-in { animation: fadeIn 0.3s ease forwards; }

//     @keyframes spin {
//       to { transform: rotate(360deg); }
//     }
//     .spinner {
//       width: 20px; height: 20px;
//       border: 2px solid var(--border-color);
//       border-top-color: var(--color-primary);
//       border-radius: 50%;
//       animation: spin 0.7s linear infinite;
//     }
//   `}</style>
// );

// export default GlobalStyles;
