/* =====================================================
   BC TEAM — COMPONENTS.JS v3.0
   Shared Mega-Nav, Unified Footer, Global 1-Step Booking Modal,
   Automatic Contextual Blog Conversion Engine & Tracking
   ===================================================== */

const BOOK_PAGE          = 'https://www.bcteam1.com/pages/book.html';
const BOOK_URL           = BOOK_PAGE + '?session=rap#booking-embed';
// Taylor's personal Microsoft Bookings pages (these respect his Outlook calendar).
// They cannot be shown inside an iframe, so the pop-up opens them in a new tab.
const MS_BOOKING_DEFAULT = 'https://bookings.cloud.microsoft/bookwithme/user/967e79d8f26a4e68804ebfded6c26294@bcteam1.com/meetingtype/p4NF1CrDFESyzNCsjtj0aQ2?anonymous&ismsaljsauthenabled&ep=mcard'; // Free BC Health Check
const MS_BOOKING_RAP     = 'https://bookings.cloud.microsoft/bookwithme/user/967e79d8f26a4e68804ebfded6c26294@bcteam1.com/meetingtype/ltNZgRu68E65KQQeXq6whA2?anonymous&ismsaljsauthenabled&ep=mcard'; // RAP demo
const MS_BOOKING_RESCUE  = 'https://bookings.cloud.microsoft/bookwithme/user/967e79d8f26a4e68804ebfded6c26294@bcteam1.com/meetingtype/FI4PsJ3hFkSVm9cVZgQq7Q2?anonymous&ismsaljsauthenabled&ep=mcard'; // BC Rescue Audit
function msBookingUrl(key) {
  return key === 'rap' ? MS_BOOKING_RAP : (key === 'rescue' ? MS_BOOKING_RESCUE : MS_BOOKING_DEFAULT);
}
const PHONE_DISPLAY      = '+1 (226) 747-7679';
const PHONE_TEL          = 'tel:+12267477679';
const EMAIL              = 'bc@bcteam1.com';

const W3F_KEY_CONTACT   = '03a2b70c-6628-409d-9379-ba9129baec1d';
const W3F_KEY_SCORECARD = '03a2b70c-6628-409d-9379-ba9129baec1d';
const W3F_KEY_EXIT      = '03a2b70c-6628-409d-9379-ba9129baec1d';

const GA4_ID     = 'G-EXRX216X97';
const CLARITY_ID = 'x7l87wky7t';
const LI_PARTNER = '9501580';

const EJS_PUBLIC_KEY  = 'ZqFO5H0lbSToPETig';
const EJS_SERVICE_ID  = 'service_cs9ljml';
const EJS_TEMPLATE_ID = 'template_3gybczo';
const CHECKLIST_URL   = 'https://www.bcteam1.com/assets/ar-checklist.pdf';

/* ── 1. V3.0 ENTERPRISE MEGA-NAVBAR ────────────────────── */
(function ensureV3Fonts() {
  if (typeof document === 'undefined' || !document.head) return;
  if (!Array.from(document.querySelectorAll('link[href*="fonts.googleapis.com"]')).some(l => l.href.includes('Plus+Jakarta+Sans'))) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap';
    document.head.appendChild(link);
  }
})();

