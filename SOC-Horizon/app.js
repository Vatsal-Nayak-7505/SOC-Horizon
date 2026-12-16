
// DOM helpers. Escape typed text before putting it into an HTML string.
const $ = s => document.querySelector(s),
  main = $('main'),
  modal = $('dialog'),
  esc = v => String(v ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", "&#39;");
const paths = {
  Dashboard: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  Opportunities: 'M3 7h18v14H3z M9 7V4h6v3 M3 12q9 4 18 0 M12 13v3',
  Applications: 'M5 3h14v18H5z M9 8h6 M9 12h6 M9 16h4',
  Skills: 'M4 20v-5h3v5z M11 20V9h3v11z M18 20V3h3v17z',
  search: 'M18 11a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M16 16l5 5',
  plus: 'M12 5v14M5 12h14',
  pin: 'M20 10q0 5-8 12-8-7-8-12a8 8 0 0 1 16 0 M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  down: 'm6 9 6 6 6-6',
  check: 'm8 12 3 3 5-6 M12 2l3 2 4 1 1 4 2 3-2 3-1 4-4 1-3 2-3-2-4-1-1-4-2-3 2-3 1-4 4-1z',
  star: 'm12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',
  target: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M18 12a6 6 0 1 1-12 0 6 6 0 1 1 12 0 M13 12a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
  send: 'M21 3 3 10l8 3 3 8z M11 13 21 3',
  x: 'm6 6 12 12 M6 18 18 6',
  more: 'M5 12h.6 M12 12h.6 M19 12h.6',
  calendar: 'M4 5h16v16H4z M8 3v4 M16 3v4 M4 10h16'
};
const icon = (k, c = '') => `<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${k == 'more' ? 3 : 1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[k]}"/></svg>`;

// Saved records refer to skills and availability checks by index. Append new items carefully.
const roles = ['SOC Analyst L1 Intern', 'Incident Response Intern'],
  skills = ['Python', 'SQL', 'Networking', 'Web application security', 'Nmap', 'OSINT', 'GRC', 'Risk assessment', 'Practical SIEM', 'Log investigation', 'Splunk', 'Wazuh', 'QRadar', 'Incident response', 'Threat hunting', 'EDR / XDR', 'Interview communication'],
  checks = ['Attendance fits', 'NOC ready or unnecessary', 'Exam leave covered', 'Project time protected', 'Commute feasible', 'Working hours feasible'],
  stages = ['Saved', 'Shortlisted', 'Applied', 'Interview', 'Offer', 'Rejected', 'Withdrawn'],
  cities = ['Ahmedabad', 'Gandhinagar', 'Surat', 'Vadodara', 'Rajkot', 'Other Gujarat'],
  tabs = ['Dashboard', 'Opportunities', 'Applications', 'Skills'],
  colors = [['#007f72', '#ddf7ef'], ['#325fd4', '#e8efff'], ['#7544cb', '#f0eafe'], ['#ae6009', '#fff1d9'], ['#516078', '#eef2f7'], ['#b63347', '#fee7ea']];
const tone = i => 'style="--fg:' + ['#43e0b1', '#91bcff', '#c3aaff', '#ffc273', '#c1cde1', '#ff99aa'][i] + ';color:' + colors[i][0] + ';background:' + colors[i][1] + '"',
  pill = (s, i, d = false) => `<span class="pill ${d ? 'dot' : ''}" ${tone(i)}>${esc(s)}</span>`,
  money = v => v !== '' && v != null ? '₹' + Number(v).toLocaleString('en-IN') : 'Unknown',
  date = v => v ? new Date(v + 'T00:00:00').toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  }) : 'Unknown';

// Use the Indian calendar date even if the device runs in a different time zone.
const today = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Asia/Kolkata'
  }).format(new Date()),
  day = n => new Date(Date.parse(today) + 86400000 * n).toISOString().slice(0, 10),
  mon = day(-((new Date(today).getUTCDay() + 6) % 7));

