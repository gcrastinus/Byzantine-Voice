/* Chant + menu (Dec 2026 layout, shared by every Studium app except the main page and the dashboard).
   "Studium Institute" goes to the dashboard; its arrow opens Sign in or Sign out (no email address shown).
   This course has no display options, so there is no Display group. Upload, the Liturgical Calendar, Sound & Mic
   and the rest stay in Upload & Settings. The markup is in index.html, so the [data-studium-account] slot exists
   before the shared sign-in script fills it. */
(function () {
  var wrap = document.getElementById('bv-plus'), btn = document.getElementById('bv-plus-btn'),
      menu = document.getElementById('bv-plus-menu'), tog = document.getElementById('si-acct-btn'),
      list = document.getElementById('si-acct');
  if (!wrap || !btn || !menu || !tog || !list) return;
  function fold(open) { tog.setAttribute('aria-expanded', String(open)); list.hidden = !open; }
  function close(focusBtn) {
    menu.hidden = true; fold(false); btn.setAttribute('aria-expanded', 'false'); btn.classList.remove('is-open');
    if (focusBtn) btn.focus();
  }
  function items() { return Array.prototype.filter.call(menu.querySelectorAll('button, a[href]'), function (e) { return !e.closest('[hidden]'); }); }
  btn.addEventListener('click', function (e) {
    if (menu.hidden) {
      menu.hidden = false; btn.setAttribute('aria-expanded', 'true'); btn.classList.add('is-open');
      if (e.detail === 0 && items()[0]) items()[0].focus();
    } else close();
  });
  tog.addEventListener('click', function () { fold(tog.getAttribute('aria-expanded') !== 'true'); });
  menu.addEventListener('click', function (e) { var b = e.target.closest('.bv-account button'); if (b) close(b.dataset.act === 'out'); });
  menu.addEventListener('keydown', function (e) {
    var it = items(), i = it.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); it[(i + 1) % it.length].focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); it[(i - 1 + it.length) % it.length].focus(); }
    else if (e.key === 'Tab') { close(); return; }
    /* Left and Right turn the score's pages elsewhere on this site; inside the menu they do nothing. */
    if (/^Arrow/.test(e.key)) e.stopPropagation();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) { e.stopPropagation(); close(true); } }, true);
  /* The other toolbar menus close on pointerdown outside them; this one does the same. */
  document.addEventListener('pointerdown', function (e) { if (!menu.hidden && !wrap.contains(e.target)) close(); }, true);
  /* Where the shared sign-in script does not run (a local copy, a preview address), Sign in opens the dashboard. */
  setTimeout(function () {
    var slot = menu.querySelector('[data-studium-account]');
    if (slot && !slot.classList.contains('studium-acct') && !slot.firstChild)
      slot.innerHTML = '<a class="studium-link bv-signin" href="https://studiuminstitute.org/dashboard">Sign in</a>';
  }, 2500);
})();