function renderNavbar(activePage) {
  const mount = document.getElementById('navbar-placeholder');
  if (!mount) return;

  // Hide legacy alert banner so v3 mega-navbar stays single-bar sticky at top: 0
  document.querySelectorAll('.bc-alert-banner').forEach(el => { el.style.display = 'none'; });

  const isApps = ['rap', 'cardsense', 'apps', 'creditcard-pro', 'ezprepay', 'ezbankrec'].includes(activePage);
  const isIaaS = activePage === 'iaas';
  const isServices = activePage === 'services';

  mount.innerHTML = `
    <nav class="v3-navbar" id="main-nav">
      <div class="v3-nav-inner">
        <a href="/index.html" class="v3-brand">
          <img src="/assets/logo-icon.png" alt="BC Team Logo">
          <div class="v3-brand-wordmark">
            <span>BC TEAM</span>
            <span class="v3-brand-sub">AppSource ISV &amp; Architecture</span>
          </div>
        </a>

        <ul class="v3-nav-links">
          <li id="v3-drop-apps">
            <button type="button" class="v3-nav-drop-btn${isApps ? ' active' : ''}" onclick="document.getElementById('v3-drop-apps').classList.toggle('open')">
              BC Apps ▾
            </button>
            <div class="v3-mega-menu">
              <div class="v3-mega-panel">
                <a href="/pages/rap.html" class="v3-mega-item">
                  <div class="v3-mega-top"><span>RAP — Autonomous AR</span><span class="v3-mega-price">$539/mo</span></div>
                  <div class="v3-mega-desc">Automated AR statements, aging escalations &amp; 90-day cashflow predictor inside BC.</div>
                </a>
                <a href="/pages/creditcard-pro.html" class="v3-mega-item">
                  <div class="v3-mega-top"><span>TMC CreditCard Pro</span><span class="v3-mega-price">$149/mo</span></div>
                  <div class="v3-mega-desc">Native Credit Card Account Type, positive Balance Owed, 4-tier auto-GL coding &amp; Multi-Job splits.</div>
                </a>
                <a href="/pages/ezbankrec.html" class="v3-mega-item">
                  <div class="v3-mega-top"><span>TMC EZBankRec</span><span class="v3-mega-price">$149/mo</span></div>
                  <div class="v3-mega-desc">Classic NAV balancing bar &amp; Spacebar checkoff + CSV/Excel Doc#+Amount auto-match &amp; APP-ID trace.</div>
                </a>
                <a href="/pages/ezprepay.html" class="v3-mega-item">
                  <div class="v3-mega-top"><span>TMC EZPrePay (PO &amp; SO)</span><span class="v3-mega-price">$149/mo</span></div>
                  <div class="v3-mega-desc">Flexible $, % or selected-line deposits, partial credit memos, live order edits &amp; 30/40/30 milestones.</div>
                </a>
                <a href="/pages/cardsense.html#agent-docs" class="v3-mega-item">
                  <div class="v3-mega-top"><span>TMC Agent Docs (AI AP)</span><span class="v3-mega-price">$249/mo</span></div>
                  <div class="v3-mega-desc">Monitors payables@ inbox, auto-builds BC POs &amp; AP invoices across custom 50000+ fields.</div>
                </a>
                <a href="/pages/cardsense.html#tmc-dms" class="v3-mega-item">
                  <div class="v3-mega-top"><span>TMC DMS (SharePoint)</span><span class="v3-mega-price">$199/mo</span></div>
                  <div class="v3-mega-desc">Expandable BC folder tree with standardized PO/PackSlip/Invoice PDFs in M365.</div>
                </a>
              </div>
            </div>
          </li>

          <li>
            <a href="/pages/iaas.html"${isIaaS ? ' class="active"' : ''}>
              IaaS ($2.5k/mo) <span class="v3-pill-new">New</span>
            </a>
          </li>

          <li id="v3-drop-services">
            <button type="button" class="v3-nav-drop-btn${isServices ? ' active' : ''}" onclick="document.getElementById('v3-drop-services').classList.toggle('open')">
              Services &amp; Rescue ▾
            </button>
            <div class="v3-mega-menu">
              <div class="v3-mega-panel single-col">
                <a href="/pages/bc-rescue-audit.html" class="v3-mega-item">
                  <div class="v3-mega-top"><span>🚑 48-Hr Foundation Audit</span><span class="v3-mega-price">$2,997</span></div>
                  <div class="v3-mega-desc">Root-cause COA, Dimension &amp; Subledger scorecard. 100% credited toward Rescue or IaaS.</div>
                </a>
                <a href="/pages/bc-implementation.html" class="v3-mega-item">
                  <div class="v3-mega-top"><span>🏗️ BC Implementation</span></div>
                  <div class="v3-mega-desc">Senior-led Business Central architecture &amp; migration from QuickBooks, GP, Sage, or NAV.</div>
                </a>
                <a href="/pages/bc-optimization.html" class="v3-mega-item">
                  <div class="v3-mega-top"><span>⚙️ BC Optimization</span></div>
                  <div class="v3-mega-desc">Eliminate Excel workarounds, speed up month-end close &amp; tune slow BC environments.</div>
                </a>
                <a href="/pages/services.html" class="v3-mega-item">
                  <div class="v3-mega-top"><span>All Consulting Services →</span></div>
                  <div class="v3-mega-desc">Compare IaaS, Rescue Sprints, Implementations &amp; Optimization.</div>
                </a>
              </div>
            </div>
          </li>

          <li><a href="/index.html#roi-calc">ROI Calculator</a></li>
          <li><a href="/pages/blog.html"${activePage === 'blog' ? ' class="active"' : ''}>Blog</a></li>
          <li><a href="/pages/about.html"${activePage === 'about' ? ' class="active"' : ''}>About</a></li>
        </ul>

        <div class="v3-nav-actions">
          <a href="/index.html#roi-calc" class="v3-btn v3-btn-secondary v3-btn-sm v3-nav-secondary-cta">60-Sec Cash Audit</a>
          <button type="button" class="v3-btn v3-btn-primary v3-btn-sm" onclick="openBookingModal('15-Min Live BC Screen-Share', 'rap')">15-Min BC Demo →</button>
          <button type="button" class="v3-mobile-btn" onclick="toggleMobile()" aria-label="Toggle menu" aria-expanded="false">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
              <line x1="3" y1="6" x2="21" y2="6"/>
              <line x1="3" y1="12" x2="21" y2="12"/>
              <line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          </button>
        </div>
      </div>

      <div class="v3-mobile-drawer" id="mobile-nav" aria-hidden="true">
        <a href="/pages/rap.html"><span>RAP — Autonomous AR</span><span class="v3-mega-price">$539/mo</span></a>
        <a href="/pages/creditcard-pro.html"><span>TMC CreditCard Pro</span><span class="v3-mega-price">$149/mo</span></a>
        <a href="/pages/ezbankrec.html"><span>TMC EZBankRec (Classic + Auto)</span><span class="v3-mega-price">$149/mo</span></a>
        <a href="/pages/ezprepay.html"><span>TMC EZPrePay (PO &amp; SO Deposits)</span><span class="v3-mega-price">$149/mo</span></a>
        <a href="/pages/cardsense.html#agent-docs"><span>TMC Agent Docs &amp; DMS</span><span class="v3-mega-price">$199+/mo</span></a>
        <a href="/pages/iaas.html"><span>IaaS — Subscription BC Implementation</span><span class="v3-pill-new">$2.5k/mo</span></a>
        <a href="/pages/bc-rescue-audit.html"><span>48-Hr BC Foundation Audit</span><span class="v3-mega-price">$2,997</span></a>
        <a href="/pages/services.html"><span>All BC Consulting Services</span><span>→</span></a>
        <a href="/index.html#roi-calc"><span>CFO Cash &amp; ROI Calculator</span><span>→</span></a>
        <a href="/pages/blog.html"><span>BC Articles &amp; Guides</span><span>→</span></a>
        <a href="/pages/about.html"><span>About Taylor McEachnie</span><span>→</span></a>
        <a href="/pages/contact.html"><span>Contact (${PHONE_DISPLAY})</span><span>→</span></a>
        <button type="button" class="v3-btn v3-btn-primary" style="margin-top:12px;width:100%;" onclick="toggleMobile(); openBookingModal('15-Min Live BC Screen-Share', 'rap');">
          Book 15-Min Live BC Demo →
        </button>
      </div>
    </nav>`;

  const nav = document.getElementById('main-nav');
  window.addEventListener('scroll', () => {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 8);
  }, { passive: true });

  document.addEventListener('click', (e) => {
    ['v3-drop-apps', 'v3-drop-services'].forEach(id => {
      const li = document.getElementById(id);
      if (li && !li.contains(e.target)) li.classList.remove('open');
    });
  });

  ensureGlobalBookingModal();
}

