/* ===== NITREL Classes page: sample data + filtering (scriptC.js) ===== */
(function () {
  const grid = document.getElementById('classGrid');
  if (!grid) return; // only run on classes.html

  // One card = one subject offered for a range of grades, in one or more mediums.
  // post: { image, caption } -> the class post you share (image path, '' = default placeholder)
  const CLASSES = [
    { subject: 'ICT', from: 6, to: 11, mediums: ['Sinhala'],
      schedule: 'Sat & Sun', teacher: 'Mr. Nuran Nethsara',
      post: { image: 'IMG/POSTs/D0001_ICT.webp', caption: 'New ICT batch starting soon. Register now!' } },
    { subject: 'Sinhala', from: 6, to: 11, mediums: ['Sinhala'],
      schedule: 'Tue', teacher: 'Mr. Manjula Godagamage',
      post: { image: '', caption: '' } },
    { subject: 'ScolarShip Exam',from: 5, to: '', mediums: ['Sinhala'],
      schedule: 'Thu', teacher: 'Mr. Amila Wijesekara',
      post: { image: '', caption: '' } },
    { subject: 'Sinhala Lit', from: 9, to: 11, mediums: ['Sinhala'],
      schedule: 'Fri', teacher: 'Mr. Manjula Godagamage',
      post: { image: '', caption: '' } },
    { subject: 'Commerce', from: 9, to: 11, mediums: ['Sinhala'],
      schedule: ' ', teacher: 'Comming soon..',
      post: { image: '', caption: '' } },
    { subject: 'Tamil', from: 6, to: 11, mediums: ['Tamil'],
      schedule: ' ', teacher: 'Comming soom..',
      post: { image: '', caption: '' } }
  ];

  const esc = s => String(s).replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const fGrade = document.getElementById('cGrade');
  const fSubject = document.getElementById('cSubject');
  const fMedium = document.getElementById('cMedium');
  const count = document.getElementById('classCount');
  const empty = document.getElementById('classEmpty');

  // all selected filters must match the same card
  const matches = (c, g, s, m) =>
    (!g || (Number(g) >= c.from && Number(g) <= c.to)) &&
    (!s || c.subject === s) &&
    (!m || c.mediums.includes(m));

  function render() {
    const g = fGrade.value, s = fSubject.value, m = fMedium.value;
    const list = CLASSES.filter(c => matches(c, g, s, m));

    grid.innerHTML = list.map(c => `
      <article class="class-card">
        <div class="c-head">
          <div>
            <p class="c-grade">Grade ${c.from}${c.to !== c.from ? ' - ' + c.to : ''}</p>
            <h3 class="c-subject">${esc(c.subject)}</h3>
          </div>
          <div class="c-meta">
            <div class="c-chips">${c.mediums.map(x =>
              `<span class="${x === m ? 'match' : ''}">${esc(x)}</span>`).join('')}</div>
            <span>${esc(c.schedule)}</span>
          </div>
        </div>

        <div class="c-post">
          ${c.post.image
            ? `<a href="${esc(c.post.image)}" target="_blank" rel="noopener"><img src="${esc(c.post.image)}" alt="${esc(c.subject)} class post" loading="lazy"></a>`
            : `<div class="c-post-empty"><strong>${esc(c.subject)}</strong><span>Class post coming soon</span></div>`}
          ${c.post.caption ? `<p class="c-caption">${esc(c.post.caption)}</p>` : ''}
        </div>

        <div class="c-actions">
          <a class="c-btn" href="teachers.html?subject=${encodeURIComponent(c.subject)}">Teacher</a>
          <a class="c-btn" href="fees.html">Fees</a>
          <a class="c-btn wide" href="timetable.html">Time Table</a>
        </div>
      </article>`).join('');

    count.textContent = `Showing ${list.length} of ${CLASSES.length} classes`;
    empty.hidden = list.length > 0;
  }

  [fGrade, fSubject, fMedium].forEach(el => el.addEventListener('change', render));
  document.getElementById('cReset').addEventListener('click', () => {
    fGrade.value = fSubject.value = fMedium.value = '';
    render();
  });

  render();
})();