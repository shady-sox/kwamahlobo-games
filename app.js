const MATCHES = [
  { id: 1, home: 'Mboma FC', away: 'Zone 10 United', homeScore: 2, awayScore: 1, time: '10:00', pitch: 'Main Pitch', round: 'Group A', status: 'live' },
  { id: 2, home: 'Doornkop XI', away: 'Mahlobo Rovers', homeScore: null, awayScore: null, time: '12:00', pitch: 'Main Pitch', round: 'Group B', status: 'upcoming' },
  { id: 3, home: 'Phase 4 City', away: 'Meadowlands Stars', homeScore: 0, awayScore: 0, time: '08:30', pitch: 'Pitch B', round: 'Group A', status: 'ft' },
  { id: 4, home: 'Bramfischer FC', away: 'Dobsonville Aces', homeScore: null, awayScore: null, time: '14:00', pitch: 'Main Pitch', round: 'Group C', status: 'upcoming' },
  { id: 5, home: 'Orlando Youth', away: 'Orlando East XI', homeScore: 3, awayScore: 1, time: '09:00', pitch: 'Pitch B', round: 'Group D', status: 'ft' },
];

const GROUPS = [
  {
    name: 'Group A',
    teams: [
      { team: 'Mboma FC', p: 2, w: 2, d: 0, l: 0, gd: '+3', pts: 6 },
      { team: 'Zone 10 United', p: 2, w: 1, d: 0, l: 1, gd: '+1', pts: 3 },
      { team: 'Phase 4 City', p: 2, w: 0, d: 2, l: 0, gd: '0', pts: 2 },
      { team: 'Meadowlands Stars', p: 2, w: 0, d: 1, l: 1, gd: '-4', pts: 1 },
    ],
  },
  {
    name: 'Group B',
    teams: [
      { team: 'Doornkop XI', p: 1, w: 1, d: 0, l: 0, gd: '+2', pts: 3 },
      { team: 'Mahlobo Rovers', p: 1, w: 1, d: 0, l: 0, gd: '+1', pts: 3 },
      { team: 'Zone 9 Chiefs', p: 1, w: 0, d: 0, l: 1, gd: '-1', pts: 0 },
      { team: 'Snake Park FC', p: 1, w: 0, d: 0, l: 1, gd: '-2', pts: 0 },
    ],
  },
  {
    name: 'Group C',
    teams: [
      { team: 'Bramfischer FC', p: 0, w: 0, d: 0, l: 0, gd: '0', pts: 0 },
      { team: 'Dobsonville Aces', p: 0, w: 0, d: 0, l: 0, gd: '0', pts: 0 },
      { team: 'Thulani United', p: 0, w: 0, d: 0, l: 0, gd: '0', pts: 0 },
      { team: 'Killarney Boys', p: 0, w: 0, d: 0, l: 0, gd: '0', pts: 0 },
    ],
  },
  {
    name: 'Group D',
    teams: [
      { team: 'Orlando Youth', p: 1, w: 1, d: 0, l: 0, gd: '+2', pts: 3 },
      { team: 'Diepkloof XI', p: 0, w: 0, d: 0, l: 0, gd: '0', pts: 0 },
      { team: 'Pimville Stars', p: 0, w: 0, d: 0, l: 0, gd: '0', pts: 0 },
      { team: 'Orlando East XI', p: 1, w: 0, d: 0, l: 1, gd: '-2', pts: 0 },
    ],
  },
  {
    name: 'Group E',
    teams: [
      { team: 'Zola FC', p: 0, w: 0, d: 0, l: 0, gd: '0', pts: 0 },
      { team: 'Jabulani City', p: 0, w: 0, d: 0, l: 0, gd: '0', pts: 0 },
      { team: 'Naledi Rovers', p: 0, w: 0, d: 0, l: 0, gd: '0', pts: 0 },
      { team: 'Moletsane United', p: 0, w: 0, d: 0, l: 0, gd: '0', pts: 0 },
    ],
  },
];

function statusBadge(status, time) {
  if (status === 'live') {
    return `<span class="inline-flex items-center gap-1.5 text-[11px] font-semibold text-mahlobo-red"><span class="w-1.5 h-1.5 rounded-full bg-mahlobo-red"></span>LIVE</span>`;
  }
  if (status === 'ft') return `<span class="text-[11px] font-semibold text-slate-500">FT</span>`;
  return `<span class="text-xs font-semibold text-mahlobo-navy tabular-nums">${time}</span>`;
}

