// Phone menu
(function () {
  var button = document.querySelector('.nav-toggle'), menu = document.getElementById('site-menu');
  if (!button || !menu) return;
  function set(open) { menu.classList.toggle('open', open); button.setAttribute('aria-expanded', open); button.textContent = open ? 'Close' : 'Menu'; }
  button.addEventListener('click', function () { set(!menu.classList.contains('open')); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
})();

// Carry ?track=praxis or ?track=legacy into the form
(function () {
  var track = new URLSearchParams(location.search).get('track'), select = document.getElementById('track');
  if (!track || !select) return;
  Array.from(select.options).forEach(function (o) { if (o.value.toLowerCase() === track.toLowerCase()) select.value = o.value; });
})();

// Group and inquiry forms. Success is shown only when the form service confirms it.
document.querySelectorAll('form.wl').forEach(function (form) {
  var status = form.querySelector('.wl-status'), button = form.querySelector('button[type=submit]');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var data = new FormData(form);
    // Puts the area in the email subject so group requests can be sorted by place
    if (form.id === 'group-form') data.set('subject', 'Group training request: ' + data.get('city') + ', ' + data.get('state'));
    button.disabled = true; status.textContent = 'Sending…';
    fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: data })
      .then(function (r) { return r.json(); })
      .then(function (d) { if (!d.success) throw 0; form.reset(); status.textContent = form.dataset.done; })
      .catch(function () { status.textContent = 'That did not send. Please email contact@nwkali.com or call 844-553-5254.'; })
      .then(function () { button.disabled = false; });
  });
});