function toggleMobile() {
  const mn = document.getElementById('mobile-nav');
  const btn = document.querySelector('.v3-mobile-btn');
  if (!mn) return;
  const open = mn.classList.toggle('open');
  if (btn) btn.setAttribute('aria-expanded', open);
  mn.setAttribute('aria-hidden', !open);
}

/* ── 2. V3.0 UNIFIED FOOTER ────────────────────────────── */
function renderFooter() {
  const mount = document.getElementById('footer-placeholder');
  if (!mount) return;
  mount.innerHTML = `
    <footer class="footer">
      <div class="footer-grid">
        <div class="footer-brand">
          <div class="footer-logo">
            <img src="/assets/logo-icon.png" alt="BC Team" style="height:36px;width:auto;display:block;">
            <span>BC TEAM</span>
          </div>
          <p>The #1 Microsoft Dynamics 365 Business Central AppSource suite, $2,500/mo Implementation-as-a-Service (IaaS), and senior ERP rescue practice across Canada and the US.</p>
          <div class="footer-address">
            <strong style="color:rgba(255,255,255,0.5);font-family:'Nunito Sans',sans-serif;font-size:12px;text-transform:uppercase;letter-spacing:1px;">North America HQ</strong><br>
            577 Manorwood Court, Waterloo, ON N2K 3L6<br><br>
            <a href="mailto:${EMAIL}" style="color:rgba(255,255,255,0.7);">${EMAIL}</a> &nbsp;·&nbsp;
            <a href="${PHONE_TEL}" style="color:rgba(255,255,255,0.7);">${PHONE_DISPLAY}</a>
          </div>
          <div class="social-links" style="margin-top:18px;">
            <a href="https://www.linkedin.com/in/bc-team" target="_blank" rel="noopener" class="social-link" aria-label="LinkedIn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
            <a href="https://www.youtube.com/@BCTeam_" target="_blank" rel="noopener" class="social-link" aria-label="YouTube">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            </a>
          </div>
        </div>

        <div class="footer-col">
          <h4>Native BC Apps</h4>
          <ul>
            <li><a href="/pages/rap.html">RAP — Autonomous AR ($539/mo)</a></li>
            <li><a href="/pages/creditcard-pro.html">TMC CreditCard Pro ($149/mo)</a></li>
            <li><a href="/pages/ezbankrec.html">TMC EZBankRec ($149/mo)</a></li>
            <li><a href="/pages/ezprepay.html">TMC EZPrePay — AP &amp; AR ($149/mo)</a></li>
            <li><a href="/pages/cardsense.html#agent-docs">TMC Agent Docs — AI AP ($249/mo)</a></li>
            <li><a href="/pages/cardsense.html#tmc-dms">TMC DMS — SharePoint ($199/mo)</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Implementations &amp; Rescue</h4>
          <ul>
            <li><a href="/pages/iaas.html">IaaS — $2,500/mo Subscription ERP</a></li>
            <li><a href="/pages/bc-rescue-audit.html">48-Hr Foundation Audit ($2,997)</a></li>
            <li><a href="/pages/bc-implementation.html">Turnkey BC Implementation</a></li>
            <li><a href="/pages/bc-optimization.html">BC Optimization &amp; Speed</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Company &amp; Tools</h4>
          <ul>
            <li><a href="/index.html#roi-calc">CFO Cash &amp; ROI Calculator</a></li>
            <li><a href="/pages/about.html">About Taylor McEachnie</a></li>
            <li><a href="/pages/blog.html">BC Knowledge Base (55+ Guides)</a></li>
            <li><a href="/pages/book.html">Book a Live BC Session</a></li>
            <li><a href="/pages/contact.html">Contact Us</a></li>
            <li><a href="/pages/privacy.html">Privacy &amp; CASL Compliance</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2026 BC TEAM — 1000228250 Ontario Inc. All Rights Reserved. &nbsp;|&nbsp; <a href="/pages/privacy.html">Privacy Policy</a></p>
        <p>Microsoft Certified Partner · AppSource ISV (Prefix <code>TMC</code>)</p>
      </div>
    </footer>`;
}

