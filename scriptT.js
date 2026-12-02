/* ===== NITREL Teachers page: sample data + filtering (scriptT.js) ===== */
(function () {
  const grid = document.getElementById('teacherGrid');
  if (!grid) return; // only run on teachers.html

  // photo: '' => default avatar | cover: '' => default sample cover
  const TEACHERS = [
    { name: 'Mr. Nuran Nethsara', photo: 'IMG/Teachers/T0001.webp', cover: '',
      about: 'Experienced ICT teacher with over 1 years of teaching O/L students.',
      classes: [
        { grade: '6', subject: 'ICT', medium: 'Sinhala', time: 'Sun 1:00 - 3-00 PM' },
        { grade: '7', subject: 'ICT', medium: 'Sinhala', time: 'Sun 5:00 - 7.00 PM' },
        { grade: '8', subject: 'ICT', medium: 'Sinhala', time: 'Sun 3:00 - 5.00 PM' },
        { grade: '9', subject: 'ICT', medium: 'Sinhala', time: 'Sat 1:00 - 3.00 PM' },
        { grade: '10', subject: 'ICT', medium: 'Sinhala', time: 'Sun 7:00 - 9.00 PM' },
        { grade: '10', subject: 'ICT', medium: 'Sinhala', time: 'Sat 3:00 - 5.00 PM' },
        { grade: '11', subject: 'ICT', medium: 'Sinhala', time: 'Sat 5:00 - 7.00 PM' },
        { grade: '11', subject: 'ICT', medium: 'Sinhala', time: 'Sun 11:00 - 1.00 PM' } ] },
    { name: 'Mr. Manjula Godagamage', photo: '', cover: '',
      about: 'Passionate Sinhala language teacher that guide students to a successful G.C.E O/L result.',
      classes: [
        { grade: '10',  subject: 'Sinhala', medium: 'Sinhala', time: 'Tue 7:00 - 9.00 PM' } 
      ] },
    { name: 'Mr. Manjula Godagamage', photo: '', cover: '',
      about: 'Passionate Sinhala language teacher that guide students to a successful G.C.E O/L result.',
      classes: [
        { grade: '10', subject: 'Sinhala Lit', medium: 'Sinhala', time: 'Fri 5:30 - 7.30 PM' } 
      ] },
    { name: 'Mr. Amila Wijesekara', photo: '', cover: '',
      about: 'Well experienced grade 5 scolarship examination forcused teaching teacher with strong results records.',
      classes: [
        { grade: '5', subject: 'Scolarship', medium: 'Sinhala', time: 'Thu 5:30 - 7.30 PM' } 
      ] },
    { name: 'Mr.', photo: '', cover: '',
      about: 'This is a sample.',
      classes: [
        { grade: '12', subject: 'Commerce', medium: 'Sinhala', time: 'Sat 1:00 PM' },
        { grade: '13', subject: 'Commerce', medium: 'English', time: 'Sun 1:00 PM' } ] }
  ];

  // default avatar (inline SVG, no extra file needed)
  const DEFAULT_AVATAR = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 130">' +
      '<circle cx="50" cy="34" r="22" fill="#cbd5e1"/>' +
        '<path d="M6 130c0-34 20-54 44-54s44 20 44 54z" fill="#cbd5e1"/></svg>');

  const esc = s => String(s).replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const fGrade = document.getElementById('fGrade');
  const fSubject = document.getElementById('fSubject');
  const fMedium = document.getElementById('fMedium');
  const count = document.getElementById('teacherCount');
  const empty = document.getElementById('teacherEmpty');

  // a class matches only if ALL selected filters match the same class
  const classMatches = (c, g, s, m) =>
    (!g || c.grade === g) && (!s || c.subject === s) && (!m || c.medium === m);

  function render() {
    const g = fGrade.value, s = fSubject.value, m = fMedium.value;
    const filtering = g || s || m;
    const list = TEACHERS.filter(t => t.classes.some(c => classMatches(c, g, s, m)));

    grid.innerHTML = list.map((t, i) => {
      const subjects = [...new Set(t.classes.map(c => c.subject))];
      const mediums = [...new Set(t.classes.map(c => c.medium))];
      const coverStyle = t.cover ? ` style="background-image:url('${esc(t.cover)}')"` : '';
      return `
      <article class="teacher-card">
        <div class="t-top"${coverStyle}>
          <img class="t-photo" src="${esc(t.photo || DEFAULT_AVATAR)}" alt="${esc(t.name)}">
          <h3 class="t-name">${esc(t.name)}</h3>
        </div>
        <div class="t-body">
          <div class="t-about"><h4>About</h4><p>${esc(t.about)}</p></div>
          <div class="t-tags">${[...subjects, ...mediums].map(x => `<span>${esc(x)}</span>`).join('')}</div>
          <button type="button" class="t-classes-btn" aria-expanded="${filtering ? 'true' : 'false'}" aria-controls="cl-${i}">
            Classes <span class="plus">+</span>
          </button>
          <ul class="t-class-list${filtering ? ' open' : ''}" id="cl-${i}">
            ${t.classes.map(c => `
              <li class="${classMatches(c, g, s, m) && filtering ? 'match' : ''}">
                <span>Grade ${esc(c.grade)} · ${esc(c.subject)}</span>
                <span>${esc(c.medium)} · ${esc(c.time)}</span>
              </li>`).join('')}
          </ul>
        </div>
      </article>`;
    }).join('');

    count.textContent = `Showing ${list.length} of ${TEACHERS.length} teachers`;
    empty.hidden = list.length > 0;
  }

  // expand / collapse "Classes +"
  grid.addEventListener('click', e => {
    const btn = e.target.closest('.t-classes-btn');
    if (!btn) return;
    const open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!open));
    document.getElementById(btn.getAttribute('aria-controls')).classList.toggle('open', !open);
  });

  [fGrade, fSubject, fMedium].forEach(el => el.addEventListener('change', render));
  document.getElementById('fReset').addEventListener('click', () => {
    fGrade.value = fSubject.value = fMedium.value = '';
    render();
  });

  // pre-select filters from the URL, e.g. teachers.html?subject=ICT
  const q = new URLSearchParams(location.search);
  if (q.get('subject')) fSubject.value = q.get('subject');
  if (q.get('grade'))   fGrade.value   = q.get('grade');
  if (q.get('medium'))  fMedium.value  = q.get('medium');

  render();
})();