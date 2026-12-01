/* =========================================================
   Aurelia Concert Hall — Main Script
   ========================================================= */
document.documentElement.classList.add('js');

/* ---------- Helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const TZ = 'Asia/Bangkok';

const fmt = (date, opts) => new Intl.DateTimeFormat('th-TH', { timeZone: TZ, ...opts }).format(date);
const fmtDay = d => fmt(d, { day: 'numeric' });
const fmtMonthShort = d => fmt(d, { month: 'short' });
const fmtWeekday = d => fmt(d, { weekday: 'short' });
const fmtFullDate = d => fmt(d, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const fmtTime = d => fmt(d, { hour: '2-digit', minute: '2-digit', hour12: false }) + ' น.';
const baht = n => n.toLocaleString('th-TH');
const minPrice = e => Math.min(...Object.values(e.prices));
const getEvent = id => EVENTS.find(e => e.id === id);
const escapeHtml = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function sortedEvents() {
  return [...EVENTS].sort((a, b) => new Date(a.date) - new Date(b.date));
}
function upcomingEvents() {
  const now = new Date();
  const list = sortedEvents().filter(e => new Date(e.date) >= now);
  return list.length ? list : sortedEvents();
}

/* ---------- Logo ---------- */
const LOGO_SVG = `
<svg class="brand-mark" viewBox="0 0 48 48" aria-hidden="true">
  <circle cx="24" cy="24" r="22.5" fill="none" stroke="currentColor" stroke-width="1.1"/>
  <circle cx="24" cy="24" r="19.5" fill="none" stroke="currentColor" stroke-width=".5" opacity=".6"/>
  <path d="M12.5 35V22.5a11.5 11.5 0 0 1 23 0V35" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <path d="M17.5 35V25.5M21 35V21.5M24 35V18.5M27 35V21.5M30.5 35V25.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M10 35.5h28" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M24 7.5l1 2-1 2-1-2z" fill="currentColor"/>
</svg>`;

/* ---------- Themes ----------
   Each id matches html[data-theme="id"] in css/themes/*.css.
   bg / accent are only used to draw the swatch in the menu. */
const THEMES = [
  { id: 'aurelia',  name: 'ออเรเลีย โกลด์',   desc: 'น้ำตาลไม้สักและทองคำ (ค่าเริ่มต้น)', bg: '#241710', accent: '#D4AF37' },
  { id: 'noir',     name: 'นัวร์ แชมเปญ',     desc: 'ดำถ่านและทองแชมเปญ',                bg: '#121212', accent: '#C9A96E' },
  { id: 'midnight', name: 'มิดไนท์ บลู',       desc: 'น้ำเงินยามค่ำคืนและทองอุ่น',          bg: '#0f1626', accent: '#DDBA62' },
  { id: 'bordeaux', name: 'บอร์โดซ์ เวลเวต',  desc: 'แดงไวน์กำมะหยี่แบบโรงอุปรากร',       bg: '#2a0f17', accent: '#E2B95C' },
  { id: 'ivory',    name: 'ไอวอรี่ มาติเน่',   desc: 'โหมดสว่าง ครีมงาช้างและทองโบราณ',     bg: '#F7F1E7', accent: '#85651A' },
];
const THEME_KEY = 'aurelia-theme';

function applyTheme(id, animate = false) {
  const theme = THEMES.find(t => t.id === id) || THEMES[0];
  const root = document.documentElement;
  if (animate) {
    root.classList.add('theme-fade');
    setTimeout(() => root.classList.remove('theme-fade'), 500);
  }
  root.dataset.theme = theme.id;
  const meta = $('meta[name="theme-color"]');
  if (meta) meta.content = theme.bg;
  try { localStorage.setItem(THEME_KEY, theme.id); } catch (e) { /* storage unavailable */ }
  $$('.theme-option').forEach(b => b.setAttribute('aria-checked', b.dataset.themeSet === theme.id));
}

