/* ===== NITREL Contact form (scriptContact.js) ===== */
(function () {
  const form = document.getElementById('contactForm');
  if (!form) return; // only run on contact.html

  // Your WhatsApp number: country code + number, digits only (no + or spaces)
  const WHATSAPP_NUMBER = '0775273037';

  const name = document.getElementById('cfName');
  const phone = document.getElementById('cfPhone');
  const grade = document.getElementById('cfGrade');
  const message = document.getElementById('cfMessage');
  const error = document.getElementById('cfError');

  form.addEventListener('submit', e => {
    e.preventDefault();

    if (!name.value.trim() || !phone.value.trim() || !message.value.trim()) {
      error.textContent = 'Please fill in your name, phone number and message.';
      error.hidden = false;
      return;
    }
    if (!/^[0-9+\s-]{9,15}$/.test(phone.value.trim())) {
      error.textContent = 'Please enter a valid phone number.';
      error.hidden = false;
      return;
    }
    error.hidden = true;

    const text =
      'Hello NITREL,\n' +
      'Name: ' + name.value.trim() + '\n' +
      'Phone: ' + phone.value.trim() + '\n' +
      (grade.value ? 'Grade: ' + grade.value + '\n' : '') +
      'Message: ' + message.value.trim();

    window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
    form.reset();
  });
})();