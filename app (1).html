<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>StudySprint — Smart Study Planner (IAIB 2026)</title>
  <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js"></script>
  <style>
    :root {
      --bg: #0b1120;
      --surface: #111827;
      --surface-2: #1e293b;
      --border: #283548;
      --text: #f8fafc;
      --muted: #94a3b8;
      --accent: #3b82f6;
      --accent-hover: #2563eb;
      --green: #10b981;
      --amber: #f59e0b;
      --red: #ef4444;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
    html { scroll-behavior: smooth; }
    body { background: var(--bg); color: var(--text); line-height: 1.5; padding-bottom: 3rem; }

    .sticky-directive-popup {
      position: sticky;
      top: 0;
      z-index: 45;
      background: linear-gradient(90deg, #1d4ed8, #1e40af);
      border-bottom: 2px solid #93c5fd;
      padding: 0.72rem 4%;
      box-shadow: 0 10px 26px rgba(0, 0, 0, 0.55);
    }
    .sticky-directive-popup.exam-urgent {
      background: linear-gradient(90deg, #b45309, #92400e);
      border-bottom-color: #fcd34d;
    }
    .directive-inner {
      max-width: 1140px;
      margin: 0 auto;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
    }
    .directive-copy {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.55rem;
      font-size: 0.9rem;
      font-weight: 700;
      color: #ffffff;
    }
    .directive-pill {
      background: rgba(15, 23, 42, 0.55);
      border: 1px solid rgba(255, 255, 255, 0.35);
      padding: 0.16rem 0.6rem;
      border-radius: 999px;
      font-size: 0.74rem;
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }

    .topbar {
      background: rgba(17, 24, 39, 0.96);
      border-bottom: 1px solid var(--border);
      padding: 0.85rem 4%;
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.8rem;
      backdrop-filter: blur(8px);
    }
    .brand { display: flex; align-items: center; gap: 0.7rem; }
    .logo-dot {
      width: 13px; height: 13px; border-radius: 50%;
      background: linear-gradient(135deg, #3b82f6, #10b981);
      box-shadow: 0 0 12px rgba(59, 130, 246, 0.75);
    }
    .brand h1 { font-size: 1.28rem; letter-spacing: -0.02em; }
    .brand p { font-size: 0.78rem; color: var(--muted); }

    .header-tools { display: flex; flex-wrap: wrap; align-items: center; gap: 0.55rem; }

    .xp-pill {
      display: flex; align-items: center; gap: 0.45rem;
      background: rgba(16, 185, 129, 0.14); border: 1px solid rgba(16, 185, 129, 0.4);
      color: #6ee7b7; padding: 0.36rem 0.72rem; border-radius: 999px; font-size: 0.82rem;
    }

    .exam-pill-box {
      display: flex; align-items: center; gap: 0.45rem;
      background: var(--surface-2); border: 1px solid var(--border);
      padding: 0.34rem 0.7rem; border-radius: 999px; font-size: 0.8rem;
    }
    .exam-pill-box input { background: transparent; border: none; color: var(--text); font-size: 0.78rem; width: 122px; padding: 0; color-scheme: dark; }
    .dmy-hint { font-size: 0.72rem; color: #93c5fd; font-weight: 600; white-space: nowrap; }
    .countdown-badge { background: var(--accent); color: #fff; padding: 0.12rem 0.55rem; border-radius: 999px; font-weight: 700; font-size: 0.74rem; white-space: nowrap; }

    .quick-nav {
      max-width: 1140px;
      margin: 0.8rem auto 0;
      padding: 0.45rem 0.75rem;
      background: rgba(17, 24, 39, 0.9);
      border: 1px solid var(--border);
      border-radius: 14px;
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem;
    }
    .nav-pill {
      text-decoration: none;
      color: var(--muted);
      background: var(--surface-2);
      border: 1px solid transparent;
      padding: 0.3rem 0.7rem;
      border-radius: 999px;
      font-size: 0.78rem;
      font-weight: 600;
      transition: all 0.15s ease;
    }
    .nav-pill:hover { color: var(--text); border-color: var(--border); }
    .nav-pill.primary-jump { color: #93c5fd; background: rgba(59, 130, 246, 0.14); border-color: rgba(59, 130, 246, 0.35); }

    .shell { max-width: 1140px; margin: 1rem auto; padding: 0 1rem; display: flex; flex-direction: column; gap: 1.15rem; }
    .panel { background: var(--surface); border: 1px solid var(--border); border-radius: 16px; padding: 1.25rem; scroll-margin-top: 85px; }
    .duo-panel { border-color: rgba(245, 158, 11, 0.38); background: linear-gradient(180deg, rgba(245, 158, 11, 0.06), var(--surface)); }
    .log-panel { border-color: #334155; box-shadow: 0 10px 25px -10px rgba(0, 0, 0, 0.6); }

    .split-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 1.15rem;
      align-items: start;
    }
    .split-grid > .panel { height: 100%; }

    .graph-side-card {
      background: var(--surface-2);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 1rem;
      margin-bottom: 0.95rem;
    }

    .panel-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.75rem; margin-bottom: 0.9rem; }
    .panel-head h2 { font-size: 1.06rem; font-weight: 700; }
    .sub-tag {
      font-size: 0.73rem; text-transform: uppercase; letter-spacing: 0.05em;
      color: var(--accent); background: rgba(59, 130, 246, 0.14);
      padding: 0.2rem 0.6rem; border-radius: 999px; font-weight: 700;
    }
    .sub-tag.flame-tag { color: #fcd34d; background: rgba(245, 158, 11, 0.16); }

    .streak-card { background: var(--surface-2); border: 1px solid var(--border); border-radius: 12px; padding: 0.95rem 1rem; margin-bottom: 0.85rem; }
    .streak-top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.75rem; margin-bottom: 0.7rem; }
    .streak-hero { display: flex; align-items: center; gap: 0.75rem; }
    .hero-flame { font-size: 2rem; filter: grayscale(100%); opacity: 0.6; transition: all 0.25s ease; }
    .hero-flame.ignited {
      filter: none; opacity: 1; transform: scale(1.15);
      animation: flicker 1.4s infinite alternate;
    }
    @keyframes flicker {
      from { transform: scale(1.08) rotate(-3deg); }
      to { transform: scale(1.2) rotate(3deg); }
    }
    .streak-hero strong { display: block; font-size: 1.02rem; }
    .streak-hero p { font-size: 0.82rem; color: var(--muted); }
    .milestone-chips { display: flex; flex-wrap: wrap; gap: 0.4rem; }
    .m-chip {
      font-size: 0.75rem; font-weight: 700; padding: 0.22rem 0.6rem; border-radius: 999px;
      background: var(--surface); border: 1px solid var(--border); color: var(--muted);
    }
    .m-chip.reached { background: rgba(245, 158, 11, 0.2); border-color: rgba(245, 158, 11, 0.55); color: #fde68a; }

    .quests-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 0.65rem; }
    .quest-item {
      background: var(--surface-2); border: 1px solid var(--border); border-radius: 10px;
      padding: 0.65rem 0.85rem; display: flex; align-items: center; gap: 0.6rem; font-size: 0.84rem;
    }
    .quest-item.done { border-color: rgba(16, 185, 129, 0.45); background: rgba(16, 185, 129, 0.1); color: #a7f3d0; }
    .quest-check {
      width: 20px; height: 20px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center;
      font-size: 0.75rem; font-weight: 800; background: var(--surface); border: 1px solid var(--border); flex-shrink: 0;
    }
    .quest-item.done .quest-check { background: var(--green); border-color: var(--green); color: #052e16; }

    .alerts-grid { display: grid; grid-template-columns: 1fr; gap: 0.65rem; margin-bottom: 0.75rem; }
    .alert {
      padding: 0.72rem 0.88rem; border-radius: 10px; font-size: 0.85rem; font-weight: 500;
      border: 1px solid transparent; display: flex; flex-wrap: wrap; align-items: center; gap: 0.55rem; justify-content: space-between;
    }
    .alert-warn { background: rgba(245, 158, 11, 0.12); border-color: rgba(245, 158, 11, 0.35); color: #fcd34d; }
    .alert-info { background: rgba(59, 130, 246, 0.12); border-color: rgba(59, 130, 246, 0.35); color: #93c5fd; }
    .alert-good { background: rgba(16, 185, 129, 0.12); border-color: rgba(16, 185, 129, 0.35); color: #6ee7b7; }
    .alert-urgent { background: rgba(239, 68, 68, 0.15); border-color: rgba(239, 68, 68, 0.6); color: #fecaca; font-weight: 700; animation: urgentPulse 1.8s infinite; }
    @keyframes urgentPulse { 0%, 100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.0); } 50% { box-shadow: 0 0 0 5px rgba(239, 68, 68, 0.22); } }
    @media (prefers-reduced-motion: reduce) { .alert-urgent { animation: none; } }
    .coach-banner {
      background: rgba(99, 102, 241, 0.12); border: 1px solid rgba(99, 102, 241, 0.35);
      color: #c7d2fe; padding: 0.72rem 0.88rem; border-radius: 10px; font-size: 0.84rem;
    }

    .goal-control { display: flex; align-items: center; gap: 0.5rem; font-size: 0.84rem; color: var(--muted); }
    .goal-control input { width: 72px; }
    .kpi-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.65rem; margin-bottom: 0.85rem; }
    .kpi-card { background: var(--surface-2); border: 1px solid var(--border); border-radius: 12px; padding: 0.75rem 0.85rem; }
    .kpi-card span { display: block; font-size: 0.75rem; color: var(--muted); }
    .kpi-card strong { font-size: 1.15rem; }

    .meter-box { margin-bottom: 0.95rem; }
    .meter-labels { display: flex; justify-content: space-between; font-size: 0.82rem; color: var(--muted); margin-bottom: 0.35rem; }
    .meter-track { height: 10px; background: #0f172a; border-radius: 999px; overflow: hidden; border: 1px solid var(--border); }
    .meter-fill { height: 100%; width: 0%; background: linear-gradient(90deg, #3b82f6, #10b981); transition: width 0.3s ease; }
    .flame-fill { background: linear-gradient(90deg, #f59e0b, #ef4444); }

    .readiness-section { margin-top: 0.25rem; }
    .readiness-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 0.5rem; margin-bottom: 0.65rem; }
    .readiness-head h3 { font-size: 0.95rem; }
    .muted-note { font-size: 0.78rem; color: var(--muted); }
    .readiness-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 0.6rem; }
    .ready-card { background: var(--surface-2); border: 1px solid var(--border); border-radius: 12px; padding: 0.7rem 0.8rem; }
    .ready-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.35rem; }
    .ready-top strong { font-size: 0.88rem; }
    .ready-pct { font-weight: 800; font-size: 0.88rem; color: #6ee7b7; }
    .ready-sub { font-size: 0.7rem; color: var(--muted); margin-top: 0.32rem; }

    .chart-area { position: relative; height: 225px; width: 100%; }

    .card-creator { background: var(--surface-2); border: 1px solid var(--border); border-radius: 12px; padding: 0.85rem; display: flex; flex-direction: column; gap: 0.55rem; }
    .card-creator h3 { font-size: 0.92rem; }
    .creator-row { display: grid; grid-template-columns: 1fr 1fr; gap: 0.55rem; }
    .card-arena { background: var(--surface-2); border: 1px solid var(--border); border-radius: 12px; padding: 0.85rem; display: flex; flex-direction: column; gap: 0.65rem; }
    .arena-top { display: flex; justify-content: space-between; align-items: center; gap: 0.6rem; }
    .arena-top select { max-width: 190px; }
    .flashcard-box { background: var(--surface); border: 1px solid #334155; border-radius: 12px; padding: 0.9rem; display: flex; flex-direction: column; gap: 0.65rem; }
    .flashcard-box .subj-badge { align-self: flex-start; }
    .card-q { font-size: 0.98rem; font-weight: 700; min-height: 2rem; }
    .answer-box { background: rgba(59, 130, 246, 0.12); border: 1px solid rgba(59, 130, 246, 0.35); color: #bfdbfe; padding: 0.6rem 0.75rem; border-radius: 8px; font-size: 0.86rem; }
    .quiz-feedback { padding: 0.52rem 0.75rem; border-radius: 8px; font-size: 0.84rem; font-weight: 700; }
    .quiz-feedback.right { background: rgba(16, 185, 129, 0.16); color: #6ee7b7; border: 1px solid rgba(16, 185, 129, 0.4); }
    .quiz-feedback.wrong { background: rgba(245, 158, 11, 0.16); color: #fcd34d; border: 1px solid rgba(245, 158, 11, 0.4); }
    .card-controls { display: flex; flex-wrap: wrap; gap: 0.42rem; }

    .exam-picker-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
      background: var(--surface-2);
      border: 2px solid var(--border);
      border-radius: 10px;
      padding: 0.55rem 0.75rem;
      margin-bottom: 0.75rem;
    }
    .exam-picker-bar label {
      font-size: 0.82rem;
      font-weight: 700;
      color: #f8fafc;
    }
    .exam-picker-bar select {
      width: auto;
      min-width: 210px;
      padding: 0.38rem 0.6rem;
      font-size: 0.82rem;
    }
    .timetable-form-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 0.5rem;
      margin-bottom: 0.5rem;
    }
    .timetable-table-wrap {
      overflow-x: auto;
      border: 2px solid #475569;
      border-radius: 10px;
      background: var(--surface-2);
      margin-top: 0.65rem;
    }
    .exam-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.83rem;
      text-align: left;
    }
    .exam-table th, .exam-table td {
      padding: 0.58rem 0.68rem;
      border-right: 2px solid #475569;
      border-bottom: 1px solid var(--border);
      vertical-align: middle;
    }
    .exam-table th:last-child, .exam-table td:last-child {
      border-right: none;
    }
    .exam-table th {
      background: #0f172a;
      color: #f8fafc;
      font-size: 0.78rem;
      font-weight: 700;
      letter-spacing: 0.02em;
      border-bottom: 2px solid #475569;
    }
    .exam-table tr:last-child td { border-bottom: none; }
    .off-badge {
      font-size: 0.74rem;
      font-weight: 700;
      padding: 0.14rem 0.55rem;
      border-radius: 6px;
      background: rgba(245, 158, 11, 0.2);
      color: #fcd34d;
    }
    .row-actions { display: flex; gap: 0.3rem; flex-wrap: wrap; }

    .timer-widget { display: flex; align-items: center; gap: 0.4rem; background: var(--surface-2); border: 1px solid var(--border); padding: 0.3rem 0.55rem; border-radius: 10px; }
    .timer-clock { font-variant-numeric: tabular-nums; font-weight: 700; font-size: 0.9rem; color: #6ee7b7; padding: 0 0.25rem; }
    .control-block { margin-bottom: 0.9rem; }
    .block-label, .filter-field label { display: block; font-size: 0.8rem; font-weight: 600; color: var(--muted); margin-bottom: 0.35rem; }
    .pill-group, .chip-group, .conf-group { display: flex; flex-wrap: wrap; gap: 0.42rem; }
    .choice-pill, .time-chip, .conf-btn {
      background: var(--surface-2); color: var(--text); border: 1px solid var(--border);
      border-radius: 999px; padding: 0.38rem 0.8rem; font-size: 0.82rem; font-weight: 600; cursor: pointer; transition: all 0.15s ease;
    }
    .choice-pill:hover, .time-chip:hover, .conf-btn:hover { border-color: var(--accent); }
    .choice-pill.active, .time-chip.active, .conf-btn.active { background: var(--accent); border-color: var(--accent); color: #fff; box-shadow: 0 0 12px rgba(59, 130, 246, 0.4); }
    .split-row { display: flex; flex-wrap: wrap; gap: 0.75rem; }
    .grow { flex: 1 1 200px; }
    .date-col { flex: 0 1 170px; }
    .duration-row { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem; }
    .mins-input { width: 90px; }

    input, select {
      background: var(--surface-2); color: var(--text); border: 1px solid var(--border);
      border-radius: 10px; padding: 0.5rem 0.7rem; font-size: 0.88rem; width: 100%;
      color-scheme: dark;
    }
    input:focus, select:focus { outline: none; border-color: var(--accent); }

    .error-banner { color: #fca5a5; font-size: 0.83rem; font-weight: 600; min-height: 1.15rem; margin: 0.3rem 0; }
    .submit-row, .history-tools { display: flex; flex-wrap: wrap; gap: 0.5rem; align-items: center; }

    .btn { border: none; border-radius: 10px; padding: 0.55rem 1rem; font-size: 0.86rem; font-weight: 700; cursor: pointer; transition: background 0.15s ease; }
    .btn-primary { background: var(--accent); color: #fff; }
    .btn-primary:hover { background: var(--accent-hover); }
    .btn-popup { background: #ffffff; color: #0f172a; padding: 0.38rem 0.78rem; font-size: 0.8rem; }
    .btn-popup:hover { background: #e2e8f0; }
    .btn-secondary { background: var(--surface-2); color: var(--text); border: 1px solid var(--border); padding: 0.45rem 0.78rem; font-size: 0.82rem; }
    .btn-secondary:hover { border-color: var(--accent); }
    .btn-timer { background: rgba(16, 185, 129, 0.2); color: #6ee7b7; border: 1px solid rgba(16, 185, 129, 0.4); padding: 0.35rem 0.68rem; font-size: 0.78rem; }
    .btn-good { background: rgba(16, 185, 129, 0.2); color: #6ee7b7; border: 1px solid rgba(16, 185, 129, 0.45); padding: 0.45rem 0.8rem; font-size: 0.82rem; }
    .btn-edit { background: rgba(59, 130, 246, 0.16); color: #93c5fd; padding: 0.32rem 0.62rem; font-size: 0.76rem; }
    .btn-del { background: rgba(239, 68, 68, 0.16); color: #fca5a5; padding: 0.32rem 0.62rem; font-size: 0.76rem; }
    .hidden { display: none !important; }

    .history-drawer {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 16px;
      scroll-margin-top: 85px;
      overflow: hidden;
    }
    .history-tab-trigger {
      list-style: none;
      cursor: pointer;
      padding: 1.05rem 1.25rem;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 0.75rem;
      user-select: none;
      transition: background 0.15s ease;
    }
    .history-tab-trigger::-webkit-details-marker { display: none; }
    .history-tab-trigger:hover { background: rgba(30, 41, 59, 0.55); }
    .history-tab-title { display: flex; align-items: center; gap: 0.65rem; font-size: 1.04rem; font-weight: 700; }
    .tab-chevron {
      display: inline-flex; align-items: center; justify-content: center;
      width: 26px; height: 26px; border-radius: 8px;
      background: var(--surface-2); border: 1px solid var(--border);
      font-size: 0.8rem; color: #93c5fd; transition: transform 0.22s ease;
    }
    .history-drawer[open] .tab-chevron { transform: rotate(180deg); }
    .history-tab-body {
      padding: 0 1.25rem 1.25rem;
      border-top: 1px solid var(--border);
      padding-top: 1rem;
    }

    .filter-grid { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 0.7rem; margin-bottom: 0.95rem; }
    .feed-list { display: flex; flex-direction: column; gap: 0.6rem; }
    .feed-item {
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.7rem;
      background: var(--surface-2); border: 1px solid var(--border); border-radius: 12px; padding: 0.82rem 0.95rem;
    }
    .feed-top { display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.2rem; }
    .subj-badge { font-size: 0.74rem; font-weight: 700; padding: 0.14rem 0.55rem; border-radius: 6px; background: rgba(59, 130, 246, 0.2); color: #93c5fd; }
    .feed-meta { font-size: 0.81rem; color: var(--muted); }
    .item-actions { display: flex; gap: 0.4rem; }

    .toast-banner {
      position: fixed;
      right: 18px;
      bottom: 18px;
      z-index: 50;
      background: #0f172a;
      color: #f8fafc;
      border: 1px solid rgba(16, 185, 129, 0.55);
      box-shadow: 0 12px 28px rgba(0, 0, 0, 0.55);
      padding: 0.72rem 1rem;
      border-radius: 12px;
      font-size: 0.86rem;
      font-weight: 700;
      transform: translateY(16px);
      opacity: 0;
      pointer-events: none;
      transition: all 0.22s ease;
    }
    .toast-banner.show { transform: translateY(0); opacity: 1; }

    .footer { text-align: center; padding: 1.4rem 1rem; font-size: 0.79rem; color: var(--muted); }

    .how-body h3 { margin: 1rem 0 0.3rem; font-size: 0.95rem; color: #93c5fd; }
    .how-body p, .how-body li { font-size: 0.85rem; color: #cbd5e1; }
    .how-body ul { padding-left: 1.2rem; }
    .formula { display: block; background: var(--surface-2); border: 1px solid var(--border); border-radius: 8px; padding: 0.45rem 0.7rem; margin: 0.35rem 0; font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 0.8rem; color: #bfdbfe; overflow-x: auto; white-space: nowrap; }

    .plan-fab {
      position: fixed; left: 14px; bottom: calc(14px + env(safe-area-inset-bottom, 0px)); z-index: 48;
      background: var(--accent); color: #fff; border: none; border-radius: 999px;
      padding: 0.7rem 1.1rem; font-size: 0.9rem; font-weight: 700; cursor: pointer;
      box-shadow: 0 10px 24px rgba(0, 0, 0, 0.5);
    }
    .plan-fab:hover { background: var(--accent-hover); }
    .plan-popup {
      position: fixed; left: 14px; bottom: calc(68px + env(safe-area-inset-bottom, 0px)); z-index: 48;
      width: min(360px, calc(100vw - 28px)); max-height: 60vh; overflow-y: auto;
      background: var(--surface); border: 1px solid #334155; border-radius: 14px; padding: 0.9rem;
      box-shadow: 0 14px 34px rgba(0, 0, 0, 0.6); display: flex; flex-direction: column; gap: 0.6rem;
    }
    .plan-head { display: flex; justify-content: space-between; align-items: center; gap: 0.5rem; }
    .plan-popup p { font-size: 0.86rem; color: #c7d2fe; white-space: pre-wrap; }

    @media (max-width: 920px) {
      .split-grid { grid-template-columns: 1fr; }
    }
    @media (max-width: 820px) {
      .creator-row { grid-template-columns: 1fr; }
      .filter-grid { grid-template-columns: 1fr 1fr; }
      .timetable-form-grid { grid-template-columns: 1fr 1fr; }
    }
    @media (max-width: 520px) {
      .kpi-row, .filter-grid, .timetable-form-grid { grid-template-columns: 1fr; }
      .feed-item { flex-direction: column; align-items: flex-start; }
    }
  </style>
</head>
<body>
  <!-- Sticky study reminder: visible until today's required subject is logged -->
  <div id="stickyDirectivePopup" class="sticky-directive-popup hidden" role="region" aria-label="Study reminder">
    <div class="directive-inner">
      <div class="directive-copy">
        <span id="directiveModePill" class="directive-pill">Study Next</span>
        <span id="directivePopupText"></span>
      </div>
      <button type="button" id="directiveGoLogBtn" class="btn btn-popup">Log Session</button>
    </div>
  </div>

  <header class="topbar">
    <div class="brand">
      <span class="logo-dot"></span>
      <div>
        <h1>StudySprint</h1>
        <p>Smart Study Planner, Streak Flame &amp; Active Recall</p>
      </div>
    </div>

    <div class="header-tools">
      <div class="xp-pill">
        <span id="rankLabel">Beginner</span>
        <strong id="xpTotalText">0 XP</strong>
      </div>

      <div class="exam-pill-box">
        <label for="examDateInput">Exam Date</label>
        <input type="date" id="examDateInput" min="2020-01-01" max="2100-12-31" />
        <span id="examDateDmyText" class="dmy-hint"></span>
        <span id="examCountdownText" class="countdown-badge">Set date</span>
      </div>
    </div>
  </header>

  <nav class="quick-nav" aria-label="Quick section jump">
    <a class="nav-pill" href="#streakSection">Streak &amp; Goal</a>
    <a class="nav-pill primary-jump" href="#workspaceSection">Session Add-on &amp; Graph</a>
    <a class="nav-pill" href="#toolsSplitSection">Exam Timetable &amp; Alerts</a>
    <a class="nav-pill" href="#flashcardsSection">Flashcards</a>
    <a class="nav-pill" href="#historySection" onclick="openHistoryTab()">History</a>
    <a class="nav-pill" href="#howSection" onclick="document.getElementById('howSection').open = true">How It Works</a>
  </nav>

  <main class="shell">
    <section class="panel duo-panel" id="streakSection">
      <div class="panel-head">
        <h2>Streak Flame, Weekly Goal &amp; Daily Quests</h2>
        <div class="goal-control">
          <label for="goalHoursInput">Weekly Goal (hrs)</label>
          <input type="number" id="goalHoursInput" min="1" max="120" step="0.5" value="10" />
          <button type="button" id="updateGoalBtn" class="btn btn-secondary">Set Goal</button>
          <span class="sub-tag flame-tag" id="flameStatusTag">Log today to ignite!</span>
        </div>
      </div>

      <div class="streak-card">
        <div class="streak-top">
          <div class="streak-hero">
            <span class="hero-flame" id="heroFlame">🔥</span>
            <div>
              <strong id="heroStreakTitle">0-Day Study Streak</strong>
              <p id="heroStreakSub">Log a study session today to ignite your flame!</p>
            </div>
          </div>
          <div class="milestone-chips" id="milestoneChips">
            <span class="m-chip" data-days="3">3d Spark</span>
            <span class="m-chip" data-days="7">7d Blaze</span>
            <span class="m-chip" data-days="14">14d Inferno</span>
            <span class="m-chip" data-days="30">30d Legend</span>
          </div>
        </div>
        <div class="meter-track">
          <div id="streakBarFill" class="meter-fill flame-fill"></div>
        </div>
      </div>

      <div class="meter-box">
        <div class="meter-labels">
          <span>Weekly Study-Hours Target Progress</span>
          <span id="goalPercentLabel">0%</span>
        </div>
        <div class="meter-track">
          <div id="goalBarFill" class="meter-fill"></div>
        </div>
      </div>

      <div class="quests-grid" id="dailyQuestsBox"></div>
    </section>

    <section class="split-grid" id="workspaceSection">
      <div class="panel log-panel" id="logSection">
        <div class="panel-head">
          <h2 id="formHeading">Session Add-on (+2 XP / min)</h2>
          <div class="timer-widget">
            <span id="timerDisplay" class="timer-clock">00:00</span>
            <button type="button" id="timerToggleBtn" class="btn btn-timer">Start</button>
            <button type="button" id="timerUseBtn" class="btn btn-secondary">Use</button>
          </div>
        </div>

        <form id="entryForm" novalidate>
          <input type="hidden" id="editingId" />
          <input type="hidden" id="entrySubject" value="Maths" />
          <input type="hidden" id="entryConfidence" value="3" />

          <div class="control-block">
            <label class="block-label">1. Subject</label>
            <div class="pill-group" id="subjectPills">
              <button type="button" class="choice-pill active" data-subject="Maths">Maths</button>
              <button type="button" class="choice-pill" data-subject="Science">Science</button>
              <button type="button" class="choice-pill" data-subject="English">English</button>
              <button type="button" class="choice-pill" data-subject="History">History</button>
              <button type="button" class="choice-pill" data-subject="Geography">Geography</button>
            </div>
          </div>

          <div class="split-row">
            <div class="control-block grow">
              <label class="block-label" for="entryTopic">2. Topic (optional)</label>
              <input type="text" id="entryTopic" placeholder="e.g., Algebra — Quadratic equations" maxlength="60" required />
            </div>
            <div class="control-block date-col">
              <label class="block-label" for="entryDate">Date (DD/MM/YYYY)</label>
              <input type="date" id="entryDate" min="2020-01-01" max="2100-12-31" required />
            </div>
          </div>

          <div class="control-block">
            <label class="block-label" for="entryMinutes">3. Minutes Studied (1–600)</label>
            <div class="duration-row">
              <div class="chip-group" id="durationChips">
                <button type="button" class="time-chip" data-mins="15">15m</button>
                <button type="button" class="time-chip" data-mins="30">30m</button>
                <button type="button" class="time-chip active" data-mins="45">45m</button>
                <button type="button" class="time-chip" data-mins="60">60m</button>
                <button type="button" class="time-chip" data-mins="90">90m</button>
              </div>
              <input type="number" id="entryMinutes" min="1" max="600" value="45" class="mins-input" required />
            </div>
          </div>

          <div class="control-block">
            <label class="block-label">4. Confidence Rating (1–5)</label>
            <div class="conf-group" id="confidencePills">
              <button type="button" class="conf-btn" data-conf="1">1 &bull; Low</button>
              <button type="button" class="conf-btn" data-conf="2">2 &bull; Weak</button>
              <button type="button" class="conf-btn active" data-conf="3">3 &bull; Med</button>
              <button type="button" class="conf-btn" data-conf="4">4 &bull; Good</button>
              <button type="button" class="conf-btn" data-conf="5">5 &bull; Strong</button>
            </div>
          </div>

          <p id="formError" class="error-banner" role="alert"></p>

          <div class="submit-row">
            <button type="submit" id="saveEntryBtn" class="btn btn-primary">+ Add Session</button>
            <button type="button" id="cancelEditBtn" class="btn btn-secondary hidden">Cancel Edit</button>
          </div>
        </form>
      </div>

      <div class="panel" id="dashboardSection">
        <div class="panel-head">
          <h2>Progress Graph (7-Day Line)</h2>
          <span class="sub-tag" id="lineAnimStatus">Animates on scroll</span>
        </div>

        <div class="kpi-row">
          <div class="kpi-card">
            <span>Last 7 Days</span>
            <strong id="statHours">0.0h</strong>
          </div>
          <div class="kpi-card">
            <span>Sessions</span>
            <strong id="statCount">0</strong>
          </div>
          <div class="kpi-card">
            <span>Lowest Confidence</span>
            <strong id="statWeakest">—</strong>
          </div>
        </div>

        <div class="graph-side-card">
          <div class="chart-area">
            <canvas id="hoursChart"></canvas>
          </div>
        </div>

        <div class="graph-side-card">
          <div class="panel-head" style="margin-bottom:0.5rem">
            <h3 style="font-size:0.92rem">Study Time per Subject</h3>
            <select id="subjectChartRange" style="width:auto;padding:0.25rem 0.5rem;font-size:0.78rem" aria-label="Subject chart range">
              <option value="7">Last 7 days</option>
              <option value="all">All time</option>
            </select>
          </div>
          <div class="chart-area"><canvas id="subjectChart"></canvas></div>
        </div>

        <div class="readiness-section">
          <div class="readiness-head">
            <h3>Subject Readiness %</h3>
            <span class="muted-note">60% study + 40% test proof</span>
          </div>
          <div id="readinessGrid" class="readiness-grid"></div>
        </div>
      </div>
    </section>

    <section class="split-grid" id="toolsSplitSection">
      <div class="panel" id="timetableSection">
        <div class="panel-head">
          <h2>Exam Timetable</h2>
          <span class="sub-tag">Auto Chronological</span>
        </div>

        <div class="exam-picker-bar">
          <label for="examScheduleDropdown">Exam Date</label>
          <select id="examScheduleDropdown" aria-label="Select exam date from timetable">
            <option value="">All exam dates</option>
          </select>
        </div>

        <form id="scheduleForm" novalidate>
          <div class="timetable-form-grid">
            <div class="filter-field">
              <label for="schedDate">Date (DD/MM/YYYY)</label>
              <input type="date" id="schedDate" min="2020-01-01" max="2100-12-31" />
            </div>

            <div class="filter-field">
              <label for="schedDay">Day</label>
              <select id="schedDay">
                <option value="Monday">Monday</option>
                <option value="Tuesday">Tuesday</option>
                <option value="Wednesday">Wednesday</option>
                <option value="Thursday">Thursday</option>
                <option value="Friday">Friday</option>
                <option value="Saturday">Saturday</option>
                <option value="Sunday">Sunday</option>
              </select>
            </div>

            <div class="filter-field">
              <label for="schedSubject">Subject</label>
              <select id="schedSubject">
                <option value="Maths">Maths</option>
                <option value="Science">Science</option>
                <option value="English">English</option>
                <option value="History">History</option>
                <option value="Geography">Geography</option>
                <option value="Off">Off (Holiday)</option>
              </select>
            </div>

            <div class="filter-field">
              <label for="schedPrep">Preparation</label>
              <input type="text" id="schedPrep" placeholder="e.g., Chapters &amp; notes" maxlength="60" />
            </div>
          </div>

          <p id="scheduleError" class="error-banner" role="alert"></p>
          <button type="submit" class="btn btn-secondary">+ Add Row</button>
        </form>

        <div class="timetable-table-wrap">
          <table class="exam-table" aria-label="Exam timetable sorted chronologically by date, day, subject, and preparation">
            <thead>
              <tr>
                <th>Date</th>
                <th>Day</th>
                <th>Subject</th>
                <th>Preparation</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody id="scheduleTableBody"></tbody>
          </table>
        </div>
      </div>

      <div class="panel" id="alertsSection">
        <div class="panel-head">
          <h2>Smart Alerts &amp; Coach</h2>
          <span class="sub-tag">Daily Check</span>
        </div>
        <div id="alertsBox" class="alerts-grid"></div>
        <div id="coachBox" class="coach-banner"></div>
      </div>
    </section>

    <section class="panel" id="flashcardsSection">
      <div class="panel-head">
        <h2>Custom Flashcard Self-Test (+25 XP &amp; Readiness Proof)</h2>
        <span class="sub-tag" id="quizScoreBadge">Verified Correct: 0</span>
      </div>

      <div class="split-grid">
        <form id="flashcardForm" class="card-creator" novalidate>
          <h3>+ Create Question Card</h3>
          <div class="filter-field">
            <label for="fcSubject">Subject</label>
            <select id="fcSubject">
              <option value="Maths">Maths</option>
              <option value="Science">Science</option>
              <option value="English">English</option>
              <option value="History">History</option>
              <option value="Geography">Geography</option>
            </select>
          </div>
          <div class="creator-row">
            <div class="filter-field">
              <label for="fcQuestion">Question / Prompt</label>
              <input type="text" id="fcQuestion" placeholder="e.g., Ohm's Law formula?" maxlength="120" />
            </div>
            <div class="filter-field">
              <label for="fcAnswer">Correct Answer</label>
              <input type="text" id="fcAnswer" placeholder="e.g., V = I * R" maxlength="120" />
            </div>
          </div>
          <p id="fcError" class="error-banner" role="alert"></p>
          <button type="submit" class="btn btn-secondary">Save Flashcard</button>
        </form>

        <div class="card-arena">
          <div class="arena-top">
            <select id="quizFilterSubject" aria-label="Filter flashcards by subject">
              <option value="ALL">All Subjects Deck</option>
              <option value="Maths">Maths Deck</option>
              <option value="Science">Science Deck</option>
              <option value="English">English Deck</option>
              <option value="History">History Deck</option>
              <option value="Geography">Geography Deck</option>
            </select>
            <span id="deckCounter" class="muted-note">0 cards</span>
          </div>

          <div id="flashcardStage" class="flashcard-box">
            <span id="cardSubjectTag" class="subj-badge">—</span>
            <p id="cardQuestionText" class="card-q"></p>

            <input type="text" id="userQuizGuess" placeholder="Type your answer, then press Enter or Flip &amp; Check" />

            <div id="cardAnswerReveal" class="answer-box hidden">
              <strong>Saved Answer:</strong> <span id="cardAnswerText"></span>
            </div>

            <div id="quizFeedbackBanner" class="quiz-feedback hidden"></div>

            <div class="card-controls">
              <button type="button" id="flipCardBtn" class="btn btn-primary">Flip &amp; Check Answer</button>
              <button type="button" id="markRightBtn" class="btn btn-good hidden">Nailed It! (+25 XP)</button>
              <button type="button" id="markWrongBtn" class="btn btn-del hidden">Needs Practice</button>
              <button type="button" id="nextCardBtn" class="btn btn-secondary">Next &rarr;</button>
              <button type="button" id="deleteCardBtn" class="btn btn-del">Delete</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <details class="history-drawer" id="howSection">
      <summary class="history-tab-trigger">
        <span class="history-tab-title"><span>How It Works (Method &amp; Models)</span></span>
        <span class="tab-chevron" aria-hidden="true">▾</span>
      </summary>
      <div class="history-tab-body how-body">
        <h3>Problem</h3>
        <p>Students study unevenly: they over-revise favourite subjects, forget older topics and lose track of exam dates. StudySprint turns self-logged sessions into a daily, data-driven "what should I study today?" decision.</p>

        <h3>Pipeline</h3>
        <ul>
          <li><strong>Input:</strong> sessions (subject, topic, minutes, confidence 1-5), exam timetable, self-made flashcards.</li>
          <li><strong>Models:</strong> XP and readiness scoring, forgetting-curve retention, spaced-repetition scheduling.</li>
          <li><strong>Decision rule:</strong> if an exam is upcoming, study that subject (skipping Off days). Otherwise study the subject with the lowest estimated retention.</li>
          <li><strong>Output:</strong> sticky reminder, coach message, streak, 7-day graph and readiness cards.</li>
        </ul>

        <h3>1. Forgetting-curve retention (Ebbinghaus model)</h3>
        <span class="formula">R = e^(-t / S)</span>
        <span class="formula">S = 1 + 1.5 &times; (avg confidence) + (total minutes / 120)  [days]</span>
        <p>t = days since the subject was last studied. S is memory stability: higher confidence and more study time make memory decay more slowly. Subjects never logged have R = 0.</p>

        <h3>2. Spaced repetition (Leitner-style boxes)</h3>
        <span class="formula">Review gaps after each correct recall: 1 &rarr; 3 &rarr; 7 &rarr; 14 &rarr; 30 days. Wrong answer: back to today.</span>
        <p>Cards that are due appear first when you press Next. Your typed answer is checked by normalisation plus edit-distance similarity (Levenshtein, &ge; 85% = match), and you confirm the result yourself, so there is no auto-awarded XP.</p>

        <h3>3. Readiness and XP</h3>
        <span class="formula">Readiness = Study (max 60) + Proof (max 40)</span>
        <span class="formula">Study = min(40, minutes / 180 &times; 40) + (avg confidence / 5) &times; 20</span>
        <span class="formula">Proof = min(40, 10 &times; verified flashcards)    XP = 2 &times; minutes + 25 &times; verified cards</span>

        <h3>Engineering choices</h3>
        <p>Vanilla JavaScript + Chart.js, no backend and no external AI calls. All data stays in the browser's localStorage (private by design) with JSON export/import for backup. User text is HTML-escaped to prevent injection, and every input is validated (dates, ranges, future dates).</p>

        <h3>Limitations and future work</h3>
        <ul>
          <li>Constants (1.5, 120, 180, interval gaps) are reasonable heuristics, not fitted to data. Next step: learn S per student from quiz outcomes.</li>
          <li>Confidence is self-reported, so it can be biased. Verified flashcards act as objective "proof".</li>
          <li>Data lives on one device. Next step: optional account sync.</li>
        </ul>
      </div>
    </details>

    <details class="history-drawer" id="historySection">
      <summary class="history-tab-trigger">
        <span class="history-tab-title">
          <span>Saved Study History</span>
          <span class="sub-tag" id="historyCountBadge">0 Sessions</span>
        </span>
        <span class="history-tools" onclick="event.stopPropagation()">
          <button type="button" id="clearFiltersBtn" class="btn btn-secondary">Clear Filters</button>
          <button type="button" id="exportBtn" class="btn btn-secondary">Export Data</button>
          <button type="button" id="importBtn" class="btn btn-secondary">Import Data</button>
          <input type="file" id="importFile" accept="application/json" class="hidden" />
          <span class="tab-chevron" aria-hidden="true">▾</span>
        </span>
      </summary>

      <div class="history-tab-body">
        <div class="filter-grid">
          <div class="filter-field">
            <label for="searchBox">Search Topic</label>
            <input type="text" id="searchBox" placeholder="Search topic or subject..." />
          </div>
          <div class="filter-field">
            <label for="filterSubject">Subject</label>
            <select id="filterSubject">
              <option value="ALL">All Subjects</option>
              <option value="Maths">Maths</option>
              <option value="Science">Science</option>
              <option value="English">English</option>
              <option value="History">History</option>
              <option value="Geography">Geography</option>
            </select>
          </div>
          <div class="filter-field">
            <label for="filterFromDate">From Date (DD/MM/YYYY)</label>
            <input type="date" id="filterFromDate" min="2020-01-01" max="2100-12-31" />
          </div>
          <div class="filter-field">
            <label for="filterToDate">To Date (DD/MM/YYYY)</label>
            <input type="date" id="filterToDate" min="2020-01-01" max="2100-12-31" />
          </div>
        </div>
        <p id="filterError" class="error-banner" role="alert"></p>

        <div id="historyContainer" class="feed-list"></div>
      </div>
    </details>
  </main>

  <button type="button" id="planFab" class="plan-fab" onclick="openPlan()">🧠 My Plan</button>
  <div id="planPopup" class="plan-popup hidden" role="dialog" aria-label="Your study plan">
    <div class="plan-head">
      <strong>Your Study Plan</strong>
      <button type="button" class="btn btn-secondary" onclick="closePlan()" aria-label="Close plan">✕</button>
    </div>
    <p id="planPopupText"></p>
    <button type="button" class="btn btn-primary" onclick="openPlan()">Refresh Plan</button>
  </div>

  <div id="toastBanner" class="toast-banner" role="status" aria-live="polite"></div>

  <footer class="footer">
    StudySprint — IAIB 2026 Buildathon Prototype. All data is stored locally in your browser.
  </footer>

  <script>
    const ENTRIES_KEY = "iaib_studysprint_entries_v4";
    const GOAL_KEY = "iaib_studysprint_goal_v2";
    const EXAM_KEY = "iaib_studysprint_exam_v3";
    const SCHEDULE_KEY = "iaib_studysprint_schedule_v9";
    const CARDS_KEY = "iaib_studysprint_cards_v2";
    const PROOF_KEY = "iaib_studysprint_proof_v2";
    const LINE_ANIM_DAY_KEY = "iaib_studysprint_line_anim_day_v1";

    const SUBJECTS = ["Maths", "Science", "English", "History", "Geography"];
    const TIMETABLE_SUBJECTS = [...SUBJECTS, "Off"];
    const MILESTONES = [3, 7, 14, 30];
    const OFF_NOTE = "Holiday / Off day";

    let chartRef = null;
    let subjectChartRef = null;
    let timerInterval = null;
    let elapsedSeconds = 0;
    let currentCardIndex = 0;
    let toastTimeout = null;
    let currentRequiredSubject = "Maths";
    let cardResolved = false;
    let lineAnimToken = 0;

    /* localStorage can throw (private mode, blocked storage); fail safely */
    function storeGet(key) {
      try { return localStorage.getItem(key); } catch { return null; }
    }
    function storeSet(key, val) {
      try { localStorage.setItem(key, val); } catch {}
    }
    function storeRemove(key) {
      try { localStorage.removeItem(key); } catch {}
    }

    function openHistoryTab() {
      const drawer = document.getElementById("historySection");
      if (drawer) drawer.open = true;
    }

    function showToast(msg) {
      const el = document.getElementById("toastBanner");
      if (!el) return;
      el.textContent = msg;
      el.classList.add("show");
      clearTimeout(toastTimeout);
      toastTimeout = setTimeout(() => el.classList.remove("show"), 2600);
    }

    function playChime() {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(523.25, ctx.currentTime);
        osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.09);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.25);
        osc.onended = () => ctx.close();
      } catch {}
    }

    function toLocalIsoDate(dt) {
      const y = dt.getFullYear();
      const m = String(dt.getMonth() + 1).padStart(2, "0");
      const d = String(dt.getDate()).padStart(2, "0");
      return `${y}-${m}-${d}`;
    }

    /* offset in days from today: negative = past, positive = future */
    function daysFromToday(offsetDays) {
      const dt = new Date();
      dt.setDate(dt.getDate() + offsetDays);
      return toLocalIsoDate(dt);
    }

    function nextWeekdayIso(targetDayName) {
      const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
      const targetIdx = days.indexOf(targetDayName);
      if (targetIdx === -1) return daysFromToday(1);
      for (let i = 1; i <= 7; i++) {
        const cand = new Date();
        cand.setDate(cand.getDate() + i);
        if (cand.getDay() === targetIdx) {
          return toLocalIsoDate(cand);
        }
      }
      return daysFromToday(1);
    }

    function formatDateMonthYear(isoStr) {
      if (!isValidCalendarDate(isoStr)) return isoStr || "—";
      const [y, m, d] = isoStr.split("-");
      return `${d}/${m}/${y}`;
    }

    function weekdayFromIso(isoDate) {
      const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
      const dt = new Date(isoDate + "T00:00:00");
      return Number.isNaN(dt.getTime()) ? "Monday" : days[dt.getDay()];
    }

    function daysBetween(olderIso, newerIso) {
      const [y1, m1, d1] = olderIso.split("-").map(Number);
      const [y2, m2, d2] = newerIso.split("-").map(Number);
      /* UTC avoids off-by-one errors around daylight-saving changes */
      return Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86400000);
    }

    function isValidCalendarDate(isoStr) {
      if (typeof isoStr !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(isoStr)) return false;
      const [y, m, d] = isoStr.split("-").map(Number);
      if (y < 2020 || y > 2100) return false;
      const dt = new Date(y, m - 1, d);
      return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d;
    }

    function isOffSubject(slotOrSubject) {
      const val = typeof slotOrSubject === "string" ? slotOrSubject : slotOrSubject?.subject;
      return String(val || "").trim().toLowerCase() === "off";
    }

    function normalizeLoggerSubject(rawSubj) {
      if (!rawSubj) return "Maths";
      if (SUBJECTS.includes(rawSubj)) return rawSubj;
      const s = String(rawSubj).toLowerCase();
      if (s.includes("sci")) return "Science";
      if (s.includes("eng")) return "English";
      if (s.includes("math")) return "Maths";
      if (s.includes("hist")) return "History";
      if (s.includes("geo")) return "Geography";
      return "Maths";
    }

    function sortChronologically(slots) {
      return [...slots].sort((a, b) => {
        const dA = a.date || "9999-12-31";
        const dB = b.date || "9999-12-31";
        if (dA !== dB) return dA.localeCompare(dB);
        return String(a.id || "").localeCompare(String(b.id || ""));
      });
    }

    function createSampleEntries() {
      return [];
    }

    function createSampleSchedule() {
      return [];
    }

    function createSampleCards() {
      return [];
    }

    function readList(key, makeDefaults) {
      const raw = storeGet(key);
      if (!raw) {
        const defaults = makeDefaults();
        storeSet(key, JSON.stringify(defaults));
        return defaults;
      }
      try {
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
      } catch {
        return [];
      }
    }

    function getEntries() {
      return readList(ENTRIES_KEY, createSampleEntries).filter(e =>
        e && typeof e.date === "string" && typeof e.topic === "string" && typeof e.subject === "string"
      );
    }
    function setEntries(list) { storeSet(ENTRIES_KEY, JSON.stringify(list)); }

    function getSchedule() {
      return sortChronologically(readList(SCHEDULE_KEY, createSampleSchedule));
    }
    function setSchedule(list) {
      storeSet(SCHEDULE_KEY, JSON.stringify(sortChronologically(list)));
    }

    function getCards() { return readList(CARDS_KEY, createSampleCards); }
    function setCards(list) { storeSet(CARDS_KEY, JSON.stringify(list)); }

    function getProofMap() {
      try {
        const parsed = JSON.parse(storeGet(PROOF_KEY) || "{}");
        return parsed && typeof parsed === "object" ? parsed : {};
      } catch {
        return {};
      }
    }
    function setProofMap(map) { storeSet(PROOF_KEY, JSON.stringify(map)); }

    function isInLast7Days(isoDate) {
      const end = new Date();
      end.setHours(23, 59, 59, 999);
      const start = new Date();
      start.setDate(start.getDate() - 6);
      start.setHours(0, 0, 0, 0);
      const target = new Date(isoDate + "T12:00:00");
      return target >= start && target <= end;
    }

    function escapeText(val) {
      return String(val).replace(/[&<>"']/g, ch => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
      }[ch]));
    }

    function selectSubjectPill(subj) {
      const mapped = normalizeLoggerSubject(subj);
      document.getElementById("entrySubject").value = mapped;
      document.querySelectorAll("#subjectPills .choice-pill").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.subject === mapped);
      });
    }
    function selectConfidencePill(conf) {
      document.getElementById("entryConfidence").value = String(conf);
      document.querySelectorAll("#confidencePills .conf-btn").forEach(btn => {
        btn.classList.toggle("active", Number(btn.dataset.conf) === Number(conf));
      });
    }
    function syncDurationChips(mins) {
      document.querySelectorAll("#durationChips .time-chip").forEach(btn => {
        btn.classList.toggle("active", Number(btn.dataset.mins) === Number(mins));
      });
    }

    window.startSprint = function(subj, mins) {
      const m = Math.max(5, Math.min(120, Number(mins) || 15));
      quickReviseSubject(subj);
      document.getElementById("entryMinutes").value = m;
      syncDurationChips(m);
      clearInterval(timerInterval);
      timerInterval = null;
      elapsedSeconds = 0;
      document.getElementById("timerDisplay").textContent = "00:00";
      document.getElementById("timerToggleBtn").textContent = "Start";
      document.getElementById("timerToggleBtn").click();
      showToast(`Sprint started: ${m} min of ${normalizeLoggerSubject(subj)}. Press Use when done, then Add Session.`);
    };

    window.quickReviseSubject = function(subj) {
      selectSubjectPill(subj);
      const clean = normalizeLoggerSubject(subj);
      document.getElementById("entryTopic").value = `${clean} — Study Session`;
      document.getElementById("entryMinutes").value = 45;
      document.getElementById("entryDate").value = daysFromToday(0);
      syncDurationChips(45);
      document.getElementById("logSection").scrollIntoView({ behavior: "smooth" });
      showToast(`Selected ${clean} — log it to clear the reminder`);
    };

    function checkInputs(date, subject, topic, minutes, confidence) {
      if (!date || !isValidCalendarDate(date)) return "Please enter a valid date (DD/MM/YYYY, year 2020–2100).";
      if (date > daysFromToday(0)) return "Date cannot be in the future.";
      if (!SUBJECTS.includes(subject)) return "Please choose a valid subject.";
      if (!Number.isInteger(minutes) || minutes < 1 || minutes > 600) {
        return "Minutes studied must be a whole number between 1 and 600.";
      }
      if (!Number.isInteger(confidence) || confidence < 1 || confidence > 5) {
        return "Confidence rating must be between 1 and 5.";
      }
      return "";
    }

    function getLowestConfidenceSubject(allEntries) {
      let lowestSubj = "Maths";
      let minAvg = Infinity;

      SUBJECTS.forEach(subj => {
        const logs = allEntries.filter(e => e.subject === subj);
        if (!logs.length) return;
        const avg = logs.reduce((acc, item) => acc + Number(item.confidence), 0) / logs.length;
        if (avg < minAvg) {
          minAvg = avg;
          lowestSubj = subj;
        }
      });

      const hasLogs = minAvg !== Infinity;
      return { subject: lowestSubj, avgConfidence: hasLogs ? minAvg : 0, hasLogs };
    }

    /* Ebbinghaus forgetting curve: R = e^(-t/S), S grows with confidence and study time */
    function getRetention(allEntries, subj) {
      const logs = allEntries.filter(e => e.subject === subj && isValidCalendarDate(e.date));
      if (!logs.length) return 0;
      const last = logs.map(e => e.date).sort().pop();
      const t = Math.max(0, daysBetween(last, daysFromToday(0)));
      const avgConf = logs.reduce((a, e) => a + Number(e.confidence || 0), 0) / logs.length;
      const mins = logs.reduce((a, e) => a + Number(e.minutes || 0), 0);
      const S = 1 + 1.5 * avgConf + mins / 120;
      return Math.round(100 * Math.exp(-t / S));
    }

    const REVIEW_DAYS = [1, 3, 7, 14, 30];
    function scheduleReview(id, correct) {
      const cards = getCards();
      const c = cards.find(x => x.id === id);
      if (!c) return "";
      c.box = correct ? Math.min(REVIEW_DAYS.length, (c.box || 0) + 1) : 0;
      c.due = correct ? daysFromToday(REVIEW_DAYS[c.box - 1]) : daysFromToday(0);
      setCards(cards);
      return c.due;
    }

    function getStudyDirective(allEntries, slots) {
      const todayIso = daysFromToday(0);
      const upcoming = sortChronologically(slots).filter(s => s.date && s.date >= todayIso);

      if (upcoming.length > 0) {
        const next = upcoming[0];
        if (isOffSubject(next)) {
          const afterOff = upcoming.slice(1).find(s => !isOffSubject(s));
          if (afterOff) {
            return {
              mode: "Exam Mode",
              subject: normalizeLoggerSubject(afterOff.subject),
              reason: `${next.day} (${formatDateMonthYear(next.date)}) is Off. Next exam is ${afterOff.subject} on ${afterOff.day} (${formatDateMonthYear(afterOff.date)}).`,
              isExam: true
            };
          }
        } else {
          return {
            mode: "Exam Mode",
            subject: normalizeLoggerSubject(next.subject),
            reason: `Next exam is ${next.subject} on ${next.day} (${formatDateMonthYear(next.date)}).`,
            isExam: true
          };
        }
      }

      let worst = SUBJECTS[0];
      let worstR = 101;
      SUBJECTS.forEach(sub => {
        const r = getRetention(allEntries, sub);
        if (r < worstR) { worstR = r; worst = sub; }
      });
      return {
        mode: "Revise Weakest",
        subject: worst,
        reason: `${slots.length ? "No upcoming exams." : "No exams scheduled."} Estimated memory retention of ${worst} is ${worstR}%, the lowest of all subjects.`,
        isExam: false
      };
    }

    function updateStudyPopup(allEntries, slots) {
      const todayIso = daysFromToday(0);
      const directive = getStudyDirective(allEntries, slots);
      currentRequiredSubject = directive.subject;

      const loggedToday = allEntries.some(
        e => e.date === todayIso && normalizeLoggerSubject(e.subject) === directive.subject
      );

      document.title = loggedToday ? "✅ StudySprint: done for today" : `⏰ Study ${directive.subject} now! StudySprint`;
      const popup = document.getElementById("stickyDirectivePopup");
      if (loggedToday) {
        popup.classList.add("hidden");
        return { directive, loggedToday: true };
      }

      popup.classList.remove("hidden", "exam-urgent");
      if (directive.isExam) popup.classList.add("exam-urgent");

      document.getElementById("directiveModePill").textContent = directive.mode;
      document.getElementById("directivePopupText").textContent =
        `Study ${directive.subject} today. ${directive.reason}`;
      document.getElementById("directiveGoLogBtn").textContent = `▶ Start ${directive.subject} sprint`;
      return { directive, loggedToday: false };
    }

    function drawGamification(allEntries) {
      const todayIso = daysFromToday(0);
      const uniqueDates = new Set(allEntries.map(e => e.date));
      const ignitedToday = uniqueDates.has(todayIso);

      let streak = 0;
      for (let offset = 0; offset >= -365; offset--) {
        const dayIso = daysFromToday(offset);
        if (uniqueDates.has(dayIso)) {
          streak++;
        } else if (offset === 0) {
          continue;
        } else {
          break;
        }
      }

      const nextGoal = MILESTONES.find(m => streak < m) || MILESTONES[MILESTONES.length - 1];
      const pctToMilestone = Math.min(100, Math.round((streak / nextGoal) * 100));

      const heroFlame = document.getElementById("heroFlame");
      heroFlame.classList.toggle("ignited", ignitedToday && streak > 0);

      document.getElementById("heroStreakTitle").textContent = `${streak}-Day Study Streak`;

      if (ignitedToday && streak > 0) {
        document.getElementById("flameStatusTag").textContent = "Flame Ignited!";
        document.getElementById("heroStreakSub").textContent =
          nextGoal - streak > 0
            ? `${nextGoal - streak} more day(s) to reach your ${nextGoal}-day streak milestone!`
            : "30-Day Legend milestone unlocked!";
      } else {
        document.getElementById("flameStatusTag").textContent = "Log today to ignite!";
        document.getElementById("heroStreakSub").textContent =
          streak > 0
            ? "Log a study session today to keep your streak alive!"
            : "Log a study session today to ignite your flame!";
      }

      document.getElementById("streakBarFill").style.width = `${pctToMilestone}%`;
      document.querySelectorAll("#milestoneChips .m-chip").forEach(chip => {
        const targetDays = Number(chip.dataset.days);
        chip.classList.toggle("reached", streak >= targetDays);
      });

      const totalMinsAllTime = allEntries.reduce((sum, e) => sum + Number(e.minutes || 0), 0);
      const proofMap = getProofMap();
      const totalPassedCards = Object.values(proofMap).reduce((sum, v) => sum + Number(v || 0), 0);
      const totalXp = totalMinsAllTime * 2 + totalPassedCards * 25;

      let rank = "Beginner";
      if (totalXp >= 1500) rank = "Exam Legend";
      else if (totalXp >= 750) rank = "Scholar";
      else if (totalXp >= 300) rank = "Consistent";

      document.getElementById("rankLabel").textContent = rank;
      document.getElementById("xpTotalText").textContent = `${totalXp} XP`;
      document.getElementById("quizScoreBadge").textContent = `Verified Correct: ${totalPassedCards}`;

      const todayMins = allEntries
        .filter(e => e.date === todayIso)
        .reduce((sum, e) => sum + Number(e.minutes || 0), 0);
      const studiedScienceRecently = allEntries.some(
        e => e.subject === "Science" && daysBetween(e.date, todayIso) < 3
      );

      const quests = [
        { done: todayMins >= 30, label: `Log 30+ mins today (${todayMins}/30m)` },
        { done: totalPassedCards >= 1, label: "Pass at least 1 flashcard self-test" },
        { done: studiedScienceRecently, label: "Keep Science revised (< 3 day gap)" }
      ];

      document.getElementById("dailyQuestsBox").innerHTML = quests
        .map(q => `
          <div class="quest-item ${q.done ? "done" : ""}">
            <span class="quest-check">${q.done ? "✓" : "•"}</span>
            <span>${escapeText(q.label)}</span>
          </div>
        `)
        .join("");
    }

    function isExamPeriod(slots) {
      const today = daysFromToday(0);
      const upcoming = slots.filter(s => s.date && s.date >= today).map(s => s.date).sort();
      return upcoming.length > 0 && daysBetween(today, upcoming[0]) <= 7;
    }

    function getStreakDays(allEntries) {
      const dates = new Set(allEntries.map(e => e.date));
      let streak = 0;
      for (let o = 0; o >= -365; o--) {
        if (dates.has(daysFromToday(o))) streak++;
        else if (o === 0) continue;
        else break;
      }
      return streak;
    }

    function drawAlertsAndCoach(directiveState, weekHours, goalHours, weakestSubject, allEntries) {
      const box = document.getElementById("alertsBox");
      const coachBox = document.getElementById("coachBox");
      const { directive, loggedToday } = directiveState;
      const cards = [];

      if (!loggedToday) {
        cards.push({
          kind: "warn",
          text: `Today's Target: Study ${directive.subject}. ${directive.reason}`,
          actionSubject: directive.subject,
          actionLabel: `Log ${directive.subject}`
        });
      } else {
        cards.push({
          kind: "good",
          text: `Done for today! You logged ${directive.subject}, so the reminder is cleared.`
        });
      }

      const examPeriod = isExamPeriod(getSchedule());
      const shortfall = +(goalHours - weekHours).toFixed(1);
      if (examPeriod) {
        cards.push({ kind: "info", text: "📚 Exam period: your weekly study-hours target is paused. Focus on your next exam." });
      } else if (shortfall > 0) {
        cards.push({
          kind: "info",
          text: `You're ${shortfall} hours short of this week's target (${goalHours}h goal over the last 7 days).`,
          actionSubject: weakestSubject || "Maths",
          actionLabel: `Log ${weakestSubject || "Maths"}`
        });
      } else {
        cards.push({
          kind: "good",
          text: `Weekly target reached! You've studied ${weekHours.toFixed(1)}h against your ${goalHours}h goal.`
        });
      }

      const nowIso = daysFromToday(0);
      const doneToday = allEntries.some(e => e.date === nowIso);
      const streakNow = getStreakDays(allEntries);
      const todayMins = allEntries.filter(e => e.date === nowIso).reduce((a, e) => a + Number(e.minutes || 0), 0);
      const perDay = goalHours / 7;
      const needMins = Math.max(0, Math.ceil(perDay * 60 - todayMins));

      if (!examPeriod && needMins > 0) {
        cards.push({
          kind: "info",
          text: `Today's pace: ${needMins} more minutes keeps you on track for your ${goalHours}h goal (${perDay.toFixed(1)}h/day).`,
          actionSubject: directive.subject,
          actionLabel: `Log ${directive.subject}`,
          sprintMins: Math.min(needMins, 45)
        });
      }
      if (!doneToday && streakNow > 0) {
        cards.unshift({
          kind: "urgent",
          text: `🔥 Your ${streakNow}-day streak ends at midnight! Just 15 minutes keeps it alive.`,
          actionSubject: directive.subject,
          actionLabel: `Log ${directive.subject}`,
          sprintMins: 15
        });
      }

      const todayIso = daysFromToday(0);
      const stale = SUBJECTS.map(sub => {
        const dates = allEntries.filter(e => e.subject === sub && isValidCalendarDate(e.date)).map(e => e.date).sort();
        return { sub, days: dates.length ? daysBetween(dates[dates.length - 1], todayIso) : 9999 };
      }).filter(x => x.days >= 3).sort((a, b) => b.days - a.days).slice(0, 3);

      stale.forEach(x => cards.push({
        kind: "warn",
        text: x.days === 9999
          ? `You haven't logged any ${x.sub} sessions yet. Time to start!`
          : `You haven't studied ${x.sub} for ${x.days} days. Time to revise it!`,
        actionSubject: x.sub,
        actionLabel: `Log ${x.sub}`
      }));
      if (!stale.length) {
        cards.push({ kind: "good", text: "Great balance! Every subject was studied in the last 3 days." });
      }

      box.innerHTML = cards
        .map(m => `
          <div class="alert alert-${m.kind}">
            <span>${escapeText(m.text)}</span>
            ${m.actionSubject
              ? `<span class="row-actions">
                   <button type="button" class="btn btn-primary" onclick="startSprint('${escapeText(m.actionSubject)}', ${Number(m.sprintMins || 15)})">▶ Start ${Number(m.sprintMins || 15)}-min sprint</button>
                   <button type="button" class="btn btn-secondary" onclick="quickReviseSubject('${escapeText(m.actionSubject)}')">${escapeText(m.actionLabel)}</button>
                 </span>`
              : ""}
          </div>
        `)
        .join("");

      coachBox.innerHTML = loggedToday
        ? `<strong>Study Coach:</strong> ${escapeText(directive.subject)} is logged for today! Keep your streak going or review <strong>${escapeText(weakestSubject || "Maths")}</strong>.`
        : `<strong>Study Coach:</strong> ${escapeText(directive.reason)} Log a <strong>${escapeText(directive.subject)}</strong> session today to clear the reminder.`;
    }

    function drawSubjectReadiness(allEntries) {
      const proofMap = getProofMap();
      const grid = document.getElementById("readinessGrid");

      grid.innerHTML = SUBJECTS.map(subj => {
        const subjLogs = allEntries.filter(e => e.subject === subj);
        const totalMins = subjLogs.reduce((sum, e) => sum + Number(e.minutes || 0), 0);
        const avgConf = subjLogs.length
          ? subjLogs.reduce((sum, e) => sum + Number(e.confidence || 0), 0) / subjLogs.length
          : 0;

        const timeScore = Math.min(40, Math.round((totalMins / 180) * 40));
        const confScore = subjLogs.length ? Math.round((avgConf / 5) * 20) : 0;
        const studyPct = Math.min(60, timeScore + confScore);

        const passes = Number(proofMap[subj] || 0);
        const proofPct = Math.min(40, passes * 10);

        const totalPct = Math.min(100, studyPct + proofPct);

        return `
          <div class="ready-card">
            <div class="ready-top">
              <strong>${escapeText(subj)}</strong>
              <span class="ready-pct">${totalPct}%</span>
            </div>
            <div class="meter-track">
              <div class="meter-fill" style="width:${totalPct}%"></div>
            </div>
            <div class="ready-sub">Study: ${studyPct}%/60% &bull; Proof: ${proofPct}%/40%</div>
            <div class="ready-sub">Memory retention: ${getRetention(allEntries, subj)}%</div>
          </div>
        `;
      }).join("");
    }

    function drawLineChart(allEntries, forceAnimate) {
      const canvas = document.getElementById("hoursChart");
      const statusEl = document.getElementById("lineAnimStatus");
      if (typeof Chart === "undefined") {
        statusEl.textContent = "Chart unavailable offline";
        return;
      }

      const dayLabels = [];
      const dailyHours = [];

      for (let offset = -6; offset <= 0; offset++) {
        const iso = daysFromToday(offset);
        const wd = weekdayFromIso(iso).slice(0, 3);
        dayLabels.push(`${wd} ${formatDateMonthYear(iso).slice(0, 5)}`);

        const mins = allEntries
          .filter(e => e.date === iso)
          .reduce((acc, cur) => acc + Number(cur.minutes || 0), 0);
        dailyHours.push(+(mins / 60).toFixed(2));
      }

      const shouldAnimateOnceToday = !!forceAnimate;
      statusEl.textContent = "Animates when scrolled into view";

      const token = ++lineAnimToken;
      const reveal = { p: shouldAnimateOnceToday ? 0 : 1 };
      const revealPlugin = {
        id: "reveal",
        beforeDatasetsDraw(chart) {
          if (reveal.p >= 1) return;
          const a = chart.chartArea;
          chart.ctx.save();
          chart.ctx.beginPath();
          chart.ctx.rect(a.left - 12, 0, (a.right - a.left + 24) * reveal.p, chart.height);
          chart.ctx.clip();
        },
        afterDatasetsDraw(chart) {
          if (reveal.p < 1) chart.ctx.restore();
        },
        afterInit(chart) {
          if (reveal.p >= 1) return;
          const startT = performance.now();
          const duration = 1800;
          const tick = now => {
            if (token !== lineAnimToken || !chart.ctx) return;
            const t = Math.min(1, (now - startT) / duration);
            reveal.p = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
            chart.draw();
            if (t < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      };

      if (chartRef) chartRef.destroy();

      chartRef = new Chart(canvas.getContext("2d"), {
        type: "line",
        plugins: [revealPlugin],
        data: {
          labels: dayLabels,
          datasets: [{
            label: "Daily Study Hours (Last 7 Days)",
            data: dailyHours,
            borderColor: "#3b82f6",
            backgroundColor: "rgba(59, 130, 246, 0.16)",
            pointBackgroundColor: "#10b981",
            pointBorderColor: "#f8fafc",
            pointRadius: 5,
            pointHoverRadius: 7,
            borderWidth: 3,
            tension: 0.3,
            fill: true
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          animation: false,
          plugins: {
            legend: { labels: { color: "#cbd5e1" } }
          },
          scales: {
            x: { ticks: { color: "#94a3b8" }, grid: { color: "#1e293b" } },
            y: { beginAtZero: true, title: { display: true, text: "Hours", color: "#94a3b8" }, ticks: { color: "#94a3b8" }, grid: { color: "#1e293b" } }
          }
        }
      });
    }

    function drawSubjectChart(allEntries) {
      const canvas = document.getElementById("subjectChart");
      if (!canvas || typeof Chart === "undefined") return;
      const range = document.getElementById("subjectChartRange").value;
      const pool = range === "all" ? allEntries : allEntries.filter(e => isInLast7Days(e.date));
      const hours = SUBJECTS.map(sub =>
        +(pool.filter(e => e.subject === sub).reduce((a, e) => a + Number(e.minutes || 0), 0) / 60).toFixed(2));
      if (subjectChartRef) subjectChartRef.destroy();
      subjectChartRef = new Chart(canvas.getContext("2d"), {
        type: "bar",
        data: {
          labels: SUBJECTS,
          datasets: [{ label: "Hours", data: hours, backgroundColor: ["#3b82f6", "#10b981", "#f59e0b", "#8b5cf6", "#ef4444"], borderRadius: 6 }]
        },
        options: {
          responsive: true, maintainAspectRatio: false, animation: false,
          plugins: { legend: { display: false } },
          scales: {
            x: { ticks: { color: "#94a3b8" }, grid: { display: false } },
            y: { beginAtZero: true, title: { display: true, text: "Hours", color: "#94a3b8" }, ticks: { color: "#94a3b8" }, grid: { color: "#1e293b" } }
          }
        }
      });
    }

    function drawDashboard(allEntries, directiveState) {
      drawGamification(allEntries);
      drawSubjectReadiness(allEntries);

      const goalHours = parseFloat(storeGet(GOAL_KEY)) || 10;
      const goalInput = document.getElementById("goalHoursInput");
      if (document.activeElement !== goalInput) goalInput.value = goalHours;

      const weekEntries = allEntries.filter(e => isInLast7Days(e.date));
      const totalMins = weekEntries.reduce((sum, e) => sum + Number(e.minutes || 0), 0);
      const totalHrs = totalMins / 60;

      document.getElementById("statHours").textContent = `${totalHrs.toFixed(1)}h`;
      document.getElementById("statCount").textContent = String(weekEntries.length);

      const low = getLowestConfidenceSubject(allEntries);
      document.getElementById("statWeakest").textContent = low.hasLogs
        ? `${low.subject} (${low.avgConfidence.toFixed(1)}/5)`
        : "No data yet";

      const pct = Math.min(100, Math.round((totalHrs / goalHours) * 100));
      document.getElementById("goalPercentLabel").textContent = `${pct}% (${totalHrs.toFixed(1)}h / ${goalHours}h)` + (isExamPeriod(getSchedule()) ? " · paused for exams" : "");
      document.getElementById("goalBarFill").style.width = `${pct}%`;

      drawSubjectChart(allEntries);
      drawLineChart(allEntries);
      drawAlertsAndCoach(directiveState, totalHrs, goalHours, low.subject, allEntries);
    }

    function normalizeAnswer(str) {
      return String(str)
        .toLowerCase()
        .replace(/[\u2018\u2019]/g, "'")
        .replace(/[^\p{L}\p{N}\s.=+\-\/^√±()]/gu, " ")
        .replace(/\s+/g, " ")
        .trim();
    }

    function squash(str) {
      return normalizeAnswer(str).replace(/[\s.()]/g, "");
    }

    function editSimilarity(a, b) {
      if (a === b) return 1;
      if (!a.length || !b.length) return 0;
      const prev = Array.from({ length: b.length + 1 }, (_, j) => j);
      for (let i = 1; i <= a.length; i++) {
        let diag = prev[0];
        prev[0] = i;
        for (let j = 1; j <= b.length; j++) {
          const tmp = prev[j];
          prev[j] = Math.min(
            prev[j] + 1,
            prev[j - 1] + 1,
            diag + (a[i - 1] === b[j - 1] ? 0 : 1)
          );
          diag = tmp;
        }
      }
      return 1 - prev[b.length] / Math.max(a.length, b.length);
    }

    function checkGuess(guess, answer) {
      const g = squash(guess);
      if (!g) return "empty";

      const variants = [answer, String(answer).replace(/\([^)]*\)/g, "")]
        .map(squash)
        .filter(Boolean);

      for (const v of variants) {
        if (g === v) return "match";
        if (v.length >= 5 && g.includes(v)) return "match";
        const sim = editSimilarity(g, v);
        if (v.length >= 5 && sim >= 0.85) return "match";
        if (v.length >= 5 && sim >= 0.65) return "close";
      }
      return "miss";
    }

    function getFilteredDeck() {
      const filterSubj = document.getElementById("quizFilterSubject").value;
      const cards = getCards();
      return filterSubj === "ALL" ? cards : cards.filter(c => c.subject === filterSubj);
    }

    function drawFlashcardDeck() {
      const deck = getFilteredDeck();
      const counter = document.getElementById("deckCounter");
      const subjTag = document.getElementById("cardSubjectTag");
      const qText = document.getElementById("cardQuestionText");
      const ansReveal = document.getElementById("cardAnswerReveal");
      const ansText = document.getElementById("cardAnswerText");
      const guessInput = document.getElementById("userQuizGuess");
      const feedback = document.getElementById("quizFeedbackBanner");

      cardResolved = false;
      ansReveal.classList.add("hidden");
      feedback.classList.add("hidden");
      document.getElementById("markRightBtn").classList.add("hidden");
      document.getElementById("markWrongBtn").classList.add("hidden");
      guessInput.value = "";

      if (deck.length === 0) {
        counter.textContent = "0 cards";
        subjTag.textContent = "Empty";
        qText.textContent = "No flashcards in this deck yet. Create one on the left!";
        ansText.textContent = "";
        return;
      }

      if (currentCardIndex >= deck.length) currentCardIndex = 0;
      const card = deck[currentCardIndex];

      const dueCount = deck.filter(c => (c.due || daysFromToday(0)) <= daysFromToday(0)).length;
      counter.textContent = `Card ${currentCardIndex + 1} of ${deck.length} · ${dueCount} due`;
      subjTag.textContent = card.subject;
      qText.textContent = card.question;
      ansText.textContent = card.answer;
    }

    function drawSchedule() {
      const allSlots = sortChronologically(getSchedule());
      const dropdown = document.getElementById("examScheduleDropdown");
      const selectedDate = dropdown.value;

      const uniqueDates = [...new Set(allSlots.map(s => s.date).filter(Boolean))].sort();
      dropdown.innerHTML = `<option value="">All exam dates (${uniqueDates.length})</option>` +
        uniqueDates.map(dt => `<option value="${escapeText(dt)}">${escapeText(formatDateMonthYear(dt))} (${escapeText(weekdayFromIso(dt))})</option>`).join("");
      if (uniqueDates.includes(selectedDate)) {
        dropdown.value = selectedDate;
      }

      const activeFilterDate = dropdown.value;
      const rows = activeFilterDate ? allSlots.filter(s => s.date === activeFilterDate) : allSlots;
      const tbody = document.getElementById("scheduleTableBody");

      if (rows.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" class="feed-meta">No timetable rows yet. Add a date, subject and preparation above.</td></tr>`;
        return;
      }

      tbody.innerHTML = rows.map(slot => {
        const isOff = isOffSubject(slot);
        const badgeHtml = isOff
          ? `<span class="off-badge">Off</span>`
          : `<span class="subj-badge">${escapeText(slot.subject)}</span>`;
        return `
          <tr>
            <td><strong>${escapeText(formatDateMonthYear(slot.date))}</strong></td>
            <td>${escapeText(slot.day)}</td>
            <td>${badgeHtml}</td>
            <td>${escapeText(slot.topic)}</td>
            <td>
              <div class="row-actions">
                ${!isOff ? `<button type="button" class="btn btn-timer" onclick="focusScheduledSlot('${escapeText(slot.id)}')">Focus</button>` : ""}
                <button type="button" class="btn btn-del" onclick="deleteScheduledSlot('${escapeText(slot.id)}')">Del</button>
              </div>
            </td>
          </tr>
        `;
      }).join("");
    }

    window.focusScheduledSlot = function(id) {
      const slot = getSchedule().find(s => s.id === id);
      if (!slot) return;
      selectSubjectPill(slot.subject);
      document.getElementById("entryTopic").value = slot.topic;
      document.getElementById("entryMinutes").value = 45;
      document.getElementById("entryDate").value = daysFromToday(0);
      syncDurationChips(45);
      document.getElementById("logSection").scrollIntoView({ behavior: "smooth" });
      showToast(`Loaded "${slot.topic}" into logger`);
    };

    window.deleteScheduledSlot = function(id) {
      setSchedule(getSchedule().filter(s => s.id !== id));
      renderAll();
      showToast("Timetable row deleted");
    };

    function drawHistory(allEntries) {
      const badge = document.getElementById("historyCountBadge");
      if (badge) {
        badge.textContent = `${allEntries.length} Session${allEntries.length === 1 ? "" : "s"}`;
      }

      const term = document.getElementById("searchBox").value.trim().toLowerCase();
      const subjFilter = document.getElementById("filterSubject").value;
      const fromDate = document.getElementById("filterFromDate").value;
      const toDate = document.getElementById("filterToDate").value;
      const filterErr = document.getElementById("filterError");

      const rangeInvalid = fromDate && toDate && fromDate > toDate;
      filterErr.textContent = rangeInvalid ? "From Date cannot be after To Date." : "";

      const visible = [...allEntries]
        .sort((a, b) => b.date.localeCompare(a.date) || String(b.id).localeCompare(String(a.id)))
        .filter(item => {
          const subjectOk = subjFilter === "ALL" || item.subject === subjFilter;
          const textOk = item.topic.toLowerCase().includes(term) || item.subject.toLowerCase().includes(term);
          const fromOk = !fromDate || item.date >= fromDate;
          const toOk = !toDate || item.date <= toDate;
          return subjectOk && textOk && fromOk && toOk;
        });

      const container = document.getElementById("historyContainer");
      if (rangeInvalid) {
        container.innerHTML = `<p class="feed-meta">Fix the date range to see sessions.</p>`;
        return;
      }
      if (visible.length === 0) {
        container.innerHTML = `<p class="feed-meta">No matching study sessions found.</p>`;
        return;
      }

      container.innerHTML = visible.map(item => `
        <div class="feed-item">
          <div>
            <div class="feed-top">
              <span class="subj-badge">${escapeText(item.subject)}</span>
              <strong>${escapeText(item.topic)}</strong>
            </div>
            <div class="feed-meta">
              ${escapeText(formatDateMonthYear(item.date))} &bull; ${Number(item.minutes)} mins &bull; Confidence ${Number(item.confidence)}/5 &bull; +${Number(item.minutes) * 2} XP
            </div>
          </div>
          <div class="item-actions">
            <button type="button" class="btn btn-edit" onclick="beginEdit('${escapeText(item.id)}')">Edit</button>
            <button type="button" class="btn btn-del" onclick="removeEntry('${escapeText(item.id)}')">Delete</button>
          </div>
        </div>
      `).join("");
    }

    window.beginEdit = function(id) {
      const target = getEntries().find(e => e.id === id);
      if (!target) return;
      document.getElementById("editingId").value = target.id;
      document.getElementById("entryDate").value = target.date;
      document.getElementById("entryTopic").value = target.topic;
      document.getElementById("entryMinutes").value = target.minutes;
      selectSubjectPill(target.subject);
      selectConfidencePill(target.confidence);
      syncDurationChips(target.minutes);

      document.getElementById("formHeading").textContent = "Edit Study Session";
      document.getElementById("saveEntryBtn").textContent = "Update Session";
      document.getElementById("cancelEditBtn").classList.remove("hidden");
      document.getElementById("formError").textContent = "";
      document.getElementById("logSection").scrollIntoView({ behavior: "smooth" });
    };

    window.removeEntry = function(id) {
      setEntries(getEntries().filter(e => e.id !== id));
      if (document.getElementById("editingId").value === id) clearFormState();
      renderAll();
      showToast("Session deleted");
    };

    function clearFormState() {
      document.getElementById("editingId").value = "";
      document.getElementById("entryTopic").value = "";
      document.getElementById("entryDate").value = daysFromToday(0);
      document.getElementById("entryMinutes").value = 45;
      selectSubjectPill(currentRequiredSubject || "Maths");
      selectConfidencePill(3);
      syncDurationChips(45);

      document.getElementById("formHeading").textContent = "Session Add-on (+2 XP / min)";
      document.getElementById("saveEntryBtn").textContent = "+ Add Session";
      document.getElementById("cancelEditBtn").classList.add("hidden");
      document.getElementById("formError").textContent = "";
    }

    function drawCountdown() {
      let saved = storeGet(EXAM_KEY);
      if (!saved) {
        saved = daysFromToday(14);
        storeSet(EXAM_KEY, saved);
      }
      const input = document.getElementById("examDateInput");
      const dmyText = document.getElementById("examDateDmyText");
      const badge = document.getElementById("examCountdownText");
      if (!isValidCalendarDate(saved)) {
        input.value = "";
        dmyText.textContent = "";
        badge.textContent = "Set date";
        return;
      }
      input.value = saved;
      dmyText.textContent = formatDateMonthYear(saved);
      const diff = daysBetween(daysFromToday(0), saved);
      if (diff > 0) badge.textContent = `${diff}d left`;
      else if (diff === 0) badge.textContent = "Today!";
      else badge.textContent = "Passed";
    }

    function renderAll() {
      const entries = getEntries();
      const schedule = getSchedule();
      const directiveState = updateStudyPopup(entries, schedule);
      drawDashboard(entries, directiveState);
      drawHistory(entries);
      drawSchedule();
    }

    /* ---------- Built-in offline study plan popup ---------- */
    function buildLocalPlanText() {
      const entries = getEntries();
      const today = daysFromToday(0);
      const weeklyGoalHours = parseFloat(storeGet(GOAL_KEY)) || 10;
      const last7DayHours = +(entries.filter(e => isInLast7Days(e.date)).reduce((a, e) => a + Number(e.minutes || 0), 0) / 60).toFixed(1);
      const subjects = SUBJECTS.map(sub => ({
        subject: sub,
        retentionPercent: getRetention(entries, sub)
      }));
      const worst = [...subjects].sort((a, b) => a.retentionPercent - b.retentionPercent)[0];
      const short = +(weeklyGoalHours - last7DayHours).toFixed(1);
      const exam = getSchedule().filter(x => x.date >= today).find(x => !isOffSubject(x));

      return (
        (exam ? `Next exam: ${exam.subject} on ${formatDateMonthYear(exam.date)}, so prioritise it. ` : "") +
        `${worst.subject} has the lowest estimated retention (${worst.retentionPercent}%), so revise it next. ` +
        (short > 0
          ? `You are ${short}h short of your ${weeklyGoalHours}h weekly goal (${last7DayHours}h logged in the last 7 days).`
          : `You've reached your ${weeklyGoalHours}h weekly goal (${last7DayHours}h logged in the last 7 days). Keep it up!`)
      );
    }

    window.openPlan = function() {
      document.getElementById("planPopup").classList.remove("hidden");
      document.getElementById("planPopupText").textContent = buildLocalPlanText();
    };
    window.closePlan = function() {
      document.getElementById("planPopup").classList.add("hidden");
    };
    document.addEventListener("keydown", e => { if (e.key === "Escape") window.closePlan(); });

    function flipAndCheck() {
      const deck = getFilteredDeck();
      if (deck.length === 0 || cardResolved) return;
      const card = deck[currentCardIndex];
      const guess = document.getElementById("userQuizGuess").value;
      const result = checkGuess(guess, card.answer);
      const fb = document.getElementById("quizFeedbackBanner");

      document.getElementById("cardAnswerReveal").classList.remove("hidden");
      document.getElementById("markRightBtn").classList.remove("hidden");
      document.getElementById("markWrongBtn").classList.remove("hidden");

      fb.classList.remove("hidden");
      if (result === "match") {
        fb.className = "quiz-feedback right";
        fb.textContent = "Your answer matches! Click “Nailed It!” to claim the XP.";
      } else if (result === "close") {
        fb.className = "quiz-feedback wrong";
        fb.textContent = "Very close! Compare with the saved answer and decide how you did.";
      } else if (result === "miss") {
        fb.className = "quiz-feedback wrong";
        fb.textContent = "Not a match. Compare with the saved answer, then mark it honestly.";
      } else {
        fb.classList.add("hidden");
      }
    }

    document.addEventListener("DOMContentLoaded", () => {
      document.getElementById("entryDate").value = daysFromToday(0);
      const defaultSchedDate = nextWeekdayIso("Monday");
      document.getElementById("schedDate").value = defaultSchedDate;
      document.getElementById("schedDay").value = weekdayFromIso(defaultSchedDate);

      drawCountdown();
      drawFlashcardDeck();
      renderAll();
      selectSubjectPill(currentRequiredSubject);

      document.getElementById("directiveGoLogBtn").addEventListener("click", () => {
        startSprint(currentRequiredSubject, 15);
      });

      document.getElementById("schedDate").addEventListener("change", evt => {
        if (isValidCalendarDate(evt.target.value)) {
          document.getElementById("schedDay").value = weekdayFromIso(evt.target.value);
        }
      });

      document.getElementById("schedSubject").addEventListener("change", evt => {
        const prepEl = document.getElementById("schedPrep");
        const current = prepEl.value.trim();
        if (evt.target.value === "Off" && !current) {
          prepEl.value = OFF_NOTE;
        } else if (evt.target.value !== "Off" && current === OFF_NOTE) {
          prepEl.value = "";
        }
      });

      document.getElementById("examScheduleDropdown").addEventListener("change", drawSchedule);

      document.querySelectorAll("#subjectPills .choice-pill").forEach(btn => {
        btn.addEventListener("click", () => selectSubjectPill(btn.dataset.subject));
      });
      document.querySelectorAll("#durationChips .time-chip").forEach(btn => {
        btn.addEventListener("click", () => {
          const mins = Number(btn.dataset.mins);
          document.getElementById("entryMinutes").value = mins;
          syncDurationChips(mins);
        });
      });
      document.getElementById("entryMinutes").addEventListener("input", evt => {
        syncDurationChips(Number(evt.target.value));
      });
      document.querySelectorAll("#confidencePills .conf-btn").forEach(btn => {
        btn.addEventListener("click", () => selectConfidencePill(btn.dataset.conf));
      });

      const timerToggleBtn = document.getElementById("timerToggleBtn");
      const timerDisplay = document.getElementById("timerDisplay");
      timerToggleBtn.addEventListener("click", () => {
        if (timerInterval) {
          clearInterval(timerInterval);
          timerInterval = null;
          timerToggleBtn.textContent = "Resume";
        } else {
          timerToggleBtn.textContent = "Pause";
          timerInterval = setInterval(() => {
            elapsedSeconds += 1;
            const mins = String(Math.floor(elapsedSeconds / 60)).padStart(2, "0");
            const secs = String(elapsedSeconds % 60).padStart(2, "0");
            timerDisplay.textContent = `${mins}:${secs}`;
          }, 1000);
        }
      });
      document.getElementById("timerUseBtn").addEventListener("click", () => {
        const mins = Math.max(1, Math.min(600, Math.round(elapsedSeconds / 60) || 1));
        document.getElementById("entryMinutes").value = mins;
        syncDurationChips(mins);
        clearInterval(timerInterval);
        timerInterval = null;
        elapsedSeconds = 0;
        timerDisplay.textContent = "00:00";
        timerToggleBtn.textContent = "Start";
        showToast(`Applied ${mins} min from timer`);
      });

      document.getElementById("flashcardForm").addEventListener("submit", evt => {
        evt.preventDefault();
        const subject = document.getElementById("fcSubject").value;
        const question = document.getElementById("fcQuestion").value.trim();
        const answer = document.getElementById("fcAnswer").value.trim();
        const errEl = document.getElementById("fcError");

        if (!SUBJECTS.includes(subject) || question.length < 3 || answer.length < 1) {
          errEl.textContent = "Enter both a question (3+ chars) and a correct answer.";
          return;
        }
        errEl.textContent = "";
        const cards = getCards();
        cards.push({ id: "fc_" + Date.now(), subject, question, answer });
        setCards(cards);
        document.getElementById("fcQuestion").value = "";
        document.getElementById("fcAnswer").value = "";
        document.getElementById("quizFilterSubject").value = subject;
        currentCardIndex = getFilteredDeck().length - 1;
        drawFlashcardDeck();
        showToast(`Saved ${subject} flashcard`);
      });

      document.getElementById("quizFilterSubject").addEventListener("change", () => {
        currentCardIndex = 0;
        drawFlashcardDeck();
      });

      document.getElementById("flipCardBtn").addEventListener("click", () => {
        flipAndCheck();
      });

      document.getElementById("userQuizGuess").addEventListener("keydown", evt => {
        if (evt.key === "Enter") {
          evt.preventDefault();
          flipAndCheck();
        }
      });

      document.getElementById("markRightBtn").addEventListener("click", () => {
        const deck = getFilteredDeck();
        if (deck.length === 0 || cardResolved) return;
        cardResolved = true;
        const card = deck[currentCardIndex];
        const proofMap = getProofMap();
        proofMap[card.subject] = Number(proofMap[card.subject] || 0) + 1;
        setProofMap(proofMap);
        const nextDue = scheduleReview(card.id, true);

        document.getElementById("markRightBtn").classList.add("hidden");
        document.getElementById("markWrongBtn").classList.add("hidden");

        const fb = document.getElementById("quizFeedbackBanner");
        fb.className = "quiz-feedback right";
        fb.textContent = `Nailed it! +25 XP & +10% Test Proof added to ${card.subject}. Next review: ${formatDateMonthYear(nextDue)}.`;
        fb.classList.remove("hidden");
        playChime();
        renderAll();
        showToast(`+25 XP & +10% ${card.subject} Test Proof!`);
      });

      document.getElementById("markWrongBtn").addEventListener("click", () => {
        const deck = getFilteredDeck();
        if (deck.length === 0 || cardResolved) return;
        cardResolved = true;
        const card = deck[currentCardIndex];
        document.getElementById("markRightBtn").classList.add("hidden");
        document.getElementById("markWrongBtn").classList.add("hidden");
        const fb = document.getElementById("quizFeedbackBanner");
        fb.className = "quiz-feedback wrong";
        scheduleReview(card.id, false);
        fb.textContent = `Keep practicing ${card.subject}. This card stays due today.`;
        fb.classList.remove("hidden");
      });

      document.getElementById("nextCardBtn").addEventListener("click", () => {
        const deck = getFilteredDeck();
        if (deck.length === 0) return;
        const today = daysFromToday(0);
        let nextIdx = -1;
        for (let k = 1; k <= deck.length; k++) {
          const i = (currentCardIndex + k) % deck.length;
          if ((deck[i].due || today) <= today) { nextIdx = i; break; }
        }
        currentCardIndex = nextIdx === -1 ? (currentCardIndex + 1) % deck.length : nextIdx;
        drawFlashcardDeck();
      });

      document.getElementById("deleteCardBtn").addEventListener("click", () => {
        const deck = getFilteredDeck();
        if (deck.length === 0) return;
        const targetId = deck[currentCardIndex].id;
        setCards(getCards().filter(c => c.id !== targetId));
        drawFlashcardDeck();
        showToast("Flashcard deleted");
      });

      document.getElementById("scheduleForm").addEventListener("submit", evt => {
        evt.preventDefault();
        const date = document.getElementById("schedDate").value;
        const subject = document.getElementById("schedSubject").value;
        const topic = document.getElementById("schedPrep").value.trim() || (subject === "Off" ? OFF_NOTE : `${subject} exam prep`);
        const errEl = document.getElementById("scheduleError");

        if (!isValidCalendarDate(date)) {
          errEl.textContent = "Choose a valid exam date (year 2020–2100).";
          return;
        }
        if (!TIMETABLE_SUBJECTS.includes(subject) || topic.length < 2) {
          errEl.textContent = "Enter a subject and preparation note (2+ chars).";
          return;
        }
        const day = weekdayFromIso(date);
        errEl.textContent = "";
        const list = getSchedule();
        list.push({ id: "sch_" + Date.now(), date, day, subject, topic });
        setSchedule(list);
        document.getElementById("schedPrep").value = "";
        renderAll();
        showToast(`Added ${formatDateMonthYear(date)} (${subject})`);
      });

      document.getElementById("entryForm").addEventListener("submit", evt => {
        evt.preventDefault();
        const editId = document.getElementById("editingId").value;
        const date = document.getElementById("entryDate").value;
        const subject = document.getElementById("entrySubject").value;
        const topic = document.getElementById("entryTopic").value.trim() || "General study";
        const minutes = Number(document.getElementById("entryMinutes").value);
        const confidence = Number(document.getElementById("entryConfidence").value);

        const err = checkInputs(date, subject, topic, minutes, confidence);
        if (err) {
          document.getElementById("formError").textContent = err;
          return;
        }

        const list = getEntries();
        if (editId) {
          const idx = list.findIndex(item => item.id === editId);
          if (idx !== -1) list[idx] = { id: editId, date, subject, topic, minutes, confidence };
        } else {
          list.push({ id: "entry_" + Date.now(), date, subject, topic, minutes, confidence });
        }

        setEntries(list);
        playChime();
        clearFormState();
        renderAll();
        showToast(editId ? "Session updated!" : `Saved ${subject}! +${minutes * 2} XP earned 🔥`);
      });

      document.getElementById("cancelEditBtn").addEventListener("click", clearFormState);

      document.getElementById("updateGoalBtn").addEventListener("click", () => {
        const val = parseFloat(document.getElementById("goalHoursInput").value);
        if (Number.isFinite(val) && val >= 1 && val <= 120) {
          storeSet(GOAL_KEY, String(val));
          renderAll();
          showToast(`Weekly goal updated to ${val}h`);
        } else {
          showToast("Enter a weekly goal between 1 and 120 hours");
        }
      });

      document.getElementById("examDateInput").addEventListener("change", evt => {
        if (isValidCalendarDate(evt.target.value)) {
          storeSet(EXAM_KEY, evt.target.value);
          drawCountdown();
          showToast("Exam countdown updated");
        } else {
          showToast("Please enter a valid exam date (2020–2100)");
        }
      });

      ["searchBox", "filterSubject", "filterFromDate", "filterToDate"].forEach(id => {
        const el = document.getElementById(id);
        el.addEventListener("input", () => drawHistory(getEntries()));
        el.addEventListener("change", () => drawHistory(getEntries()));
      });

      document.getElementById("clearFiltersBtn").addEventListener("click", () => {
        document.getElementById("searchBox").value = "";
        document.getElementById("filterSubject").value = "ALL";
        document.getElementById("filterFromDate").value = "";
        document.getElementById("filterToDate").value = "";
        drawHistory(getEntries());
      });

      document.getElementById("subjectChartRange").addEventListener("change", () => drawSubjectChart(getEntries()));
      const lineWrap = document.getElementById("hoursChart").parentElement;
      const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if ("IntersectionObserver" in window && !reduceMotion) {
        new IntersectionObserver(items => {
          items.forEach(it => { if (it.isIntersecting) drawLineChart(getEntries(), true); });
        }, { threshold: 0.5 }).observe(lineWrap);
      }

      document.getElementById("exportBtn").addEventListener("click", () => {
        const data = {
          app: "StudySprint", version: 1, exported: daysFromToday(0),
          entries: getEntries(), schedule: getSchedule(), cards: getCards(), proof: getProofMap(),
          goal: parseFloat(storeGet(GOAL_KEY)) || 10, exam: storeGet(EXAM_KEY)
        };
        const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
        const a = document.createElement("a");
        a.href = url;
        a.download = `studysprint-backup-${daysFromToday(0)}.json`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast("Backup downloaded");
      });

      document.getElementById("importBtn").addEventListener("click", () => document.getElementById("importFile").click());
      document.getElementById("importFile").addEventListener("change", evt => {
        const file = evt.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const d = JSON.parse(reader.result);
            if (!Array.isArray(d.entries) || !Array.isArray(d.schedule) || !Array.isArray(d.cards)) throw new Error("bad");
            const okEntries = d.entries.filter(e => e && e.id && isValidCalendarDate(e.date) && SUBJECTS.includes(e.subject) &&
              typeof e.topic === "string" && Number(e.minutes) >= 1 && Number(e.minutes) <= 600 &&
              Number(e.confidence) >= 1 && Number(e.confidence) <= 5);
            setEntries(okEntries);
            setSchedule(d.schedule.filter(x => x && x.id && isValidCalendarDate(x.date)));
            setCards(d.cards.filter(c => c && c.id && SUBJECTS.includes(c.subject) && c.question && c.answer));
            setProofMap(d.proof && typeof d.proof === "object" ? d.proof : {});
            if (Number.isFinite(d.goal)) storeSet(GOAL_KEY, String(d.goal));
            if (isValidCalendarDate(d.exam)) storeSet(EXAM_KEY, d.exam);
            currentCardIndex = 0;
            drawCountdown();
            drawFlashcardDeck();
            renderAll();
            showToast(`Imported ${okEntries.length} sessions`);
          } catch {
            showToast("Import failed: not a valid StudySprint backup");
          }
          evt.target.value = "";
        };
        reader.readAsText(file);
      });

    });
  </script>
</body>
</html>