function renderThemeSwitcher() {
  const wrap = document.createElement('div');
  wrap.className = 'theme-switch';
  wrap.innerHTML = `
    <button class="theme-toggle" type="button" aria-label="เลือกธีมการออกแบบ" aria-haspopup="true" aria-expanded="false" aria-controls="themeMenu">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.8-1.9 0-.5-.2-.9-.5-1.3-.3-.3-.5-.8-.5-1.3 0-1 .8-1.9 1.9-1.9H17a4 4 0 0 0 4-4C21 6.4 17 3 12 3z"/>
        <circle cx="7.5" cy="11" r="1.2" fill="currentColor"/><circle cx="10.5" cy="7" r="1.2" fill="currentColor"/>
        <circle cx="15.5" cy="7.5" r="1.2" fill="currentColor"/>
      </svg>
    </button>
    <div class="theme-menu" id="themeMenu" role="menu" aria-label="ธีมการออกแบบ">
      <p class="theme-menu-title">ธีมการออกแบบ</p>
      ${THEMES.map(t => `
        <button class="theme-option" type="button" role="menuitemradio" aria-checked="false" data-theme-set="${t.id}">
          <span class="swatch" style="--sw-bg:${t.bg};--sw-ac:${t.accent}"></span>
          <span class="label">${t.name}<small>${t.desc}</small></span>
          <svg class="tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>
        </button>`).join('')}
    </div>`;

  const toggle = $('.theme-toggle', wrap);
  const menu = $('.theme-menu', wrap);
  const setOpen = open => {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open);
  };
  toggle.addEventListener('click', ev => {
    ev.stopPropagation();
    const open = !menu.classList.contains('open');
    setOpen(open);
    if (open) ($('.theme-option[aria-checked="true"]', menu) || $('.theme-option', menu)).focus();
  });
  menu.addEventListener('click', ev => {
    const opt = ev.target.closest('.theme-option');
    if (!opt) return;
    applyTheme(opt.dataset.themeSet, true);
    setOpen(false);
    toggle.focus();
  });
  document.addEventListener('click', ev => { if (!wrap.contains(ev.target)) setOpen(false); });
  document.addEventListener('keydown', ev => {
    if (ev.key === 'Escape' && menu.classList.contains('open')) { setOpen(false); toggle.focus(); }
  });
  return wrap;
}

/* ---------- Header & Footer ---------- */
function renderHeader() {
  const page = document.body.dataset.page;
  const links = [
    ['home', 'index.html', 'หน้าแรก'],
    ['events', 'events.html', 'การแสดง'],
    ['about', 'about.html', 'เกี่ยวกับเรา'],
    ['contact', 'contact.html', 'การเดินทาง & ติดต่อ'],
  ];
  const header = document.createElement('header');
  header.className = 'site-header' + (page === 'home' ? '' : ' solid');
  header.innerHTML = `
    <div class="container nav-wrap">
      <a href="index.html" class="brand" aria-label="Aurelia Concert Hall หน้าแรก">
        ${LOGO_SVG}
        <span class="brand-text"><span class="brand-name">AURELIA</span><span class="brand-sub">CONCERT HALL</span></span>
      </a>
      <nav class="main-nav" id="mainNav" aria-label="เมนูหลัก">
        ${links.map(([key, href, label]) => `<a href="${href}" class="${key === page ? 'active' : ''}" ${key === page ? 'aria-current="page"' : ''}>${label}</a>`).join('')}
        <a href="tickets.html" class="btn btn-gold btn-sm">จองบัตร</a>
      </nav>
      <div class="nav-tools">
        <button class="nav-toggle" aria-label="เปิดเมนู" aria-expanded="false" aria-controls="mainNav"><span></span><span></span><span></span></button>
      </div>
    </div>`;
  $('.nav-tools', header).prepend(renderThemeSwitcher());
  document.body.prepend(header);
  applyTheme(document.documentElement.dataset.theme);

  const toggle = $('.nav-toggle', header);
  toggle.addEventListener('click', () => {
    const open = document.body.classList.toggle('nav-open');
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'ปิดเมนู' : 'เปิดเมนู');
  });
  $$('.main-nav a', header).forEach(a => a.addEventListener('click', () => document.body.classList.remove('nav-open')));

  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 30);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

