/**
 * NorthBridge CyberAI Summit 2027 — Application Logic
 * - Bilingual FR / EN switcher (FR primary) with localStorage persistence
 * - Light / Dark mode toggle
 * - Countdown to January 30, 2027, 08:30 Morocco time
 * - Interactive programme: day / track filters + .ics calendar export
 * - People tabs (experts, jury, CTF team, mentors)
 * - Competitions, Talk & Show, pricing, partners, team, budget renderers
 * - Registration forms (member rows built once), digital badge preview
 * - Tabs, FAQ accordion, scroll spy, mobile drawer
 * - Forms: validation, endpoint POST, confirmation modal
 * Facts: NorthBridge_CyberAI_Summit_2027_Dossier_Final (16 December 2026).
 */
(function () {
  'use strict';

  var config = window.NB_SUMMIT_CONFIG || {};
  var dictionaries = window.NB_SUMMIT_TRANSLATIONS || {};
  var state = {
    lang: 'fr',
    theme: 'dark',
    openFaq: 0,
    lastSummary: null,
    lastFocus: null,
    countdownTimer: null,
    progDay: 'all',
    progTrack: 'all',
    badgeRefs: {}
  };

  /* --------------------------------------------------------------------------
     Helpers
  -------------------------------------------------------------------------- */
  function getByPath(obj, path) {
    return path.split('.').reduce(function (acc, key) {
      return acc && acc[key] !== undefined ? acc[key] : undefined;
    }, obj);
  }

  function dict() {
    return dictionaries[state.lang] || dictionaries.fr || dictionaries.en || {};
  }

  function t(path) {
    var val = getByPath(dict(), path);
    if (val !== undefined) return val;
    var fallback = getByPath(dictionaries.fr || {}, path);
    return fallback !== undefined ? fallback : path;
  }

  function escapeHtml(value) {
    return String(value === undefined || value === null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function $(selector, root) {
    return (root || document).querySelector(selector);
  }

  function $all(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }

  function safeStorageGet(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }

  function safeStorageSet(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* ignore */ }
  }

  var keys = config.storageKeys || { theme: 'nb_theme', lang: 'nb_lang' };

  /* --------------------------------------------------------------------------
     Theme
  -------------------------------------------------------------------------- */
  function initTheme() {
    var saved = safeStorageGet(keys.theme);
    if (saved === 'light' || saved === 'dark') {
      state.theme = saved;
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
      state.theme = 'light';
    } else {
      state.theme = 'dark';
    }
    applyTheme(state.theme);
  }

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    safeStorageSet(keys.theme, theme);
  }

  function setupThemeToggle() {
    var btn = $('#theme-toggle');
    if (!btn) return;
    btn.addEventListener('click', function () {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });
  }

  /* --------------------------------------------------------------------------
     Language
  -------------------------------------------------------------------------- */
  function initLang() {
    var saved = safeStorageGet(keys.lang);
    state.lang = saved === 'en' ? 'en' : 'fr';
    applyLanguage(state.lang);
  }

  function applyLanguage(lang) {
    state.lang = lang === 'en' ? 'en' : 'fr';
    document.documentElement.lang = state.lang;
    safeStorageSet(keys.lang, state.lang);

    $all('[data-lang-opt]').forEach(function (el) {
      el.classList.toggle('active', el.getAttribute('data-lang-opt') === state.lang);
    });

    $all('[data-i18n]').forEach(function (el) {
      var val = getByPath(dict(), el.getAttribute('data-i18n'));
      if (typeof val === 'string') el.textContent = val;
    });

    $all('[data-i18n-placeholder]').forEach(function (el) {
      var val = getByPath(dict(), el.getAttribute('data-i18n-placeholder'));
      if (typeof val === 'string') el.setAttribute('placeholder', val);
    });

    $all('[data-i18n-aria]').forEach(function (el) {
      var val = getByPath(dict(), el.getAttribute('data-i18n-aria'));
      if (typeof val === 'string') el.setAttribute('aria-label', val);
    });

    $all('[data-i18n-title]').forEach(function (el) {
      var val = getByPath(dict(), el.getAttribute('data-i18n-title'));
      if (typeof val === 'string') el.setAttribute('title', val);
    });

    $all('[data-i18n-alt]').forEach(function (el) {
      var val = getByPath(dict(), el.getAttribute('data-i18n-alt'));
      if (typeof val === 'string') el.setAttribute('alt', val);
    });

    var title = t('meta.title');
    if (typeof title === 'string') document.title = title;
    var desc = $('meta[name="description"]');
    if (desc) desc.setAttribute('content', t('meta.description'));

    var menuBtn = $('#mobile-menu-btn');
    if (menuBtn) {
      var isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-label', t(isOpen ? 'nav.menuClose' : 'nav.menuOpen'));
    }

    renderAll();
    updateSubmitButtons();
  }

  function setupLangToggle() {
    var btn = $('#lang-toggle');
    if (!btn) return;
    btn.addEventListener('click', function () {
      applyLanguage(state.lang === 'fr' ? 'en' : 'fr');
    });
  }

  /* --------------------------------------------------------------------------
     Config-driven links
  -------------------------------------------------------------------------- */
  function applyConfigLinks() {
    if (config.mainSiteUrl) {
      $all('[data-main-site]').forEach(function (a) { a.href = config.mainSiteUrl; });
    }
    if (config.instagramUrl) {
      $all('[data-instagram-link]').forEach(function (a) { a.href = config.instagramUrl; });
    }
    if (config.contactEmail) {
      $all('[data-contact-email]').forEach(function (a) {
        a.href = 'mailto:' + config.contactEmail;
        a.textContent = config.contactEmail;
      });
    }
  }

  /* --------------------------------------------------------------------------
     Renderers (re-run on every language change)
  -------------------------------------------------------------------------- */
  function renderAll() {
    renderTicker();
    renderStats();
    renderProgram();
    renderPeople();
    renderCompetitions();
    renderTalkShow();
    renderPhases();
    renderPricing();
    renderSponsors();
    renderTeam();
    renderBudget();
    renderVolunteers();
    renderVenueFacts();
    renderFaq();
    updateBadgePreview();
  }

  function renderTicker() {
    var wrap = $('#hero-ticker');
    if (!wrap) return;
    var items = dict().hero && dict().hero.liveItems ? dict().hero.liveItems : [];
    wrap.innerHTML = items.map(function (item) {
      return '<span class="ticker-item">' + escapeHtml(item) + '</span>';
    }).join('');
  }

  function renderStats() {
    var wrap = $('#stats-grid');
    if (!wrap) return;
    var items = dict().stats || [];
    wrap.innerHTML = items.map(function (s) {
      return '<div class="stat-cell">' +
        '<span class="stat-value">' + escapeHtml(s.value) + '</span>' +
        '<span class="stat-label">' + escapeHtml(s.label) + '</span>' +
        '<span class="stat-sub">' + escapeHtml(s.sub) + '</span>' +
        '</div>';
    }).join('');
  }

  /* ----- Programme: filterable timeline ----- */
  function trackLabel(track) {
    var map = { ai: 'program.trackAi', cyber: 'program.trackCyber', show: 'program.trackShow', core: 'program.trackCore' };
    return t(map[track] || 'program.trackCore');
  }

  function renderProgram() {
    var p = dict().program;
    var wrap = $('#program-timeline');
    if (!p || !wrap) return;

    var sessions = (p.sessions || []).filter(function (s) {
      var dayOk = state.progDay === 'all' || s.day === state.progDay;
      var trackOk = state.progTrack === 'all' || s.track === state.progTrack;
      return dayOk && trackOk;
    });

    if (!sessions.length) {
      wrap.innerHTML = '<p class="prog-empty">' + escapeHtml(p.empty || '') + '</p>';
      return;
    }

    var days = [
      { key: 'day1', label: p.day1Label, venue: p.day1Venue },
      { key: 'day2', label: p.day2Label, venue: p.day2Venue }
    ];
    var html = '';
    days.forEach(function (d) {
      var list = sessions.filter(function (s) { return s.day === d.key; });
      if (!list.length) return;
      html += '<div class="prog-day-group">' +
        '<div class="prog-day-head"><span class="prog-day-dot" aria-hidden="true"></span>' +
        '<h3>' + escapeHtml(d.label) + '</h3>' +
        (d.venue ? '<span class="prog-day-venue">' + escapeHtml(d.venue) + '</span>' : '') +
        '</div>' +
        '<div class="prog-day-list">';
      list.forEach(function (s) {
        html += '<article class="prog-item track-' + escapeHtml(s.track) + (s.sig ? ' is-sig' : '') + '">' +
          '<div class="prog-time">' + escapeHtml(s.start + ' – ' + s.end) + '</div>' +
          '<div class="prog-body">' +
          '<div class="prog-tags"><span class="track-pill track-pill-' + escapeHtml(s.track) + '">' + escapeHtml(trackLabel(s.track)) + '</span></div>' +
          '<h4 class="prog-title">' + escapeHtml(s.title) + '</h4>' +
          (s.speaker ? '<span class="prog-speaker">' + escapeHtml(s.speaker) + '</span>' : '') +
          (s.desc ? '<p class="prog-desc">' + escapeHtml(s.desc) + '</p>' : '') +
          '</div>' +
          '<button type="button" class="cal-btn" data-cal-id="' + escapeHtml(s.id) + '" aria-label="' + escapeHtml(t('program.addCalAria') + ' — ' + s.title) + '">' +
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="3"></rect><path d="M16 2v4M8 2v4M3 10h18"></path><path d="M12 14v5M9.5 16.5h5"></path></svg>' +
          '<span>' + escapeHtml(t('program.addCal')) + '</span>' +
          '</button>' +
          '</article>';
      });
      html += '</div></div>';
    });
    wrap.innerHTML = html;
  }

  function setupProgramFilters() {
    $all('[data-prog-day]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.progDay = btn.getAttribute('data-prog-day') || 'all';
        $all('[data-prog-day]').forEach(function (b) {
          var on = b === btn;
          b.classList.toggle('active', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        renderProgram();
      });
    });
    $all('[data-prog-track]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.progTrack = btn.getAttribute('data-prog-track') || 'all';
        $all('[data-prog-track]').forEach(function (b) {
          var on = b === btn;
          b.classList.toggle('active', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        renderProgram();
      });
    });
  }

  function icsEscape(value) {
    return String(value || '')
      .replace(/\\/g, '\\\\')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,')
      .replace(/\r?\n/g, '\\n');
  }

  function icsStampUtc(date) {
    function pad(n) { return n < 10 ? '0' + n : String(n); }
    return date.getUTCFullYear() + pad(date.getUTCMonth() + 1) + pad(date.getUTCDate()) +
      'T' + pad(date.getUTCHours()) + pad(date.getUTCMinutes()) + pad(date.getUTCSeconds()) + 'Z';
  }

  function buildIcs(session) {
    var date = String(session.date || '').replace(/-/g, '');
    var start = date + 'T' + String(session.start || '09:00').replace(':', '') + '00';
    var end = date + 'T' + String(session.end || '10:00').replace(':', '') + '00';
    var lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//NorthBridge//CyberAI Summit 2027//FR',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      'UID:nb27-' + icsEscape(session.id) + '@northbridge.ma',
      'DTSTAMP:' + icsStampUtc(new Date()),
      'DTSTART;TZID=Africa/Casablanca:' + start,
      'DTEND;TZID=Africa/Casablanca:' + end,
      'SUMMARY:' + icsEscape('NB Summit 2027 — ' + session.title),
      'DESCRIPTION:' + icsEscape(session.desc || ''),
      'LOCATION:' + icsEscape('Hôtel Barceló Tanger, 43 Avenue Mohammed VI, Tangier, Morocco'),
      'END:VEVENT',
      'END:VCALENDAR'
    ];
    return lines.join('\r\n') + '\r\n';
  }

  function downloadSessionIcs(id) {
    var p = dict().program;
    if (!p) return;
    var session = (p.sessions || []).filter(function (s) { return s.id === id; })[0];
    if (!session) return;
    var blob = new Blob([buildIcs(session)], { type: 'text/calendar;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'nb27-' + session.id + '.ics';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }

  function setupCalendarButtons() {
    var wrap = $('#program-timeline');
    if (!wrap) return;
    wrap.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('[data-cal-id]') : null;
      if (!btn) return;
      downloadSessionIcs(btn.getAttribute('data-cal-id'));
    });
  }

  /* ----- People (experts, jury, CTF team, mentors) ----- */
  function initials(name) {
    var clean = String(name || '').replace(/^(Pr\.|Prof\.|Dr\.|M\.|Mme|Un |Une |Le |La )\s*/i, '').trim();
    var parts = clean.split(/\s+/).filter(Boolean);
    if (!parts.length) return 'NB';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
  }

  function personCard(p) {
    return '<article class="person-card">' +
      '<div class="person-head">' +
      '<span class="person-avatar" aria-hidden="true">' + escapeHtml(initials(p.name)) + '</span>' +
      '<div class="person-id"><h4 class="person-name">' + escapeHtml(p.name) + '</h4>' +
      '<span class="person-org">' + escapeHtml(p.org) + '</span></div>' +
      '</div>' +
      '<div class="speaker-tags"><span class="person-role">' + escapeHtml(p.role) + '</span>' +
      (p.tag ? '<span class="confirm-badge">' + escapeHtml(p.tag) + '</span>' : '') + '</div>' +
      '<p class="person-focus">' + escapeHtml(p.focus) + '</p>' +
      '</article>';
  }

  function renderPeople() {
    var d = dict();
    var groups = d.people && d.people.groups ? d.people.groups : {};
    var map = { experts: '#experts-grid', jury: '#jury-grid', ctf: '#ctfteam-grid', mentors: '#mentors-grid' };
    Object.keys(map).forEach(function (key) {
      var wrap = $(map[key]);
      if (!wrap) return;
      var g = groups[key];
      wrap.innerHTML = g ? (g.items || []).map(personCard).join('') : '';
    });
  }

  /* ----- Competitions ----- */
  function renderCompetitions() {
    var c = dict().comp;
    if (!c) return;

    if (c.ctf) {
      var facts = $('#ctf-facts');
      if (facts) {
        facts.innerHTML = (c.ctf.facts || []).map(function (f) {
          return '<li><span class="fact-k">' + escapeHtml(f.k) + '</span><span class="fact-v">' + escapeHtml(f.v) + '</span></li>';
        }).join('');
      }
      var cats = $('#ctf-cats');
      if (cats) {
        cats.innerHTML = (c.ctf.cats || []).map(function (cat) {
          return '<div class="cat-item"><strong>' + escapeHtml(cat.name) + '</strong><span>' + escapeHtml(cat.desc) + '</span></div>';
        }).join('');
      }
      var rules = $('#ctf-rules');
      if (rules) {
        rules.innerHTML = (c.ctf.rules || []).map(function (r) {
          return '<li>' + escapeHtml(r) + '</li>';
        }).join('');
      }
    }

    if (c.hack) {
      var hfacts = $('#hack-facts');
      if (hfacts) {
        hfacts.innerHTML = (c.hack.facts || []).map(function (f) {
          return '<li><span class="fact-k">' + escapeHtml(f.k) + '</span><span class="fact-v">' + escapeHtml(f.v) + '</span></li>';
        }).join('');
      }
      var tracks = $('#hack-tracks');
      if (tracks) {
        tracks.innerHTML = (c.hack.tracks || []).map(function (tr) {
          return '<div class="track-item">' +
            '<span class="track-tag">' + escapeHtml(tr.tag) + '</span>' +
            '<h5>' + escapeHtml(tr.name) + '</h5>' +
            '<p><span class="track-label">' + escapeHtml(c.hack.problemLabel) + '</span>' + escapeHtml(tr.problem) + '</p>' +
            '<p><span class="track-label">' + escapeHtml(c.hack.deliverableLabel) + '</span>' + escapeHtml(tr.deliverable) + '</p>' +
            '</div>';
        }).join('');
      }
      var evalList = $('#hack-eval');
      if (evalList) {
        evalList.innerHTML = (c.hack.eval || []).map(function (ev) {
          return '<li class="eval-item">' +
            '<div class="eval-top"><span>' + escapeHtml(ev.name) + '</span><strong>' + escapeHtml(ev.weight) + '%</strong></div>' +
            '<div class="eval-bar"><span style="width:' + Number(ev.weight || 0) + '%"></span></div>' +
            '</li>';
        }).join('');
      }
    }

    var prizes = $('#prizes-grid');
    if (prizes) {
      prizes.innerHTML = (c.prizes || []).map(function (pz) {
        var trophy = pz.trophy
          ? '<svg class="prize-trophy" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path></svg>'
          : '';
        return '<article class="prize-card' + (pz.trophy ? ' is-first' : '') + '">' +
          '<div class="prize-top"><span class="prize-place">' + escapeHtml(pz.place) + '</span>' + trophy + '</div>' +
          '<span class="prize-comp">' + escapeHtml(pz.comp) + '</span>' +
          '<strong class="prize-amount">' + escapeHtml(pz.amount) + '</strong>' +
          '<span class="prize-sponsor">' + escapeHtml(pz.sponsor) + '</span>' +
          '</article>';
      }).join('');
    }

    var certs = $('#certs-grid');
    if (certs) {
      certs.innerHTML = (c.certs || []).map(function (ct) {
        return '<article class="cert-card">' +
          '<span class="cert-who">' + escapeHtml(ct.who) + '</span>' +
          '<strong class="cert-type">' + escapeHtml(ct.type) + '</strong>' +
          '<span class="cert-how">' + escapeHtml(ct.how) + '</span>' +
          '</article>';
      }).join('');
    }
  }

  /* ----- Talk & Show Project ----- */
  function renderTalkShow() {
    var ts = dict().talkShow;
    if (!ts) return;
    var facts = $('#talkshow-facts');
    if (facts) {
      facts.innerHTML = (ts.facts || []).map(function (f) {
        return '<li><span class="fact-k">' + escapeHtml(f.k) + '</span><span class="fact-v">' + escapeHtml(f.v) + '</span></li>';
      }).join('');
    }
    var steps = $('#talkshow-steps');
    if (steps) {
      steps.innerHTML = (ts.steps || []).map(function (st) {
        return '<li class="step-item"><span class="step-num" aria-hidden="true">' + escapeHtml(st.n) + '</span><p>' + escapeHtml(st.text) + '</p></li>';
      }).join('');
    }
  }

  /* ----- Registration timeline, pricing, volunteers ----- */
  function renderPhases() {
    var wrap = $('#phase-timeline');
    if (!wrap) return;
    var phases = dict().reg && dict().reg.phases ? dict().reg.phases : [];
    wrap.innerHTML = phases.map(function (ph) {
      return '<li class="phase-step">' +
        '<span class="phase-num">' + escapeHtml(ph.step) + '</span>' +
        '<div class="phase-card">' +
        '<span class="phase-dates">' + escapeHtml(ph.dates) + '</span>' +
        '<h4>' + escapeHtml(ph.title) + '</h4>' +
        '<p>' + escapeHtml(ph.desc) + '</p>' +
        '</div></li>';
    }).join('');
  }

  function renderPricing() {
    var wrap = $('#pricing-grid');
    if (!wrap) return;
    var pricing = dict().reg && dict().reg.pricing ? dict().reg.pricing : [];
    wrap.innerHTML = pricing.map(function (pr) {
      return '<article class="price-card price-card-' + escapeHtml(pr.key) + '">' +
        '<div class="price-card-top"><span class="price-name">' + escapeHtml(pr.name) + '</span>' +
        '<strong class="price-tag">' + escapeHtml(pr.price) + '</strong></div>' +
        '<p class="price-desc">' + escapeHtml(pr.desc) + '</p>' +
        '<span class="price-revenue">' + escapeHtml(pr.revenue) + '</span>' +
        '</article>';
    }).join('');
  }

  function renderVolunteers() {
    var v = dict().vol;
    if (!v) return;
    var roles = $('#vol-roles');
    if (roles) {
      roles.innerHTML = (v.roles || []).map(function (r) {
        return '<li class="vol-role"><strong>' + escapeHtml(r.name) + '</strong><span>' + escapeHtml(r.desc) + '</span></li>';
      }).join('');
    }
    var sources = $('#vol-sources');
    if (sources) {
      sources.innerHTML = (v.sources || []).map(function (s) {
        return '<span class="vol-source">' + escapeHtml(s) + '</span>';
      }).join('');
    }
  }

  /* ----- Partners ----- */
  function renderSponsors() {
    var s = dict().partners;
    if (!s) return;

    var tiers = $('#partner-tiers');
    if (tiers) {
      tiers.innerHTML = (s.tiers || []).map(function (tier) {
        var sponsors = (tier.sponsors || []).map(function (sp) {
          return '<li class="tier-sponsor"><strong>' + escapeHtml(sp.name) + '</strong><span>' + escapeHtml(sp.sector) + '</span></li>';
        }).join('');
        var list = (tier.benefits || []).map(function (b) {
          return '<li>' + escapeHtml(b) + '</li>';
        }).join('');
        return '<article class="partner-tier partner-tier-' + escapeHtml(tier.key) + '">' +
          '<div class="partner-tier-head">' +
          '<span class="partner-tier-name">' + escapeHtml(tier.label) + '</span>' +
          '<strong class="partner-tier-price">' + escapeHtml(tier.price) + '</strong>' +
          '</div>' +
          '<span class="partner-tier-target">' + escapeHtml(tier.sponsorsTitle) + '</span>' +
          '<ul class="tier-sponsors">' + sponsors + '</ul>' +
          '<ul class="partner-benefits">' + list + '</ul>' +
          (tier.note ? '<p class="partner-tier-note">' + escapeHtml(tier.note) + '</p>' : '') +
          '</article>';
      }).join('');
    }

    var academic = $('#academic-list');
    if (academic) {
      academic.innerHTML = (s.academic || []).map(function (a) {
        return '<article class="eco-card">' +
          '<div class="eco-card-head"><span class="sponsor-mono" aria-hidden="true">' + escapeHtml(initials(a.name)) + '</span>' +
          '<div><h4>' + escapeHtml(a.name) + '</h4><span class="eco-type">' + escapeHtml(a.type) + '</span></div></div>' +
          '<p>' + escapeHtml(a.contribution) + '</p>' +
          '</article>';
      }).join('');
    }

    var technical = $('#technical-list');
    if (technical) {
      technical.innerHTML = (s.technical || []).map(function (a) {
        return '<article class="eco-card">' +
          '<div class="eco-card-head"><span class="sponsor-mono" aria-hidden="true">' + escapeHtml(initials(a.name)) + '</span>' +
          '<div><h4>' + escapeHtml(a.name) + '</h4><span class="eco-type">' + escapeHtml(a.type) + '</span></div></div>' +
          '<p>' + escapeHtml(a.contribution) + '</p>' +
          '</article>';
      }).join('');
    }
  }

  /* ----- Team & units ----- */
  function renderTeam() {
    var tm = dict().team;
    if (!tm) return;

    var leaders = $('#leaders-grid');
    if (leaders) {
      leaders.innerHTML = (tm.leaders || []).map(function (l) {
        return '<article class="leader-card">' +
          '<div class="leader-head">' +
          '<span class="person-avatar" aria-hidden="true">' + escapeHtml(initials(l.name)) + '</span>' +
          '<div><h4 class="leader-name">' + escapeHtml(l.name) + '</h4>' +
          '<span class="leader-role">' + escapeHtml(l.role) + '</span></div>' +
          '</div>' +
          '<span class="leader-dept">' + escapeHtml(l.dept) + '</span>' +
          '<p class="leader-mission">' + escapeHtml(l.mission) + '</p>' +
          '</article>';
      }).join('');
    }

    var poles = $('#poles-grid');
    if (poles) {
      poles.innerHTML = (tm.poles || []).map(function (p, i) {
        return '<article class="pole-card">' +
          '<span class="pole-num" aria-hidden="true">' + (i + 1 < 10 ? '0' : '') + (i + 1) + '</span>' +
          '<h4 class="pole-name">' + escapeHtml(p.name) + '</h4>' +
          '<p class="pole-mission">' + escapeHtml(p.mission) + '</p>' +
          '</article>';
      }).join('');
    }

    var steps = $('#process-steps');
    if (steps) {
      steps.innerHTML = (tm.process || []).map(function (st, i) {
        return '<li class="process-step"><span class="step-num" aria-hidden="true">' + (i + 1 < 10 ? '0' : '') + (i + 1) + '</span><p>' + escapeHtml(st) + '</p></li>';
      }).join('');
    }
  }

  /* ----- Budget ----- */
  function budgetRow(item, cls) {
    return '<tr' + (cls ? ' class="' + cls + '"' : '') + '>' +
      '<td class="budget-label">' + escapeHtml(item.label) + '</td>' +
      '<td class="budget-detail">' + escapeHtml(item.detail || '') + '</td>' +
      '<td class="budget-amount">' + escapeHtml(item.amount) + '</td>' +
      '</tr>';
  }

  function renderBudget() {
    var g = dict().gallery;
    var b = g && g.budget;
    if (!b) return;

    var cards = $('#budget-cards');
    if (cards) {
      cards.innerHTML = (b.cards || []).map(function (c) {
        return '<article class="budget-card' + (c.highlight ? ' is-highlight' : '') + '">' +
          '<span class="budget-card-label">' + escapeHtml(c.label) + '</span>' +
          '<strong class="budget-card-value">' + escapeHtml(c.value) + '</strong>' +
          '<span class="budget-card-sub">' + escapeHtml(c.sub) + '</span>' +
          '</article>';
      }).join('');
    }

    var rec = $('#budget-recettes');
    if (rec) {
      rec.innerHTML = (b.recettes || []).map(function (it) { return budgetRow(it); }).join('') +
        budgetRow(b.recettesTotal, 'budget-total');
    }

    var dep = $('#budget-depenses');
    if (dep) {
      dep.innerHTML = (b.depenses || []).map(function (it) { return budgetRow(it); }).join('') +
        budgetRow(b.depensesTotal, 'budget-subtotal') +
        budgetRow(b.reserve, 'budget-subtotal') +
        budgetRow(b.depensesGrand, 'budget-total');
    }

    var notes = $('#budget-notes');
    if (notes) {
      notes.innerHTML = (b.notes || []).map(function (n) {
        return '<li>' + escapeHtml(n) + '</li>';
      }).join('');
    }

    var next = $('#budget-next');
    if (next) {
      next.innerHTML = (b.next || []).map(function (n) {
        return '<li>' + escapeHtml(n) + '</li>';
      }).join('');
    }
  }

  /* ----- Venue facts ----- */
  function renderVenueFacts() {
    var wrap = $('#venue-facts');
    if (!wrap) return;
    var facts = dict().gallery && dict().gallery.facts ? dict().gallery.facts : [];
    wrap.innerHTML = facts.map(function (f) {
      return '<li><span>' + escapeHtml(f.k) + '</span><strong>' + escapeHtml(f.v) + '</strong></li>';
    }).join('');
  }

  /* ----- Digital badge preview ----- */
  function makeBadgeRef(prefix) {
    if (state.badgeRefs[prefix]) return state.badgeRefs[prefix];
    var alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    var code = '';
    for (var i = 0; i < 4; i++) code += alphabet.charAt(Math.floor(Math.random() * alphabet.length));
    state.badgeRefs[prefix] = 'NB27-' + prefix + '-' + code;
    return state.badgeRefs[prefix];
  }

  function activeRegTab() {
    var panel = $('#inscription .tabs-wrap[data-tabs="reg"] .tab-panel:not([hidden])');
    return panel ? panel.getAttribute('data-panel') : 'conf';
  }

  function updateBadgePreview() {
    var b = dict().reg && dict().reg.badgePreview;
    if (!b) return;
    var nameEl = $('#badge-name');
    var orgEl = $('#badge-org');
    var roleEl = $('#badge-role');
    var refEl = $('#badge-ref');
    if (!nameEl || !orgEl || !roleEl || !refEl) return;

    var key = activeRegTab();
    var nameInput = null;
    var orgInput = null;
    var prefix = 'CONF';
    if (key === 'conf') { nameInput = $('#conf-name'); orgInput = $('#conf-org'); prefix = 'CONF'; }
    else if (key === 'ctf') { nameInput = $('#ctf-leader-name'); orgInput = $('#ctf-team'); prefix = 'CTF'; }
    else if (key === 'hack') { nameInput = $('#hack-leader-name'); orgInput = $('#hack-team'); prefix = 'HACK'; }
    else if (key === 'stand') { nameInput = $('#stand-name'); orgInput = $('#stand-org'); prefix = 'STAND'; }

    var nameVal = nameInput && nameInput.value ? nameInput.value.trim() : '';
    var orgVal = orgInput && orgInput.value ? orgInput.value.trim() : '';

    nameEl.textContent = nameVal || b.namePh;
    nameEl.classList.toggle('is-placeholder', !nameVal);
    orgEl.textContent = orgVal || b.orgPh;
    orgEl.classList.toggle('is-placeholder', !orgVal);
    roleEl.textContent = (b.roles && b.roles[key]) ? b.roles[key] : b.roleDefault;
    refEl.textContent = nameVal ? makeBadgeRef(prefix) : 'NB27-XXXX';
  }

  function setupBadgePreview() {
    var section = $('#inscription');
    if (!section) return;
    section.addEventListener('input', function (e) {
      if (!e.target) return;
      if (e.target.closest && e.target.closest('.reg-form')) updateBadgePreview();
    });
  }

  /* ----- Member rows for CTF / Hackathon team forms (built once, i18n via attributes) ----- */
  function memberCardHtml(prefix, index) {
    var idp = prefix + '-m' + index;
    var n = prefix + 'Form' + index;
    function option(val, key) {
      return '<option value="' + val + '" data-i18n="form.roles.' + key + '"></option>';
    }
    return '<div class="member-card">' +
      '<h4 class="member-title"><span data-i18n="form.member">Membre</span> ' + index + '</h4>' +
      '<div class="form-grid form-grid-3">' +
      '<div class="field"><label for="' + idp + '-name" data-i18n="form.memberName">Nom complet</label>' +
      '<input type="text" id="' + idp + '-name" name="' + n + 'Name" required /><span class="field-error"></span></div>' +
      '<div class="field"><label for="' + idp + '-email" data-i18n="form.memberEmail">E-mail</label>' +
      '<input type="email" id="' + idp + '-email" name="' + n + 'Email" required /><span class="field-error"></span></div>' +
      '<div class="field"><label for="' + idp + '-role" data-i18n="form.memberRole">Rôle / profil</label>' +
      '<select id="' + idp + '-role" name="' + n + 'Role" required>' +
      '<option value="" data-i18n="form.selectPh"></option>' +
      option('dev', 'dev') + option('ai', 'ai') + option('sec', 'sec') +
      option('design', 'design') + option('pm', 'pm') + option('analyst', 'analyst') +
      '</select><span class="field-error"></span></div>' +
      '</div></div>';
  }

  function buildMembers() {
    ['ctf', 'hack'].forEach(function (prefix) {
      var wrap = $('#' + prefix + '-members');
      if (!wrap) return;
      var html = '';
      for (var i = 1; i <= 5; i++) html += memberCardHtml(prefix, i);
      wrap.innerHTML = html;
    });
  }

  /* ----- FAQ ----- */
  function renderFaq() {
    var wrap = $('#faq-list');
    if (!wrap) return;
    var f = dict().faq;
    if (!f) return;
    var current = state.openFaq;
    wrap.innerHTML = (f.items || []).map(function (item, i) {
      var open = i === current;
      return '<div class="faq-item' + (open ? ' open' : '') + '">' +
        '<h3 class="faq-q-wrap">' +
        '<button type="button" class="faq-q" id="faq-q-' + i + '" aria-expanded="' + (open ? 'true' : 'false') + '" aria-controls="faq-a-' + i + '" data-faq-index="' + i + '">' +
        '<span>' + escapeHtml(item.q) + '</span>' +
        '<span class="faq-icon" aria-hidden="true"></span>' +
        '</button></h3>' +
        '<div class="faq-a" id="faq-a-' + i + '" role="region" aria-labelledby="faq-q-' + i + '">' +
        '<div class="faq-a-inner"><p>' + escapeHtml(item.a) + '</p></div>' +
        '</div>' +
        '</div>';
    }).join('');
  }

  function setupFaq() {
    var wrap = $('#faq-list');
    if (!wrap) return;
    wrap.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('.faq-q') : null;
      if (!btn) return;
      var item = btn.closest('.faq-item');
      var wasOpen = item.classList.contains('open');
      $all('.faq-item', wrap).forEach(function (el) {
        el.classList.remove('open');
        var b = $('.faq-q', el);
        if (b) b.setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        state.openFaq = Number(btn.getAttribute('data-faq-index')) || 0;
      } else {
        state.openFaq = -1;
      }
    });
  }

  /* --------------------------------------------------------------------------
     Tabs (people + registration)
  -------------------------------------------------------------------------- */
  function activateTab(group, name, focusPanel) {
    var buttons = $all('[data-tab]', group);
    var panels = $all('[data-panel]', group);
    var found = false;
    buttons.forEach(function (btn) {
      var on = btn.getAttribute('data-tab') === name;
      if (on) found = true;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
      btn.setAttribute('tabindex', on ? '0' : '-1');
      if (on && focusPanel) btn.focus();
    });
    if (!found) return;
    panels.forEach(function (panel) {
      var on = panel.getAttribute('data-panel') === name;
      panel.hidden = !on;
      panel.classList.toggle('active', on);
    });
    if (group.getAttribute('data-tabs') === 'reg') updateBadgePreview();
  }

  function setupTabs() {
    $all('[data-tabs]').forEach(function (group) {
      var buttons = $all('[data-tab]', group);
      buttons.forEach(function (btn, idx) {
        btn.addEventListener('click', function () {
          activateTab(group, btn.getAttribute('data-tab'), false);
        });
        btn.addEventListener('keydown', function (e) {
          var dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
          if (!dir) return;
          e.preventDefault();
          var next = buttons[(idx + dir + buttons.length) % buttons.length];
          activateTab(group, next.getAttribute('data-tab'), true);
        });
      });
    });

    $all('[data-open-tab]').forEach(function (link) {
      link.addEventListener('click', function () {
        var group = $('[data-tabs="reg"]');
        if (!group) return;
        activateTab(group, link.getAttribute('data-open-tab'), false);
      });
    });
  }

  /* --------------------------------------------------------------------------
     Countdown
  -------------------------------------------------------------------------- */
  function setupCountdown() {
    var wrap = $('#countdown');
    var live = $('#cd-live');
    var target = config.eventStartISO ? new Date(config.eventStartISO).getTime() : NaN;
    if (!wrap || isNaN(target)) return;

    var els = {
      d: $('#cd-days'), h: $('#cd-hours'), m: $('#cd-mins'), s: $('#cd-secs')
    };

    function pad(n) {
      return n < 10 ? '0' + n : String(n);
    }

    function tick() {
      var diff = target - Date.now();
      if (diff <= 0) {
        wrap.hidden = true;
        if (live) live.hidden = false;
        if (state.countdownTimer) clearInterval(state.countdownTimer);
        return;
      }
      var sec = Math.floor(diff / 1000);
      var d = Math.floor(sec / 86400);
      var h = Math.floor((sec % 86400) / 3600);
      var m = Math.floor((sec % 3600) / 60);
      var s = sec % 60;
      if (els.d) els.d.textContent = pad(d);
      if (els.h) els.h.textContent = pad(h);
      if (els.m) els.m.textContent = pad(m);
      if (els.s) els.s.textContent = pad(s);
    }

    tick();
    state.countdownTimer = setInterval(tick, 1000);
  }

  /* --------------------------------------------------------------------------
     Navbar, mobile drawer, scroll spy, copy email
  -------------------------------------------------------------------------- */
  function setupMobileDrawer() {
    var btn = $('#mobile-menu-btn');
    var drawer = $('#mobile-drawer');
    if (!btn || !drawer) return;

    function setOpen(open) {
      drawer.hidden = !open;
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', t(open ? 'nav.menuClose' : 'nav.menuOpen'));
    }

    btn.addEventListener('click', function () {
      setOpen(drawer.hidden);
    });

    $all('a', drawer).forEach(function (a) {
      a.addEventListener('click', function () { setOpen(false); });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !drawer.hidden) setOpen(false);
    });

    if (window.matchMedia) {
      var mq = window.matchMedia('(min-width: 1280px)');
      var onChange = function (ev) { if (ev.matches) setOpen(false); };
      if (mq.addEventListener) mq.addEventListener('change', onChange);
      else if (mq.addListener) mq.addListener(onChange);
    }
  }

  function setupScrollSpy() {
    var links = $all('.nav-link[data-nav]');
    if (!links.length) return;
    var sections = links.map(function (a) {
      return document.getElementById(a.getAttribute('data-nav'));
    }).filter(Boolean);
    if (!sections.length) return;
    var navbar = $('#navbar');

    function setActive(id) {
      links.forEach(function (a) {
        a.classList.toggle('active', a.getAttribute('data-nav') === id);
      });
    }

    function onScroll() {
      if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 12);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });
      sections.forEach(function (sec) { observer.observe(sec); });
    } else {
      window.addEventListener('scroll', function () {
        var pos = window.scrollY + window.innerHeight * 0.35;
        var current = sections[0].id;
        sections.forEach(function (sec) {
          if (sec.offsetTop <= pos) current = sec.id;
        });
        setActive(current);
      }, { passive: true });
    }
  }

  function setupCopyEmail() {
    var btn = $('#copy-email-btn');
    var status = $('#copy-email-status');
    if (!btn || !config.contactEmail) return;

    function showFeedback() {
      if (!status) return;
      status.textContent = t('footer.copied');
      status.classList.add('show');
      window.setTimeout(function () {
        status.classList.remove('show');
        status.textContent = '';
      }, 2200);
    }

    function legacyCopy(text) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'absolute';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (e) { /* ignore */ }
      document.body.removeChild(ta);
    }

    btn.addEventListener('click', function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(config.contactEmail).then(showFeedback, function () {
          legacyCopy(config.contactEmail);
          showFeedback();
        });
      } else {
        legacyCopy(config.contactEmail);
        showFeedback();
      }
    });
  }

  /* --------------------------------------------------------------------------
     Forms
  -------------------------------------------------------------------------- */
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var PHONE_RE = /^[+0-9 ().-]{8,20}$/;
  var LINK_RE = /^(https?:\/\/)?[^\s.]+\.[^\s]{2,}/i;

  function fieldErrorEl(el) {
    var field = el.closest ? el.closest('.field') : null;
    return field ? field.querySelector('.field-error') : null;
  }

  function errorKeyFor(el) {
    if (el.type === 'checkbox') {
      if (el.required && !el.checked) return el.getAttribute('data-error-key') || 'form.errors.required';
      return '';
    }
    var value = (el.value || '').trim();
    if (!value) {
      if (!el.required) return '';
      return el.tagName === 'SELECT' ? 'form.errors.select' : 'form.errors.required';
    }
    if (el.type === 'email' && !EMAIL_RE.test(value)) return 'form.errors.email';
    if (el.type === 'tel' && !PHONE_RE.test(value)) return 'form.errors.phone';
    if (el.getAttribute('data-validate') === 'link' && !LINK_RE.test(value)) return 'form.errors.links';
    return '';
  }

  function validateControl(el) {
    var key = errorKeyFor(el);
    var errEl = fieldErrorEl(el);
    if (key) {
      el.setAttribute('aria-invalid', 'true');
      if (errEl) errEl.textContent = t(key);
      return false;
    }
    el.removeAttribute('aria-invalid');
    if (errEl) errEl.textContent = '';
    return true;
  }

  function controlsOf(form) {
    return $all('input, select, textarea', form).filter(function (el) {
      return !el.disabled && el.type !== 'hidden' && el.type !== 'submit' && el.type !== 'button';
    });
  }

  function validateForm(form) {
    var firstBad = null;
    controlsOf(form).forEach(function (el) {
      if (!validateControl(el) && !firstBad) firstBad = el;
    });
    if (firstBad) {
      if (firstBad.focus) firstBad.focus();
      return false;
    }
    return true;
  }

  function labelTextFor(form, el) {
    if (el.id) {
      var lab = form.querySelector('label[for="' + el.id + '"]');
      if (lab) return lab.textContent.trim();
    }
    var field = el.closest ? el.closest('.field') : null;
    var fallback = field ? field.querySelector('label') : null;
    return fallback ? fallback.textContent.trim() : el.name;
  }

  function checkboxText(el) {
    var label = el.closest('label');
    if (!label) return el.name;
    var span = label.querySelector('span');
    if (!span) return label.textContent.trim();
    var inner = span.querySelector('span');
    return (inner || span).textContent.trim();
  }

  function collectForm(form) {
    var data = {};
    var rows = [];
    var topics = [];

    controlsOf(form).forEach(function (el) {
      var name = el.name;
      if (!name) return;
      if (el.type === 'checkbox') {
        if (name === 'topics') {
          if (el.checked) topics.push(checkboxText(el));
          return;
        }
        data[name] = !!el.checked;
        if (el.checked) rows.push({ label: checkboxText(el), value: '✓' });
        return;
      }
      var value = (el.value || '').trim();
      if (!value) return;
      data[name] = value;
      var shown = value;
      if (el.tagName === 'SELECT' && el.selectedIndex >= 0) {
        shown = el.options[el.selectedIndex].textContent.trim();
      }
      rows.push({ label: labelTextFor(form, el), value: shown });
    });

    if (topics.length) {
      data.topics = topics;
      rows.push({ label: t('form.topicsLabel'), value: topics.join(', ') });
    }
    return { data: data, rows: rows };
  }

  function makeReference(prefix) {
    var alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    var code = '';
    for (var i = 0; i < 4; i++) {
      code += alphabet.charAt(Math.floor(Math.random() * alphabet.length));
    }
    return 'NB27-' + (prefix || 'REQ') + '-' + code;
  }

  function hideFormAlert(form) {
    var alertEl = $('.form-alert', form);
    if (alertEl) {
      alertEl.hidden = true;
      alertEl.textContent = '';
    }
  }

  function resetFormState(form) {
    controlsOf(form).forEach(function (el) {
      el.removeAttribute('aria-invalid');
      var errEl = fieldErrorEl(el);
      if (errEl) errEl.textContent = '';
    });
    hideFormAlert(form);
  }

  function handleFormSubmit(e) {
    e.preventDefault();
    var form = e.currentTarget;
    hideFormAlert(form);
    if (!validateForm(form)) return;

    var btn = $('button[type="submit"]', form);
    var originalHtml = btn ? btn.innerHTML : '';
    var alertEl = $('.form-alert', form);
    var prefix = form.getAttribute('data-ref-prefix') || 'REQ';
    var formType = form.getAttribute('data-form') || 'request';
    var reference = makeReference(prefix);
    var collected = collectForm(form);

    if (btn) {
      btn.disabled = true;
      btn.textContent = t('form.sending');
    }

    function finish(ok) {
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = originalHtml;
        var labelSpan = btn.querySelector('[data-i18n]');
        if (labelSpan) labelSpan.textContent = t(labelSpan.getAttribute('data-i18n'));
      }
      if (!ok) {
        if (alertEl) {
          alertEl.textContent = t('form.errors.sendFail');
          alertEl.hidden = false;
        }
        return;
      }
      form.reset();
      resetFormState(form);
      updateBadgePreview();
      openModal(reference, collected.rows);
    }

    var endpoint = String(config.formEndpoint || '').trim();

    if (!endpoint) {
      /* Demo mode: no network request, local confirmation only */
      window.setTimeout(function () { finish(true); }, 350);
      return;
    }

    var payload = {
      formType: formType,
      reference: reference,
      submittedAt: new Date().toISOString(),
      lang: state.lang,
      data: collected.data
    };

    fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload)
    }).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      finish(true);
    }).catch(function () {
      finish(false);
    });
  }

  function updateSubmitButtons() {
    $all('.reg-form button[type="submit"]').forEach(function (btn) {
      if (btn.disabled) btn.textContent = t('form.sending');
    });
  }

  function setupForms() {
    $all('.reg-form').forEach(function (form) {
      form.addEventListener('submit', handleFormSubmit);
      form.addEventListener('input', function (e) {
        if (e.target && e.target.getAttribute('aria-invalid') === 'true') validateControl(e.target);
      });
      form.addEventListener('change', function (e) {
        if (!e.target) return;
        if (e.target.getAttribute('aria-invalid') === 'true') validateControl(e.target);
      });
    });
  }

  /* --------------------------------------------------------------------------
     Confirmation modal + summary download / print
  -------------------------------------------------------------------------- */
  function formatDate(date) {
    try {
      return date.toLocaleString(state.lang === 'en' ? 'en-GB' : 'fr-FR', {
        day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit'
      });
    } catch (e) {
      return date.toISOString();
    }
  }

  function openModal(ref, rows) {
    var modal = $('#summary-modal');
    if (!modal) return;

    state.lastSummary = {
      ref: ref,
      rows: rows.slice(),
      date: new Date()
    };
    state.lastFocus = document.activeElement;

    $('#modal-ref').textContent = ref;

    var list = $('#modal-summary');
    var html = '<div class="summary-row"><dt>' + escapeHtml(t('modal.submittedOn')) + '</dt><dd>' + escapeHtml(formatDate(state.lastSummary.date)) + '</dd></div>';
    html += rows.map(function (r) {
      return '<div class="summary-row"><dt>' + escapeHtml(r.label) + '</dt><dd>' + escapeHtml(r.value) + '</dd></div>';
    }).join('');
    list.innerHTML = html;

    modal.hidden = false;
    document.body.classList.add('modal-open');
    var closeBtn = $('#modal-close-btn');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    var modal = $('#summary-modal');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    if (state.lastFocus && state.lastFocus.focus) {
      try { state.lastFocus.focus(); } catch (e) { /* ignore */ }
    }
    state.lastFocus = null;
  }

  function buildSummaryHtml(summary) {
    var rowsHtml = '<tr><th>' + escapeHtml(t('modal.submittedOn')) + '</th><td>' + escapeHtml(formatDate(summary.date)) + '</td></tr>';
    rowsHtml += summary.rows.map(function (r) {
      return '<tr><th>' + escapeHtml(r.label) + '</th><td>' + escapeHtml(r.value) + '</td></tr>';
    }).join('');

    return '<!DOCTYPE html><html lang="' + escapeHtml(state.lang) + '"><head><meta charset="UTF-8">' +
      '<meta name="viewport" content="width=device-width, initial-scale=1.0">' +
      '<title>' + escapeHtml(t('modal.summaryTitle')) + ' — ' + escapeHtml(summary.ref) + '</title>' +
      '<style>' +
      'body{margin:0;padding:32px;background:#F1F5F9;font-family:Inter,Arial,sans-serif;color:#060B16;}' +
      '.card{max-width:720px;margin:0 auto;background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 12px 34px rgba(6,11,22,.14);}' +
      '.head{padding:26px 28px;background:linear-gradient(135deg,#00B4D8 0%,#2563EB 52%,#0E7490 100%);color:#fff;}' +
      '.head small{display:block;letter-spacing:.08em;text-transform:uppercase;font-size:11px;opacity:.9;margin-bottom:6px;}' +
      '.head h1{margin:0;font-size:22px;line-height:1.25;}' +
      '.body{padding:24px 28px 28px;}' +
      '.ref{display:flex;flex-direction:column;gap:4px;padding:14px 16px;border:1px dashed #2563EB;border-radius:12px;background:#EFF6FF;margin-bottom:18px;}' +
      '.ref span{font-size:12px;text-transform:uppercase;letter-spacing:.06em;color:#475569;}' +
      '.ref strong{font-family:Consolas,monospace;font-size:20px;color:#1D4ED8;letter-spacing:.04em;}' +
      'table{width:100%;border-collapse:collapse;font-size:14px;}' +
      'th,td{text-align:left;padding:10px 8px;border-bottom:1px solid #E2E8F0;vertical-align:top;}' +
      'th{width:38%;color:#475569;font-weight:600;}' +
      'td{color:#060B16;word-break:break-word;}' +
      '.note{margin:18px 0 0;font-size:12.5px;color:#475569;line-height:1.55;}' +
      '.foot{margin-top:18px;font-size:12px;color:#64748B;text-align:center;}' +
      '@media print{body{background:#fff;padding:0;}.card{box-shadow:none;border:1px solid #CBD5E1;}}' +
      '</style></head><body>' +
      '<div class="card">' +
      '<div class="head"><small>' + escapeHtml(t('modal.summaryTitle')) + '</small><h1>' + escapeHtml(t('modal.title')) + '</h1></div>' +
      '<div class="body">' +
      '<div class="ref"><span>' + escapeHtml(t('modal.refLabel')) + '</span><strong>' + escapeHtml(summary.ref) + '</strong></div>' +
      '<table>' + rowsHtml + '</table>' +
      '<p class="note">' + escapeHtml(t('modal.note')) + '</p>' +
      '</div></div>' +
      '<p class="foot">NorthBridge — Tech that connects · contact@northbridge.ma</p>' +
      '</body></html>';
  }

  function downloadSummary() {
    if (!state.lastSummary) return;
    var html = buildSummaryHtml(state.lastSummary);
    var blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = (t('modal.downloadPrefix') || 'Summary_') + state.lastSummary.ref + '.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }

  function setupModal() {
    var modal = $('#summary-modal');
    if (!modal) return;

    $('#modal-close-btn').addEventListener('click', closeModal);
    $('#print-summary-btn').addEventListener('click', function () { window.print(); });
    $('#download-summary-btn').addEventListener('click', downloadSummary);

    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'Tab' && !modal.hidden) {
        var focusables = $all('button, a[href], input, select, textarea', modal).filter(function (el) {
          return !el.disabled && el.offsetParent !== null;
        });
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* --------------------------------------------------------------------------
     Boot
  -------------------------------------------------------------------------- */
  function init() {
    initTheme();
    applyConfigLinks();
    setupThemeToggle();
    setupLangToggle();
    buildMembers();
    setupTabs();
    setupFaq();
    setupMobileDrawer();
    setupScrollSpy();
    setupCopyEmail();
    setupForms();
    setupModal();
    setupCountdown();
    setupProgramFilters();
    setupCalendarButtons();
    setupBadgePreview();
    initLang();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
