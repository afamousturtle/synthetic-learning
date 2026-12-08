const D = window.COVERLINE;
const view = document.getElementById('view');
const byId = Object.fromEntries(D.stories.map(s => [s.id, s]));
const stories = D.stories.filter(s => !s.archived).sort((a, b) => b.date.localeCompare(a.date));
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const TONES = {positive: 'Positive', mixed: 'Mixed', critical: 'Critical'};
const PALETTE = {
  'Business': ['#efe3cc', '#b4651e'], 'Science & Health': ['#d9ebe8', '#1d6e69'], 'Society': ['#e8e1f1', '#6a4b9a'],
  'Culture': ['#f2dcd7', '#a8362f'], 'Technology': ['#dbe4f3', '#2b55a3'], 'Policy': ['#e3ead7', '#4c6d27'], 'Opinion': ['#e9e5dd', '#262421']
};

const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const parse = d => { const [y, m, day] = d.split('-').map(Number); return new Date(Date.UTC(y, m - 1, day)); };
const fullDate = d => { const t = parse(d); return `${t.getUTCDate()} ${MONTHS[t.getUTCMonth()]} ${t.getUTCFullYear()}`; };
function when(d) {
  const days = Math.round((parse(D.today) - parse(d)) / 864e5);
  if (days === 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days} days ago`;
  if (days < 35) return `${Math.round(days / 7)} week${days < 11 ? '' : 's'} ago`;
  return fullDate(d);
}
const outlet = (key, cls = '') => { const o = D.outlets[key]; return `<span class="om om-${o.style} ${cls}">${esc(o.name)}</span>`; };
const tone = t => `<span class="tone tone-${t}">${TONES[t]}</span>`;

/* Generated editorial illustrations, seeded by story id. */
function seed(str) { let h = 2166136261; for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296; }
const photoCaptions = {
  "oral-exam": "An examiner introduces a misunderstanding into the Portuguese oral at Harbour College.",
  "keep-the-exam": "Two Eastbank students leave the adult school after the final Thursday class.",
  "judged-on-potential": "Trustees discuss the Bell Street mathematics bursary applications.",
  "language-hearing": "A nurse speaks at a public hearing on the Foundation Catalog.",
  "ordinary-training": "South Basin dispatchers review the scheduling desk’s workload.",
  "infusion-record": "A technician discusses previous training appointments with an occupational-health physician.",
  "second-rehearsal": "A volunteer teacher helps a borrower with his bow at Elm Street instrument library.",
  "consent-day-twenty": "At West Quay Hospital’s staff forum, a ward clerk describes the booking drill.",

  "first-studio": "Visitors see the Sync scanner at the opening of Cognova’s first Studio in Singapore.",
  "mirror-hardware": "A Mirror bay in Cognova Core. The hardware remains in place when a customer’s wiring map is erased.",
  "marketplace-screen": "The Marketplace lists 145 SkillPacks, including packs from third-party publishers such as Kestrel Learning. Cognova reviews each one before listing it.",
  "cert-python": "A Cognova Certified verification record. An employer opening Maya Tan’s shared link sees her Python Programming score, test date and Studio, but never her wiring map.",
  "cert-mandarin": "Maya Tan’s Mandarin credential in Cognova Learn, issued on 6 February 2045. Its Verified status is checked live against Cognova’s records.",
  "cert-digital": "A Foundation Catalog credential in Cognova Learn. Maya Tan’s Digital Skills credential is what a learner receives after passing the Certified test.",
  "march-of-hours": "A cellist plays beside a “Cello, 9,000 hours” placard outside the Singapore Studio.",
  "enterprise-onboarding": "At Kestrel Logic, a new analyst explains why a customer ticket merits a second look.",
  "access-year-one": "Wei Chen, Samuel Adeyemi and Arjun Rao with community partners at the first anniversary of the Access Initiative.",
  "access-consultation": "An applicant asks about a vocational option in the Foundation Catalog.",
  "career-changers": "A former assembly worker points out the staff entrance at his old plant.",
  "career-analyst": "Now a data analyst, the former line worker reviews a discrepancy in freight arrivals with a colleague.",
  "career-retention": "Another worker reads the retention clause attached to employer-funded retraining.",
  "instant-orchestra": "The string section follows the conductor during the Instant Orchestra concert.",
  "credential-inflation": "An online listing for a junior role in Rotterdam now asks for two certified languages. Its 2043 posting asked for one.",
  "machine-taught": "A Spanish teacher and two learners discuss an expression after class.",
  "language-before-landing": "A nurse arriving from Manila speaks Portuguese with a border officer in Lisbon.",
  "tabula": "Mara Velasco watches gallery footage of the month she can no longer remember.",
  "tracer-retention": "Researchers discuss tracer retention in a cohort of 143 frequent users.",
  "rao-profile": "Arjun Rao reflects on being the first in his family to attend university.",
  "mirror-debate": "Helena Voss listens to a question during a discussion of Mirror ethics.",
  "marketplace-opens": "Independent developers discuss who should review third-party SkillPacks.",
  "first-human-trial": "A volunteer speaks with an examiner during a language assessment after sleep consolidation."
};
const photosAfterParagraph = {
  'career-changers': {4: 'career-analyst', 5: 'career-retention'},
  'access-year-one': {2: 'access-consultation', 6: 'cert-digital'},
  'credential-inflation': {2: 'cert-mandarin'},
  'enterprise-onboarding': {2: 'cert-python'},
  'mirror-debate': {2: 'mirror-hardware'},
  'marketplace-opens': {2: 'marketplace-screen'}
};
// Screenshots of Cognova Learn are JPEG; the photography is WebP.
const SCREENSHOTS = new Set(['cert-python', 'cert-mandarin', 'cert-digital', 'marketplace-screen']);
function storyPhoto(id, small = false) {
  const suffix = small ? '-small' : '';
  const ext = SCREENSHOTS.has(id) ? 'jpg' : 'webp';
  return `<img class="art story-photo" src="media/editorial/${id}${suffix}.${ext}" alt="${small ? '' : esc(photoCaptions[id])}" decoding="async">`;
}
function captionedPhoto(id) {
  return storyPhoto(id) + `<figcaption class="press-caption">${esc(photoCaptions[id])}</figcaption>`;
}
function art(story) {
  const r = seed(story.id), [bg, ink] = PALETTE[story.section], kind = Math.floor(r() * 4);
  let g = '';
  if (kind === 0) {
    const cx = 120 + r() * 160, cy = 60 + r() * 130;
    for (let i = 1; i < 14; i++) g += `<circle cx="${cx}" cy="${cy}" r="${i * 22}" fill="none" stroke="${ink}" stroke-width="${i % 3 ? 1 : 2.5}" opacity="${0.15 + (i % 3 ? 0.25 : 0.55)}"/>`;
    g += `<circle cx="${cx}" cy="${cy}" r="9" fill="${ink}"/>`;
  } else if (kind === 1) {
    for (let i = 0; i < 16; i++) { const w = 40 + r() * 320, y = 14 + i * 14.5; g += `<rect x="${(400 - w) / 2}" y="${y}" width="${w}" height="6" rx="3" fill="${ink}" opacity="${0.18 + r() * 0.6}"/>`; }
  } else if (kind === 2) {
    for (let x = 0; x < 20; x++) for (let y = 0; y < 12; y++) { const big = r() < 0.08; g += `<circle cx="${14 + x * 19.5}" cy="${14 + y * 20}" r="${big ? 7 : 2.2}" fill="${ink}" opacity="${big ? 0.9 : 0.3}"/>`; }
  } else {
    for (let i = -10; i < 30; i++) g += `<line x1="${i * 22}" y1="0" x2="${i * 22 - 160}" y2="250" stroke="${ink}" stroke-width="1.4" opacity=".28"/>`;
    g += `<circle cx="${110 + r() * 180}" cy="${70 + r() * 110}" r="${50 + r() * 30}" fill="${ink}" opacity=".9"/>`;
  }
  return `<svg class="art" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="250" fill="${bg}"/>${g}</svg>`;
}

function card(s, size = 'row') {
  const meta = `<p class="meta">${outlet(s.outlet)}<span>${esc(s.section)}</span><span>${when(s.date)}</span></p>`;
  if (size === 'lead') return `<a class="lead-main" href="#/story/${s.id}"><figure>${photoCaptions[s.id] ? storyPhoto(s.id, size !== 'lead') : art(s)}</figure>${meta}<h2>${esc(s.headline)}</h2><p class="dek">${esc(s.dek)}</p><p class="by">By ${esc(s.author)} ${tone(s.tone)}</p></a>`;
  if (size === 'side') return `<a class="side-card" href="#/story/${s.id}">${meta}<h3>${esc(s.headline)}</h3>${tone(s.tone)}</a>`;
  return `<li><a class="row" href="#/story/${s.id}"><figure>${photoCaptions[s.id] ? storyPhoto(s.id, size !== 'lead') : art(s)}</figure><div>${meta}<h3>${esc(s.headline)}</h3><p class="dek">${esc(s.dek)}</p>${tone(s.tone)}</div></a></li>`;
}

function yearlyToneChart() {
  if (!stories.length) return '';
  const years = new Map();
  for (const story of stories) {
    const year = Number(story.date.slice(0, 4));
    if (!years.has(year)) years.set(year, {positive: 0, mixed: 0, critical: 0});
    years.get(year)[story.tone]++;
  }
  const rows = [];
  for (let year = Math.min(...years.keys()); year <= Math.max(...years.keys()); year++) {
    const counts = years.get(year);
    const summary = counts ? Object.entries(counts).map(([tone, n]) => n + ' ' + TONES[tone].toLowerCase()).join(', ') : 'No stories';
    const marks = counts ? Object.entries(counts).map(([tone, n]) =>
      Array.from({length:n}, () => `<i class="seg-${tone}" title="${esc(TONES[tone])}"></i>`).join('')
    ).join('') : '<small>No stories</small>';
    rows.push(`<li aria-label="${year}: ${summary}" title="${year}: ${summary}"><span>${year}</span><div aria-hidden="true">${marks}</div></li>`);
  }
  return `<figure class="yearly-tone"><figcaption>Coverage by year <small>One square per story · Through ${fullDate(D.today)}</small></figcaption><ol>${rows.join('')}</ol></figure>`;
}

function toneBar() {
  const counts = {positive: 0, mixed: 0, critical: 0};
  stories.forEach(s => counts[s.tone]++);
  const total = stories.length;
  return `<div class="tonebar" role="img" aria-label="${Object.entries(counts).map(([k, v]) => `${v} ${TONES[k].toLowerCase()}`).join(', ')} stories">${Object.entries(counts).map(([k, v]) => `<span class="seg seg-${k}" style="flex:${v}"></span>`).join('')}</div><ul class="tonekey">${Object.entries(counts).map(([k, v]) => `<li><i class="seg-${k}"></i>${TONES[k]} <b>${v}</b><small>${Math.round(v / total * 100)}%</small></li>`).join('')}</ul>`;
}

/* ---------- Views ---------- */
let filter = {section: 'All', tone: 'All'};
function feedList() {
  const list = stories.filter(s => (filter.section === 'All' || s.section === filter.section) && (filter.tone === 'All' || s.tone === filter.tone));
  return list.length ? list.map(s => card(s)).join('') : '<li class="empty">No stories match these filters.</li>';
}
function perspectiveIndex(heading = 'Criticism') {
  return `<section class="perspectives wrap"><h2 class="section-title">${esc(heading)}</h2>
    <div class="perspective-grid">${D.perspectives.map(p => `<a href="#/perspectives/${p.id}"><div><span class="kicker">${esc(p.label)}</span><h3>${esc(p.title)}</h3></div>${storyPhoto(p.cover, true)}</a>`).join('')}</div></section>`;
}
function renderPerspectives(id) {
  if (!id) { view.innerHTML = perspectiveIndex(); return 'Perspectives'; }
  const p = D.perspectives.find(item => item.id === id);
  if (!p) return renderMissing();
  const iv = p.interview && D.interviews.find(i => i.id === p.interview[0]);
  view.innerHTML = `<article class="wrap section-front">
    <header class="section-banner"><p>${esc(p.label)}</p><span>The Synthetic Learning Issue</span></header>
    <div class="section-layout">
      <div class="section-main">
        <div class="section-lead">
          <header><p class="section-credit">Editorial <span>Coverline</span></p>
            <h1>${esc(p.title)}</h1><p class="section-summary">${esc(p.intro)}</p>
            <p class="section-byline">By the Coverline editors · June 2045</p>
          </header>
          <figure>${captionedPhoto(p.cover)}</figure>
        </div>
        <section class="section-essay"><h2>The editors’ view</h2><p>${esc(p.argument)}</p><p>${esc(p.assessment)}</p></section>
      </div>
      <aside class="section-sources"><h2>Reporting</h2><ol>${p.stories.map(([id]) => { const story = byId[id]; return `<li><p class="meta">${outlet(story.outlet)}</p><h3><a href="#/story/${id}">${esc(story.headline)}</a></h3><small>${fullDate(story.date)}</small></li>`; }).join('')}</ol>
        ${iv ? `<a class="more" href="#/interviews/${iv.id}">Interview · ${esc(iv.name)} →</a>` : ''}
      </aside>
    </div>
  </article>`;
  return p.label + ' · Perspectives';
}
function storyPerspectives(id) {
  const links = D.perspectives.filter(p => p.stories.some(([key]) => key === id));
  return links.length ? `<aside class="story-perspectives"><p class="label">Read across perspectives</p>${links.map(p => `<a href="#/perspectives/${p.id}">${esc(p.title)} →</a>`).join('')}</aside>` : '';
}

/* The front page doubles as the issue's table of contents. */
const CRITIQUES = ['mirror-debate', 'tracer-retention', 'machine-taught', 'marketplace-opens', 'credential-inflation'];
const ART = ['tabula', 'instant-orchestra', 'march-of-hours'];
const TIMELINE_ERAS = [
  ['The science', '2033', '2037', 'Four discoveries make it possible to read and rewrite how a brain is wired.'],
  ['The company', '2039', '2042', 'Cognova turns the research into a clinical procedure and a business.'],
  ['The reaction', '2043', '2045', 'Skills go on sale, and critics, regulators and artists respond.']
];
const sectionHead = (title, href, more) => `<header class="fp-head"><h2 class="section-title">${esc(title)}</h2>${href ? `<a class="more" href="${href}">${esc(more)} →</a>` : ''}</header>`;
function artCard(s) {
  return `<a class="fp-art" href="#/story/${s.id}"><figure>${storyPhoto(s.id, true)}</figure><p class="meta">${outlet(s.outlet)}<span>${when(s.date)}</span></p><h3>${esc(s.headline)}</h3><p class="dek">${esc(s.dek)}</p></a>`;
}
function interviewCard(i) {
  return `<a class="fp-iv" href="#/interviews/${i.id}"><div class="fp-iv-frame"><video muted playsinline preload="metadata" tabindex="-1" aria-hidden="true"><source src="interviews/${i.file}#t=4" type="video/mp4"></video><span class="fp-play" aria-hidden="true">▶</span></div><p class="kicker">${esc(i.role)}</p><h3>${esc(i.name)}</h3><p>${esc(i.headline)}</p><small>Recorded ${fullDate(i.recorded)}</small></a>`;
}
function renderFeed() {
  const lead = byId['march-of-hours'];
  const side = ['career-changers', 'access-year-one', 'tracer-retention'].map(id => byId[id]);
  const gains = Object.values(D.impacts).filter(v => v.kind === 'gain');
  const harms = Object.values(D.impacts).filter(v => v.kind === 'harm');
  view.innerHTML = `
    <header class="wrap front-edition">
      <p class="kicker">The Synthetic Learning Issue · June 2045</p>
      <h1>Skills can now be bought. <span>The benefits and risks fall unevenly across society.</span></h1>
    </header>
    <section class="wrap lead">
      ${card(lead, 'lead')}
      <div class="lead-side">${side.map(s => card(s, 'side')).join('')}</div>
    </section>
    <section class="wrap fp-block">
      ${sectionHead('The story so far', '#/timeline', 'Full timeline')}
      <div class="fp-timeline">${TIMELINE_ERAS.map(([title, from, to, note]) => `<section class="fp-era">
        <p class="fp-era-head"><span>${from}–${to.slice(2)}</span>${esc(title)}</p><p class="fp-era-note">${esc(note)}</p>
        <ol>${D.timeline.filter(([y]) => y >= from && y <= to).map(([y, t]) => `<li><b>${esc(y)}</b><span>${esc(t)}</span></li>`).join('')}</ol>
      </section>`).join('')}</div>
    </section>
    <section class="wrap fp-block">
      ${sectionHead('The impact', '#/impact', 'Read the explainer')}
      <div class="fp-impact">
        <div><p class="fp-sub">How the press sees it</p>${toneBar()}<p class="fp-note">${stories.length} stories from ${Object.keys(D.outlets).length} publications, 2040–2045.</p></div>
        <div><p class="fp-sub gain">Gains</p><ul>${gains.map(g => `<li><b>${esc(g.label)}.</b> ${esc(g.text)}</li>`).join('')}</ul></div>
        <div><p class="fp-sub harm">Harms</p><ul>${harms.map(h => `<li><b>${esc(h.label)}.</b> ${esc(h.text)}</li>`).join('')}</ul></div>
      </div>
    </section>
    <section class="wrap fp-block">
      ${sectionHead('Critiques', '#/critiques', 'All critiques')}
      <div class="fp-critiques">${CRITIQUES.slice(0, 3).map(id => card(byId[id], 'side')).join('')}</div>
    </section>
    <section class="wrap fp-block">
      ${sectionHead('Coverline Conversations', '#/interviews', 'All interviews')}
      <div class="fp-ivs">${['arjun', 'alice', 'esther', 'sarah'].map(id => interviewCard(D.interviews.find(i => i.id === id))).join('')}</div>
    </section>
    <section class="wrap fp-block">
      ${sectionHead('Art & culture', '#/art', 'The artists')}
      <div class="fp-arts">${ART.slice(0, 2).map(id => artCard(byId[id])).join('')}</div>
    </section>
    ${perspectiveIndex('Perspectives')}`;
  return 'Coverline';
}
function renderCollection(kind) {
  const c = kind === 'art'
    ? {kicker: 'Art & culture', title: 'Artists who made Synthetic Learning their medium', dek: 'A performance that removed an artist’s skills, an orchestra of first-time players and a march of people who refused. Each tested a limit of the technology in public.', ids: ART}
    : {kicker: 'Critiques', title: 'The arguments against, and what is still unknown', dek: 'Philosophers, clinicians and critics question what Synthetic Learning does to the people who use it, and who decides what can be learned.', ids: CRITIQUES};
  view.innerHTML = `<section class="wrap-narrow iv-head"><p class="kicker">${esc(c.kicker)}</p><h1>${esc(c.title)}</h1><p class="topic-dek">${esc(c.dek)}</p></section>
    <section class="wrap-narrow"><ol class="list">${c.ids.map(id => card(byId[id])).join('')}</ol>
    ${kind === 'critiques' ? '<p class="fp-note"><a class="more" href="#/impact/mirror">What is known, disputed and Cognova’s position on each →</a></p>' : ''}</section>`;
  return c.kicker;
}

function renderArchive() {
  view.innerHTML = `<section class="wrap-narrow perspective-detail"><h1>All coverage</h1>
      <div class="feed-head">
        <div class="chips" role="group" aria-label="Section">${['All', ...D.sections].map(x => `<button type="button" data-section="${esc(x)}" aria-pressed="${filter.section === x}">${esc(x)}</button>`).join('')}</div>
        <div class="chips tones" role="group" aria-label="Tone">${['All', 'positive', 'mixed', 'critical'].map(x => `<button type="button" data-tone="${x}" aria-pressed="${filter.tone === x}">${x === 'All' ? 'All views' : TONES[x]}</button>`).join('')}</div>
      </div>
      <ol class="list" id="list">${feedList()}</ol>
  </section>`;
  view.querySelectorAll('[data-section],[data-tone]').forEach(b => b.addEventListener('click', () => {
    if (b.dataset.section) filter.section = b.dataset.section; else filter.tone = b.dataset.tone;
    view.querySelectorAll('[data-section]').forEach(x => x.setAttribute('aria-pressed', x.dataset.section === filter.section));
    view.querySelectorAll('[data-tone]').forEach(x => x.setAttribute('aria-pressed', x.dataset.tone === filter.tone));
    document.getElementById('list').innerHTML = feedList();
  }));
  return 'Cognova & Synthetic Learning · Full coverage';
}

const commentVotes = new Set();
try {
  for (const key of JSON.parse(localStorage.getItem('coverline-comment-votes') || '[]')) commentVotes.add(key);
} catch { /* Votes still work for this visit when storage is unavailable. */ }

function discussion(id) {
  const comments = storyComments[id];
  if (!comments?.length) return '';
  const items = comments.map(([reader, likes, message, replyTo]) => {
    const [name, avatar] = readers[reader];
    const key = id + '/' + reader;
    const voted = commentVotes.has(key);
    const reply = replyTo ? `<span class="reply-context">Reply to ${esc(readers[replyTo][0])}</span>` : '';
    return `<li class="reader-comment"><img src="media/readers/${avatar}.webp" alt="" width="40" height="40">
      <div><b>${esc(name)}</b>${reply}<p>${esc(message)}</p>
      <button type="button" class="comment-like" aria-label="Like comment by ${esc(name)}" aria-pressed="${voted}" data-vote="${esc(key)}" data-likes="${likes}"><span aria-hidden="true">♡</span> <span class="vote-count">${likes + Number(voted)}</span></button></div></li>`;
  }).join('');
  return `<section class="discussion wrap-narrow" aria-label="Reader discussion"><h2>Reader discussion <small>${comments.length}</small></h2><ol>${items}</ol></section>`;
}

view.addEventListener('click', event => {
  const button = event.target.closest('button[data-vote]');
  if (!button) return;
  const key = button.dataset.vote;
  const selected = !commentVotes.has(key);
  if (selected) commentVotes.add(key);
  else commentVotes.delete(key);
  button.setAttribute('aria-pressed', String(selected));
  button.querySelector('.vote-count').textContent = Number(button.dataset.likes) + Number(selected);
  try { localStorage.setItem('coverline-comment-votes', JSON.stringify([...commentVotes])); } catch {}
});

function renderStory(id) {
  const s = byId[id];
  if (!s) return renderMissing();
  const body = s.body.map(p => {
    if (!p.startsWith('> ')) return `<p>${esc(p)}</p>`;
    const [q, cite] = p.slice(2).split('|');
    return `<blockquote><p>${esc(q)}</p>${cite ? `<cite>${esc(cite)}</cite>` : ''}</blockquote>`;
  }).map((paragraph, i) => {
    const photo = photosAfterParagraph[id]?.[i + 1];
    return photo ? paragraph + `<figure class="body-photo">${captionedPhoto(photo)}</figure>` : paragraph;
  }).join('');
  const related = stories.filter(x => x.id !== s.id).map(x => [x, x.impacts.filter(k => s.impacts.includes(k)).length]).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([x]) => x);
  const iv = s.interview && D.interviews.find(i => i.id === s.interview);
  view.innerHTML = `
  <article class="story outlet-${D.outlets[s.outlet].style}">
    <div class="story-top wrap-narrow"><a class="back" href="#/coverage">← All stories</a></div>
    <header class="story-head wrap-narrow">
      <p class="story-source">${outlet(s.outlet, 'om-lg')}<span>${esc(D.outlets[s.outlet].about)}</span></p>
      <p class="kicker">${esc(s.section)}</p>
      <h1>${esc(s.headline)}</h1>
      <p class="story-dek">${esc(s.dek)}</p>
      <p class="byline">By <b>${esc(s.author)}</b><span>${fullDate(s.date)}</span>${tone(s.tone)}</p>
    </header>
    <figure class="story-art wrap">${photoCaptions[s.id] ? captionedPhoto(s.id) : art(s)}</figure>
    <div class="story-body wrap-narrow">${body}
      ${s.company ? `<p class="aside-link">Cognova’s own description of the process is on <a href="${D.companySite}" target="_blank" rel="noopener">its website ↗</a></p>` : ''}
      ${iv ? `<a class="watch" href="#/interviews/${iv.id}"><span class="play" aria-hidden="true"></span><span><small>Watch · Coverline Conversations</small>${esc(iv.headline)}</span></a>` : ''}
      ${storyPerspectives(id)}
      <div class="story-impacts"><p class="label">In this story</p>${s.impacts.map(k => `<a class="impact-tag kind-${D.impacts[k].kind}" href="#/impact/${k}">${esc(D.impacts[k].label)}</a>`).join('')}</div>
      <p class="source-note">Originally published by ${esc(D.outlets[s.outlet].name)} on ${fullDate(s.date)}.</p>
    </div>
  </article>
  ${discussion(s.id)}
  <section class="related wrap"><h2 class="section-title">More coverage</h2><ol class="list grid">${related.map(x => card(x)).join('')}</ol></section>`;
  return s.headline;
}

// The supporting headlines stay folded away so each gain or harm reads on its own.
function storyLinks(key) {
  const items = stories.filter(s => s.impacts.includes(key));
  const outlets = [...new Set(items.map(s => s.outlet))];
  return `<details class="reported"><summary><span class="reported-count">Reported in ${items.length} ${items.length === 1 ? 'story' : 'stories'}</span><span class="reported-outlets">${outlets.map(o => outlet(o)).join('')}</span></summary>
    ${items.map(s => `<a href="#/story/${s.id}">${outlet(s.outlet)} ${esc(s.headline)}</a>`).join('')}</details>`;
}
function renderImpact() {
  const block = kind => Object.entries(D.impacts).filter(([, v]) => v.kind === kind).map(([k, v]) => `
    <article class="sheet-item" id="i-${k}"><h3>${esc(v.label)}</h3><p>${esc(v.text)}</p>${storyLinks(k)}</article>`).join('');
  view.innerHTML = `
  <article class="explainer">
    <header class="wrap-narrow ex-head">
      <p class="kicker">Coverline Explainer</p>
      <h1>Synthetic Learning shifts the cost of opportunity</h1>
      <p class="story-dek">Six years after Cognova was founded, the benefits are measurable in time. The costs are harder to count. Here is what the reporting shows.</p>
      <p class="byline">By <b>the Coverline desk</b><span>Updated ${fullDate(D.today)}</span></p>
    </header>
    <div class="wrap-narrow ex-body">
      <p class="lede">In 2040, twenty-four volunteers took part in the first human trial. Today Synthetic Learning is a commercial service, with Studios, a Marketplace of SkillPacks, enterprise contracts and a public-benefit programme. Its supporters say it frees human potential from time, money and geography. Its critics say it moves those limits somewhere else. Both are partly right.</p>
      <h2>How the press sees it</h2>${toneBar()}${yearlyToneChart()}
      <h2>The balance sheet</h2>
    </div>
    <div class="wrap sheet">
      <section class="sheet-col gain"><p class="sheet-label">Gains</p>${block('gain')}</section>
      <section class="sheet-col harm"><p class="sheet-label">Harms</p>${block('harm')}</section>
    </div>
    <div class="wrap-narrow ex-body">
      <h2>Where the evidence is contested</h2>
      <p>These are not settled by the evidence so far. For each, here is what is known, what is disputed, and what Cognova says.</p>
    </div>
    <div class="wrap questions">${D.questions.map((q, i) => `
      <article class="question" id="i-${q.key}"><span class="q-num">${String(i + 1).padStart(2, '0')}</span><h3>${esc(q.title)}</h3>
        <dl><div><dt>What we know</dt><dd>${esc(q.known)}</dd></div><div><dt>What is disputed</dt><dd>${esc(q.disputed)}</dd></div><div><dt>Cognova’s position</dt><dd>${esc(q.response)}</dd></div></dl>
        <a class="more" href="#/story/${q.story}">Read the story →</a></article>`).join('')}
    </div>
    <div class="wrap-narrow ex-body">
      <h2>Who gains, and who bears the risk</h2>
      <div class="people-table" role="table" aria-label="Who gains and who bears the risk">
        <div class="pt-row pt-head" role="row"><span role="columnheader">Group</span><span role="columnheader">Gains</span><span role="columnheader">Risks</span></div>
        ${D.people.map(([g, a, b]) => `<div class="pt-row" role="row"><b role="cell">${esc(g)}</b><span role="cell">${esc(a)}</span><span role="cell">${esc(b)}</span></div>`).join('')}
      </div>
      <h2 id="i-body">Limits worth knowing</h2>
      <ul class="limits">
        <li><b>The body gap.</b> It changes the brain, not the body. Knowledge transfers well, physical skills poorly, as <a href="#/story/instant-orchestra">The Instant Orchestra</a> showed.</li>
        <li><b>No experience.</b> A SkillPack transfers what it specifies. Judgment built over years of practice does not come with it.</li>
        <li><b>Rollback has a cost.</b> Restoring from Vault erases everything learned or experienced since the scan, as <a href="#/story/tabula">Tabula</a> showed.</li>
        <li><b>One at a time.</b> Each new skill needs a new scan, a new infusion and a new day in a Studio.</li>
      </ul>
      <h2>The balance so far</h2>
      <p>The gains are concrete and immediate: years of study compressed into weeks, a route between industries for displaced workers, languages learned before a move, and, through the Access Initiative, free skills for adults who could never otherwise have afforded them.</p>
      <p>The harms are slower and structural. They arrive through the job market rather than the clinic: employers expecting more, a catalogue divided by income, and companies that choose what their staff learn. None of them shows up in a Certified test.</p>
      <p>The open questions are the hardest to weigh, because the evidence to settle them does not yet exist: whether the Mirror experiences anything, what retained tracers do over decades, and who should decide what may be learned. None has slowed adoption. All of them will shape how the technology is regulated.</p>
      <p class="source-note">Based on the ${stories.length} stories in Coverline’s full coverage of Cognova and Synthetic Learning.</p>
    </div>
  </article>`;
  return 'Synthetic Learning shifts the cost of opportunity';
}

function renderInterviews() {
  const interviews = [...D.interviews].sort((a, b) => b.recorded.localeCompare(a.recorded));
  view.innerHTML = `
  <section class="wrap iv-head">
    <p class="kicker">Coverline Conversations</p>
    <h1>Living with Synthetic Learning</h1>
    <p class="topic-dek">Hear from a neuroscientist on the early breakthrough, Cognova’s co-founder on selling skills, an HR director on hiring and a student who wonders whether we would still need exams if everyone could buy a SkillPack.</p>
  </section>
  <section class="wrap iv-grid">${interviews.map(i => `
    <article class="iv" id="iv-${i.id}">
      <div>
        <div class="iv-video"><video controls playsinline preload="metadata" aria-label="Interview with ${esc(i.name)}"><source src="interviews/${i.file}#t=0.5" type="video/mp4"></video></div>
        <p class="iv-who"><b>${esc(i.name)}</b>${esc(i.title)}<time datetime="${esc(i.recorded)}">Interviewed ${fullDate(i.recorded)}</time></p>
      </div>
      <div>
        <p class="kicker">${esc(i.role)}</p><h2>${esc(i.headline)}</h2>
        <blockquote class="iv-quote">“${esc(i.quote)}”</blockquote>
        ${i.quoteAt ? `<button type="button" class="iv-cue" data-at="${esc(i.quoteAt)}" data-end="${esc(i.quoteEnd)}" aria-label="Play quote by ${esc(i.name)} from ${esc(i.quoteAt)} to ${esc(i.quoteEnd)}">▶ Play quote · ${esc(i.quoteAt)}–${esc(i.quoteEnd)}</button>` : ''}
        <dl class="iv-qa">${i.questions.map(([question, answer, at, end]) => `<div${at ? ' class="has-cue"' : ''}><dt>${esc(question)}${at ? ` <button type="button" class="iv-cue" data-at="${esc(at)}" ${end ? `data-end="${esc(end)}"` : ''} aria-label="Play this answer from ${esc(at)}${end ? ` to ${esc(end)}` : ''}">▶ ${esc(at)}${end ? `–${esc(end)}` : ''}</button>` : ''}</dt><dd>${esc(answer)}</dd></div>`).join('')}</dl>
      </div>
    </article>`).join('')}
  </section>`;
  const seconds = time => time.split(':').reduce((total, value) => total * 60 + Number(value), 0);
  view.querySelectorAll('.iv video').forEach(video => {
    video.addEventListener('timeupdate', () => {
      if (video.dataset.excerptEnd && video.currentTime >= Number(video.dataset.excerptEnd)) {
        video.pause();
        delete video.dataset.excerptEnd;
      }
    });
  });
  view.querySelectorAll('.iv-cue').forEach(button => button.addEventListener('click', () => {
    const video = button.closest('.iv').querySelector('video');
    if (button.dataset.end) video.dataset.excerptEnd = seconds(button.dataset.end);
    else delete video.dataset.excerptEnd;
    const playQuote = () => {
      video.currentTime = seconds(button.dataset.at);
      video.play().catch(() => {});
    };
    if (video.readyState >= 1) playQuote();
    else {
      video.addEventListener('loadedmetadata', playQuote, {once: true});
      video.load();
    }
    video.scrollIntoView({behavior: 'smooth', block: 'center'});
  }));
  return 'Coverline Conversations';
}

function renderTimeline() {
  const years = D.timeline.map(([y, t]) => {
    const items = stories.filter(s => s.date.startsWith(y)).reverse();
    return `<li><span class="t-year">${y}</span><div><h3>${esc(t)}</h3>${items.map(s => `<a class="t-story" href="#/story/${s.id}">${outlet(s.outlet)}<span>${esc(s.headline)}</span></a>`).join('')}</div></li>`;
  }).join('');
  view.innerHTML = `
  <section class="wrap-narrow iv-head"><p class="kicker">Timeline</p><h1>From a primate study to the March of Hours</h1><p class="topic-dek">Twelve years of Synthetic Learning, from the research that made it possible to the reactions it provokes.</p></section>
  <section class="wrap-narrow"><ol class="timeline">${years}</ol></section>`;
  return 'Timeline · Cognova & Synthetic Learning';
}

function renderMissing() {
  view.innerHTML = `<section class="wrap-narrow iv-head"><p class="kicker">Not found</p><h1>This story is no longer available.</h1><p><a class="more" href="#/">Back to full coverage →</a></p></section>`;
  return 'Not found';
}

/* ---------- Router ---------- */
function route() {
  const parts = location.hash.replace(/^#\/?/, '').split('/');
  const page = parts[0] || 'feed';
  let title, focus = null;
  if (page === 'story') title = renderStory(parts[1]);
  else if (page === 'coverage') title = renderArchive();
  else if (page === 'impact') { title = renderImpact(); focus = parts[1]; }
  else if (page === 'perspectives') title = renderPerspectives(parts[1]);
  else if (page === 'interviews') title = renderInterviews();
  else if (page === 'timeline') title = renderTimeline();
  else if (page === 'critiques' || page === 'art') title = renderCollection(page);
  else title = renderFeed();
  document.querySelectorAll('[data-sector]').forEach(a => {
    if (page === 'perspectives' && a.dataset.sector === parts[1]) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  document.title = `${title} · Coverline`;
  document.querySelectorAll('[data-nav]').forEach(a => a.dataset.nav === (page === 'story' ? 'coverage' : page) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  const interviewTarget = page === 'interviews' && parts[1] && document.getElementById('iv-' + parts[1]);
  if (interviewTarget) { interviewTarget.scrollIntoView({block:'start',behavior:'instant'}); return; }
  const target = focus && document.getElementById(`i-${focus}`);
  if (target) { target.scrollIntoView({block: 'center', behavior: 'instant'}); target.classList.add('flash'); }
  else window.scrollTo({top: 0, behavior: 'instant'});
}
window.addEventListener('hashchange', route);

route();
