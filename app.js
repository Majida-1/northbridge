/**
 * NorthBridge Interactive Application Logic
 * - Bilingual switcher (EN / FR) with localStorage persistence
 * - Light & Dark mode toggle with prefers-color-scheme + localStorage persistence
 * - 7 Activity Poles filtering
 * - Audience Value tab switcher
 * - Interactive City Tour & Dashboard Preview (KPIs, SVG chart, Morocco map)
 * - Interactive Contact / Partner / Join form
 */
(function () {
  'use strict';

  var translations = window.NB_TRANSLATIONS || {};
  var state = {
    lang: 'fr',
    theme: 'dark',
    audience: 'students',
    city: 'tetouan',
    role: 'student',
    programDay: 'day1',
    openFaq: 0
  };

  /* --------------------------------------------------------------------------
     Helpers
  -------------------------------------------------------------------------- */
  function getByPath(obj, path) {
    return path.split('.').reduce(function (acc, key) {
      return acc && acc[key] !== undefined ? acc[key] : undefined;
    }, obj);
  }

  function t(path) {
    var dicts = window.NB_TRANSLATIONS || translations || {};
    var dict = dicts[state.lang] || dicts.en || {};
    var val = getByPath(dict, path);
    return val !== undefined ? val : path;
  }

  function safeStorageGet(key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function safeStorageSet(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      // Ignore storage errors in restricted environments
    }
  }

  /* --------------------------------------------------------------------------
     Theme Management
  -------------------------------------------------------------------------- */
  function initTheme() {
    var saved = safeStorageGet('nb_theme');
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
    safeStorageSet('nb_theme', theme);
  }

  function setupThemeToggle() {
    var btn = document.getElementById('theme-toggle');
    if (!btn) return;
    btn.addEventListener('click', function () {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });
  }

  /* --------------------------------------------------------------------------
     Language / i18n Management
  -------------------------------------------------------------------------- */
  function initLang() {
    var saved = safeStorageGet('nb_lang');
    if (saved === 'en' || saved === 'fr') {
      state.lang = saved;
    } else {
      state.lang = 'fr';
    }
    applyLanguage(state.lang);
  }

  function applyLanguage(lang) {
    state.lang = lang;
    document.documentElement.lang = lang;
    safeStorageSet('nb_lang', lang);

    // Update toggle pill active indicator
    document.querySelectorAll('[data-lang-opt]').forEach(function (el) {
      el.classList.toggle('active', el.getAttribute('data-lang-opt') === lang);
    });

    // Update all static data-i18n nodes
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var translated = t(key);
      if (translated !== key) {
        el.textContent = translated;
      }
    });

    // Update placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      var translated = t(key);
      if (translated !== key) {
        el.setAttribute('placeholder', translated);
      }
    });

    // Re-render dynamic sections
    renderAudiencePanel(state.audience);
    renderCityDashboard(state.city);
    renderProgram();
    renderFaq();
    updateRolePlaceholders(state.role);
  }

  function setupLanguageToggle() {
    var btn = document.getElementById('lang-toggle');
    if (!btn) return;
    btn.addEventListener('click', function (e) {
      var opt = e.target.closest('[data-lang-opt]');
      if (opt) {
        applyLanguage(opt.getAttribute('data-lang-opt'));
      } else {
        applyLanguage(state.lang === 'en' ? 'fr' : 'en');
      }
    });
  }

  /* --------------------------------------------------------------------------
     Mobile Drawer & Scroll-Spy
  -------------------------------------------------------------------------- */
  function setupNavigation() {
    var menuBtn = document.getElementById('mobile-menu-btn');
    var drawer = document.getElementById('mobile-drawer');

    if (menuBtn && drawer) {
      menuBtn.addEventListener('click', function () {
        var isHidden = drawer.hasAttribute('hidden');
        if (isHidden) {
          drawer.removeAttribute('hidden');
          menuBtn.setAttribute('aria-expanded', 'true');
        } else {
          drawer.setAttribute('hidden', '');
          menuBtn.setAttribute('aria-expanded', 'false');
        }
      });

      drawer.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          drawer.setAttribute('hidden', '');
          menuBtn.setAttribute('aria-expanded', 'false');
        });
      });

      var desktopMq = window.matchMedia('(min-width: 960px)');
      if (desktopMq.addEventListener) {
        desktopMq.addEventListener('change', function (e) {
          if (e.matches) {
            drawer.setAttribute('hidden', '');
            menuBtn.setAttribute('aria-expanded', 'false');
          }
        });
      }
    }

    // Active section highlight on scroll
    var sections = document.querySelectorAll('main section[id]');
    var navLinks = document.querySelectorAll('.nav-links .nav-link');

    if ('IntersectionObserver' in window && sections.length && navLinks.length) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              var id = entry.target.getAttribute('id');
              navLinks.forEach(function (link) {
                link.classList.toggle('active', link.getAttribute('href') === '#' + id);
              });
            }
          });
        },
        { rootMargin: '-35% 0px -55% 0px' }
      );
      sections.forEach(function (sec) {
        observer.observe(sec);
      });
    }
  }

  /* --------------------------------------------------------------------------
     7 Activity Poles Filtering
  -------------------------------------------------------------------------- */
  function setupPolesFilter() {
    var buttons = document.querySelectorAll('.filter-btn');
    var cards = document.querySelectorAll('.pole-card');
    if (!buttons.length || !cards.length) return;

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var filter = btn.getAttribute('data-filter');

        buttons.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });

        cards.forEach(function (card) {
          var cat = card.getAttribute('data-category');
          var show = filter === 'all' || cat === filter;
          card.classList.toggle('is-hidden', !show);
        });
      });
    });
  }

  /* --------------------------------------------------------------------------
     Audience Value Tabs
  -------------------------------------------------------------------------- */
  function renderAudiencePanel(audienceKey) {
    state.audience = audienceKey;
    var panel = document.getElementById('audience-panel');
    if (!panel) return;

    var data = t('audience.cards.' + audienceKey);
    if (!data || typeof data === 'string') return;

    var benefitsHtml = data.benefits
      .map(function (b) {
        return (
          '<div class="benefit-item">' +
          '<strong>' + escapeHtml(b.title) + '</strong>' +
          '<p>' + escapeHtml(b.desc) + '</p>' +
          '</div>'
        );
      })
      .join('');

    panel.innerHTML =
      '<div class="audience-panel-grid">' +
      '<div>' +
      '<span class="audience-kicker">' + escapeHtml(data.kicker) + '</span>' +
      '<h3>' + escapeHtml(data.title) + '</h3>' +
      '<p class="audience-lead">' + escapeHtml(data.lead) + '</p>' +
      '</div>' +
      '<div class="audience-benefits">' +
      benefitsHtml +
      '</div>' +
      '</div>';

    document.querySelectorAll('.audience-tab').forEach(function (tab) {
      var active = tab.getAttribute('data-audience') === audienceKey;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  function setupAudienceTabs() {
    document.querySelectorAll('.audience-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        renderAudiencePanel(tab.getAttribute('data-audience'));
      });
    });

    document.querySelectorAll('[data-jump-audience]').forEach(function (card) {
      card.addEventListener('click', function () {
        var key = card.getAttribute('data-jump-audience');
        renderAudiencePanel(key);
        var panel = document.getElementById('audience-panel');
        if (panel) {
          panel.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     City Tour & Live Dashboard Preview
  -------------------------------------------------------------------------- */
  function renderCityDashboard(cityKey) {
    state.city = cityKey;
    var cityData = t('tour.cities.' + cityKey);
    if (!cityData || typeof cityData === 'string') return;

    setText('dash-active-city-name', cityData.name);
    setText('dash-banner-title', cityData.bannerTitle);
    setText('dash-banner-sub', cityData.bannerSub);
    setText('dash-status-pill', cityData.statusBadge);

    setText('kpi-participants', cityData.participants);
    setText('kpi-participants-trend', cityData.participantsTrend);
    setText('kpi-teams', cityData.teams);
    setText('kpi-teams-trend', cityData.teamsTrend);
    setText('kpi-events', cityData.events);
    setText('kpi-events-trend', cityData.eventsTrend);
    setText('kpi-partners', cityData.partners);
    setText('kpi-partners-trend', cityData.partnersTrend);
    setText('chart-peak-badge', cityData.peak);

    var progressPct = cityData.progress || 75;
    setText('progress-percent', progressPct + '%');
    var fill = document.getElementById('progress-fill');
    if (fill) {
      fill.style.width = progressPct + '%';
    }
    var track = document.querySelector('.progress-track');
    if (track) {
      track.setAttribute('aria-valuenow', String(progressPct));
    }

    // Active states on pills, map pins, and list items
    document.querySelectorAll('.city-pill').forEach(function (btn) {
      var active = btn.getAttribute('data-city') === cityKey;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    document.querySelectorAll('[data-map-city]').forEach(function (pin) {
      pin.classList.toggle('active', pin.getAttribute('data-map-city') === cityKey);
    });

    document.querySelectorAll('[data-city-item]').forEach(function (item) {
      item.classList.toggle('active', item.getAttribute('data-city-item') === cityKey);
    });

    drawGrowthChart(cityData.series);
  }

  function drawGrowthChart(series) {
    if (!Array.isArray(series) || !series.length) return;

    var linePath = document.getElementById('chart-line-path');
    var areaPath = document.getElementById('chart-area-path');
    var pointsGroup = document.getElementById('chart-points-group');
    var xLabelsGroup = document.getElementById('chart-x-labels');
    if (!linePath || !areaPath || !pointsGroup || !xLabelsGroup) return;

    var xStart = 50;
    var xEnd = 390;
    var yTop = 25;
    var yBottom = 136;
    var maxVal = 3000;
    var stepX = (xEnd - xStart) / (series.length - 1);

    var coords = series.map(function (val, idx) {
      var x = xStart + idx * stepX;
      var ratio = Math.min(val / maxVal, 1);
      var y = yBottom - ratio * (yBottom - yTop);
      return { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10, val: val };
    });

    var dLine = coords
      .map(function (pt, idx) {
        return (idx === 0 ? 'M ' : 'L ') + pt.x + ' ' + pt.y;
      })
      .join(' ');

    var dArea = dLine + ' L ' + coords[coords.length - 1].x + ' ' + yBottom + ' L ' + coords[0].x + ' ' + yBottom + ' Z';

    linePath.setAttribute('d', dLine);
    areaPath.setAttribute('d', dArea);

    var prefix = state.lang === 'fr' ? 'S' : 'W';
    pointsGroup.innerHTML = coords
      .map(function (pt) {
        return (
          '<circle cx="' +
          pt.x +
          '" cy="' +
          pt.y +
          '" r="4.5" fill="#00B4D8" stroke="#FFFFFF" stroke-width="2">' +
          '<title>' +
          pt.val +
          '</title></circle>'
        );
      })
      .join('');

    xLabelsGroup.innerHTML = coords
      .map(function (pt, idx) {
        return (
          '<text x="' +
          pt.x +
          '" y="158" class="chart-axis-text" text-anchor="middle">' +
          prefix +
          (idx + 1) +
          '</text>'
        );
      })
      .join('');
  }

  function setupCityTour() {
    document.querySelectorAll('.city-pill').forEach(function (btn) {
      btn.addEventListener('click', function () {
        renderCityDashboard(btn.getAttribute('data-city'));
      });
    });

    document.querySelectorAll('[data-map-city]').forEach(function (pin) {
      pin.addEventListener('click', function () {
        renderCityDashboard(pin.getAttribute('data-map-city'));
      });
    });

    document.querySelectorAll('[data-city-item]').forEach(function (item) {
      item.addEventListener('click', function () {
        renderCityDashboard(item.getAttribute('data-city-item'));
      });
    });
  }

  /* --------------------------------------------------------------------------
     Contact / Partner / Join Form
  -------------------------------------------------------------------------- */
  function updateRolePlaceholders(role) {
    state.role = role;
    var orgInput = document.getElementById('organization');
    var msgInput = document.getElementById('message');
    var roleData = t('form.rolePlaceholders.' + role);
    if (roleData && typeof roleData === 'object') {
      if (orgInput) orgInput.setAttribute('placeholder', roleData.org);
      if (msgInput) msgInput.setAttribute('placeholder', roleData.msg);
    }
  }

  function setupJoinForm() {
    var form = document.getElementById('join-form');
    var successBox = document.getElementById('form-success');
    var errorBox = document.getElementById('form-error');
    var resetBtn = document.getElementById('reset-form-btn');
    var roleHidden = document.getElementById('profile-type');

    document.querySelectorAll('.role-chip').forEach(function (chip) {
      chip.addEventListener('click', function () {
        var role = chip.getAttribute('data-role');
        document.querySelectorAll('.role-chip').forEach(function (c) {
          c.classList.toggle('active', c === chip);
        });
        if (roleHidden) roleHidden.value = role;
        updateRolePlaceholders(role);
      });
    });

    if (form && successBox) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var nameEl = document.getElementById('full-name');
        var emailEl = document.getElementById('email');
        var msgEl = document.getElementById('message');
        var name = nameEl ? nameEl.value.trim() : '';
        var email = emailEl ? emailEl.value.trim() : '';
        var message = msgEl ? msgEl.value.trim() : '';
        var emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        if (!name || !emailValid || !message) {
          if (errorBox) {
            errorBox.textContent = t('form.errorRequired');
            errorBox.removeAttribute('hidden');
          }
          return;
        }

        if (errorBox) errorBox.setAttribute('hidden', '');

        // Personalized confirmation message
        var citySelect = document.getElementById('city');
        var selectedOpt =
          citySelect && citySelect.selectedIndex >= 0
            ? citySelect.options[citySelect.selectedIndex]
            : null;
        var cityName = selectedOpt ? selectedOpt.text : '';
        var detailsEl = document.getElementById('form-success-details');
        if (detailsEl) {
          var baseMsg = t('form.successBody');
          detailsEl.textContent = name + (cityName ? ' (' + cityName + ')' : '') + ' — ' + baseMsg;
        }

        form.setAttribute('hidden', '');
        successBox.removeAttribute('hidden');
      });
    }

    if (resetBtn && form && successBox) {
      resetBtn.addEventListener('click', function () {
        form.reset();
        successBox.setAttribute('hidden', '');
        form.removeAttribute('hidden');
      });
    }
  }

  /* --------------------------------------------------------------------------
     Utilities
  -------------------------------------------------------------------------- */
  function setText(id, text) {
    var el = document.getElementById(id);
    if (el && text !== undefined) {
      el.textContent = text;
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* --------------------------------------------------------------------------
     2-Day Festival Program
  -------------------------------------------------------------------------- */
  function renderProgramList(containerId, items) {
    var el = document.getElementById(containerId);
    if (!el || !Array.isArray(items)) return;

    el.innerHTML = items
      .map(function (item) {
        return (
          '<div class="program-item">' +
          '<span class="program-time">' + escapeHtml(item.time) + '</span>' +
          '<h4>' + escapeHtml(item.title) + '</h4>' +
          '<p>' + escapeHtml(item.desc) + '</p>' +
          '</div>'
        );
      })
      .join('');
  }

  function renderProgram() {
    renderProgramList('program-day1-list', t('program.day1.items'));
    renderProgramList('program-day2-list', t('program.day2.items'));

    var d1Card = document.getElementById('program-day1-card');
    var d2Card = document.getElementById('program-day2-card');
    if (d1Card && d2Card) {
      d1Card.classList.toggle('is-hidden-mobile', state.programDay !== 'day1');
      d2Card.classList.toggle('is-hidden-mobile', state.programDay !== 'day2');
    }

    document.querySelectorAll('.program-tab').forEach(function (tab) {
      var active = tab.getAttribute('data-day') === state.programDay;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  function setupProgramTabs() {
    document.querySelectorAll('.program-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        state.programDay = tab.getAttribute('data-day') || 'day1';
        renderProgram();
      });
    });
  }

  /* --------------------------------------------------------------------------
     FAQ Accordion
  -------------------------------------------------------------------------- */
  function renderFaq() {
    var list = document.getElementById('faq-list');
    var items = t('faq.items');
    if (!list || !Array.isArray(items)) return;

    list.innerHTML = items
      .map(function (item, idx) {
        var isOpen = state.openFaq === idx;
        return (
          '<div class="faq-item' + (isOpen ? ' open' : '') + '">' +
          '<button type="button" class="faq-question" aria-expanded="' + (isOpen ? 'true' : 'false') + '" data-faq-index="' + idx + '">' +
          '<span>' + escapeHtml(item.q) + '</span>' +
          '<svg class="faq-chevron" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<polyline points="6 9 12 15 18 9"></polyline>' +
          '</svg>' +
          '</button>' +
          '<div class="faq-answer"' + (isOpen ? '' : ' hidden') + '>' +
          escapeHtml(item.a) +
          '</div>' +
          '</div>'
        );
      })
      .join('');
  }

  function setupFaqAccordion() {
    var list = document.getElementById('faq-list');
    if (!list) return;
    list.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-faq-index]');
      if (!btn) return;
      var idx = parseInt(btn.getAttribute('data-faq-index'), 10);
      state.openFaq = state.openFaq === idx ? -1 : idx;
      renderFaq();
    });
  }

  /* --------------------------------------------------------------------------
     Sponsor CTA & Email Copy
  -------------------------------------------------------------------------- */
  function setupSponsorCta() {
    var ctaBtn = document.getElementById('sponsor-cta-btn');
    if (!ctaBtn) return;
    ctaBtn.addEventListener('click', function () {
      var companyChip = document.querySelector('.role-chip[data-role="company"]');
      if (companyChip) {
        companyChip.click();
      }
    });
  }

  function setupEmailCopy() {
    var copyBtn = document.getElementById('copy-email-btn');
    var copyText = document.getElementById('copy-email-text');
    if (!copyBtn || !copyText) return;

    copyBtn.addEventListener('click', function () {
      var config = window.NB_CONFIG || {};
      var email = config.contactEmail || 'contact@northbridge.ma';

      var markCopied = function () {
        copyBtn.classList.add('copied');
        copyText.textContent = t('contact.copiedEmail');
        setTimeout(function () {
          copyBtn.classList.remove('copied');
          copyText.textContent = t('contact.copyEmail');
        }, 2000);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(markCopied, function () {
          fallbackCopy(email);
          markCopied();
        });
      } else {
        fallbackCopy(email);
        markCopied();
      }
    });
  }

  function fallbackCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'absolute';
    area.style.left = '-9999px';
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand('copy');
    } catch (e) {
      // Ignore if copy is blocked
    }
    document.body.removeChild(area);
  }

  /* --------------------------------------------------------------------------
     Centralized Social & Contact Config
  -------------------------------------------------------------------------- */
  function applySocialConfig() {
    var config = window.NB_CONFIG || {};
    var igUrl = config.instagramUrl || 'https://www.instagram.com/north.bridgeofficiel?hvrq=MTVrYjBxNm9uZHlscQ==';
    var igHandle = config.instagramHandle || 'north.bridgeofficiel';
    var email = config.contactEmail || 'contact@northbridge.ma';
    var summitUrl = config.summitEventUrl || 'https://northbridge-summit-2027.pages.dev/';

    document.querySelectorAll('a[data-summit-link]').forEach(function (link) {
      link.setAttribute('href', summitUrl);
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
    });

    document.querySelectorAll('a[data-instagram-link]').forEach(function (link) {
      link.setAttribute('href', igUrl);
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
    });

    document.querySelectorAll('[data-instagram-title]').forEach(function (el) {
      el.setAttribute('title', 'Instagram @' + igHandle);
    });

    document.querySelectorAll('[data-instagram-handle]').forEach(function (el) {
      el.textContent = igHandle;
    });

    document.querySelectorAll('[data-instagram-at]').forEach(function (el) {
      el.textContent = '@' + igHandle;
    });

    document.querySelectorAll('[data-instagram-inline]').forEach(function (el) {
      el.textContent = 'Instagram @' + igHandle + ' →';
    });

    document.querySelectorAll('a[data-contact-email]').forEach(function (el) {
      el.setAttribute('href', 'mailto:' + email);
      el.textContent = email;
    });

    document.querySelectorAll('[data-contact-email-text]').forEach(function (el) {
      el.textContent = email;
    });
  }

  /* --------------------------------------------------------------------------
     Bootstrap
  -------------------------------------------------------------------------- */
  function boot() {
    var yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    applySocialConfig();
    initTheme();
    setupThemeToggle();
    setupLanguageToggle();
    setupNavigation();
    setupPolesFilter();
    setupAudienceTabs();
    setupCityTour();
    setupProgramTabs();
    setupFaqAccordion();
    setupSponsorCta();
    setupEmailCopy();
    setupJoinForm();

    // Initialize language (renders audience panel, city dashboard, program & FAQ)
    initLang();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