// Fictional records, created only when demo storage is empty.
function examples() {
  return ['Aegis Cyber', 'BlueFort Security', 'HexaShield', 'Sentra Labs', 'Orbit Secure', 'CoreTrace', 'SignalNest', 'RedArc', 'NovaGrid', 'Westbyte', 'CypherBay', 'Kernel Labs'].map((company, i) => ({
    id: i + 1,
    company,
    role: roles[[0, 0, 1, 0, 1][i] || 0],
    city: cities[[0, 1, 0, 0, 1, 0, 2, 3, 0, 1, 2, 0][i]],
    stipend: [15000, 12000, 14000, 10000, 12000, 9000, 8000, 7000][i] ?? '',
    months: i % 2 ? 3 : 6,
    start: i < 4 ? '2027-01' : '2027-02',
    verified: i < 9 ? 'Verified' : 'Pending',
    safe: i < 9 ? 'Confirmed' : 'Unknown',
    eligible: 'Yes',
    eligibility: 'Final-year IT students welcome',
    posted: day([-2, -12, -7, -9, -5, -5, -11, -13, -1, -4, -3, -2][i]),
    status: stages[[1, 2, 0, 3, 1, 2, 2, 0, 0, 0, 0, 0][i]],
    applied: [1, 3, 5, 6].includes(i) ? day(-Math.min(i % 4, (Date.parse(today) - Date.parse(mon)) / 86400000)) : '',
    follow: i == 1 ? today : i == 3 ? day(1) : '',
    size: i < 6 ? 'Mid-sized' : 'Large',
    ppo: i < 3 ? 'Yes' : 'Unknown',
    req: [[0, 1, 2, 5, 7, 8], [2, 3, 4, 6, 9, 10], [0, 2, 5, 7, 13], [0, 2, 8, 11, 15], [2, 5, 9, 13, 15]][i] || [2, 8, 9, 10, 12, 14, 15, 16],
    ok: checks.map((_, j) => j).slice(0, i < 2 ? 5 : i < 4 ? 4 : 3),
    notes: 'Fictional example for practice only.'
  }));
}

// In-memory state. The selected page and filters reset when the browser refreshes.
let demo = localStorage.ceMode !== 'real',
  db,
  page = 0,
  filter = '',
  query = '',
  roleFilter = '',
  sort = 'Fit score',
  chosen = new Set();

// Load exactly one workspace. The personal workspace starts empty.
function read() {
  db = JSON.parse(localStorage.getItem(demo ? 'ceDemo' : 'ceReal') || 'null') || {
    records: demo ? examples() : [],
    goal: 10,
    trained: [],
    done: []
  };
}

// Convert the current object to JSON. This stays in the browser.
function save() {
  localStorage.setItem(demo ? 'ceDemo' : 'ceReal', JSON.stringify(db));
}

// Indices 0–7 are existing strengths. Further skills are tracked in db.trained.
const matched = j => j < 8 || db.trained.includes(j),
  gaps = r => r.req.filter(j => !matched(j)),
  verified = r => r.verified === 'Verified' && r.safe === 'Confirmed' && (demo && r.id <= 12 || r.url && r.proof && r.checked && r.eligible === 'Yes'),
  excluded = r => r.safe === 'Unsafe' || r.verified === 'Closed' || r.expiry && r.expiry < today || r.eligible === 'No',
  active = r => !excluded(r) && !['Rejected', 'Withdrawn', 'Offer'].includes(r.status);

// Start learning here. This object has six scores with a combined maximum of 100.
function parts(r) {
  return {
    'Role & location': (r.role === roles[0] ? 5 : 4) + (cities.indexOf(r.city) < 2 ? 5 : 2),
    'Degree eligibility': r.eligible === 'Yes' ? 10 : 0,
    'Skill coverage': r.req.length ? Math.round(30 * (r.req.length - gaps(r).length) / r.req.length) : 0,
    'Joining & duration': (r.start === '2027-01' ? 9 : r.start === '2027-02' ? 6 : 0) + (r.months >= 3 && r.months <= 6 ? 6 : 0),
    'Stipend, PPO & size': (r.stipend >= 10000 ? 6 : r.stipend > 0 ? 3 : 0) + (r.ppo === 'Yes' ? 6 : 0) + (r.size === 'Mid-sized' ? 3 : 0),
    'College & travel': r.ok.reduce((v, j) => v + [3, 4, 3, 3, 3, 4][j], 0)
  };
}

// Sum the six values, sort active records, then keep verified records for the dashboard.
const score = r => Object.values(parts(r)).reduce((a, b) => a + b, 0),
  ranked = () => db.records.filter(active).sort((a, b) => score(b) - score(a)),
  strong = () => ranked().filter(verified),
  record = id => db.records.find(r => r.id == id);

// Change pages without navigating to a different HTML file.
function go(n, f = '') {
  modal.close();
  page = n;
  filter = f;
  roleFilter = query = '';
  chosen.clear();
  sort = 'Fit score';
  render();
  scrollTo(0, 0);
}

function panel(title, body) {
  modal.innerHTML = `<div class="row head"><h2>${esc(title)}</h2><button class="icon" aria-label="Close" onclick="modal.close()">${icon('x')}</button></div>${body}`;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}

function mode() {
  panel('Choose workspace', `<div class="pad"><h3>My tracker</h3><p>Keep your own records in this browser. Use backups to move between devices.</p><button class="primary line" onclick="switchMode(false)">Open my tracker</button><h3 class="gap">Demo workspace</h3><p>All demo companies, verification labels, dates and applications are fictional. Changes stay separate.</p><button class="line" onclick="switchMode(true)">Explore demo</button></div>`);
}