/* ── 3. GLOBAL 1-STEP BOOKING & TRIAGE MODAL ───────────── */
function ensureGlobalBookingModal() {
  if (document.getElementById('v3-global-booking-modal')) return;
  const wrap = document.createElement('div');
  wrap.className = 'v3-modal-backdrop';
  wrap.id = 'v3-global-booking-modal';
  wrap.innerHTML = `
    <div class="v3-modal-card" role="dialog" aria-modal="true" aria-labelledby="v3-modal-title">
      <button type="button" class="v3-modal-close" onclick="closeBookingModal()" aria-label="Close">✕</button>
      <div style="font-size:11px;font-weight:800;color:var(--bc-blue);text-transform:uppercase;letter-spacing:0.07em;margin-bottom:4px;">
        Direct Senior Triage · Zero Junior Sales Reps
      </div>
      <h3 id="v3-modal-title" style="font-family:'Plus Jakarta Sans',sans-serif;font-size:22px;font-weight:800;margin-bottom:6px;">
        15-Min Live BC Screen-Share
      </h3>
      <p style="font-size:13.5px;color:var(--slate-600);margin-bottom:16px;">
        Speak directly with 19-year BC architect Taylor McEachnie. Request a fast time window below or pick an exact calendar slot live.
      </p>

      <div class="v3-modal-tabs">
        <button type="button" class="v3-modal-tab active" id="v3-mtab-fast" onclick="switchModalTab('fast')">⚡ 30-Sec Priority Request</button>
        <button type="button" class="v3-modal-tab" id="v3-mtab-cal" onclick="switchModalTab('cal')">📅 Pick Exact Calendar Time</button>
      </div>

      <div id="v3-mpane-fast">
        <div style="font-size:12px;font-weight:700;color:var(--slate-700);">Preferred Time Window (EST):</div>
        <div class="v3-slot-grid" id="v3-slot-grid">
          <button type="button" class="v3-slot-btn active" onclick="pickV3Slot(this)">Tomorrow AM</button>
          <button type="button" class="v3-slot-btn" onclick="pickV3Slot(this)">Tomorrow PM</button>
          <button type="button" class="v3-slot-btn" onclick="pickV3Slot(this)">This Week AM</button>
          <button type="button" class="v3-slot-btn" onclick="pickV3Slot(this)">This Week PM</button>
          <button type="button" class="v3-slot-btn" onclick="pickV3Slot(this)">Next Tue / Thu</button>
          <button type="button" class="v3-slot-btn" onclick="pickV3Slot(this)">Email Me Times</button>
        </div>

        <form id="v3-fast-book-form" onsubmit="submitV3Booking(event)">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px;">
            <input type="text" class="v3-input" id="v3-bk-name" placeholder="Your Name *" required>
            <input type="email" class="v3-input" id="v3-bk-email" placeholder="Work Email *" required>
          </div>
          <select class="v3-input" id="v3-bk-erp" style="margin-bottom:10px;">
            <option value="Already running Business Central (Cloud)">Current ERP: Already running Business Central (Cloud)</option>
            <option value="Dynamics NAV / GP (Upgrading to BC)">Current ERP: Dynamics NAV / GP (Upgrading to BC)</option>
            <option value="QuickBooks / Sage / NetSuite (Evaluating IaaS)">Current ERP: QuickBooks / Sage / NetSuite (Evaluating IaaS)</option>
            <option value="Other ERP">Current ERP: Other</option>
          </select>
          <input type="text" class="v3-input" id="v3-bk-note" placeholder="Optional: # of users, AR balance, or #1 BC headache" style="margin-bottom:12px;">
          <input type="text" id="v3-bk-hp" name="website" style="display:none;" tabindex="-1" autocomplete="off">
          <button type="submit" class="v3-btn v3-btn-primary v3-btn-lg" id="v3-bk-submit" style="width:100%;">
            Send My Teams Invite Request →
          </button>
          <div id="v3-bk-err" style="display:none;color:#DC2626;font-size:12.5px;margin-top:8px;font-weight:600;"></div>
        </form>

        <div style="text-align:center;margin-top:12px;font-size:12px;color:var(--slate-500);">
          Want to lock an exact timestamp immediately?
          <button type="button" onclick="switchModalTab('cal')" style="background:none;border:none;color:var(--bc-blue);font-weight:700;cursor:pointer;text-decoration:underline;">Open Live Microsoft Calendar →</button>
        </div>
      </div>

      <div id="v3-mpane-cal" style="display:none;">
        <div style="border:1px solid var(--slate-200);border-radius:12px;background:#f8fafc;padding:32px 20px;text-align:center;">
          <p style="font-weight:800;margin:0 0 6px;">Pick a time on Taylor's live calendar</p>
          <p style="font-size:13px;color:var(--slate-500);margin:0 0 18px;">It opens in a new tab and shows only the times Taylor is free.</p>
          <a id="v3-ms-ext-link" href="${MS_BOOKING_RAP}" target="_blank" rel="noopener" class="v3-btn v3-btn-primary">Choose a Time &rarr;</a>
        </div>
      </div>
    </div>`;
  wrap.addEventListener('click', e => { if (e.target === wrap) closeBookingModal(); });
  document.body.appendChild(wrap);
}

