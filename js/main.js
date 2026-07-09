// Mobile nav toggle
(function () {
  var btn = document.querySelector('.hamburger');
  var links = document.querySelector('.nav-links');
  if (btn && links) {
    btn.addEventListener('click', function () {
      links.classList.toggle('open');
    });
  }
  // Footer year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Live open/closed status (OPD roughly 4:30pm–10:30pm daily)
  var s = document.getElementById('open-status');
  if (s) {
    var now = new Date();
    var mins = now.getHours() * 60 + now.getMinutes();
    var open = mins >= 16 * 60 + 30 && mins <= 22 * 60 + 30; // 16:30–22:30
    var txt = s.querySelector('.st-text');
    if (txt) txt.textContent = open ? 'Open now · Closes 10:30 PM' : 'Opens 4:30 PM today';
  }

  // Simple contact form -> WhatsApp handoff (no backend)
  var form = document.getElementById('booking-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (form.name.value || '').trim();
      var phone = (form.phone.value || '').trim();
      var dept = form.department.value || '';
      var msg = (form.message.value || '').trim();
      var text = 'Hello AV Speciality Clinic, I would like to book an appointment.%0A' +
        'Name: ' + encodeURIComponent(name) + '%0A' +
        'Phone: ' + encodeURIComponent(phone) + '%0A' +
        'Department: ' + encodeURIComponent(dept) +
        (msg ? '%0AMessage: ' + encodeURIComponent(msg) : '');
      window.open('https://wa.me/919949869495?text=' + text, '_blank');
    });
  }
})();