function switchMode(v) {
  demo = v;
  localStorage.ceMode = v ? 'demo' : 'real';
  read();
  go(0);
}
const horizon = '<section class="horizon"><img src="horizon.svg" alt=""><small>Discover. Evaluate. Prepare. Succeed.</small><strong>SOC Horizon</strong><p>Your Cybersecurity Career Intelligence Platform</p></section>';
paths.moon = 'M21 13a9 9 0 1 1-10-10 8 8 0 0 0 10 10Z';
paths.sun = 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0 M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2';

function themeButton() {
  let dark = document.documentElement.dataset.theme === 'dark',
    title = 'Switch to ' + (dark ? 'light' : 'dark') + ' mode';
  return '<button class="theme" title="' + title + '" aria-label="' + title + '" onclick="toggleTheme(this)">' + icon(dark ? 'sun' : 'moon') + '</button>';
}

function toggleTheme(el) {
  localStorage.socTheme = document.documentElement.dataset.theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  el.outerHTML = themeButton();
  $('.theme').focus();
}

// Rebuild navigation and content using state. Page 0 is the dashboard.
function render() {
  $('nav').innerHTML = tabs.map((s, i) => `<button class="${i === page ? 'active' : ''}" onclick="go(${i})">${icon(s)}${s === 'Skills' ? 'Skill gaps' : s}</button>`).join('');
  $('.user').innerHTML = `<button class="${demo ? '' : 'real'}" onclick="mode()">${demo ? 'Demo data' : 'My tracker'} ${icon('down')}</button>${themeButton()}<button class="avatar" aria-label="Profile and settings" onclick="settings()">VN</button>`;
  main.innerHTML = (page === 0 ? horizon : "") + `<div class="row intro"><div><h1>${['Dashboard', 'Opportunities', 'Applications', 'Skill gaps'][page]}</h1><p class="sub">${icon('pin')} Gujarat <span>•</span> SOC Analyst L1 & Incident Response <span>•</span> Jan – Feb 2027</p></div><div class="tools"><button onclick="findJobs()">${icon('search')}Find openings</button><button class="primary" onclick="edit()">${icon('plus')}Add opportunity</button></div></div>` + (page === 0 ? dashboard() : page === 3 ? learning() : list()) + `<div class="row bottom"><span>${demo ? 'Fictional demo records · ' : ''}Saved in this browser only</span><div class="tools"><button class="link" onclick="mode()">${demo ? 'Open my tracker' : 'Switch workspace'}</button><button class="link" onclick="rules()">Scoring guide</button><button class="link" onclick="settings()">Settings & backups</button></div></div><div class="credit">Designed &amp; Developed by <b>Vatsal Nayak</b></div>`;
  if (page === 1 || page === 2) results();
}

function chart(rows, k) {
  let values = Array.from({
      length: 15
    }, (_, i) => rows.filter(r => (k == 2 ? r.applied : r.posted || today) <= day(i - 14)).length),
    max = Math.max(1, ...values),
    points = values.map((v, i) => i * 7 + ',' + (43 - 36 * v / max)).join(' '),
    c = ['#08aa90', '#477cf1', '#9360ed'][k];
  return `<svg class="spark" viewBox="0 0 98 48" preserveAspectRatio="none"><title>Current records by ${k === 2 ? 'application' : 'posting'} date, cumulative through today over 15 days</title><defs><linearGradient id="g${k}" x2="0" y2="1"><stop stop-color="${c}" stop-opacity=".22"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient></defs><polygon points="0,48 ${points} 98,48" fill="url(#g${k})"/><polyline points="${points}" fill="none" stroke="${c}" stroke-width="2.4" stroke-linejoin="round"/></svg>`;
}

