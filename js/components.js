/* ============================================================
   SVG Icon Library â€” All icons as inline SVG strings
   Stroke-based, 16Ã—16 viewBox, currentColor
   ============================================================ */
const IC = {
  // Navigation & UI
  home:     `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  grid:     `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
  layers:   `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
  // Events & Booking
  calendar: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
  pin:      `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  ticket:   `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5v2M15 11v2M15 17v2M5 5h14a2 2 0 0 1 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3a2 2 0 0 0 0-4V7a2 2 0 0 1 2-2z"/></svg>`,
  tag:      `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>`,
  // Users
  user:     `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  users:    `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  // Analytics
  bar:      `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
  trend:    `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>`,
  // Actions
  plus:     `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  edit:     `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
  trash:    `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/></svg>`,
  eye:      `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
  check:    `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  close:    `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  arrow:    `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
  // Status & Info
  bell:     `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
  settings: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
  logout:   `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
  // Money
  dollar:   `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,
  card:     `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>`,
  // Misc
  star:     `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  map:      `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>`,
};

// â”€â”€ Global helpers â”€â”€
function fmt_date(dt) {
  if (!dt) return 'TBA';
  return new Date(dt).toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}
function fmt_date_only(dt) {
  if (!dt) return 'TBA';
  return new Date(dt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}
function fmt_currency(n) {
  return '\u20B9' + Number(n || 0).toLocaleString('en-IN');
}

// â”€â”€ Toast â”€â”€
function showToast(msg, type = 'success') {
  const colors = {
    success: { bg: '#ecfdf5', bd: '#a7f3d0', fg: '#065f46' },
    error:   { bg: '#fef2f2', bd: '#fecaca', fg: '#991b1b' },
    info:    { bg: '#eff6ff', bd: '#bfdbfe', fg: '#1e40af' },
    warning: { bg: '#fffbeb', bd: '#fde68a', fg: '#92400e' }
  };
  const tone = colors[type] || colors.success;
  const t = document.createElement('div');
  t.innerHTML = msg;
  t.style.cssText = `position:fixed;bottom:24px;right:24px;background:${tone.bg};border:1px solid ${tone.bd};color:${tone.fg};padding:12px 16px;border-radius:10px;font-weight:600;font-size:.82rem;z-index:9999;box-shadow:0 8px 24px rgba(17,24,39,.12);animation:slideUp .2s ease;max-width:340px`;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3200);
}

// â”€â”€ Navbar builder (role-aware, no emoji) â”€â”€
function buildNavbar() {
  const user = DB.currentUser();
  const root = window.location.pathname.includes('/pages/') ? '../../' : '';

  const logoPath = `${root}index.html`;
  const evPath   = `${root}pages/events/index.html`;
  const aboutPath = `${root}pages/about/index.html`;
  const contactPath = `${root}pages/about/contact.html`;

  let navLinks = `<a href="${logoPath}">Home</a><a href="${evPath}">Browse Events</a><a href="${aboutPath}">About</a><a href="${contactPath}">Contact</a>`;

  let authArea = '';
  if (!user) {
    authArea = `
      <a href="${root}pages/auth/login.html" class="btn btn-outline btn-sm btn-nav-signin">Sign In</a>
      <a href="${root}pages/auth/register.html" class="btn btn-primary btn-sm btn-nav-cta">Get Started</a>`;
  } else {
    const init  = user.full_name?.charAt(0).toUpperCase() || 'U';
    const dash  = user.role_id == 1 ? `${root}pages/admin/dashboard.html`
                : user.role_id == 3 ? `${root}pages/organizer/dashboard.html`
                :                     `${root}pages/attendee/dashboard.html`;
    const notif = user.role_id == 1 ? `${root}pages/admin/notifications.html`
                : user.role_id == 3 ? `${root}pages/organizer/notifications.html`
                :                     `${root}pages/attendee/notifications.html`;
    navLinks += `<a href="${dash}">Dashboard</a>`;
    authArea = `
      <div class="nav-user">
        <div class="nav-avatar">${init}</div>
        <div class="nav-dropdown">
          <div style="padding:12px 16px 8px;border-bottom:1px solid var(--border)">
            <div style="font-weight:600;font-size:.875rem;color:var(--text)">${user.full_name}</div>
            <div style="font-size:.75rem;color:var(--text-muted)">${user.email}</div>
          </div>
          <a href="${notif}">${IC.bell} Notifications</a>
          <div class="sep"></div>
          <a href="#" onclick="DB.logout();return false;" class="danger">${IC.logout} Sign Out</a>
        </div>
      </div>`;
  }

  return `<nav class="navbar">
    <div class="container nav-inner">
      <a href="${logoPath}" class="brand">
        <div class="brand-mark">${IC.layers}</div>SyncEvent
      </a>
      <div class="nav-links">${navLinks}</div>
      <div class="nav-end">${authArea}</div>
    </div>
  </nav>`;
}

// â”€â”€ Footer builder â”€â”€
function buildFooter() {
  const root = window.location.pathname.includes('/pages/') ? '../../' : '';
  return `<footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="footer-brand"><div class="brand-mark">${IC.layers}</div>SyncEvent</div>
          <p>Your complete platform for discovering, booking, and managing events across Tamil Nadu.</p>
        </div>
        <div>
          <h5>Platform</h5>
          <div class="footer-links">
            <a href="${root}index.html">Home</a>
            <a href="${root}pages/events/index.html">Browse Events</a>
            <a href="${root}pages/about/index.html">About</a>
            <a href="${root}pages/about/contact.html">Contact</a>
          </div>
        </div>
        <div>
          <h5>Account</h5>
          <div class="footer-links">
            <a href="${root}pages/auth/login.html">Sign In</a>
            <a href="${root}pages/auth/register.html">Sign Up</a>
            <a href="${root}pages/auth/register.html">Become Organizer</a>
          </div>
        </div>
        <div>
          <h5>Contact</h5>
          <div class="footer-links">
            <a href="#">Chennai, Tamil Nadu</a>
            <a href="#">hello@syncevent.in</a>
          </div>
        </div>
      </div>
      <hr class="footer-line">
      <div class="footer-bottom">
        <span>© 2026 SyncEvent. All rights reserved.</span>
        <span>Event Management System</span>
      </div>
    </div>
  </footer>`;
}

// â”€â”€ Shared event card renderer â”€â”€
function renderEventCard(e) {
  const cat   = DB.findById('categories', e.category_id);
  const venue = DB.findById('venues', e.venue_id);
  const sold  = e.capacity - e.tickets_available;
  const pct   = Math.round((sold / e.capacity) * 100);
  const assetRoot = window.location.pathname.includes('/pages/') ? '../../' : '';
  const imgSrc = String(e.image || '');
  const resolvedImg = imgSrc.startsWith('assets/') ? `${assetRoot}${imgSrc}` : imgSrc;
  const root  = window.location.pathname.includes('/pages/events') ? '' :
                window.location.pathname.includes('/pages/')        ? '../events/' :
                'pages/events/';
  return `<div class="ev-card" onclick="location.href='${root}details.html?id=${e.id}'">
    <img class="ev-card-img" src="${resolvedImg}" alt="${e.title}" loading="lazy"
         onerror="this.src='${assetRoot}assets/images/event-card-tech.webp'">
    <div class="ev-card-body">
      <span class="badge badge-indigo">${cat ? cat.name : 'Event'}</span>
      <div class="ev-card-title">${e.title}</div>
      <div class="ev-card-desc">${e.description}</div>
      <div class="ev-meta">
        <div class="ev-meta-row">${IC.calendar} ${fmt_date(e.start_datetime)}</div>
        <div class="ev-meta-row">${IC.pin} ${venue ? venue.name + ', ' + venue.city : 'TBA'}</div>
        <div class="ev-meta-row">${IC.ticket} ${e.tickets_available.toLocaleString()} tickets remaining</div>
      </div>
      <div class="prog-track mt-2"><div class="prog-fill" style="width:${pct}%"></div></div>
    </div>
    <div class="ev-card-foot">
      <span class="ev-price">${fmt_currency(e.price)}</span>
      <button class="btn btn-primary btn-sm" onclick="event.stopPropagation();location.href='${root}booking.html?id=${e.id}'">${IC.ticket} Book</button>
    </div>
  </div>`;
}

// â”€â”€ Inject components on page load â”€â”€
document.addEventListener('DOMContentLoaded', () => {
  const navEl  = document.getElementById('app-navbar');
  const footEl = document.getElementById('app-footer');
  if (navEl) {
    navEl.innerHTML = buildNavbar();
    document.body.classList.add('has-navbar');
  }
  if (footEl) footEl.innerHTML = buildFooter();

  // Lightweight breadcrumbs for inner pages.
  if (window.location.pathname.includes('/pages/')) {
    const root = window.location.pathname.includes('/pages/') ? '../../' : '';
    const pageName = ((document.title || '').split('|')[0].trim() || 'Page')
      .replace('â€“', '-')
      .replace('–', '-')
      .replace(/\s*-\s*SyncEvent$/i, '')
      .trim();
    const crumb = document.createElement('div');
    crumb.className = 'page-breadcrumb';
    crumb.innerHTML = `
      <a href="${root}index.html">Home</a>
      <span class="crumb-sep">›</span>
      <span>${pageName}</span>`;
    const slot = document.querySelector('[data-breadcrumb-slot]');
    const head = document.querySelector('.dash-head, .detail-hero-inner, .sec-head') ||
                 document.querySelector('.container h1')?.parentElement;
    if (head && !document.querySelector('.page-breadcrumb')) {
      if (slot) slot.appendChild(crumb);
      else head.parentElement?.insertBefore(crumb, head);
    }
  }

  // Shared favicon/logo in browser tab.
  if (!document.querySelector('link[rel="icon"]')) {
    const icon = document.createElement('link');
    icon.rel = 'icon';
    icon.type = 'image/svg+xml';
    icon.href = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#4f46e5"/><path d="M12 24l20-10 20 10-20 10-20-10zm0 10l20 10 20-10M12 44l20 10 20-10" fill="none" stroke="white" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>')}`;
    document.head.appendChild(icon);
  }

  // Hide non-essential ID columns across dashboard tables for cleaner UI.
  document.querySelectorAll('table.ems-table').forEach((table, idx) => {
    const headRow = table.querySelector('thead tr');
    if (!headRow || table.dataset.keepId === 'true') return;
    const ths = Array.from(headRow.children);
    const idColIndex = ths.findIndex((th) => th.textContent.trim().toUpperCase() === 'ID');
    if (idColIndex < 0) return;
    const cls = `hide-id-col-${idx}`;
    table.classList.add(cls);
    const style = document.createElement('style');
    const nth = idColIndex + 1;
    style.textContent = `
      table.${cls} thead th:nth-child(${nth}),
      table.${cls} tbody td:nth-child(${nth}) { display: none; }
    `;
    document.head.appendChild(style);
  });

  // Generic pagination for large dashboard tables.
  document.querySelectorAll('table.ems-table').forEach((table) => {
    if (table.dataset.noPagination === 'true') return;
    const tbody = table.querySelector('tbody');
    if (!tbody) return;
    const pageSize = parseInt(table.dataset.pageSize || '6', 10);
    let current = 1;
    let pagerEl = null;

    const draw = () => {
      const rows = Array.from(tbody.querySelectorAll('tr'));
      const dataRows = rows.filter((r) => !r.querySelector('td[colspan]'));
      if (dataRows.length <= pageSize) {
        rows.forEach((r) => (r.style.display = ''));
        if (pagerEl) pagerEl.remove();
        pagerEl = null;
        return;
      }
      const totalPages = Math.max(Math.ceil(dataRows.length / pageSize), 1);
      current = Math.min(current, totalPages);
      dataRows.forEach((row, i) => {
        const inPage = i >= (current - 1) * pageSize && i < current * pageSize;
        row.style.display = inPage ? '' : 'none';
      });

      if (!pagerEl) {
        pagerEl = document.createElement('div');
        pagerEl.className = 'table-pager';
        table.parentElement.appendChild(pagerEl);
      }
      pagerEl.innerHTML = `
        <div class="table-pager-info">Page ${current} of ${totalPages}</div>
        <div class="table-pager-actions">
          <button class="btn btn-soft btn-sm" ${current === 1 ? 'disabled' : ''} data-pg="prev">Previous</button>
          <button class="btn btn-soft btn-sm" ${current === totalPages ? 'disabled' : ''} data-pg="next">Next</button>
        </div>`;
      pagerEl.querySelector('[data-pg="prev"]')?.addEventListener('click', () => { current -= 1; draw(); });
      pagerEl.querySelector('[data-pg="next"]')?.addEventListener('click', () => { current += 1; draw(); });
    };

    draw();
    new MutationObserver(draw).observe(tbody, { childList: true, subtree: true });
  });

  // â”€â”€ Click-based profile dropdown (replaces fragile hover) â”€â”€
  const navUser = document.querySelector('.nav-user');
  if (navUser) {
    const avatar   = navUser.querySelector('.nav-avatar');
    const dropdown = navUser.querySelector('.nav-dropdown');
    if (avatar && dropdown) {
      // Toggle on avatar click
      avatar.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = dropdown.classList.contains('nav-open');
        dropdown.classList.toggle('nav-open', !isOpen);
      });
      // Close when clicking anywhere outside
      document.addEventListener('click', (e) => {
        if (!navUser.contains(e.target)) {
          dropdown.classList.remove('nav-open');
        }
      });
      // Keep dropdown open while interacting inside it
      dropdown.addEventListener('click', (e) => {
        e.stopPropagation();
      });
    }
  }
});