function renderFooter() {
  const footer = document.createElement('footer');
  footer.className = 'site-footer';
  footer.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div class="footer-about">
          <a href="index.html" class="brand">${LOGO_SVG}<span class="brand-text"><span class="brand-name">AURELIA</span><span class="brand-sub">CONCERT HALL</span></span></a>
          <p>หอแสดงดนตรีระดับโลกใจกลางกรุงเทพฯ ที่ซึ่งทุกตัวโน้ตกลายเป็นความทรงจำ</p>
          <div class="socials">
            <a href="#" aria-label="Facebook"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8h3V4h-3c-2.8 0-5 2.2-5 5v2H7v4h2v9h4v-9h3l1-4h-4V9c0-.6.4-1 1-1z"/></svg></a>
            <a href="#" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg></a>
            <a href="#" aria-label="YouTube"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 8.2c-.2-1.6-1-2.7-2.6-2.9C16.9 5 12 5 12 5s-4.9 0-7.4.3C3 5.5 2.2 6.6 2 8.2 1.8 9.5 1.8 12 1.8 12s0 2.5.2 3.8c.2 1.6 1 2.7 2.6 2.9 2.5.3 7.4.3 7.4.3s4.9 0 7.4-.3c1.6-.2 2.4-1.3 2.6-2.9.2-1.3.2-3.8.2-3.8s0-2.5-.2-3.8zM10 15V9l5.2 3L10 15z"/></svg></a>
            <a href="#" aria-label="LINE"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3C6.5 3 2 6.6 2 11c0 3.9 3.5 7.2 8.3 7.9.3.1.8.2.9.5.1.3.1.7 0 1l-.1.9c0 .3-.2 1 .9.6 1.1-.5 6-3.5 8.1-6 1.5-1.6 1.9-3.2 1.9-4.9 0-4.4-4.5-8-10-8z"/></svg></a>
          </div>
        </div>
        <div>
          <h4>สำรวจ</h4>
          <ul>
            <li><a href="events.html">การแสดงทั้งหมด</a></li>
            <li><a href="tickets.html">จองบัตร</a></li>
            <li><a href="about.html">เกี่ยวกับเรา</a></li>
            <li><a href="about.html#venues">ห้องแสดง</a></li>
          </ul>
        </div>
        <div>
          <h4>ผู้เข้าชม</h4>
          <ul>
            <li><a href="contact.html#travel">การเดินทาง</a></li>
            <li><a href="contact.html#faq">คำถามที่พบบ่อย</a></li>
            <li><a href="index.html#membership">สมาชิกออเรเลีย</a></li>
            <li><a href="contact.html">ติดต่อเรา</a></li>
          </ul>
        </div>
        <div>
          <h4>รับข่าวสาร</h4>
          <p class="small">ลงทะเบียนเพื่อรับข่าวการแสดงใหม่และสิทธิ์จองบัตรก่อนใคร</p>
          <form class="newsletter" data-success="ขอบคุณที่ติดตาม! เราจะส่งข่าวสารให้คุณเร็ว ๆ นี้">
            <input class="field" type="email" required placeholder="อีเมลของคุณ" aria-label="อีเมล">
            <button class="btn btn-gold btn-sm" type="submit">สมัคร</button>
          </form>
          <p class="small" style="margin-top:1.2rem">88 ถนนอักษรา แขวงลุมพินี<br>เขตปทุมวัน กรุงเทพฯ 10330</p>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© ${new Date().getFullYear() + 543} Aurelia Concert Hall สงวนลิขสิทธิ์</span>
        <span><a href="#">นโยบายความเป็นส่วนตัว</a> · <a href="#">เงื่อนไขการใช้บริการ</a></span>
      </div>
    </div>`;
  document.body.append(footer);
}

/* ---------- Toast ---------- */
let toastTimer;
function toast(msg) {
  let el = $('.toast');
  if (!el) {
    el = document.createElement('div');
    el.className = 'toast';
    el.setAttribute('role', 'status');
    document.body.append(el);
  }
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
}

/* ---------- Reveal on scroll ---------- */
const revealObserver = 'IntersectionObserver' in window
  ? new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add('in'); revealObserver.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
  : null;

function observeReveal(root = document) {
  $$('.reveal:not(.in)', root).forEach((el, i) => {
    if (!revealObserver) return el.classList.add('in');
    el.style.transitionDelay = `${Math.min(i % 4, 3) * 80}ms`;
    revealObserver.observe(el);
  });
}

/* ---------- Event card & modal ---------- */
function eventCard(e) {
  const d = new Date(e.date);
  return `
  <article class="event-card reveal">
    <div class="event-art art-${e.art}">
      <span class="event-glyph" aria-hidden="true">${e.glyph}</span>
      <div class="event-date"><span class="d">${fmtDay(d)}</span><span class="m">${fmtMonthShort(d)}</span></div>
      <span class="event-cat">${CATEGORIES[e.category]}</span>
    </div>
    <div class="event-body">
      <p class="event-meta">${fmtWeekday(d)} · ${fmtTime(d)} · ${HALLS[e.hall]}</p>
      <h3>${escapeHtml(e.title)}</h3>
      <p class="event-performer">${escapeHtml(e.performer)}</p>
      <div class="event-foot">
        <span class="price">เริ่มต้น <strong>฿${baht(minPrice(e))}</strong></span>
        <div class="actions">
          <button class="btn btn-ghost btn-sm" type="button" data-detail="${e.id}">รายละเอียด</button>
          <a class="btn btn-gold btn-sm" href="tickets.html?event=${e.id}">จองบัตร</a>
        </div>
      </div>
    </div>
  </article>`;
}

function openEventModal(id) {
  const e = getEvent(id);
  if (!e) return;
  let dlg = $('#eventModal');
  if (!dlg) {
    dlg = document.createElement('dialog');
    dlg.id = 'eventModal';
    dlg.className = 'modal';
    document.body.append(dlg);
    dlg.addEventListener('click', ev => { if (ev.target === dlg) dlg.close(); });
  }
  const d = new Date(e.date);
  dlg.innerHTML = `
    <button class="modal-close" aria-label="ปิด" type="button">×</button>
    <div class="event-art modal-art art-${e.art}">
      <span class="event-glyph" aria-hidden="true">${e.glyph}</span>
      <span class="event-cat">${CATEGORIES[e.category]}</span>
    </div>
    <div class="modal-body">
      <h2 style="font-size:1.8rem;margin-bottom:.3rem">${escapeHtml(e.title)}</h2>
      <p class="gold" style="margin:0">${escapeHtml(e.performer)}</p>
      <div class="modal-meta">
        <div><small>วันที่</small>${fmtFullDate(d)}</div>
        <div><small>เวลา</small>${fmtTime(d)}</div>
        <div><small>สถานที่</small>${HALLS[e.hall]}</div>
        <div><small>ระยะเวลา</small>${e.duration}</div>
      </div>
      <p class="muted">${escapeHtml(e.description)}</p>
      <h3 style="font-size:1.1rem;margin-top:1.6rem">รายการเพลง</h3>
      <ul class="program">${e.program.map(p => `<li>${escapeHtml(p)}</li>`).join('')}</ul>
      <h3 style="font-size:1.1rem">ราคาบัตร</h3>
      <div class="price-table">
        ${Object.entries(e.prices).map(([z, p]) => `<div><small>${ZONES[z].name}</small><strong>฿${baht(p)}</strong></div>`).join('')}
      </div>
      <a class="btn btn-gold" href="tickets.html?event=${e.id}">เลือกที่นั่งและจองบัตร</a>
    </div>`;
  $('.modal-close', dlg).addEventListener('click', () => dlg.close());
  dlg.showModal();
}

document.addEventListener('click', ev => {
  const btn = ev.target.closest('[data-detail]');
  if (btn) openEventModal(btn.dataset.detail);
});

/* ---------- Generic form handling ---------- */
function bindSimpleForms() {
  $$('form.newsletter, form[data-success]').forEach(form => {
    form.addEventListener('submit', ev => {
      ev.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      const box = form.parentElement.querySelector('.form-success');
      if (box) {
        box.textContent = form.dataset.success;
        box.classList.add('show');
      } else {
        toast(form.dataset.success);
      }
      form.reset();
    });
  });
}

/* =========================================================
   Page: Home
   ========================================================= */
function initHome() {
  const list = upcomingEvents();
  const grid = $('#homeEvents');
  if (grid) grid.innerHTML = list.slice(0, 3).map(eventCard).join('');

  const next = list[0];
  const box = $('#nextShow');
  if (next && box) {
    const d = new Date(next.date);
    box.innerHTML = `
      <div>
        <div class="next-label">การแสดงถัดไป</div>
        <h3>${escapeHtml(next.title)}</h3>
        <p class="meta">${fmtFullDate(d)} · ${fmtTime(d)}</p>
      </div>
      <span class="divider"></span>
      <div class="countdown" aria-label="นับถอยหลัง">
        <div><strong data-cd="d">0</strong><span>วัน</span></div>
        <div><strong data-cd="h">0</strong><span>ชั่วโมง</span></div>
        <div><strong data-cd="m">0</strong><span>นาที</span></div>
        <div><strong data-cd="s">0</strong><span>วินาที</span></div>
      </div>
      <a href="tickets.html?event=${next.id}" class="btn btn-gold">จองบัตร</a>`;
    const tick = () => {
      let diff = Math.max(0, d - new Date()) / 1000;
      const parts = { d: Math.floor(diff / 86400), h: Math.floor(diff % 86400 / 3600), m: Math.floor(diff % 3600 / 60), s: Math.floor(diff % 60) };
      Object.entries(parts).forEach(([k, v]) => { $(`[data-cd="${k}"]`, box).textContent = String(v).padStart(2, '0'); });
    };
    tick();
    setInterval(tick, 1000);
  }
}

/* =========================================================
   Page: Events
   ========================================================= */
function initEvents() {
  const grid = $('#eventsGrid');
  const chips = $('#categoryChips');
  const monthSel = $('#monthFilter');
  const search = $('#searchInput');
  const count = $('#resultCount');
  const all = sortedEvents();
  let category = new URLSearchParams(location.search).get('category') || 'all';

  chips.innerHTML = [['all', 'ทั้งหมด'], ...Object.entries(CATEGORIES)]
    .map(([k, v]) => `<button type="button" class="chip${k === category ? ' active' : ''}" data-cat="${k}">${v}</button>`).join('');

  const months = [...new Map(all.map(e => {
    const d = new Date(e.date);
    const key = fmt(d, { year: 'numeric', month: '2-digit' });
    return [key, fmt(d, { month: 'long', year: 'numeric' })];
  })).entries()];
  monthSel.innerHTML = `<option value="all">ทุกเดือน</option>` + months.map(([k, v]) => `<option value="${k}">${v}</option>`).join('');

  function render() {
    const q = search.value.trim().toLowerCase();
    const m = monthSel.value;
    const items = all.filter(e =>
      (category === 'all' || e.category === category) &&
      (m === 'all' || fmt(new Date(e.date), { year: 'numeric', month: '2-digit' }) === m) &&
      (!q || (e.title + ' ' + e.performer + ' ' + e.program.join(' ')).toLowerCase().includes(q))
    );
    count.textContent = `พบ ${items.length} การแสดง`;
    grid.innerHTML = items.length
      ? items.map(eventCard).join('')
      : `<div class="empty-state" style="grid-column:1/-1">ไม่พบการแสดงที่ตรงกับการค้นหา ลองเปลี่ยนตัวกรองดูอีกครั้ง</div>`;
    observeReveal(grid);
  }

  chips.addEventListener('click', ev => {
    const btn = ev.target.closest('.chip');
    if (!btn) return;
    category = btn.dataset.cat;
    $$('.chip', chips).forEach(c => c.classList.toggle('active', c === btn));
    render();
  });
  monthSel.addEventListener('change', render);
  search.addEventListener('input', render);
  render();
}

/* =========================================================
   Page: Tickets
   ========================================================= */
function seatHash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return (h >>> 0) % 100;
}

function initTickets() {
  const select = $('#eventSelect');
  const picked = $('#pickedEvent');
  const map = $('#seatMap');
  const legend = $('#seatLegend');
  const list = $('#summaryList');
  const subtotalEl = $('#subtotal');
  const feeEl = $('#fee');
  const totalEl = $('#total');
  const countEl = $('#seatCount');
  const proceed = $('#proceedBtn');
  const form = $('#checkoutForm');
  const all = upcomingEvents();
  const selected = new Map();
  let current;

  select.innerHTML = all.map(e => {
    const d = new Date(e.date);
    return `<option value="${e.id}">${fmt(d, { day: 'numeric', month: 'short' })} — ${escapeHtml(e.title)}</option>`;
  }).join('');
  const wanted = new URLSearchParams(location.search).get('event');
  if (wanted && getEvent(wanted)) select.value = wanted;

  function renderPicked() {
    const d = new Date(current.date);
    picked.innerHTML = `
      <div class="event-date"><span class="d">${fmtDay(d)}</span><span class="m">${fmtMonthShort(d)}</span></div>
      <div>
        <h4>${escapeHtml(current.title)}</h4>
        <p>${fmtFullDate(d)} · ${fmtTime(d)} · ${HALLS[current.hall]}</p>
        <p><button type="button" class="link-arrow" style="background:none;border:0;padding:0;cursor:pointer" data-detail="${current.id}">ดูรายละเอียดการแสดง <span>→</span></button></p>
      </div>`;
  }

  function renderMap() {
    let html = `<div class="stage">เวทีการแสดง</div>`;
    SEAT_LAYOUT.forEach(section => {
      const z = section.zone;
      if (z === 'balcony') html += `<div class="balcony-gap"></div>`;
      html += `<div class="zone-label">${ZONES[z].name} · ฿${baht(current.prices[z])}</div>`;
      section.rows.forEach(row => {
        let n = 0;
        const blocks = section.blocks.map(count => {
          let seats = '';
          for (let i = 0; i < count; i++) {
            n++;
            const id = `${row}${n}`;
            const sold = seatHash(current.id + id) < 30;
            seats += `<button type="button" class="seat z-${z}${selected.has(id) ? ' selected' : ''}" data-seat="${id}" data-zone="${z}"
              ${sold ? 'disabled' : ''} title="แถว ${row} ที่นั่ง ${n} · ${ZONES[z].name}${sold ? ' (จำหน่ายแล้ว)' : ''}"
              aria-label="แถว ${row} ที่นั่ง ${n} โซน ${ZONES[z].name}${sold ? ' จำหน่ายแล้ว' : ''}" aria-pressed="${selected.has(id)}"></button>`;
          }
          return `<div class="seat-block">${seats}</div>`;
        }).join('');
        html += `<div class="seat-row"><span class="row-label">${row}</span>${blocks}<span class="row-label">${row}</span></div>`;
      });
    });
    map.innerHTML = html;
  }

  legend.innerHTML = Object.entries(ZONES).map(([k, z]) => `<span class="z-${k}"><i></i><em>${z.name}</em></span>`).join('')
    + `<span><i class="is-selected"></i><em>ที่เลือก</em></span>`
    + `<span><i class="is-sold"></i><em>จำหน่ายแล้ว</em></span>`;

  function renderSummary() {
    const seats = [...selected.entries()].sort();
    countEl.textContent = seats.length;
    if (!seats.length) {
      list.innerHTML = `<li class="summary-empty" style="border:0">ยังไม่ได้เลือกที่นั่ง — คลิกที่นั่งบนผังเพื่อเลือก</li>`;
    } else {
      list.innerHTML = seats.map(([id, z]) => `
        <li><span><strong>${id}</strong> <span class="muted">· ${ZONES[z].name}</span></span>
        <span>฿${baht(current.prices[z])} <button class="remove" type="button" data-remove="${id}" aria-label="ลบที่นั่ง ${id}">×</button></span></li>`).join('');
    }
    const subtotal = seats.reduce((s, [, z]) => s + current.prices[z], 0);
    const fee = seats.length * SERVICE_FEE;
    subtotalEl.textContent = `฿${baht(subtotal)}`;
    feeEl.textContent = `฿${baht(fee)}`;
    totalEl.textContent = `฿${baht(subtotal + fee)}`;
    proceed.disabled = !seats.length;
    if (!seats.length) form.classList.remove('show');
  }

  function loadEvent() {
    current = getEvent(select.value);
    selected.clear();
    history.replaceState(null, '', `?event=${current.id}`);
    renderPicked();
    renderMap();
    renderSummary();
  }

  map.addEventListener('click', ev => {
    const seat = ev.target.closest('.seat');
    if (!seat || seat.disabled) return;
    const id = seat.dataset.seat;
    if (selected.has(id)) {
      selected.delete(id);
    } else {
      if (selected.size >= MAX_SEATS) { toast(`เลือกได้สูงสุด ${MAX_SEATS} ที่นั่งต่อการจอง`); return; }
      selected.set(id, seat.dataset.zone);
    }
    seat.classList.toggle('selected', selected.has(id));
    seat.setAttribute('aria-pressed', selected.has(id));
    renderSummary();
  });

  list.addEventListener('click', ev => {
    const btn = ev.target.closest('[data-remove]');
    if (!btn) return;
    const id = btn.dataset.remove;
    selected.delete(id);
    const seat = $(`.seat[data-seat="${id}"]`, map);
    if (seat) { seat.classList.remove('selected'); seat.setAttribute('aria-pressed', 'false'); }
    renderSummary();
  });

  select.addEventListener('change', loadEvent);

  proceed.addEventListener('click', () => {
    form.classList.add('show');
    proceed.disabled = true;
    $('input', form).focus();
  });

  form.addEventListener('submit', ev => {
    ev.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const ref = 'AUR-' + Math.random().toString(36).slice(2, 8).toUpperCase();
    const d = new Date(current.date);
    const seats = [...selected.keys()].sort();
    const dlg = $('#confirmModal');
    $('#confirmBody').innerHTML = `
      <div class="ornament">✦</div>
      <h2 style="text-align:center;font-size:1.9rem">จองบัตรเรียบร้อยแล้ว</h2>
      <p class="muted" style="text-align:center">ขอบคุณคุณ${escapeHtml(form.name.value)} เราได้บันทึกการจองของคุณแล้ว</p>
      <div class="modal-meta">
        <div><small>หมายเลขการจอง</small><strong class="gold">${ref}</strong></div>
        <div><small>การแสดง</small>${escapeHtml(current.title)}</div>
        <div><small>วันและเวลา</small>${fmtFullDate(d)} · ${fmtTime(d)}</div>
        <div><small>ที่นั่ง</small>${seats.join(', ')}</div>
      </div>
      <p class="muted" style="font-size:.92rem">โปรดแสดงหมายเลขการจองที่ Box Office เพื่อรับบัตรและชำระเงินอย่างน้อย 30 นาทีก่อนเวลาแสดง</p>
      <div style="display:flex;gap:.8rem;flex-wrap:wrap;justify-content:center;margin-top:1.4rem">
        <a href="events.html" class="btn btn-ghost">ดูการแสดงอื่น</a>
        <button type="button" class="btn btn-gold" id="confirmDone">เสร็จสิ้น</button>
      </div>`;
    dlg.showModal();
    $('#confirmDone').addEventListener('click', () => dlg.close());
    dlg.addEventListener('close', () => { form.reset(); form.classList.remove('show'); loadEvent(); }, { once: true });
  });

  loadEvent();
}

/* ---------- Boot ---------- */
document.addEventListener('DOMContentLoaded', () => {
  renderHeader();
  renderFooter();
  const page = document.body.dataset.page;
  if (page === 'home') initHome();
  if (page === 'events') initEvents();
  if (page === 'tickets') initTickets();
  bindSimpleForms();
  observeReveal();
});
