/**
 * NorthBridge CyberAI Summit 2027 — Central Configuration
 * ---------------------------------------------------------------------------
 * Change the values below to update links and form delivery across the whole
 * event website. Every button, badge and form reads from window.NB_SUMMIT_CONFIG.
 *
 * FORM_ENDPOINT:
 *   Leave as-is ('') to run in demo mode: forms validate locally and show the
 *   confirmation card with a mock reference ID (nothing is sent).
 *   Set it to one of the following to receive real submissions:
 *     - Formspree:  'https://formspree.io/f/xxxxxxxx'
 *     - Google Apps Script Web App (JSON POST): 'https://script.google.com/macros/s/xxxx/exec'
 *     - Your own backend / Cloudflare Worker:    'https://api.example.ma/summit/register'
 *   The site sends a JSON POST: { formType, reference, submittedAt, lang, data }
 *   For Formspree, JSON with "Accept: application/json" is supported out of the box.
 * ---------------------------------------------------------------------------
 */
window.NB_SUMMIT_CONFIG = Object.freeze({
  /* Link back to the main NorthBridge company website */
  mainSiteUrl: 'https://northbridge.northbridgetechpulse.workers.dev/',

  /* Official Instagram account */
  instagramUrl: 'https://www.instagram.com/north.bridgeofficiel?hvrq=MTVrYjBxNm9uZHlscQ==',
  instagramHandle: 'north.bridgeofficiel',

  /* Contact e-mail (copy button + error messages) */
  contactEmail: 'contact@northbridge.ma',

  /* Form delivery endpoint — '' = demo mode (no network request) */
  formEndpoint: '',

  /* Event start: Saturday, January 30, 2027, 08:30 Morocco time (UTC+1) */
  eventStartISO: '2027-01-30T08:30:00+01:00',

  /* Local storage keys (shared naming with the main NorthBridge site) */
  storageKeys: {
    theme: 'nb_theme',
    lang: 'nb_lang'
  }
});