// Only the weekly counter uses Monday as the starting date.
function dashboard() {
  let v = strong(),
    high = v.filter(r => score(r) >= 80),
    a = db.records.filter(r => r.applied),
    week = a.filter(r => r.applied >= mon && r.applied <= today);
  return '<div class="stats">' + [v, high, a, week].map((rows, i) => `<div class="card stat"><div class="flex"><span class="tile" ${tone(i)}>${icon(['check', 'star', 'send', 'target'][i])}</span>${['Verified openings', 'Strong matches', 'Applications', 'Weekly target'][i]}</div><strong>${rows.length}${i === 3 ? '<span> / ' + db.goal + '</span>' : ''}</strong><small>${['Active opportunities', 'Fit score of 80+', 'Total submitted', Math.max(0, db.goal - week.length) + ' left this week'][i]}</small>${i === 3 ? '<div class="segments">' + Array.from({
    length: db.goal
  }, (_, j) => '<i class="' + (j < rows.length ? 'on' : '') + '"></i>').join('') + '</div>' : chart(rows, i)}</div>`).join('') + `</div><section class="card"><div class="head row"><h2>Strongest matches</h2><button class="link" onclick="go(1,'Verified')">View all openings</button></div>${table(v.slice(0, 5), true)}</section><div class="lower"><section class="card"><div class="row head"><h2>Next actions</h2><button class="link" onclick="go(2)">Applications</button></div>${actions()}</section><section class="card"><div class="head row"><h2>Skill gaps</h2><button class="link" onclick="go(3)">View all gaps</button></div>${gapRows().slice(0, 4).join('') || '<p class="pad">No remaining gaps.</p>'}</section></div>`;
}
const symbols = ['M12 1 22 5v7Q21 19 12 23 3 19 2 12V5ZM12 5v13q6-3 6-10Z', 'M2 3h12q8 0 6 7l-3 2q7 3 3 8l-4 2H2l5-8h7v-3H2Z', 'M12 1 22 7v10l-10 6-10-6V7z M6 9v6l6 4 6-4V9l-6-4Z M12 8l4 4-4 4-4-4Z', 'M1 13 9 3h14l-5 6h-7l-3 4z M23 11l-8 10H1l5-6h7l3-4Z', 'M12 1 23 12 12 23 1 12z M12 7l-5 5 5 5 5-5Z'];

function company(r) {
  let j = (r.id - 1) % 5;
  return `<div class="company"><span class="logo" style="--fg:${['#43e0b1', '#91bcff', '#c3aaff', '#ffc273', '#a1cbfc'][j]};background:${['#e3f5f2', '#e8f0ff', '#f1ebff', '#fff0e3', '#e7effb'][j]};color:${['#008c80', '#245bdd', '#7950d9', '#ef7326', '#1d3b74'][j]}">${demo && r.id <= 12 ? '<svg viewBox="0 0 24 24"><path fill="currentColor" fill-rule="evenodd" d="' + symbols[j] + '"/></svg>' : '<b>' + esc(r.company.slice(0, 2).toUpperCase()) + '</b>'}</span><div><b>${esc(r.company)}</b>${verified(r) && !excluded(r) ? icon('check', 'verify') : ''}<small>${r.role}</small></div></div>`;
}

function meter(n) {
  return `<div class="meter">${n}<div class="track"><i style="width:${n}%;background:${n >= 80 ? '#10B981' : n >= 65 ? '#5281ed' : '#d4942e'}"></i></div></div>`;
}

// One table builder supports the dashboard, opportunity list and application history.
function table(rows, home = false) {
  if (!rows.length) return `<div class="empty"><b>${home ? 'No verified openings yet' : 'No matching records'}</b><p>${home ? 'Check eligibility and fees before verifying a listing.' : 'Adjust your filters or add an opportunity.'}</p><button onclick="findJobs()">Find openings</button></div>`;
  let app = page === 2,
    v = strong();
  return `<div class="scroll"><table><thead><tr>${[...(!home ? ['Select'] : []), 'Rank', 'Company & role', 'Location', ...(app ? ['Applied', 'Follow-up', 'Response'] : ['Stipend / mo', 'Duration']), 'Fit score', 'Status', ...(!home ? ['Verification', 'Posted', 'Joining'] : []), ''].map(t => '<th>' + t + '</th>').join('')}</tr></thead><tbody>${rows.map(r => `<tr data-id="${r.id}" onclick="edit(${r.id})">${home ? '' : '<td><input aria-label="Select ' + esc(r.company) + '" type="checkbox" onclick="event.stopPropagation();pick(this,' + r.id + ')" ' + (chosen.has(r.id) ? 'checked' : '') + '></td>'}<td class="rank">${v.includes(r) ? v.indexOf(r) + 1 : '—'}</td><td>${company(r)}</td><td>${esc(r.town || r.city)}</td>${app ? '<td>' + date(r.applied) + '</td><td>' + date(r.follow) + '</td><td>' + esc(r.response || '—') + '</td>' : '<td>' + money(r.stipend) + '</td><td>' + (r.months ? esc(r.months) + ' months' : 'Unknown') + '</td>'}<td>${meter(score(r))}</td><td>${pill(r.status, [4, 0, 1, 2, 0, 5, 4][stages.indexOf(r.status)], true)}</td>${home ? '' : '<td>' + (excluded(r) ? pill('Excluded', 5) : verified(r) ? pill('Verified', 0) : pill('Pending', 3)) + '</td><td>' + date(r.posted) + '</td><td>' + esc(r.start || 'Unknown') + '</td>'}<td><button class="icon" aria-label="Edit ${esc(r.company)}">${icon('more')}</button></td></tr>`).join('')}</tbody></table></div>`;
}

