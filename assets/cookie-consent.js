/* ToolAndCalculators - GDPR cookie consent banner (no third-party trackers are loaded without consent) */
(function () {
  'use strict';
  var KEY = 'tc_cookie_consent';
  try { if (localStorage.getItem(KEY)) return; } catch (e) {}
  function save(v) {
    try { localStorage.setItem(KEY, v); } catch (e) {}
    var b = document.getElementById('tc-consent'); if (b) b.remove();
    document.dispatchEvent(new CustomEvent('tc-consent', { detail: v }));
  }
  function init() {
    var css = document.createElement('style');
    css.textContent = '#tc-consent{position:fixed;left:0;right:0;bottom:0;z-index:9999;background:#0F172A;color:#E2E8F0;padding:16px 20px;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;box-shadow:0 -4px 20px rgba(0,0,0,.25);border-top:1px solid #1E293B;font:14px/1.5 system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif}#tc-consent p{margin:0;flex:1 1 320px;max-width:820px}#tc-consent a{color:#6EE7B7;text-decoration:underline}#tc-consent .tc-btns{display:flex;gap:10px;flex-wrap:wrap}#tc-consent button{min-height:44px;padding:8px 18px;border-radius:8px;font-weight:700;font-size:14px;cursor:pointer;border:2px solid #047857}#tc-consent .tc-accept{background:#047857;color:#fff}#tc-consent .tc-decline{background:transparent;color:#fff;border-color:#94A3B8}#tc-consent button:focus-visible{outline:3px solid #6EE7B7;outline-offset:2px}';
    document.head.appendChild(css);
    var d = document.createElement('div');
    d.id = 'tc-consent'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Cookie consent');
    d.innerHTML = '<p>We use cookies and local storage to keep the site working and to understand traffic. You can accept or decline non-essential cookies. See our <a href="/privacy-policy">Privacy Policy</a> and <a href="/terms">Terms &amp; Conditions</a>.</p><div class="tc-btns"><button type="button" class="tc-decline">Decline</button><button type="button" class="tc-accept">Accept</button></div>';
    d.querySelector('.tc-accept').addEventListener('click', function () { save('accepted'); });
    d.querySelector('.tc-decline').addEventListener('click', function () { save('declined'); });
    document.body.appendChild(d);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
