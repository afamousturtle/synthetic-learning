document.getElementById('mast-date').textContent = new Intl.DateTimeFormat('en-GB', {weekday:'long', day:'numeric', month:'long', year:'numeric', timeZone:'UTC'}).format(new Date(window.COVERLINE.today + 'T00:00:00Z'));
document.getElementById('foot-sources').textContent = Object.values(window.COVERLINE.outlets).map(o => o.name).join(' · ');

const root = document.documentElement;
if (!root.dataset.theme) root.dataset.theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
document.getElementById('theme').addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('coverline-theme', root.dataset.theme); } catch {}
});