function actions() {
  let items = ranked().filter(r => r.follow).sort((a, b) => a.follow.localeCompare(b.follow)).map(r => [r, 'Follow up with ' + r.company, r.follow === today ? 'Today' : r.follow === day(1) ? 'Tomorrow' : date(r.follow), r.follow <= today ? 5 : 3]);
  for (let r of ranked().filter(r => !verified(r))) items.push([r, 'Verify ' + r.company, 'Review', 1]);
  for (let r of strong().filter(r => !r.applied)) items.push([r, 'Review fit at ' + r.company, 'Plan', 0]);
  return items.slice(0, 4).map(([r, s, l, i]) => `<div class="row item"><div class="flex"><button class="icon" aria-label="Review action" onclick="edit(${r.id})">${icon('calendar')}</button><div><button class="link" style="color:inherit;text-align:left;padding:0" onclick="edit(${r.id})">${esc(s)}</button><small>${r.role}</small></div></div>${pill(l, i)}</div>`).join('') || '<div class="pad"><p>Find a listing, check the original source and add a follow-up date.</p></div>';
}
const exercises = ['Triage a simulated alert and document your decision.', 'Build a timeline from sample login events.', 'Search a sample dataset and summarise alerts.', 'Review an agent alert and record its context.', 'Explain a sample offence and its related events.', 'Write a short incident escalation report.', 'Test a hypothesis against a sample log set.', 'Review a sample endpoint process tree.', 'Practise a 60-second spoken incident handover.'];

function gapRows(full = false) {
  let rows = ranked();
  return skills.map((s, j) => ({
    j,
    s,
    n: rows.filter(r => r.req.includes(j)).length
  })).filter(x => x.j >= 8 && (full || !matched(x.j))).sort((a, b) => b.n - a.n).map(({
    j,
    s,
    n
  }) => `<div class="row item"><div><b>${s}</b>${full ? '<small>' + exercises[j - 8] + '</small>' : ''}</div>${full ? '<label class="flex"><input type="checkbox" onchange="train(' + j + ',this.checked)" ' + (matched(j) ? 'checked' : '') + '>Practised</label>' : '<div class="track"><i style="background:#7872de;width:' + 100 * n / (rows.length || 1) + '%"></i></div>'}<span class="muted" style="white-space:nowrap">${n} roles</span></div>`);
}

// Changing a skill affects every listing that requires it.
function train(j, v) {
  db.trained = v ? [...db.trained, j] : db.trained.filter(x => x !== j);
  save();
  render();
}

function learning() {
  return `<section class="card gap pad"><h2>Current strengths</h2><p>Based on your self-assessment. Nmap experience is beginner level.</p><div class="tools gap">${skills.slice(0, 8).map(s => pill(s, 0)).join('')}</div></section><section class="card gap"><div class="head"><h2>Practice priorities</h2><p>Counts include active leads. Mark a skill only when you can demonstrate it at the required level. This updates all fit scores.</p></div>${gapRows(true).join('')}</section>`;
}
const opts = (a, v) => a.map(x => '<option ' + (x === v ? 'selected' : '') + '>' + esc(x) + '</option>').join('');

function list() {
  return `<div class="card gap"><div class="head tools"><input type="search" placeholder="Search records" aria-label="Search records" oninput="query=this.value;results()"><select aria-label="Status" onchange="filter=this.selectedIndex?this.value:'';results()">${opts(page === 1 ? ['All active', 'Verified', 'Pending', 'Excluded', ...stages] : ['All applications', ...stages.slice(2)], filter)}</select><select aria-label="Role" onchange="roleFilter=this.selectedIndex?this.value:'';results()">${opts(['Both roles', ...roles])}</select><select aria-label="Sort by" onchange="sort=this.value;results()">${opts(['Fit score', 'Newest', 'Follow-up', 'Stipend'])}</select><button id="compare" onclick="compare()"></button></div><div id="results"></div></div><p>Select up to four rows to compare. Only active verified records receive a rank. Open a row to edit details.</p>`;
}

