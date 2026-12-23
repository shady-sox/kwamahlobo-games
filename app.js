// KwaMahlobo Games — Public Hub Client Script
// Demo data for tomorrow's pitch with Groups A–E standings and clean cards.

(() => {
  const SUPABASE_URL = ""; // Add after provisioning Supabase
  const SUPABASE_PUBLISHABLE_KEY = ""; // Add after provisioning Supabase

  const DEMO_ANNOUNCEMENT =
    "LIVE: KwaMahlobo Zone 10 Festive Games — Group stage matches and Quarter-Finals coming up. Gates open at 08:00!";

  const GROUPS = ["Group A", "Group B", "Group C", "Group D", "Group E"];

  const DEMO_MATCHES = [
    // Group A Results
    { id: 1, group: "Group A", date: "16 Dec 2026", time: "09:00", home: "Meadowlands XI", away: "Zone 10 Legends", homeScore: 2, awayScore: 1, status: "FT" },
    { id: 2, group: "Group A", date: "16 Dec 2026", time: "11:00", home: "Bramfischer Utd", away: "Orlando Youth FC", homeScore: 1, awayScore: 1, status: "FT" },
    // Group B Results
    { id: 3, group: "Group B", date: "17 Dec 2026", time: "09:00", home: "Dobsonville Stars", away: "Diepkloof Chiefs", homeScore: 3, awayScore: 0, status: "FT" },
    { id: 4, group: "Group B", date: "17 Dec 2026", time: "11:00", home: "Pimville Pirates", away: "Dube All Stars", homeScore: 2, awayScore: 2, status: "FT" },
    // Group C Results
    { id: 5, group: "Group C", date: "18 Dec 2026", time: "09:00", home: "Naledi United", away: "Zola Warriors", homeScore: 2, awayScore: 0, status: "FT" },
    { id: 6, group: "Group C", date: "18 Dec 2026", time: "11:00", home: "Emdeni Stars", away: "Jabulani FC", homeScore: 1, awayScore: 1, status: "FT" },
    // Group D Results
    { id: 7, group: "Group D", date: "19 Dec 2026", time: "09:00", home: "Protea Glen FC", away: "Senaoane Rangers", homeScore: 1, awayScore: 0, status: "FT" },
    { id: 8, group: "Group D", date: "19 Dec 2026", time: "11:00", home: "Mapetla Strikers", away: "Phiri Rovers", homeScore: 0, awayScore: 2, status: "FT" },
    // Group E Results
    { id: 9, group: "Group E", date: "20 Dec 2026", time: "09:00", home: "Tladi Aces", away: "Moletsane FC", homeScore: 3, awayScore: 1, status: "FT" },
    { id: 10, group: "Group E", date: "20 Dec 2026", time: "11:00", home: "Chiawelo United", away: "Moroka Swallows Youth", homeScore: 1, awayScore: 1, status: "FT" },

    // Upcoming Fixtures
    { id: 11, group: "Group A", date: "26 Dec 2026", time: "09:00", home: "Zone 10 Legends", away: "Bramfischer Utd", homeScore: null, awayScore: null, status: "UPCOMING" },
    { id: 12, group: "Group B", date: "26 Dec 2026", time: "11:00", home: "Diepkloof Chiefs", away: "Dube All Stars", homeScore: null, awayScore: null, status: "UPCOMING" },
    { id: 13, group: "Group C", date: "26 Dec 2026", time: "13:00", home: "Zola Warriors", away: "Emdeni Stars", homeScore: null, awayScore: null, status: "UPCOMING" },
    { id: 14, group: "Group D", date: "26 Dec 2026", time: "15:00", home: "Senaoane Rangers", away: "Mapetla Strikers", homeScore: null, awayScore: null, status: "UPCOMING" },
    { id: 15, group: "Group E", date: "27 Dec 2026", time: "09:00", home: "Moletsane FC", away: "Chiawelo United", homeScore: null, awayScore: null, status: "UPCOMING" },
    { id: 16, group: "Knockout", date: "28 Dec 2026", time: "12:00", home: "Winner Group A", away: "Runner-up Group B", homeScore: null, awayScore: null, status: "UPCOMING" },
    { id: 17, group: "Knockout", date: "28 Dec 2026", time: "15:00", home: "Winner Group C", away: "Runner-up Group D", homeScore: null, awayScore: null, status: "UPCOMING" },
  ];

  function setAnnouncement(message) {
    if (!message) return;
    const track = document.getElementById("announcementTrack");
    if (track) {
      const spans = track.querySelectorAll("span");
      if (spans.length >= 2) {
        spans[0].textContent = message;
        spans[1].textContent = message;
        return;
      }
    }
    const textEl = document.getElementById("announcementText");
    if (textEl) textEl.textContent = message;
  }

  function renderFixtures(filterGroup = "all") {
    const container = document.getElementById("fixturesList");
    if (!container) return;

    const upcoming = DEMO_MATCHES.filter((m) => {
      const isUpcoming = m.status === "UPCOMING";
      const matchesGroup = filterGroup === "all" || m.group === filterGroup;
      return isUpcoming && matchesGroup;
    });

    if (!upcoming.length) {
      container.innerHTML = `
        <div class="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 text-sm text-slate-600 md:col-span-2">
          No upcoming fixtures in ${filterGroup}.
        </div>`;
      return;
    }

    container.innerHTML = upcoming
      .map(
        (m) => `
      <div class="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-sm hover:shadow-md transition">
        <div class="flex items-center justify-end text-xs font-semibold">
          <span class="text-mahlobo-navy">${m.date} • ${m.time}</span>
        </div>
        <div class="flex items-center justify-between gap-3">
          <p class="text-sm sm:text-base font-bold text-mahlobo-navy flex-1">${m.home}</p>
          <span class="text-xs font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-mahlobo-navy text-white">VS</span>
          <p class="text-sm sm:text-base font-bold text-mahlobo-navy flex-1 text-right">${m.away}</p>
        </div>
      </div>`
      )
      .join("");
  }

  function renderResults() {
    const container = document.getElementById("resultsList");
    if (!container) return;

    const completed = DEMO_MATCHES.filter((m) => m.status === "FT");

    if (!completed.length) {
      container.innerHTML = `
        <div class="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 text-sm text-slate-600 md:col-span-2">
          No completed results yet.
        </div>`;
      return;
    }

    container.innerHTML = completed
      .map(
        (m) => `
      <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div class="flex items-center justify-between gap-3">
          <p class="text-sm sm:text-base font-bold text-mahlobo-navy flex-1">${m.home}</p>
          <div class="flex items-center gap-2 px-3 py-1 rounded-xl bg-mahlobo-navy text-white font-display text-lg tracking-wide tabular-nums">
            <span>${m.homeScore}</span>
            <span class="text-slate-400">-</span>
            <span>${m.awayScore}</span>
          </div>
          <p class="text-sm sm:text-base font-bold text-mahlobo-navy flex-1 text-right">${m.away}</p>
        </div>
      </div>`
      )
      .join("");
  }

  function renderStandings() {
    const container = document.getElementById("standingsGroups");
    if (!container) return;

    container.innerHTML = GROUPS.map((groupName) => {
      const stats = {};

      function ensureTeam(name) {
        if (!stats[name]) {
          stats[name] = { team: name, p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0 };
        }
        return stats[name];
      }

      DEMO_MATCHES.filter((m) => m.status === "FT" && m.group === groupName).forEach((m) => {
        const home = ensureTeam(m.home);
        const away = ensureTeam(m.away);

        home.p += 1;
        away.p += 1;
        home.gf += m.homeScore;
        home.ga += m.awayScore;
        away.gf += m.awayScore;
        away.ga += m.homeScore;

        if (m.homeScore > m.awayScore) {
          home.w += 1;
          home.pts += 3;
          away.l += 1;
        } else if (m.homeScore < m.awayScore) {
          away.w += 1;
          away.pts += 3;
          home.l += 1;
        } else {
          home.d += 1;
          away.d += 1;
          home.pts += 1;
          away.pts += 1;
        }
      });

      const rows = Object.values(stats)
        .map((t) => ({ ...t, gd: t.gf - t.ga }))
        .sort((a, b) => b.pts - a.pts || b.gd - a.gd || b.gf - a.gf || a.team.localeCompare(b.team));

      const rowsHTML = rows
        .map(
          (t, idx) => `
        <tr class="${idx < 2 ? "bg-blue-50/40" : "hover:bg-slate-50"} transition">
          <td class="py-3 px-3 font-bold text-slate-500 tabular-nums">${idx + 1}</td>
          <td class="py-3 px-3 font-bold text-mahlobo-navy whitespace-nowrap">${t.team}</td>
          <td class="py-3 px-2 tabular-nums text-slate-600">${t.p}</td>
          <td class="py-3 px-2 tabular-nums text-slate-600">${t.w}</td>
          <td class="py-3 px-2 tabular-nums text-slate-600">${t.d}</td>
          <td class="py-3 px-2 tabular-nums text-slate-600">${t.l}</td>
          <td class="py-3 px-2 tabular-nums font-semibold ${t.gd >= 0 ? "text-emerald-700" : "text-mahlobo-red"}">${t.gd > 0 ? `+${t.gd}` : t.gd}</td>
          <td class="py-3 px-3 tabular-nums font-extrabold text-mahlobo-navy">${t.pts}</td>
        </tr>`
        )
        .join("");

      return `
        <section class="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
          <div class="bg-mahlobo-navy text-white px-4 py-3">
            <h2 class="font-display text-lg uppercase tracking-wide font-bold">${groupName}</h2>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs sm:text-sm">
              <thead class="bg-slate-50 text-slate-600 text-[11px] uppercase border-b border-slate-200">
                <tr>
                  <th class="py-2.5 px-3">#</th>
                  <th class="py-2.5 px-3">Team</th>
                  <th class="py-2.5 px-2">P</th>
                  <th class="py-2.5 px-2">W</th>
                  <th class="py-2.5 px-2">D</th>
                  <th class="py-2.5 px-2">L</th>
                  <th class="py-2.5 px-2">GD</th>
                  <th class="py-2.5 px-3">Pts</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${rowsHTML}
              </tbody>
            </table>
          </div>
        </section>`;
    }).join("");
  }

  function initFixtureFilters() {
    const buttons = document.querySelectorAll("[data-filter]");
    if (!buttons.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const selectedGroup = btn.dataset.filter || "all";
        renderFixtures(selectedGroup);
      });
    });
  }

  function initCarousels() {
    const carousels = document.querySelectorAll('[data-auto-slide="true"]');
    carousels.forEach((carousel) => {
      if (carousel.dataset.initialized === "true") return;
      carousel.dataset.initialized = "true";

      const speed = parseFloat(carousel.dataset.speed) || 0.6;
      carousel.innerHTML = carousel.innerHTML + carousel.innerHTML;

      let paused = false;
      carousel.addEventListener("mouseenter", () => { paused = true; });
      carousel.addEventListener("mouseleave", () => { paused = false; });
      carousel.addEventListener("touchstart", () => { paused = true; }, { passive: true });
      carousel.addEventListener("touchend", () => { setTimeout(() => { paused = false; }, 1200); }, { passive: true });

      function step() {
        if (!paused) {
          carousel.scrollLeft += speed;
          if (carousel.scrollLeft >= carousel.scrollWidth / 2) {
            carousel.scrollLeft = 0;
          }
        }
        requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  async function loadSupabaseFeeds() {
    if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) return;
    const headers = {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
    };

    try {
      const annRes = await fetch(
        `${SUPABASE_URL}/rest/v1/announcements?select=message,active&active=eq.true&order=created_at.desc&limit=1`,
        { headers }
      );
      if (annRes.ok) {
        const rows = await annRes.json();
        if (Array.isArray(rows) && rows[0]?.message) {
          setAnnouncement(rows[0].message);
        }
      }
    } catch {
      // Keep demo data if backend isn't live yet
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    setAnnouncement(DEMO_ANNOUNCEMENT);
    initFixtureFilters();
    renderFixtures("all");
    renderResults();
    renderStandings();
    initCarousels();
    loadSupabaseFeeds();
  });
})();