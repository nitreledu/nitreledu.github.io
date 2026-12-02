/* ===== contactT.html: teacher application (scriptCT.js) ===== */
(function () {
  const form = document.getElementById('applyForm');
  if (!form) return;

  // set on <form data-whatsapp="..." data-email="..."> in contactT.html
  const WHATSAPP = form.dataset.whatsapp;   // digits only, with country code
  const EMAIL = form.dataset.email;

  const $ = id => document.getElementById(id);
  const f = {
    name: $('taName'), phone: $('taPhone'), email: $('taEmail'),
    subject: $('taSubject'), exp: $('taExp'), qual: $('taQual'), message: $('taMessage')
  };
  const error = $('taError');

  const checked = id => [...document.querySelectorAll('#' + id + ' input:checked')].map(i => i.value);
  const showError = msg => { error.textContent = msg; error.hidden = false; return false; };

  // viaEmail: email address becomes required
  function validate(viaEmail) {
    if (!f.name.value.trim() || !f.phone.value.trim()) return showError('Please enter your name and phone number.');
    if (!/^[0-9+\s-]{9,15}$/.test(f.phone.value.trim())) return showError('Please enter a valid phone number.');
    if (!f.subject.value) return showError('Please choose the subject you teach.');
    if (viaEmail && !/^\S+@\S+\.\S+$/.test(f.email.value.trim())) return showError('Please enter a valid email address.');
    error.hidden = true;
    return true;
  }

  function buildLines() {
    const grades = checked('taGrades'), mediums = checked('taMediums');
    const lines = [
      'Name: ' + f.name.value.trim(),
      'Phone: ' + f.phone.value.trim()
    ];
    if (f.email.value.trim()) lines.push('Email: ' + f.email.value.trim());
    lines.push('Subject: ' + f.subject.value);
    if (grades.length)  lines.push('Grades: ' + grades.join(', '));
    if (mediums.length) lines.push('Medium: ' + mediums.join(', '));
    if (f.exp.value)    lines.push('Experience: ' + f.exp.value);
    if (f.qual.value.trim())    lines.push('Qualifications: ' + f.qual.value.trim());
    if (f.message.value.trim()) lines.push('Message: ' + f.message.value.trim());
    return lines;
  }

  $('taWhatsApp').addEventListener('click', () => {
    if (!validate(false)) return;
    const text = 'Hello NITREL,\nI would like to join as a teacher.\n' + buildLines().join('\n');
    window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
  });

  $('taEmailBtn').addEventListener('click', () => {
    if (!validate(true)) return;
    const subject = 'Teacher application: ' + f.name.value.trim() + ' (' + f.subject.value + ')';
    const body = 'Hello NITREL,\r\n\r\nI would like to join as a teacher.\r\n\r\n' +
      buildLines().join('\r\n') + '\r\n\r\n(CV attached)';
    location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });

  // Enter key should not reload the page
  form.addEventListener('submit', e => e.preventDefault());
})();