// Filter the saved records before sorting the visible rows.
function results() {
  let rows = db.records.filter(r => (page === 1 || stages.indexOf(r.status) >= 2 || r.applied) && (!roleFilter || r.role === roleFilter) && [r.company, r.role, r.town, r.city, r.notes, r.extra, ...r.req.map(j => skills[j])].join(' ').toLowerCase().includes(query.toLowerCase()) && (filter === 'Excluded' ? excluded(r) : filter === 'Verified' ? active(r) && verified(r) : filter === 'Pending' ? active(r) && !verified(r) : filter ? r.status === filter : page === 2 || active(r)));
  rows.sort((a, b) => sort === 'Newest' ? (b.posted || '').localeCompare(a.posted || '') : sort === 'Follow-up' ? (a.follow || 'z').localeCompare(b.follow || 'z') : sort === 'Stipend' ? b.stipend - a.stipend : score(b) - score(a));
  $('#results').innerHTML = table(rows);
  updateCompare();
}

function updateCompare() {
  $('#compare').textContent = 'Compare (' + chosen.size + ')';
  $('#compare').disabled = chosen.size < 2;
}

function pick(el, id) {
  if (el.checked && chosen.size >= 4) {
    el.checked = false;
    return;
  }
  el.checked ? chosen.add(id) : chosen.delete(id);
  updateCompare();
}

function compare() {
  let rows = [...chosen].map(record);
  panel('Compare opportunities', '<div class="scroll"><table class="compare">' + Object.entries({
    'Company': r => r.company,
    'Role': r => r.role,
    'Location': r => r.town || r.city,
    'Rank': r => strong().indexOf(r) + 1 || '—',
    'Fit / 100': score,
    'Verification': r => excluded(r) ? 'Excluded' : verified(r) ? 'Verified' : 'Pending',
    'Eligibility': r => r.eligible + ' · ' + (r.eligibility || ''),
    'Stipend': r => money(r.stipend),
    'Months': r => r.months,
    'Joining': r => r.start,
    'PPO': r => r.ppo,
    'Size': r => r.size,
    'Posted': r => date(r.posted),
    'Skills': r => [...r.req.map(j => skills[j]), r.extra].filter(Boolean).join(', '),
    'Gaps': r => gaps(r).map(j => skills[j]).join(', ') || 'None tagged',
    'Unresolved': r => checks.filter((_, j) => !r.ok.includes(j)).join(', ') || 'None',
    'Status': r => r.status,
    'Follow-up': r => date(r.follow),
    'Response': r => r.response,
    'Notes': r => r.notes,
    'Assumptions': r => r.assume
  }).map(([k, f]) => '<tr><th>' + k + '</th>' + rows.map(r => '<td>' + esc(f(r) ?? '') + '</td>').join('') + '</tr>').join('') + '</table></div>');
  modal.style.width = 'min(1050px,95vw)';
  modal.onclose = () => modal.style.width = '';
}

function rules() {
  panel('How fit scores work', `<div class="pad"><div class="note">Planning estimate for a B.Sc. IT (Cyber Security) undergraduate. Unknown terms get zero points. Only verified, eligible active listings can rank. Strong matches start at 80.</div>${['10 · SOC L1 earns 5 and incident response earns 4. Ahmedabad or Gandhinagar earns 5 and other Gujarat cities earn 2.', '10 · Confirmed undergraduate eligibility.', '30 · Fraction of tagged requirements covered by strengths or practised skills, rounded. No tags earns zero. Review extra requirements manually.', '15 · January 2027 earns 9 or February earns 6. A 3–6 month term earns 6.', '15 · ₹10,000–₹15,000 or higher earns 6, a smaller positive stipend earns 3. PPO earns 6 and mid-sized earns 3.', '20 · Attendance, exam leave, project time and transportation earn 3 each. NOC and feasible hours earn 4 each.'].map(x => '<p class="line">' + x + '</p>').join('')}<p>Exclude fees, hidden costs, suspected fraud, closed roles and ineligible records. Recheck undated listings before acting.</p></div>`);
}

function findJobs() {
  panel('Find openings', `<div class="pad"><p>Search public job boards for the past week. Check the employer’s original posting, degree requirements and costs before marking anything verified.</p><div class="form"><label>Role<select id="jr" onchange="links()">${opts(roles)}</select></label><label>Location<select id="jc" onchange="links()">${opts([...cities.slice(0, -1), 'Gujarat'])}</select></label></div><div class="tools" id="links"></div><p class="gap">Searches open in a new tab. Add a listing manually to score it. No applications or messages are sent.</p><button class="primary gap" onclick="edit()">Add opportunity</button></div>`);
  links();
}