function renderMatchList(container, list, emptyMsg) {
  if (!container) return;
  if (!list.length) {
    container.innerHTML = `<div class="p-8 text-center text-sm text-slate-500">${emptyMsg}</div>`;
    return;
  }
  container.innerHTML = list.map((m) => {
    const score = m.status === 'upcoming' ? 'vs' : `${m.homeScore} – ${m.awayScore}`;
    return `
      <div class="px-4 py-4 flex items-center justify-between gap-3">
        <div class="w-16 shrink-0">${statusBadge(m.status, m.time)}</div>
        <div class="flex-1 grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-sm">
          <span class="font-semibold text-right truncate">${m.home}</span>
          <span class="px-2.5 py-1 rounded bg-slate-100 text-mahlobo-navy font-bold tabular-nums text-xs">${score}</span>
          <span class="font-semibold text-left truncate">${m.away}</span>
        </div>
        <div class="w-24 text-right text-xs text-slate-500 shrink-0 hidden sm:block">${m.round}</div>
      </div>
    `;
  }).join('');
}

// 1. Home page: LIVE matches only
const liveContainer = document.getElementById('liveMatchesList');
if (liveContainer) {
  renderMatchList(liveContainer, MATCHES.filter((m) => m.status === 'live'), 'No live matches on the pitch right now.');
}

// 2. Fixtures page: UPCOMING only
const fixturesContainer = document.getElementById('fixturesList');
const searchInput = document.getElementById('searchInput');
if (fixturesContainer) {
  const draw = (q = '') => {
    const s = q.trim().toLowerCase();
    const list = MATCHES.filter((m) => m.status === 'upcoming' && (!s || m.home.toLowerCase().includes(s) || m.away.toLowerCase().includes(s)));
    renderMatchList(fixturesContainer, list, 'No upcoming fixtures found.');
  };
  draw();
  if (searchInput) searchInput.addEventListener('input', (e) => draw(e.target.value));
}

// 3. Results page: FT only
const resultsContainer = document.getElementById('resultsList');
if (resultsContainer) {
  const draw = (q = '') => {
    const s = q.trim().toLowerCase();
    const list = MATCHES.filter((m) => m.status === 'ft' && (!s || m.home.toLowerCase().includes(s) || m.away.toLowerCase().includes(s)));
    renderMatchList(resultsContainer, list, 'No results found.');
  };
  draw();
  if (searchInput) searchInput.addEventListener('input', (e) => draw(e.target.value));
}

// 4. Standings page: Groups A–E only
const groupsContainer = document.getElementById('groupsContainer');
if (groupsContainer) {
  groupsContainer.innerHTML = GROUPS.map((g) => `
    <div class="bg-white border border-slate-200 rounded-2xl overflow-hidden">
      <div class="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
        <h2 class="text-sm font-bold text-mahlobo-navy">${g.name}</h2>
        <span class="text-[11px] font-medium text-slate-500">4 Teams</span>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-sm text-left">
          <thead class="border-b border-slate-100 text-[11px] uppercase tracking-wider text-slate-400">
            <tr>
              <th class="py-2.5 px-4 w-8">#</th>
              <th class="py-2.5 px-2">Team</th>
              <th class="py-2.5 px-2 text-center">P</th>
              <th class="py-2.5 px-2 text-center">GD</th>
              <th class="py-2.5 px-4 text-center">Pts</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${g.teams.map((t, i) => `
              <tr>
                <td class="py-2.5 px-4 text-xs font-semibold text-slate-400 tabular-nums">${i + 1}</td>
                <td class="py-2.5 px-2 font-semibold text-mahlobo-navy truncate">${t.team}</td>
                <td class="py-2.5 px-2 text-center text-slate-600 tabular-nums">${t.p}</td>
                <td class="py-2.5 px-2 text-center text-slate-600 tabular-nums">${t.gd}</td>
                <td class="py-2.5 px-4 text-center font-bold text-mahlobo-navy tabular-nums">${t.pts}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `).join('');
}