let _currentBookingTopic = '15-Min Live BC Screen-Share';
let _currentBookingKey   = 'rap';

window.openBookingModal = function(topic, sessionKey) {
  ensureGlobalBookingModal();
  _currentBookingTopic = topic || '15-Min Live BC Screen-Share';
  _currentBookingKey   = sessionKey || (String(_currentBookingTopic).toLowerCase().includes('iaas') || String(_currentBookingTopic).toLowerCase().includes('audit') ? 'consulting' : 'rap');
  const titleEl = document.getElementById('v3-modal-title');
  if (titleEl) titleEl.textContent = _currentBookingTopic;

  const targetUrl = msBookingUrl(_currentBookingKey);
  const extLink = document.getElementById('v3-ms-ext-link');
  if (extLink) extLink.href = targetUrl;

  switchModalTab('fast');
  document.getElementById('v3-global-booking-modal').classList.add('open');
};

window.closeBookingModal = function() {
  const m = document.getElementById('v3-global-booking-modal');
  if (m) m.classList.remove('open');
};

window.switchModalTab = function(tab) {
  const isFast = tab === 'fast';
  document.getElementById('v3-mtab-fast')?.classList.toggle('active', isFast);
  document.getElementById('v3-mtab-cal')?.classList.toggle('active', !isFast);
  const pFast = document.getElementById('v3-mpane-fast');
  const pCal  = document.getElementById('v3-mpane-cal');
  if (pFast) pFast.style.display = isFast ? 'block' : 'none';
  if (pCal)  pCal.style.display  = isFast ? 'none'  : 'block';

  if (!isFast) {
    const extLink = document.getElementById('v3-ms-ext-link');
    if (extLink) extLink.href = msBookingUrl(_currentBookingKey);
  }
};

window.pickV3Slot = function(btn) {
  document.querySelectorAll('#v3-slot-grid .v3-slot-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
};

window.submitV3Booking = async function(e) {
  e.preventDefault();
  const name  = document.getElementById('v3-bk-name').value.trim();
  const email = document.getElementById('v3-bk-email').value.trim();
  const erp   = document.getElementById('v3-bk-erp').value;
  const note  = document.getElementById('v3-bk-note').value.trim();
  const hp    = document.getElementById('v3-bk-hp').value;
  const slot  = document.querySelector('#v3-slot-grid .v3-slot-btn.active')?.textContent || 'Flexible';
  const btn   = document.getElementById('v3-bk-submit');
  const errEl = document.getElementById('v3-bk-err');

  errEl.style.display = 'none';
  btn.disabled = true;
  btn.textContent = 'Sending Request…';

  const fullMessage =
    `Session Requested: ${_currentBookingTopic}\n` +
    `Preferred Window (EST): ${slot}\n` +
    `Current ERP: ${erp}\n` +
    `Page Source: ${window.location.pathname}\n` +
    (note ? `Context / Notes: ${note}\n` : '');

  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, message: fullMessage, website: hp })
    });

    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        access_key: W3F_KEY_CONTACT,
        subject: `🔥 Booking Request: ${_currentBookingTopic} — ${name}`,
        from_name: 'BC Team v3 Booking Modal',
        replyto: email,
        name,
        email,
        message: fullMessage
      })
    }).catch(() => {});

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      if (res.status === 400) {
        throw new Error(data.error || 'Please enter a valid name and work email.');
      }
    }

    const calUrl = msBookingUrl(_currentBookingKey);
    document.getElementById('v3-mpane-fast').innerHTML = `
      <div style="background:#F0FDF4;border:1px solid #BBF7D0;border-radius:14px;padding:22px;text-align:center;">
        <div style="font-size:28px;margin-bottom:6px;">✅</div>
        <h4 style="font-family:'Plus Jakarta Sans',sans-serif;font-size:18px;font-weight:800;color:#14532D;margin-bottom:6px;">
          Request Received, ${name.replace(/[<>&"']/g, '')}!
        </h4>
        <p style="font-size:13.5px;color:#166534;margin-bottom:14px;">
          Taylor's desk has your <strong>${slot} EST</strong> request for <strong>${_currentBookingTopic}</strong> and will send your Microsoft Teams invite shortly.
        </p>
        <a href="${calUrl}" target="_blank" rel="noopener" class="v3-btn v3-btn-primary v3-btn-sm">
          Or Lock Exact Time on Calendar Right Now ↗
        </a>
      </div>`;
  } catch (err) {
    errEl.textContent = err.message || 'Could not submit — please try again or use the Calendar tab.';
    errEl.style.display = 'block';
    btn.disabled = false;
    btn.textContent = 'Send My Teams Invite Request →';
  }
};