// Build search URLs. The user chooses which job board to open.
function links() {
  let q = encodeURIComponent($('#jr').selectedIndex ? 'Incident Response Intern' : 'SOC Intern'),
    c = encodeURIComponent($('#jc').value + ', India');
  $('#links').innerHTML = Object.entries({
    LinkedIn: 'https://www.linkedin.com/jobs/search/?keywords=' + q + '&location=' + c + '&f_JT=I&f_TPR=r604800',
    Indeed: 'https://in.indeed.com/jobs?q=' + q + '&l=' + c + '&fromage=7',
    Google: 'https://www.google.com/search?q=' + q + '+' + c + '+careers&tbs=qdr:w'
  }).map(([k, u]) => '<a class="btn" rel="noopener noreferrer" target="_blank" href="' + u + '">' + k + '</a>').join('');
}
const field = (r, k, title, type = 'text', attr = '') => `<label>${title}${Array.isArray(type) ? '<select name="' + k + '">' + opts(type, r[k]) + '</select>' : '<input name="' + k + '" type="' + type + '" value="' + esc(r[k]) + '" ' + attr + '>'}</label>`;
let editing;

// Create the form. Without an ID, this starts a new opportunity.
function edit(id) {
  editing = id;
  let r = record(id) || {
      req: [],
      ok: []
    },
    f = (...a) => field(r, ...a),
    section = t => '<h3 class="wide">' + t + '</h3>',
    box = (k, arr) => arr.map((s, j) => `<label class="flex"><input type="checkbox" name="${k}" value="${j}" ${r[k].includes(j) ? 'checked' : ''}>${s}</label>`).join(''),
    yn = ['Unknown', 'Yes', 'No'];
  panel((id ? 'Edit' : 'Add') + ' opportunity' + (demo ? ' · Demo' : ''), `<form id="editor"><div class="pad">${demo ? '<div class="note">Demo changes stay separate. <button type="button" class="link" onclick="switchMode(false);edit()">Add to my tracker instead</button></div>' : ''}<div id="calc" class="gap"></div><div class="form">
${section('Listing details · confirmed facts only') +
    f('company', 'Company *', 'text', 'required maxlength="90"') +
    f('role', 'Role', roles) +
    f('city', 'Location in Gujarat', cities) +
    f('town', 'Other Gujarat city') +
    f('posted', 'Posting date', 'date', 'max="' + today + '"') +
    f('expiry', 'Application deadline', 'date') +
    f('url', 'Application link', 'url', 'placeholder="https://"') + (r.url ? '<a class="btn" target="_blank" rel="noopener noreferrer" href="' + esc(r.url) + '">Open listing</a>' : '') +
    f('eligible', 'B.Sc. IT undergraduate eligible?', yn) +
    f('eligibility', 'Eligibility requirements') +
    f('stipend', 'Monthly stipend (₹)', 'number', 'min="0"') +
    f('months', 'Duration in months', 'number', 'min="1"') +
    f('start', 'Joining month', 'month') +
    f('joining', 'Exact joining date', 'date') +
    f('size', 'Company size', ['Unknown', 'Small', 'Mid-sized', 'Large']) +
    f('ppo', 'PPO offered?', yn)}
${section('Verification') + f('verified', 'Listing status', ['Pending', 'Verified', 'Closed']) + f('safe', 'Genuine and free of all costs?', ['Unknown', 'Confirmed', 'Unsafe']) + f('checked', 'Last checked', 'date', 'max="' + today + '"') + f('proof', 'Evidence or source details')}
<p class="wide">Verified requires a current employer source, check date, eligibility and confirmation of no fees or hidden costs. Mark suspected scams and paid training unsafe to exclude them.</p>
${section('Required skills') + box('req', skills) + f('extra', 'Other requirements (unscored)') + section('Personal availability · check only when confirmed') + box('ok', checks)}
<p class="wide">Check your attendance requirements. Check college permission for full-time work, exam leave, final project dates and transport options.</p>
${section('Application tracking') + f('status', 'Application status', stages) + f('applied', 'Application date', 'date', 'max="' + today + '"') + f('follow', 'Next follow-up', 'date') + f('replyDate', 'Response date', 'date', 'max="' + today + '"') + f('response', 'Response or rejection reason') + f('notes', 'My notes') + f('assume', 'Assumptions to verify (unscored)')}
</div></div><footer class="row"><b id="total"></b><div class="tools">${id ? '<button class="danger" type="button" onclick="removeRow()">Delete</button>' : ''}<button class="primary">Save record</button></div></footer></form>`);
  let form = $('#editor');
  form.oninput = calculate;
  form.onsubmit = submit;
  calculate();
}

// FormData returns strings. Convert selected checkbox IDs to numbers.
function draft() {
  let data = new FormData($('#editor')),
    r = Object.fromEntries(data);
  for (let k of ['req', 'ok']) r[k] = data.getAll(k).map(Number);
  r.company = r.company.trim();
  if (r.city !== 'Other Gujarat') r.town = '';
  if (r.joining) r.start = r.joining.slice(0, 7);
  return r;
}

