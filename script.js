'use strict';
const FB = 'assets/images/fallback.svg';
const U = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=70`;
const IM = ['1431324155629-1a6deb1dec8d','1522778119026-d647f0596c20','1574629810360-7efbbe195018','1508098682722-e99c43a406b2','1579952363873-27f3bade9f55'].map(U);

const LEAGUES = [
  ['Premier League','England','#3d195b,#6b2fa0'],['Champions League','Europe','#0a2a66,#1d5fd6'],
  ['La Liga','Spain','#a31c1c,#e0502c'],['Bundesliga','Germany','#7a0f1d,#c8102e'],
  ['Serie A','Italy','#0b4a8f,#1790c8'],['Ligue 1','France','#16306b,#3b6fd4'],['World Cup','International','#0a5a3a,#16a05a']];
const TEAMS = {
  'Real Madrid':['RM','#f1f1f1','#1a1a1a','La Liga'],'FC Barcelona':['FCB','#a50044','#fff','La Liga'],
  'Manchester City':['MCI','#6cabdd','#0b1f3a','Premier League'],'Manchester United':['MUN','#da291c','#fff','Premier League'],
  'Liverpool':['LIV','#c8102e','#fff','Premier League'],'Arsenal':['ARS','#ef0107','#fff','Premier League'],
  'Chelsea':['CHE','#034694','#fff','Premier League'],'Bayern Munich':['FCB','#dc052d','#fff','Bundesliga'],'PSG':['PSG','#004170','#fff','Ligue 1']};
const MATCHES = [
  ['Premier League','Arsenal','Liverpool','FT','2 - 1','Sample date','Emirates Stadium'],
  ['La Liga','Real Madrid','FC Barcelona','NS','vs','Sample date · 20:00','Santiago Bernabéu'],
  ['Premier League','Manchester City','Chelsea','FT','3 - 0','Sample date','Etihad Stadium'],
  ['Bundesliga','Bayern Munich','Manchester United','NS','vs','Sample date · 18:30','Allianz Arena'],
  ['Champions League','PSG','Real Madrid','FT','1 - 1','Sample date','Parc des Princes'],
  ['Champions League','FC Barcelona','Manchester City','NS','vs','Sample date · 21:00','Camp Nou'],
  ['Ligue 1','PSG','Chelsea','NS','vs','Sample date · 20:45','Parc des Princes'],
  ['La Liga','FC Barcelona','Real Madrid','FT','2 - 2','Sample date','Olympic Stadium']];
const NEWS = [
  ['Match Reports','Late drama decides a heavyweight clash','A sample match report showing how the featured story card lays out a headline, image and summary.',0,'Arsenal'],
  ['Transfers','Transfer rumour: midfield target draws interest','Sample rumour card. Replace with real reporting when you connect a news source.',1,'Real Madrid'],
  ['Player News','Star forward returns to full training','Sample player update used to demonstrate the player news category.',2,'Manchester City'],
  ['Club Updates','Club unveils stadium improvement plan','Sample club update about facilities, fans and matchday experience.',3,'Liverpool'],
  ['Match Reports','Midweek night in Europe ends all square','Sample report for a European fixture with chances at both ends.',4,'PSG'],
  ['Transfers','Defender linked with summer move','Sample transfer story. Rumours are unconfirmed by nature.',0,'Chelsea'],
  ['Club Updates','Academy graduate signs first professional deal','Sample club story celebrating youth development.',2,'FC Barcelona'],
  ['Player News','Captain extends contract, club confirms','Sample player news card for the news grid.',1,'Bayern Munich']];
const PLAYERS = [
  ['Sample Striker','Manchester City','Forward','Norway',[20,5,2]],['Sample Winger','Real Madrid','Winger','Brazil',[14,9,3]],
  ['Sample Midfielder','Arsenal','Midfield','England',[8,11,5]],['Sample Playmaker','FC Barcelona','Midfield','Spain',[6,12,4]],
  ['Sample Forward','PSG','Forward','France',[17,6,1]],['Sample Captain','Liverpool','Defender','Netherlands',[3,2,6]],
  ['Sample Keeper','Bayern Munich','Goalkeeper','Germany',[0,0,0]],['Sample Fullback','Chelsea','Defender','Portugal',[2,7,3]]];
const GAL = [['Stadiums',0,'Floodlit stadium'],['Matchday',1,'Kick-off'],['Stadiums',2,'The pitch'],['Celebrations',3,'The ball'],
  ['Celebrations',4,'Goal joy'],['Matchday',0,'Atmosphere'],['Legends',1,'Legends of the game'],['Legends',2,'Hall of fame'],['Stadiums',3,'Empty seats, full dreams']];

const S = {league:'All',team:'',status:'all',ncat:'All',gcat:'All',q:''};
const $ = id => document.getElementById(id), esc = s => s.replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const img = (src, alt) => `<img src="${src}" alt="${esc(alt)}" loading="lazy" data-fb>`;
const crest = n => { const t = TEAMS[n]; return `<span class="crest" style="background:${t[1]};color:${t[2]}">${t[0]}</span>`; };
const has = (...a) => !S.q || a.join(' ').toLowerCase().includes(S.q);
const chips = (el, list, key, fn) => { el.innerHTML = ['All', ...list].map(x => `<button class="${S[key] === x ? 'on' : ''}">${x}</button>`).join(''); el.onclick = e => { if (e.target.tagName === 'BUTTON') { S[key] = e.target.textContent; fn(); } }; };
const empty = '<p class="empty">Nothing matches. Clear the search or filters and try again.</p>';

function renderMatches() {
  chips($('leagueChips'), LEAGUES.map(l => l[0]), 'league', renderMatches);
  const list = MATCHES.map((m, i) => [m, i]).filter(([m]) => (S.league === 'All' || m[0] === S.league) && (S.status === 'all' || m[3] === S.status) && (!S.team || m[1] === S.team || m[2] === S.team) && has(m[0], m[1], m[2]));
  $('matches').innerHTML = list.map(([m, i]) => `<button class="m" data-i="${i}"><div class="m-top"><span>${m[0]}</span><span>${m[3] === 'FT' ? 'Full time' : 'Upcoming'}</span></div>
  <div class="m-row"><div class="tm">${crest(m[1])}${m[1]}</div><div class="sc">${m[4]}<small>${m[5].split(' · ')[1] || 'Demo'}</small></div><div class="tm">${crest(m[2])}${m[2]}</div></div></button>`).join('') || empty;
}
function renderNews() {
  chips($('newsChips'), ['Transfers', 'Match Reports', 'Player News', 'Club Updates'], 'ncat', renderNews);
  const list = NEWS.map((n, i) => [n, i]).filter(([n]) => (S.ncat === 'All' || n[0] === S.ncat) && (!S.team || n[4] === S.team) && has(n[0], n[1], n[2], n[4]));
  $('newsGrid').innerHTML = list.map(([n, i], k) => `<button class="card n ${k === 0 && list.length > 2 ? 'big' : ''}" data-i="${i}">${img(IM[n[3]], n[1])}<div><span class="tag">${n[0]}</span><h3>${n[1]}</h3><p>${n[2]}</p></div></button>`).join('') || empty;
  $('trending').innerHTML = NEWS.slice(0, 5).map((n, i) => `<li data-i="${i}">${n[1]}</li>`).join('');
}
function renderLeagues() {
  $('leagueGrid').innerHTML = LEAGUES.filter(l => has(l[0], l[1])).map(l => `<button class="l" style="background:linear-gradient(135deg,${l[2].split(',')[0]},${l[2].split(',')[1]})" data-l="${l[0]}"><h3>${l[0]}</h3><p>${l[1]} · View fixtures</p></button>`).join('') || empty;
  $('tick').textContent = LEAGUES.map(l => l[0]).join('   ⚽   ') + '   ⚽   ' + LEAGUES.map(l => l[0]).join('   ⚽   ');
}
function renderTeams() {
  $('teamGrid').innerHTML = Object.keys(TEAMS).filter(n => has(n, TEAMS[n][3])).map(n => `<button class="card t ${S.team === n ? 'on' : ''}" data-t="${n}">${crest(n)}${n}<small>${TEAMS[n][3]}</small></button>`).join('') || empty;
}
function renderPlayers() {
  $('playerGrid').innerHTML = PLAYERS.filter(p => has(...p.slice(0, 4)) && (!S.team || p[1] === S.team)).map(p => { const t = TEAMS[p[1]]; return `<article class="card p"><div class="ph" style="background:linear-gradient(160deg,${t[1]},#0b1624)">${p[0].split(' ').map(w => w[0]).join('')}</div>
  <div class="in"><h3>${p[0]}</h3><p class="sub">${p[1]}</p><p class="sub">${p[2]} · ${p[3]}</p><div class="stats"><div><b>${p[4][0]}</b><span>Goals</span></div><div><b>${p[4][1]}</b><span>Assists</span></div><div><b>${p[4][2]}</b><span>Cards</span></div></div></div></article>`; }).join('') || empty;
}
function renderGallery() {
  chips($('galChips'), ['Stadiums', 'Celebrations', 'Matchday', 'Legends'], 'gcat', renderGallery);
  $('galGrid').innerHTML = GAL.map((g, i) => [g, i]).filter(([g]) => (S.gcat === 'All' || g[0] === S.gcat) && has(g[0], g[2])).map(([g, i]) => `<button data-g="${i}">${img(IM[g[1]], g[2])}<span>${g[2]}</span></button>`).join('') || empty;
}
const renderAll = () => { renderMatches(); renderNews(); renderLeagues(); renderTeams(); renderPlayers(); renderGallery(); };

/* modal */
const modal = $('modal'), open = html => { $('modalBox').innerHTML = `<button class="mx" aria-label="Close">✕</button>${html}`; modal.hidden = false; };
modal.onclick = e => { if (e.target === modal || e.target.classList.contains('mx')) modal.hidden = true; };
document.addEventListener('keydown', e => { if (e.key === 'Escape') modal.hidden = true; });
const go = id => $(id).scrollIntoView({behavior: 'smooth'});

document.addEventListener('click', e => {
  const b = e.target.closest('[data-i],[data-l],[data-t],[data-g]'); if (!b) return;
  const d = b.dataset;
  if (b.classList.contains('m')) { const m = MATCHES[d.i]; open(`<h3>${m[1]} vs ${m[2]}</h3><p class="tag">${m[0]} · Demo data</p><p style="margin-top:10px">${m[3] === 'FT' ? 'Full time: ' + m[4] : 'Kick-off details to be confirmed.'}</p><div class="det"><span>Venue: ${m[6]}</span><span>${m[5]}</span></div><p class="demo" style="margin-top:14px">This is sample data, not a real result.</p>`); }
  else if (d.i !== undefined) { const n = NEWS[d.i]; open(`${img(IM[n[3]], n[1])}<span class="tag">${n[0]} · ${n[4]}</span><h3>${n[1]}</h3><p>${n[2]}</p><p class="demo" style="margin-top:14px">Sample story for demonstration.</p>`); }
  else if (d.l) { S.league = d.l; S.team = ''; renderMatches(); go('scores'); }
  else if (d.t) { S.team = S.team === d.t ? '' : d.t; renderMatches(); renderNews(); renderTeams(); renderPlayers(); if (S.team) go('scores'); }
  else if (d.g) { const g = GAL[d.g]; open(`${img(IM[g[1]], g[2])}<h3>${g[2]}</h3><p class="tag">${g[0]}</p>`); }
});
$('statusTabs').onclick = e => { const s = e.target.dataset.s; if (!s) return; S.status = s; [...e.currentTarget.children].forEach(c => c.classList.toggle('on', c === e.target)); renderMatches(); };
$('clearTeam').onclick = () => { S.team = ''; S.league = 'All'; renderAll(); };

/* image fallback */
document.addEventListener('error', e => { if (e.target.tagName === 'IMG' && e.target.hasAttribute('data-fb') && !e.target.src.endsWith(FB)) e.target.src = FB; }, true);
document.querySelectorAll('img[data-fb]').forEach(i => { if (i.complete && !i.naturalWidth) i.src = FB; });

/* search */
let t; $('search').oninput = e => { clearTimeout(t); t = setTimeout(() => { S.q = e.target.value.trim().toLowerCase(); renderAll(); }, 150); };
$('search').onkeydown = e => { if (e.key === 'Enter') go('news'); };

/* nav, theme, scroll */
const menu = $('menu'), burger = $('burger');
burger.onclick = () => { const o = menu.classList.toggle('open'); burger.setAttribute('aria-expanded', o); };
menu.onclick = e => { if (e.target.tagName === 'A') { menu.classList.remove('open'); burger.setAttribute('aria-expanded', false); } };
try { const th = localStorage.getItem('fh-theme'); if (th) document.documentElement.dataset.theme = th; } catch (_) {}
$('theme').onclick = () => { const r = document.documentElement, v = r.dataset.theme === 'dark' ? 'light' : 'dark'; r.dataset.theme = v; try { localStorage.setItem('fh-theme', v); } catch (_) {} };
$('toTop').onclick = () => window.scrollTo({top: 0, behavior: 'smooth'});
const links = [...menu.querySelectorAll('a')];
addEventListener('scroll', () => {
  $('toTop').classList.toggle('show', scrollY > 600);
  let cur = ''; links.forEach(a => { const s = document.querySelector(a.getAttribute('href')); if (s && s.getBoundingClientRect().top < 140) cur = a.getAttribute('href'); });
  links.forEach(a => a.classList.toggle('act', a.getAttribute('href') === cur));
}, {passive: true});
renderAll();