/* ── 4. AUTOMATIC CONTEXTUAL BLOG CONVERSION ENGINE ────── */
(function initBlogConversionEngine() {
  document.addEventListener('DOMContentLoaded', () => {
    const path = window.location.pathname || '';
    if (!path.includes('/pages/blog/') || path.endsWith('/blog.html')) return;
    if (document.querySelector('.v3-blog-trap')) return;

    const pageText = ((document.title || '') + ' ' + (document.querySelector('h1')?.textContent || '')).toLowerCase();
    const slug = path.split('/').pop().replace(/\.html$/, '') || 'blog-post';

    let cfg = {
      magnet: 'bc-optimization',
      badge: '⚡ 48-Hr BC Diagnostic + Free 12-Point Checklist',
      price: '$2,997 Audit · 100% Credited',
      headline: 'Not sure if your Business Central setup is silently leaking cash?',
      body: 'Unlock our 12-Point Business Central Foundation Health Check PDF — or have 19-year BC architect Taylor McEachnie inspect your COA, Dimensions, and Posting Groups in 48 hours.',
      ctaBtn: 'Email Me the Free Checklist →',
      productLink: '/pages/bc-rescue-audit.html',
      productLabel: 'See 48-Hr Foundation Audit ($2,997) →',
      modalTopic: '48-Hr BC Foundation Audit Triage'
    };

    if (/credit card|corporate card|amex|visa|expense report/.test(pageText)) {
      cfg = {
        magnet: 'cardsense',
        badge: '💳 TMC CreditCard Pro · Native BC Credit Card Subledger',
        price: '$149/mo · 1-Day Install',
        headline: 'Still treating corporate credit cards as negative Bank Accounts in BC?',
        body: 'TMC CreditCard Pro adds Credit Card directly to BC Account Type dropdowns with positive Balance Owed, 4-tier auto-GL coding, and Multi-Job splits. Grab the Month-End Close Checklist:',
        ctaBtn: 'Send Me the Close Checklist →',
        productLink: '/pages/creditcard-pro.html',
        productLabel: 'Explore TMC CreditCard Pro ($149/mo) →',
        modalTopic: '15-Min TMC CreditCard Pro Live Demo'
      };
    } else if (/bank rec|reconcil|check ledger|statement import|cash receipt/.test(pageText)) {
      cfg = {
        magnet: 'cardsense',
        badge: '🧮 TMC EZBankRec · Classic NAV Math + CSV Auto-Match',
        price: '$149/mo · 1-Day Install',
        headline: 'Miss Classic Dynamics NAV Bank Rec clarity inside modern Business Central?',
        body: 'TMC EZBankRec blends the Classic Statement-to-Book balancing bar and Spacebar checkoff with CSV/Excel auto-match, 1:N lump batch matching, and APP-ID traceability:',
        ctaBtn: 'Send Me the Close Checklist →',
        productLink: '/pages/ezbankrec.html',
        productLabel: 'Explore TMC EZBankRec ($149/mo) →',
        modalTopic: '15-Min TMC EZBankRec Live Demo'
      };
    } else if (/prepay|deposit|milestone|purchase order/.test(pageText)) {
      cfg = {
        magnet: 'bc-optimization',
        badge: '🔓 TMC EZPrePay · Flexible PO & Sales Order Deposits',
        price: '$149/mo · AP + AR Included',
        headline: 'Tired of Business Central freezing orders the moment a deposit posts?',
        body: 'TMC EZPrePay unlocks exact $, %, and selected-line prepayments, partial deposit credit memos, live order edits, 30/40/30 schedules, and unpaid-shipment gating:',
        ctaBtn: 'Email Me the BC Checklist →',
        productLink: '/pages/ezprepay.html',
        productLabel: 'Explore TMC EZPrePay ($149/mo) →',
        modalTopic: '15-Min TMC EZPrePay Live Demo'
      };
    } else if (/receivable|\bar\b|\bdso\b|collections|reminder|overdue|cash flow|statement/.test(pageText)) {
      cfg = {
        magnet: 'rap',
        badge: '💰 RAP · Autonomous AR Agent Inside Business Central',
        price: '$539/mo · Live in 1 Day',
        headline: 'Still chasing overdue BC invoices & statements manually?',
        body: 'RAP automates scheduled statements (with original PDF invoices attached), 30/60/90-day escalations, and real-time 90-day cash forecasting directly inside BC. Get our Manual AR Cost Guide:',
        ctaBtn: 'Unlock Free AR Cost Guide →',
        productLink: '/pages/rap.html',
        productLabel: 'See RAP AR Automation (15% DSO Cut) →',
        modalTopic: '15-Min RAP Autonomous AR Demo'
      };
    } else if (/quickbooks|dynamics gp|\bnav\b|migrat|implement|switch|partner|cost|budget|worth it/.test(pageText)) {
      cfg = {
        magnet: 'iaas',
        badge: '🏗️ Implementation-as-a-Service (IaaS) · Skip the $100k SOW',
        price: 'From $2,500/mo All-Inclusive',
        headline: 'Planning a Business Central migration or tired of $100k+ partner quotes?',
        body: 'BC Team IaaS packages senior Business Central implementation, clean data migration, training, and ongoing optimization into one predictable $2,500/mo plan. Grab the Readiness Checklist:',
        ctaBtn: 'Get the BC Readiness Checklist →',
        productLink: '/pages/iaas.html',
        productLabel: 'Compare $2,500/mo IaaS vs. Big VARs →',
        modalTopic: '15-Min IaaS ($2,500/mo) Eligibility Check'
      };
    }

    const articleRoot = document.querySelector('article') || document.querySelector('.prose') || document.querySelector('main');
    if (!articleRoot) return;
    const paragraphs = Array.from(articleRoot.querySelectorAll('p')).filter(p => p.textContent.trim().length > 60);
    const anchorP = paragraphs[Math.min(2, paragraphs.length - 1)];
    if (!anchorP) return;

    const trap = document.createElement('div');
    trap.className = 'v3-blog-trap';
    trap.innerHTML = `
      <div class="v3-blog-trap-top">
        <span class="v3-blog-trap-badge">${cfg.badge}</span>
        <span style="font-size:11px;background:rgba(255,255,255,0.12);padding:3px 9px;border-radius:999px;font-weight:700;">${cfg.price}</span>
      </div>
      <h3>${cfg.headline}</h3>
      <p>${cfg.body}</p>
      <form class="v3-blog-trap-form" id="v3-blog-trap-form">
        <input type="text" name="name" placeholder="First name" style="max-width:170px;">
        <input type="email" name="email" placeholder="Work email *" required>
        <input type="text" name="website" style="display:none;" tabindex="-1" autocomplete="off">
        <button type="submit" class="v3-btn v3-btn-primary v3-btn-sm">${cfg.ctaBtn}</button>
      </form>
      <div id="v3-blog-trap-msg" style="display:none;margin-top:10px;font-size:13px;"></div>
      <div class="v3-blog-trap-links">
        <a href="${cfg.productLink}">${cfg.productLabel}</a>
        <button type="button" onclick="openBookingModal('${cfg.modalTopic.replace(/'/g, "\\'")}')">Or Book 15-Min Live BC Screen-Share →</button>
      </div>`;

    anchorP.insertAdjacentElement('afterend', trap);

    const form = trap.querySelector('#v3-blog-trap-form');
    const msg  = trap.querySelector('#v3-blog-trap-msg');
    form.addEventListener('submit', async function(e) {
      e.preventDefault();
      const email = form.elements['email'].value.trim();
      const name  = form.elements['name'].value.trim();
      const website = form.elements['website'].value;
      const btn = form.querySelector('button[type="submit"]');
      if (!email) return;

      btn.disabled = true;
      btn.textContent = 'Unlocking…';

      try {
        const r = await fetch('/api/leads', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, name, leadMagnet: cfg.magnet, postSlug: slug, website })
        });
        const data = await r.json();
        if (!r.ok) throw new Error(data.error || 'Please check your email address.');
        form.outerHTML = `
          <div style="background:rgba(68,188,52,0.16);border:1px solid rgba(68,188,52,0.45);border-radius:10px;padding:14px 16px;color:#DCFCE7;font-size:13.5px;">
            <strong>✓ Unlocked!</strong> Check your inbox or grab your copy directly:
            <a href="${data.downloadUrl}" target="_blank" rel="noopener" style="color:#86EFAC;font-weight:800;margin-left:8px;text-decoration:underline;">Download PDF Guide →</a>
          </div>`;
      } catch (err) {
        msg.style.display = 'block';
        msg.style.color = '#FCA5A5';
        msg.textContent = err.message || 'Could not unlock right now. Please try again.';
        btn.disabled = false;
        btn.textContent = cfg.ctaBtn;
      }
    });
  });
})();