// Preview the score without writing changes to storage.
function calculate() {
  let r = draft();
  r.id = editing;
  $('#total').textContent = score(r) + ' / 100';
  let expanded = $('#calc details')?.open;
  $('#calc').innerHTML = '<details ' + (expanded ? 'open' : '') + ' class="note"><summary>Fit breakdown · ' + (excluded(r) ? 'Excluded' : !verified(r) ? 'Provisional' : score(r) >= 80 ? 'Strong match' : 'Review fit') + '</summary>' + Object.entries(parts(r)).map(([k, v], i) => '<p>' + k + ' · ' + v + ' / ' + [10, 10, 30, 15, 15, 20][i] + '</p>').join('') + '<p>Gaps · ' + (gaps(r).map(j => skills[j]).join(', ') || 'None tagged') + '</p></details>';
}
const norm = s => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');

// Validate and check duplicates before replacing or adding a record.
function submit(e) {
  e.preventDefault();
  let r = draft();
  if (!r.company || r.city === 'Other Gujarat' && !r.town.trim()) return alert('Enter company and Gujarat city.');
  if (r.url && !/^https?:\/\//i.test(r.url)) return alert('Use an HTTP or HTTPS link.');
  if (r.verified === 'Verified' && !excluded(r) && !(demo && editing <= 12) && (!r.url || !r.checked || !r.proof.trim() || r.safe !== 'Confirmed' || r.eligible !== 'Yes')) return alert('Confirm source link, evidence, check date, eligibility and no costs, or keep the record pending.');
  if (stages.indexOf(r.status) >= 2 && !r.applied) return alert('Enter the application date for this stage.');
  if (r.applied && stages.indexOf(r.status) < 2) r.status = 'Applied';
  if (db.records.some(x => x.id !== editing && (r.url && x.url === r.url || !excluded(x) && norm(x.company) === norm(r.company) && x.role === r.role && norm(x.town || x.city) === norm(r.town || r.city)))) return alert('Duplicate opportunity. Update the existing record.');
  r.id = editing || Date.now();
  db.records = db.records.filter(x => x.id !== editing).concat(r);
  save();
  go(excluded(r) ? 1 : stages.indexOf(r.status) >= 2 ? 2 : 1, excluded(r) ? 'Excluded' : '');
}

function removeRow() {
  if (confirm('Delete this record?')) {
    db.records = db.records.filter(x => x.id !== editing);
    save();
    go(page);
  }
}

function settings() {
  panel('Vatsal Nayak · Settings', `<div class="pad"><h3>SOC Horizon</h3><h3 class="gap">B.Sc. IT (Cyber Security)</h3><p>Gujarat internships · January preferred, February 2027 acceptable · 3–6 months · ₹10,000–₹15,000 monthly · Mid-sized employers with PPO preferred.</p><form class="line" onsubmit="event.preventDefault();db.goal=Number(this.goal.value);save();go(page)"><label>Weekly application target (Monday to Sunday, IST)<input name="goal" type="number" required min="1" max="50" value="${db.goal}"></label><button class="primary line">Save target</button></form><h3>${demo ? 'Demo' : 'Personal'} backup</h3><p>Records stay in this browser. Clearing site data removes them. Restore replaces this workspace after confirmation.</p><button class="line" onclick="backup()">Download backup</button><label>Restore JSON backup<input type="file" accept=".json" onchange="restore(this.files[0])"></label></div>`);
}

function backup() {
  let a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify({
    demo,
    db
  })], {
    type: 'application/json'
  }));
  a.download = 'soc-horizon-' + (demo ? 'demo-' : '') + today + '.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

// Read a backup selected by the user. Confirm before replacing the workspace.
async function restore(file) {
  if (!file) return;
  try {
    let b = JSON.parse(await file.text()),
      d = b.db,
      valid = (a, n) => Array.isArray(a) && a.every(x => Number.isInteger(x) && x >= 0 && x < n) && new Set(a).size === a.length;
    if (b.demo !== demo || !Number.isInteger(d.goal) || d.goal < 1 || d.goal > 50 || !valid(d.trained, 17) || !d.records.every(r => Number.isSafeInteger(r.id) && typeof r.company === 'string' && roles.includes(r.role) && cities.includes(r.city) && stages.includes(r.status) && (!r.url || /^https?:\/\//i.test(r.url)) && valid(r.req, 17) && valid(r.ok, 6) && Object.entries(r).every(([k, v]) => ['id', 'req', 'ok'].includes(k) || typeof v === 'string' || typeof v === 'number'))) throw Error();
    if (confirm('Replace this workspace with ' + d.records.length + ' records?')) {
      db = d;
      save();
      go(0);
    }
  } catch {
    alert('Choose a valid backup from this workspace.');
  }
}

// Startup sequence. Load data, initialise storage and draw the dashboard.
read();
save();
render();
