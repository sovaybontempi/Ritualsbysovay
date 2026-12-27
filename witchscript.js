/* =============================================================
   witchscript.js — Rituals by Sovay
   Grimoire entries (post pages and grimoire cards) show in the
   witchscript font by default. This adds a small button next to
   the light/dark toggle that flips them to regular English type.
   The choice is saved in localStorage ('sovay-script').

   Load it in <head> (not deferred) so the saved choice is applied
   before the page draws:  <script src="witchscript.js"></script>
   ============================================================= */
(function () {
  var KEY = 'sovay-script';
  var OFF_CLASS = 'script-off';
  var root = document.documentElement;

  try {
    if (localStorage.getItem(KEY) === 'off') root.classList.add(OFF_CLASS);
  } catch (e) {}

  function setup() {
    // Only pages with grimoire content get the button.
    if (!document.querySelector('.post-body, .grimoire-card')) return;

    var nav = document.querySelector('.nav');
    if (!nav) return;
    var right = nav.querySelector('.nav-right');
    if (!right) {
      right = document.createElement('div');
      right.className = 'nav-right';
      var burger = nav.querySelector('.nav-hamburger');
      if (burger) {
        nav.insertBefore(right, burger);
        right.appendChild(burger);
      } else {
        nav.appendChild(right);
      }
    }

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'nav-theme-toggle nav-script-toggle';
    btn.id = 'script-toggle';
    btn.innerHTML = '<span class="nav-script-toggle-glyph" aria-hidden="true">Aa</span>';

    function update() {
      var scriptOn = !root.classList.contains(OFF_CLASS);
      var label = scriptOn ? 'Show grimoire in English letters' : 'Show grimoire in witchscript';
      btn.setAttribute('aria-label', label);
      btn.setAttribute('title', label);
      btn.setAttribute('aria-pressed', scriptOn ? 'true' : 'false');
    }

    btn.addEventListener('click', function () {
      var nowOff = root.classList.toggle(OFF_CLASS);
      try { localStorage.setItem(KEY, nowOff ? 'off' : 'on'); } catch (e) {}
      update();
    });

    update();
    var theme = right.querySelector('#theme-toggle');
    right.insertBefore(btn, theme || right.firstChild);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup);
  else setup();
})();