/* ── 5. SITEWIDE SMART EXIT-INTENT ─────────────────────── */
(function initExitIntent() {
  const path = window.location.pathname || '';
  if (path.includes('/book') || path.includes('/privacy') || path.includes('/admin')) return;

  let fired = false;
  const STORAGE_KEY = 'bc_ei_v3_dismissed';

  function alreadyDismissed() {
    try { return sessionStorage.getItem(STORAGE_KEY) === '1'; } catch (e) { return false; }
  }
  function dismiss() {
    try { sessionStorage.setItem(STORAGE_KEY, '1'); } catch (e) {}
  }

  function injectOverlay() {
    if (fired || alreadyDismissed()) return;
    if (document.getElementById('v3-global-booking-modal')?.classList.contains('open')) return;
    fired = true;

    const slug = path === '/' || path === '/index.html' ? 'homepage-exit' : path.replace(/^\/+|\/+$/g, '').replace(/\//g, '-');
    const div = document.createElement('div');
    div.className = 'ei-overlay';
    div.id = 'ei-overlay';
    div.innerHTML = `
      <div class="ei-box" role="dialog" aria-modal="true" aria-label="Free Business Central Diagnostic Checklist">
        <button class="ei-close" id="ei-close" aria-label="Close">✕</button>
        <div class="ei-icon">📋</div>
        <h3>Before you leave — grab the 12-Point BC Cash &amp; Close Checklist</h3>
        <p>Used by North American CFOs &amp; Controllers to spot hidden Business Central posting errors, slow bank recs, and manual AR cash leaks in 5 minutes.</p>
        <div class="ei-form" id="ei-form">
          <input type="text" id="ei-name" placeholder="Your first name" autocomplete="given-name">
          <input type="email" id="ei-email" placeholder="Work email *" autocomplete="email" required>
          <div class="ei-consent">
            <input type="checkbox" id="ei-consent-cb" checked>
            <label for="ei-consent-cb">Send me the PDF checklist and occasional Business Central insights from BC Team. <a href="/pages/privacy.html" target="_blank">Privacy policy</a>. Unsubscribe anytime.</label>
          </div>
          <button class="v3-btn v3-btn-primary" id="ei-submit" style="width:100%;">Unlock Free PDF Checklist →</button>
        </div>
        <div class="ei-skip"><button id="ei-skip">No thanks, I'll pass</button></div>
      </div>`;
    document.body.appendChild(div);

    document.getElementById('ei-close').onclick = closeEI;
    document.getElementById('ei-skip').onclick  = closeEI;
    div.addEventListener('click', e => { if (e.target === div) closeEI(); });
    document.getElementById('ei-submit').onclick = submitEI;

    requestAnimationFrame(() => { div.classList.add('visible'); });

    async function submitEI() {
      const name    = (document.getElementById('ei-name')?.value || '').trim();
      const email   = (document.getElementById('ei-email')?.value || '').trim();
      const consent = document.getElementById('ei-consent-cb')?.checked;
      if (!email || !consent) {
        alert('Please enter your work email and confirm the consent checkbox.');
        return;
      }
      const btn = document.getElementById('ei-submit');
      btn.disabled = true;
      btn.textContent = 'Unlocking…';

      try {
        const r = await fetch('/api/leads', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, name, leadMagnet: 'rap', postSlug: slug, website: '' })
        });
        const data = await r.json().catch(() => ({}));
        const dl = data.downloadUrl || CHECKLIST_URL;
        const form = document.getElementById('ei-form');
        const skip = document.querySelector('.ei-skip');
        if (form) {
          form.innerHTML = `
            <div class="ei-success">
              <h4>✓ Unlocked &amp; Sent!</h4>
              <p style="margin-bottom:14px;">Your copy is on its way to ${email.replace(/[<>&"']/g, '')} — or open it immediately below:</p>
              <a href="${dl}" target="_blank" rel="noopener" class="v3-btn v3-btn-green v3-btn-sm">Download PDF Now →</a>
            </div>`;
        }
        if (skip) skip.style.display = 'none';
        dismiss();
      } catch (err) {
        btn.disabled = false;
        btn.textContent = 'Unlock Free PDF Checklist →';
      }
    }
  }

  function closeEI() {
    dismiss();
    const ov = document.getElementById('ei-overlay');
    if (ov) { ov.classList.remove('visible'); setTimeout(() => ov.remove(), 300); }
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (alreadyDismissed()) return;
    document.addEventListener('mouseleave', e => {
      if (e.clientY < 8) injectOverlay();
    });
  });
})();

