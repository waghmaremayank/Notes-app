/* ─────────────────────────────────────────────────────────
   Notes App — Home Screen  |  script.js
   Handles: note input, placeholder toggling, cursor blink,
            local-storage persistence, weekday dynamic highlight
   ───────────────────────────────────────────────────────── */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Note card setup ──────────────────────────────────── */
  const cards = [
    { textarea: 'noteInput1', placeholder: 'placeholder1', cursor: 'cursor1', key: 'note1' },
    { textarea: 'noteInput2', placeholder: 'placeholder2', cursor: 'cursor2', key: 'note2' },
  ];

  cards.forEach(({ textarea, placeholder, cursor, key }) => {
    const ta  = document.getElementById(textarea);
    const ph  = document.getElementById(placeholder);
    const cur = document.getElementById(cursor);

    /* Load saved content */
    const saved = localStorage.getItem(key) || '';
    if (saved) {
      ta.value = saved;
      ph.style.opacity  = '0';
      cur.style.display = 'none';
    }

    /* Show/hide placeholder & cursor based on content */
    function syncUI() {
      const empty = ta.value.trim() === '';
      ph.style.opacity  = empty ? '1' : '0';
      cur.style.display = empty ? 'block' : 'none';
    }

    ta.addEventListener('input', () => {
      syncUI();
      localStorage.setItem(key, ta.value);
    });

    ta.addEventListener('focus', () => {
      ph.style.opacity  = '0';
      cur.style.display = 'none';
    });

    ta.addEventListener('blur', syncUI);
  });

  /* ── Weekday dynamic highlight ───────────────────────── */
  /* Map JS day index (0=Sun … 6=Sat) to our weekday items */
  const dayItems = document.querySelectorAll('.weekday-item');
  const today    = new Date().getDay(); // 0 = Sun

  dayItems.forEach((el, i) => {
    el.classList.remove('weekday-item--active');
    if (i === today) {
      el.classList.add('weekday-item--active');
    }
  });

  /* Move the highlight circle to today's position */
  const highlight = document.querySelector('.weekday-highlight');
  if (highlight) {
    // Each item is ~55px wide starting from left: 0
    // weekday-bar left = 73px; first item starts at ~0 inside bar
    const itemWidth = 55.362;
    highlight.style.left = `${today * itemWidth + 6}px`;
  }

  /* ── Live clock update ───────────────────────────────── */
  function updateClock() {
    const now  = new Date();
    const h    = String(now.getHours()).padStart(2, '0');
    const m    = String(now.getMinutes()).padStart(2, '0');

    /* Status bar clock */
    const statusTime = document.querySelector('.status-time');
    if (statusTime) statusTime.textContent = `${h}:${m}`;

    /* Big clock on screen */
    const clockH = document.querySelector('.clock-hours');
    const clockM = document.querySelector('.clock-minutes');
    if (clockH) clockH.textContent = h;
    if (clockM) clockM.textContent = `:${m}`;
  }

  updateClock();
  setInterval(updateClock, 60 * 1000); // update every minute

  /* ── Live date update ────────────────────────────────── */
  function updateDate() {
    const now    = new Date();
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    const month  = months[now.getMonth()];
    const day    = now.getDate();
    const year   = now.getFullYear();
    const dateEl = document.querySelector('.date-label');
    if (dateEl) dateEl.textContent = `${month} ${day}-${now.getMonth() + 1}-${year}`;
  }

  updateDate();

});
