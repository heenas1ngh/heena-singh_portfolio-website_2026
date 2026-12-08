// Word search: press on a letter, drag across a word, let go.
// If it's one of the hidden words, its boxes turn pink with white letters.
// (Dragging can't be detected with HTML/CSS alone, so this is the only script on the site.)

const WORDS = ['software', 'skills', 'adobe', 'creative', 'cloud', 'photoshop', 'canva',
               'excel', 'indesign', 'microsoft', 'suite', 'illustrator'];
const COLS = 13, ROWS = 12;
const grid = document.querySelector('.grid');
const cells = [...grid.children];
let start = -1, line = [];

function cellAt(x, y) {
  const el = document.elementFromPoint(x, y);
  return el && el.parentElement === grid ? cells.indexOf(el) : -1;
}

// cells in a straight line (across, down or diagonal) from start to end
function lineTo(end) {
  const r0 = Math.floor(start / COLS), c0 = start % COLS;
  let dr = Math.floor(end / COLS) - r0, dc = (end % COLS) - c0;
  if (Math.abs(dr) > 2 * Math.abs(dc)) dc = 0;
  else if (Math.abs(dc) > 2 * Math.abs(dr)) dr = 0;
  const steps = Math.max(Math.abs(dr), Math.abs(dc));
  const out = [];
  for (let i = 0; i <= steps; i++) {
    const r = r0 + Math.sign(dr) * i, c = c0 + Math.sign(dc) * i;
    if (r < 0 || r >= ROWS || c < 0 || c >= COLS) break;
    out.push(r * COLS + c);
  }
  return out;
}

function show(next) {
  line.forEach(i => cells[i].classList.remove('sel'));
  line = next;
  line.forEach(i => cells[i].classList.add('sel'));
}

grid.addEventListener('pointerdown', e => {
  start = cellAt(e.clientX, e.clientY);
  if (start < 0) return;
  grid.setPointerCapture(e.pointerId);
  show([start]);
});

grid.addEventListener('pointermove', e => {
  if (start < 0) return;
  const i = cellAt(e.clientX, e.clientY);
  if (i >= 0) show(lineTo(i));
});

grid.addEventListener('pointerup', () => {
  if (start < 0) return;
  const word = line.map(i => cells[i].textContent.toLowerCase()).join('');
  const backwards = [...word].reverse().join('');
  if (WORDS.includes(word) || WORDS.includes(backwards)) {
    line.forEach(i => cells[i].classList.add('found'));
  }
  show([]);
  start = -1;
});

grid.addEventListener('pointercancel', () => { show([]); start = -1; });


// Close the phone menu and the projects dropdown once a link is picked,
// or when you click anywhere else on the page.
const toggle = document.getElementById('nav-toggle');
const dropdown = document.querySelector('.dropdown');
document.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', () => {
  toggle.checked = false;
  dropdown.open = false;
}));
document.addEventListener('click', e => {
  if (!e.target.closest('.dropdown')) dropdown.open = false;
});


// Contents pager: one arrow, points right on page 1 and left on page 2
const pages = document.querySelector('.tocpager .pages');
const arrow = document.querySelector('.tocpager .arrow');
const onSecond = () => pages.scrollLeft > pages.clientWidth / 2;
arrow.addEventListener('click', () =>
  pages.scrollTo({ left: onSecond() ? 0 : pages.clientWidth, behavior: 'smooth' }));
pages.addEventListener('scroll', () => {
  arrow.textContent = onSecond() ? '←' : '→';
  
  // Pink title tiles: data-t="the|process" makes one row per word
document.querySelectorAll('.tiles[data-t]').forEach(t => {
  t.innerHTML = t.dataset.t.split('|').map(w =>
    '<div class="row">' + [...w].map(c => '<span>' + c + '</span>').join('') + '</div>').join('');
});
});