/* ── 6. ANALYTICS & TRACKING ───────────────────────────── */
(function injectTracking() {
  if (GA4_ID && GA4_ID !== 'G-XXXXXXXXXX') {
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    function gtag(){ dataLayer.push(arguments); }
    gtag('js', new Date());
    gtag('config', GA4_ID);
    window.gtag = gtag;
  }
  if (CLARITY_ID && CLARITY_ID !== 'XXXXXXXXXX') {
    (function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    t=l.createElement(r);t.async=1;t.src='https://www.clarity.ms/tag/'+i;
    y=l.getElementsByTagName('script')[0];y.parentNode.insertBefore(t,y);
    })(window,document,'clarity','script',CLARITY_ID);
  }
  if (LI_PARTNER && LI_PARTNER !== 'XXXXXXX') {
    window._linkedin_partner_id = LI_PARTNER;
    window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
    window._linkedin_data_partner_ids.push(LI_PARTNER);
    (function(l){if(!l){window.lintrk=function(a,b){window.lintrk.q.push([a,b])};window.lintrk.q=[]}
    var s=document.getElementsByTagName('script')[0];var b=document.createElement('script');
    b.type='text/javascript';b.async=true;b.src='https://snap.licdn.com/li.lms-analytics/insight.min.js';
    s.parentNode.insertBefore(b,s);})(window.lintrk);
  }
})();

/* ── 7. CONTACT FORM HANDLER ───────────────────────────── */
function initContactForm(formId) {
  const form = document.getElementById(formId);
  if (!form) return;
  form.addEventListener('submit', async function(e) {
    e.preventDefault();
    const btn = form.querySelector('button[type=submit]');
    const consent = form.querySelector('input[name=consent]');
    if (consent && !consent.checked) {
      alert('Please accept the consent checkbox to continue.');
      return;
    }
    const orig = btn.textContent;
    btn.disabled = true;
    btn.textContent = 'Sending…';

    const data = {};
    new FormData(form).forEach((v, k) => { data[k] = v; });

    const compiledMsg =
      `Company: ${data.company || 'N/A'}\n` +
      `Phone: ${data.phone || 'N/A'}\n` +
      `Topic: ${data.service || data.subject || 'General Inquiry'}\n\n` +
      `${data.message || ''}`;

    try {
      const apiRes = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.name || 'Website Visitor',
          email: data.email || '',
          message: compiledMsg,
          website: data.botcheck || ''
        })
      });

      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(Object.assign({}, data, {
          access_key: W3F_KEY_CONTACT,
          from_name: 'BC Team Website Contact'
        }))
      }).catch(() => {});

      if (!apiRes.ok && apiRes.status === 400) {
        throw new Error('Validation failed');
      }

      form.innerHTML = '<div style="text-align:center;padding:36px 0;"><div style="font-size:48px;margin-bottom:16px;">✅</div><h3 style="font-family:\'Plus Jakarta Sans\',sans-serif;font-weight:800;font-size:22px;margin-bottom:8px;">Message received!</h3><p style="color:#64748B;">Taylor personally reviews every inquiry and will get back to you within 1 business day.</p></div>';
    } catch (err) {
      btn.disabled = false;
      btn.textContent = orig;
      alert('Please check your name, email, and message — or email bc@bcteam1.com directly.');
    }
  });
}
