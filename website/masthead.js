document.getElementById('mast-date').textContent = new Intl.DateTimeFormat('en-GB', {weekday:'long', day:'numeric', month:'long', year:'numeric', timeZone:'UTC'}).format(new Date(window.COVERLINE.today + 'T00:00:00Z'));
document.getElementById('foot-sources').textContent = Object.values(window.COVERLINE.outlets).map(o => o.name).join(' · ');

const root = document.documentElement;
if (!root.dataset.theme) root.dataset.theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
document.getElementById('theme').addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('coverline-theme', root.dataset.theme); } catch {}
});


const sectionsNav = document.querySelector('.mast-nav');
const homePrefix = sectionsNav.querySelector('[data-nav="feed"]').getAttribute('href').split('#')[0];
const sectorLinks = document.createDocumentFragment();
for (const sector of window.COVERLINE.perspectives) {
  const link = document.createElement('a');
  link.href = homePrefix + '#/perspectives/' + sector.id;
  link.dataset.sector = sector.id;
  link.textContent = sector.label;
  sectorLinks.append(link);
}
sectionsNav.querySelector('[data-nav="perspectives"]').replaceWith(sectorLinks);
