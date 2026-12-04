// ===== Ice Unicorns – bajnokság megjelenítés =====
// Maguk az adatok a bajnoksag-adatok.js fájlban vannak (window.LEAGUES),
// azt a scripts/bajnoksag-frissites.mjs generálja az MJSZ nyilvános
// API-jából – kézzel nem kell szerkeszteni.
//
// Bajnokságonként külön blokk. A rendszer abból tudja, melyiket rajzolja,
// hogy a Bajnokság-panelen milyen data-league érték áll
// (ob4d.html → data-league="ob4d", ob4c.html → data-league="ob4c").
//
// Egy MECCS mezői:
//   date     – "2026-02-14" (ISO dátum; e szerint rendezünk)
//   time     – "18:30" (elhagyható)
//   opponent – az ellenfél neve
//   home     – true = hazai pálya, false = idegenben
//   venue    – helyszín (elhagyható)
//   logo     – ellenfél embléma URL-je (elhagyható, ha nincs)
//   us/them  – lőtt / kapott gól. Amíg null, a meccs még nem volt lejátszva.
//   ot       – true, ha hosszabbításban vagy szétlövésben dőlt el (elhagyható)
//
// Egy TABELLA-SOR mezői:
//   team – csapatnév, gp – lejátszott meccs
//   Nincs döntetlen: ami rendes játékidőben nem dől el, azt hosszabbítás
//   vagy szétlövés zárja le, és a pontozás is eszerint megy (3-2-1-0).
//   w   – győzelem rendes játékidőben (3 pont)
//   otw / sow – győzelem hosszabbításban / szétlövésben (2 pont)
//   otl / sol – vereség hosszabbításban / szétlövésben (1 pont)
//   v   – vereség rendes játékidőben (0 pont)
//   gf – lőtt gól, ga – kapott gól, pts – pont
//   logo – csapatembléma URL-je (elhagyható, ha nincs)
//   us: true – ez a mi sorunk, kiemelve jelenik meg
//
// A tabella két csoportra oszlik (groups: [{ name, standings }, ...]),
// mert az OB4D és az OB4C is A/B csoportban zajlik. A menetrend (matches)
// viszont csak a mi csapatunk meccseit tartalmazza – az az érdekes belőle.
//
// Amíg a listák üresek, az oldalon barátságos „hamarosan" üzenet látszik,
// tehát a szezon eleji üres tabella sem törik el.
const LEAGUES = (typeof window !== "undefined" && window.LEAGUES) || {};

(function () {
  const panels = document.querySelectorAll("[data-league]");
  if (!panels.length) return;

  const US = "Ice Unicorns";
  // data-league="mind" → mindkét bajnokság együtt (ezt a kezdőlap használja)
  const MIND = "mind";

  // "2026-02-14" → helyi idejű Date (a sima new Date(iso) UTC-t ért alatta,
  // ami negatív időzónában egy nappal korábbi dátumot mutatna)
  function parseDate(iso) {
    const [y, m, d] = String(iso).split("-").map(Number);
    return new Date(y, (m || 1) - 1, d || 1);
  }

  function fmtDate(iso) {
    return parseDate(iso).toLocaleDateString("hu-HU", {
      month: "short",
      day: "numeric",
    });
  }

  function fmtWeekday(iso) {
    return parseDate(iso).toLocaleDateString("hu-HU", { weekday: "short" });
  }

  const played = (m) => m.us !== null && m.us !== undefined &&
                        m.them !== null && m.them !== undefined;

  const RESULT_WORD = { gy: "Győzelem", v: "Vereség", d: "Döntetlen" };

  // Győzelem / döntetlen / vereség a saját szempontunkból
  function outcome(m) {
    if (m.us > m.them) return { key: "gy", label: "Gy" };
    if (m.us < m.them) return { key: "v", label: "V" };
    return { key: "d", label: "D" };
  }

  // A hosszabbításban és a szétlövésben született eredményt egy oszlopban
  // mutatjuk: a bajnokság pontozása szempontjából a kettő egyet ér
  // (2, illetve 1 pont), és így nem hízik hétoszlopossá a tabella.
  const otWins = (r) => (r.otw || 0) + (r.sow || 0);
  const otLosses = (r) => (r.otl || 0) + (r.sol || 0);

  // ---- Forma ----
  // A generált adat MINDEN meccset tartalmaz (league.games), nem csak a
  // mieinket, ezért bármelyik csapat legutóbbi eredményeit ki tudjuk rakni.
  const FORM_LEN = 5;

  const gamePlayed = (g) =>
    g.hs !== null && g.hs !== undefined && g.as !== null && g.as !== undefined;

  // Egy csapat utolsó néhány meccse, időrendben (a legrégebbi elöl).
  // Telt karika = rendes játékidőben dőlt el, üres = hosszabbítás/szétlövés.
  //
  // Csak az alapszakasz meccsei számítanak: a rájátszás párharcai külön
  // "csoportban" futnak (9-12., 13-16. stb.), és ha azokat is beleszámolnánk,
  // egy nyeretlen csapat mellett is zöld karikák jelennének meg – a tabella
  // számaihoz képest ez értelmezhetetlen lenne.
  function formOf(league, team, len) {
    const info = (league.teams || {})[team];
    const group = info ? info.group : null;
    return (league.games || [])
      .filter(
        (g) =>
          gamePlayed(g) &&
          (g.home === team || g.away === team) &&
          (!group || g.group === group)
      )
      .slice(-(len || FORM_LEN))
      .map((g) => {
        const home = g.home === team;
        const our = home ? g.hs : g.as;
        const their = home ? g.as : g.hs;
        const win = our > their;
        const opponent = home ? g.away : g.home;
        return {
          key: g.ot ? (win ? "hgy" : "hv") : win ? "gy" : "v",
          title:
            `${fmtDate(g.date)} · ${home ? "" : "@"}${opponent} ` +
            `${our}–${their}${g.ot ? " (h.u.)" : ""}`,
        };
      });
  }

  function formDots(entries) {
    if (!entries || !entries.length) return "";
    const dots = entries
      .map((e) => `<i class="fd ${e.key}" title="${escHtml(e.title)}"></i>`)
      .join("");
    return `<span class="form-dots" aria-label="Legutóbbi eredmények">${dots}</span>`;
  }

  // Egy csapat helyezése és tabellasora a saját csoportjában
  function standingOf(league, team) {
    for (const g of league.groups || []) {
      const sorted = (g.standings || []).slice().sort(standingsSort);
      const i = sorted.findIndex((r) => r.team === team);
      if (i >= 0) return { row: sorted[i], pos: i + 1, group: g.name };
    }
    return null;
  }

  // A tabella rendezése: pont, majd gólkülönbség szerint. Két helyen kell
  // (tabella + gyorsstatisztika), ezért közös.
  function standingsSort(a, b) {
    return (b.pts || 0) - (a.pts || 0) ||
      ((b.gf || 0) - (b.ga || 0)) - ((a.gf || 0) - (a.ga || 0));
  }

  // Egy meccs kezdő időpontja Date-ként. Ha nincs pontos idő megadva,
  // este 20:00-ra saccolunk (a legtöbb amatőr meccs esti).
  function matchStart(m) {
    const d = parseDate(m.date);
    if (m.time) {
      const [h, mi] = String(m.time).split(":").map(Number);
      d.setHours(h || 0, mi || 0, 0, 0);
    } else {
      d.setHours(20, 0, 0, 0);
    }
    return d;
  }

  // Üres állapot: saját ikon a szöveg fölött
  function empty(text, ik) {
    const p = document.createElement("p");
    p.className = "league-empty";
    p.innerHTML = (ik && typeof ikon === "function" ? ikon(ik, "ik-empty") : "") + `<span></span>`;
    p.lastChild.textContent = text;
    return p;
  }

  // Kezdőbetűs korong azoknak a csapatoknak, amelyeknek nincs emblémája
  function teamChip(name) {
    return `<span class="team-chip" title="${escHtml(name)}">${escHtml((name || "?").charAt(0))}</span>`;
  }

  // Ha egy embléma nem jön be (az MJSZ-nél akad néhány halott link), a
  // kezdőbetűs korong lép a helyére. Ott használjuk, ahol a csapatot csak a
  // logó jelöli, és üresen maradna a helye.
  //
  // A betöltés már a src beállításakor elindul, tehát a hiba akár azelőtt
  // megtörténhet, hogy ideérnénk – ezért a figyelő mellett a már befejezett
  // (complete, de nulla széles) képeket is meg kell néznünk.
  function chipOnError(img) {
    const swap = () => {
      const span = document.createElement("span");
      span.className = "team-chip";
      span.title = img.alt;
      span.textContent = (img.alt || "?").charAt(0);
      img.replaceWith(span);
    };
    img.addEventListener("error", swap);
    if (img.complete && img.naturalWidth === 0) swap();
  }

  // Csapatembléma <img> – ha nincs logo mező, üres string (nem jelenik meg semmi)
  // Csak helyi fájl (assets/…) vagy https-es kép mehet az oldalba – az
  // MJSZ-ből jövő linket így egy elírás sem tudja „kitörni” az attribútumból
  const safeImg = (url) =>
    /^(assets\/|https:\/\/)/.test(String(url || "")) ? escHtml(url) : "";
  function teamLogo(url, extraClass) {
    url = safeImg(url);
    if (!url) return "";
    const cls = "team-logo" + (extraClass ? " " + extraClass : "");
    return `<img class="${cls}" src="${url}" alt="" loading="lazy" onerror="this.remove()">`;
  }

  // Eredményjelző-oszlop egy csapatnak: kerek logó-jelvény, név, hazai/vendég.
  // Logó nélkül a név kezdőbetűje kerül a jelvénybe (CSS: data-init).
  const escHtml = (v) =>
    String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function boardTeam(logo, name, side) {
    return (
      `<span class="gm-team-logo" data-init="${escHtml(String(name).charAt(0))}">${teamLogo(logo, "gm-logo")}</span>` +
      `<span class="gm-team-name">${escHtml(name)}</span><span class="gm-team-side">${side}</span>`
    );
  }

  // ---- Következő meccs (kiemelt kártya) ----
  // A kezdőlapon mindkét bajnokság meccsei közül a legközelebbi kell, ezért
  // a meccsek mellé odatesszük, melyik bajnokságból valók.
  function matchesOf(key) {
    if (key === MIND) {
      return Object.keys(LEAGUES).reduce((all, k) => {
        const l = LEAGUES[k];
        return all.concat(
          (l.matches || []).map((m) => ({ m: m, label: l.label, key: k }))
        );
      }, []);
    }
    const l = LEAGUES[key];
    return l ? (l.matches || []).map((m) => ({ m: m, label: l.label, key: key })) : [];
  }

  function renderNext(host, key, label) {
    const upcoming = matchesOf(key)
      .filter((x) => !played(x.m))
      .sort((a, b) => parseDate(a.m.date) - parseDate(b.m.date))[0];

    if (!upcoming) {
      // A kezdőlapon egy üres kártya befejezetlennek hat – ott inkább
      // eltüntetjük az egész szakaszt.
      if (host.hasAttribute("data-hide-if-empty")) {
        const sec = host.closest("section") || host;
        sec.remove();
        return;
      }
      host.classList.add("is-empty");
      host.appendChild(
        empty(`Az ${label} következő fordulójának időpontja hamarosan kiderül.`, "naptar")
      );
      return;
    }

    const u = upcoming.m;
    // Csak akkor írjuk ki a bajnokságot, ha egyébként nem derülne ki
    const badge =
      (key === MIND ? `<span class="nm-league">${upcoming.label}</span>` : "") +
      (u.stage ? `<span class="nm-league is-stage">${escHtml(u.stage)}</span>` : "");
    const target = matchStart(u).getTime();
    // A gomb a helyszínhez navigál Google Maps-en – ha nincs megadva
    // helyszín, marad a kapcsolat oldal tartaléknak.
    const ctaHref = u.venue
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(u.venue + ", Magyarország")}`
      : "kapcsolat.html";
    const ctaTarget = u.venue ? ` target="_blank" rel="noopener"` : "";

    // Mit tudunk az ellenfélről? Helyezést csak akkor írunk ki, ha már
    // játszott – a szezon elején mindenki holtversenyben első, annak
    // semmi értelme nem lenne.
    const oppLeague = LEAGUES[upcoming.key];
    const oppStanding = oppLeague ? standingOf(oppLeague, u.opponent) : null;
    const oppForm = oppLeague ? formOf(oppLeague, u.opponent) : [];
    const oppPos =
      oppStanding && (oppStanding.row.gp || 0) > 0
        ? `<strong title="${escHtml(oppStanding.group)}">${oppStanding.pos}. helyezett</strong>`
        : "";
    const oppInfo =
      oppPos || oppForm.length
        ? `<p class="nm-form"><span>Az ellenfél</span>${oppPos}${formDots(oppForm)}</p>`
        : "";
    // Egymás elleni mérleg – az aktuális szezonból azonnal, az archivált
    // szezonokkal kiegészítve, amint azok betöltődtek (lásd h2hFill)
    const h2hSlot = `<p class="nm-form nm-h2h" data-h2h hidden></p>`;

    // Ugyanaz az eredményjelző-elrendezés, mint a jegyzőkönyv fejlécében:
    // mi balra, az ellenfél jobbra, középen a „VS”
    host.innerHTML = `
      <div class="nm-top">
        <span class="kicker">Következő meccs ${badge}</span>
        <span class="nm-date">${[fmtWeekday(u.date), fmtDate(u.date), u.time].filter(Boolean).join(" · ")}</span>
        ${u.venue ? `<span class="nm-venue">${escHtml(u.venue)}</span>` : ""}
      </div>
      <div class="nm-mid">
        <h2 class="nm-board">
          <span class="gm-team">${boardTeam("assets/logo/logo.jpg", "Ice Unicorns", u.home ? "hazai" : "vendég")}</span>
          <span class="nm-center"><span class="nm-vs">VS</span></span>
          <span class="gm-team" role="button" tabindex="0" data-opp="${escHtml(u.opponent)}" data-opp-league="${upcoming.key}" title="${escHtml(u.opponent)} – egymás elleni mérleg">${boardTeam(u.logo, u.opponent, u.home ? "vendég" : "hazai")}</span>
        </h2>
        <div class="nm-count" data-countdown="${target}" role="timer" aria-label="Visszaszámlálás a meccsig">
          <div><strong data-cd="d">–</strong><span>nap</span></div>
          <div><strong data-cd="h">–</strong><span>óra</span></div>
          <div><strong data-cd="m">–</strong><span>perc</span></div>
          <div><strong data-cd="s">–</strong><span>mp</span></div>
        </div>
      </div>
      <div class="nm-side">
        ${oppInfo}
        ${h2hSlot}
        <a href="${ctaHref}"${ctaTarget} class="btn btn-primary" data-umami-event="gyere-szurkolni">Gyere el szurkolni</a>
      </div>`;
    h2hFill(host, u.opponent);
  }

  // ---- Egymás elleni mérleg ----
  // Minden bajnokság minden lejátszott meccséből (league.games) összeszedi a
  // mi meccseinket az adott ellenféllel. Az archivált szezonok
  // (szezonok/lista.json + szezonok/<szezon>.js) a háttérben töltődnek be, így
  // egy új szezon elején is látszik, hogy tavaly hogy ment ellenük.
  function h2hGames(leagues, opponent) {
    const out = [];
    Object.keys(leagues || {}).forEach((k) => {
      (leagues[k].games || []).forEach((g) => {
        if (!gamePlayed(g)) return;
        const home = g.home === US && g.away === opponent;
        const away = g.away === US && g.home === opponent;
        if (!home && !away) return;
        out.push({
          key: (leagues[k].season || "") + "|" + g.date,
          us: home ? g.hs : g.as,
          them: home ? g.as : g.hs,
        });
      });
    });
    return out;
  }

  let archiveCache = null;
  function loadArchives() {
    if (!archiveCache) {
      archiveCache = fetch("szezonok/lista.json", { cache: "no-cache" })
        .then((r) => (r.ok ? r.json() : []))
        .catch(() => [])
        .then((list) =>
          Promise.all(
            (Array.isArray(list) ? list : [])
              .filter((s) => /^\d{4}-\d{4}$/.test(s) && s !== ARCHIVE)
              .map((s) =>
                fetch("szezonok/" + s + ".js")
                  .then((r) => (r.ok ? r.text() : ""))
                  .then((src) => {
                    // A fájl a window.LEAGUES-t állítaná be – egy külön
                    // objektumba töltjük, hogy az aktuális adat ne íródjon felül
                    const box = {};
                    new Function("window", src)(box);
                    return box.LEAGUES || {};
                  })
                  .catch(() => ({}))
              )
          )
        );
    }
    return archiveCache;
  }

  function h2hFill(host, opponent) {
    const el = host.querySelector("[data-h2h]");
    if (!el) return;
    const draw = (games) => {
      // Ugyanaz a meccs több helyen is szerepelhet – dátum szerint egyszer
      const seen = {};
      games = games.filter((g) => (seen[g.key] ? false : (seen[g.key] = true)));
      if (!games.length) return;
      const w = games.filter((g) => g.us > g.them).length;
      const gf = games.reduce((s, g) => s + g.us, 0);
      const ga = games.reduce((s, g) => s + g.them, 0);
      el.innerHTML =
        `<span>Egymás ellen</span><strong>${games.length} meccs · ${w} Gy · ${games.length - w} V</strong>` +
        `<strong class="h2h-goals">${gf}–${ga}</strong>`;
      el.title = "Az eddigi bajnoki meccseink az ellenféllel (gólkülönbség: " + gf + "–" + ga + ")";
      el.hidden = false;
    };
    const current = h2hGames(LEAGUES, opponent);
    draw(current);
    loadArchives().then((old) => draw(old.reduce((all, l) => all.concat(h2hGames(l, opponent)), current)));
  }

  // ---- Csapatkártyák (kezdőlap) ----
  // Bajnokságonként egy kártya: helyezés és mérleg a tabellából, a szomszédos
  // tabellasorok, a legutóbbi eredmény (kattintásra jegyzőkönyv), a következő
  // meccs és a három legjobb pontszerző. Minden rész a bajnoksági oldal
  // megfelelő fülére visz, így innen egy kattintás bármelyik részlet.
  function renderTeamCards(host) {
    const keys = Object.keys(LEAGUES).sort((a, b) =>
      String(LEAGUES[a].label).localeCompare(String(LEAGUES[b].label), "hu")
    );
    if (!keys.length) {
      (host.closest("section") || host).remove();
      return;
    }

    keys.forEach((key) => {
      const league = LEAGUES[key];
      const page = key + ".html";

      // A saját csoportunk tabellája és benne a mi sorunk
      let rows = null;
      let idx = -1;
      let groupName = "";
      for (const g of league.groups || []) {
        const sorted = (g.standings || []).slice().sort(standingsSort);
        const i = sorted.findIndex((r) => r.us || r.team === US);
        if (i >= 0) {
          rows = sorted;
          idx = i;
          groupName = g.name || "";
          break;
        }
      }
      const r = rows ? rows[idx] : null;

      const ms = league.matches || [];
      const last = ms.filter(played).sort((a, b) => matchStart(b) - matchStart(a))[0];
      const next = ms.filter((m) => !played(m)).sort((a, b) => parseDate(a.date) - parseDate(b.date))[0];

      const komoly = typeof TEAMS !== "undefined" && TEAMS[key] && TEAMS[key].komoly;
      const top = (scorerRows(key) || []).filter((x) => Number(x.st.P) > 0).slice(0, 3);

      const nums = r
        ? `<div class="tc-nums">
            <div><strong>${r.gp || 0}</strong><span>meccs</span></div>
            <div><strong>${(r.w || 0) + otWins(r)}–${(r.v || 0) + otLosses(r)}</strong><span>győzelem–vereség</span></div>
            <div><strong>${r.pts ?? 0}</strong><span>pont</span></div>
            <div><strong>${r.gf || 0}–${r.ga || 0}</strong><span>gólarány</span></div>
          </div>`
        : "";

      // Mini tabella: mi és a két szomszédunk (a szélén a három legközelebbi)
      let mini = "";
      if (rows && rows.some((x) => (x.gp || 0) > 0)) {
        const from = Math.max(0, Math.min(idx - 1, rows.length - 3));
        mini = `<table class="standings tc-mini">
            <thead><tr><th class="c-pos">#</th><th class="c-team">Csapat</th><th title="Lejátszott meccs">M</th><th class="c-pts" title="Pont">P</th></tr></thead>
            <tbody>${rows
              .slice(from, from + 3)
              .map(
                (x, i) => `<tr${x === r ? ' class="us"' : ""}>
                  <td class="c-pos">${from + i + 1}</td>
                  <td class="c-team"><span class="match-opp">${teamLogo(x.logo)}${x === r ? escHtml(x.team) : teamBtn(x.team, key)}</span></td>
                  <td>${x.gp || 0}</td>
                  <td class="c-pts">${x.pts ?? 0}</td>
                </tr>`
              )
              .join("")}</tbody>
          </table>`;
      }

      const where = (m) => (m.home ? "hazai" : "idegenben");
      const lastRow = last
        ? `<button type="button" class="tc-row" data-tc-last aria-label="Jegyzőkönyv: Ice Unicorns – ${escHtml(last.opponent)}">
            <span class="tc-k">Legutóbbi</span>
            <span class="tc-v"><b class="match-opp">${teamLogo(last.logo)}${escHtml(last.opponent)}</b><small>${fmtDate(last.date)} · ${where(last)}</small></span>
            <span class="tc-end">${last.us}–${last.them}<span class="result-pill ${outcome(last).key}">${RESULT_WORD[outcome(last).key]}</span></span>
          </button>`
        : "";
      const nextRow = next
        ? `<a class="tc-row" href="${page}#menetrend">
            <span class="tc-k">Következő</span>
            <span class="tc-v"><b class="match-opp">${teamLogo(next.logo)}${escHtml(next.opponent)}</b><small>${[fmtWeekday(next.date) + " · " + fmtDate(next.date), next.time, where(next)].filter(Boolean).join(" · ")}</small></span>
            <span class="tc-end tc-go" aria-hidden="true">→</span>
          </a>`
        : "";

      const scorers = top.length
        ? `<div class="tc-scorers">
            <span class="tc-k">Legjobb pontszerzők</span>
            <ol>${top
              .map(
                (x) =>
                  `<li>${escHtml(komoly && x.p.name ? x.p.name : x.p.nick)}<span>${x.st.G} G · ${x.st.A} A · <b>${x.st.P} p</b></span></li>`
              )
              .join("")}</ol>
          </div>`
        : "";

      const card = document.createElement("article");
      card.className = "tc";
      card.innerHTML = `
        <header class="tc-head">
          <div class="tc-title">
            <h3><a href="${page}">${escHtml(league.label)}</a></h3>
            <span>${escHtml([groupName, league.season && league.season + " szezon"].filter(Boolean).join(" · "))}</span>
          </div>
          ${r && (r.gp || 0) > 0 ? `<a class="tc-pos" href="${page}#tabella" title="Tabella"><strong>${idx + 1}.</strong><span>hely</span></a>` : ""}
        </header>
        ${nums}
        ${mini}
        <div class="tc-rows">${lastRow}${nextRow}</div>
        ${scorers}
        <footer class="tc-links">
          <a class="is-main" href="${page}#menetrend">Menetrend</a>
          <a href="${page}#tabella">Tabella</a>
          <a href="${page}#statisztika">Statisztika</a>
          <a href="${page}#keret">Keret</a>
        </footer>`;
      const lastBtn = card.querySelector("[data-tc-last]");
      if (lastBtn) lastBtn.addEventListener("click", () => openGameModal(key, last));
      host.appendChild(card);
    });
  }

  // ---- Élő visszaszámláló ----
  // Minden [data-countdown] elemet frissít (a cél időpont ezredmásodpercben
  // a data-countdown attribútumban ül), másodpercenként.
  function tickCountdowns() {
    const now = Date.now();
    let van = false;
    document.querySelectorAll("[data-countdown]").forEach((el) => {
      van = true;
      let diff = Number(el.dataset.countdown) - now;
      const live = diff <= 0;
      if (diff < 0) diff = 0;
      const s = Math.floor(diff / 1000);
      const set = (k, v) =>
        (el.querySelector('[data-cd="' + k + '"]').textContent =
          String(v).padStart(2, "0"));
      set("d", Math.floor(s / 86400));
      set("h", Math.floor((s % 86400) / 3600));
      set("m", Math.floor((s % 3600) / 60));
      set("s", s % 60);
      el.classList.toggle("is-live", live);
    });
    return van;
  }

  function startCountdowns() {
    if (!tickCountdowns()) return; // nincs mit számolni
    setInterval(tickCountdowns, 1000);
  }

  // ---- Meccs jegyzőkönyv popup ----
  // Egy meccssorra kattintva megnyílik, és a statisztika.js GAME_STATS-jából
  // (a `clips` mezővel együtt) építi fel: harmadok, meccsstatisztika,
  // gól- és kiállításnapló, valamint a sorok felállása.
  // Amíg egy meccshez nincs feltöltve jegyzőkönyv, barátságos üres állapotot mutat.
  const gmOverlay = document.createElement("div");
  gmOverlay.className = "gm-overlay";
  gmOverlay.innerHTML = `
    <div class="gm-card" role="dialog" aria-modal="true">
      <button class="gm-close" type="button" aria-label="Bezárás">×</button>
      <button class="gm-share" type="button" hidden><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7"/><path d="m16 6-4-4-4 4"/><path d="M12 2v13"/></svg><span>Megosztás</span></button>
      <div class="gm-head">
        <span class="gm-date"></span>
        <span class="gm-venue"></span>
        <h3 class="gm-title">
          <span class="gm-team us"></span>
          <span class="gm-center"><span class="gm-score"></span><span class="gm-result"></span></span>
          <span class="gm-team them"></span>
        </h3>
        <div class="gm-periods"></div>
      </div>
      <div class="gm-body"></div>
    </div>`;
  document.body.appendChild(gmOverlay);

  const gmDate = gmOverlay.querySelector(".gm-date");
  const gmVenue = gmOverlay.querySelector(".gm-venue");
  const gmUs = gmOverlay.querySelector(".gm-team.us");
  const gmThem = gmOverlay.querySelector(".gm-team.them");
  const gmScore = gmOverlay.querySelector(".gm-score");
  const gmResult = gmOverlay.querySelector(".gm-result");
  const gmBody = gmOverlay.querySelector(".gm-body");
  const gmPers = gmOverlay.querySelector(".gm-periods");

  // ---- Megosztható meccslink + Vissza gomb ----
  // Amíg egy jegyzőkönyv nyitva van, a címsorban #meccs-<MJSZ azonosító> áll:
  // ezt a linket megnyitva ugyanez a jegyzőkönyv ugrik fel. A megnyitás saját
  // előzmény-bejegyzést kap (pushState), ezért a böngésző / telefon Vissza
  // gombja a jegyzőkönyvet zárja be, nem az oldalról visz el. Ha valaki
  // egyenesen meccslinkről érkezett (nincs mit „visszalépni”), bezáráskor a
  // cím az épp nézett fülre áll vissza (currentTab – a fülsor kódja tartja
  // karban).
  const gmShare = gmOverlay.querySelector(".gm-share");
  const gmShareLabel = gmShare.querySelector("span");
  let gmShareData = null;
  let currentTab = "";
  const setHash = (hash) => {
    if (!history.replaceState) return;
    history.replaceState(null, "", hash ? "#" + hash : location.pathname + location.search);
  };
  gmShare.addEventListener("click", () => {
    if (!gmShareData) return;
    if (navigator.share) {
      navigator.share(gmShareData).catch(() => {});
      return;
    }
    // is-done: telefonon (ahol a gomb csak ikon) erre az időre a felirat is látszik
    const kesz = () => {
      gmShareLabel.textContent = "Link másolva ✓";
      gmShare.classList.add("is-done");
      setTimeout(() => {
        gmShareLabel.textContent = "Megosztás";
        gmShare.classList.remove("is-done");
      }, 2200);
    };
    const kezzel = () => window.prompt("A meccs linkje:", gmShareData.url);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(gmShareData.url).then(kesz, kezzel);
    } else kezzel();
  });

  // A címsorban lévő #meccs-… alapján megnyitja a jegyzőkönyvet (ha van ilyen)
  function openGameFromHash() {
    const hit = /^#meccs-(\d+)$/.exec(location.hash);
    if (!hit) return false;
    for (const key of Object.keys(LEAGUES)) {
      const m = (LEAGUES[key].matches || []).find((x) => String(x.id) === hit[1]);
      if (m) {
        openGameModal(key, m, { fromHash: true });
        return true;
      }
    }
    return false;
  }

  // fromPop: a Vissza gomb váltotta ki – a címsor ilyenkor már a helyén van
  function closeGameModal(fromPop) {
    if (!gmOverlay.classList.contains("open")) return;
    gmOverlay.classList.remove("open");
    gmShare.classList.remove("is-done");
    document.body.style.overflow = "";
    if (fromPop === true) return;
    if (history.state && history.state.iuGame) history.back();
    else if (/^#meccs-/.test(location.hash)) setHash(currentTab);
  }
  gmOverlay.querySelector(".gm-close").addEventListener("click", () => closeGameModal());
  gmOverlay.addEventListener("click", (e) => {
    if (e.target === gmOverlay) closeGameModal();
  });
  // Vissza / Előre: a címsor dönti el, van-e nyitott jegyzőkönyv
  window.addEventListener("popstate", () => {
    if (!openGameFromHash()) closeGameModal(true);
    if (!openOppFromHash()) closeOpp(true);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeGameModal();
      closeOpp();
    }
  });

  // Egy gól-/védésvideó gombja egy jegyzőkönyv-sorban
  function gmClipBtn(c, nick) {
    return typeof Klip !== "undefined" ? Klip.gomb(c, "gm-clip", typeof nick === "string" ? nick : undefined) : "";
  }

  // Saját ikonok (assets/ikonok.svg) a meccsnaplóba és az üres állapotokhoz:
  //   saját gól – unikornisszarv, ellenfél gólja – korong, kiállítás – stopper
  const gmIk = (n) => (typeof ikon === "function" ? ikon(n, "ik-empty") : "");
  const IKON = typeof ikon === "function"
    ? { gol: ikon("gol"), stopper: ikon("stopper") }
    : { gol: "", stopper: "" };

  function gmRow(nick, statText, clips, rawNick) {
    const clipsHtml = clips.length ? `<div class="gm-clips">${clips.map((c) => gmClipBtn(c, rawNick)).join("")}</div>` : "";
    return `
      <div class="gm-row">
        <span class="gm-nick">${nick}</span>
        <span class="gm-stat">${statText}</span>
        ${clipsHtml}
      </div>`;
  }

  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const sum = (arr) => (arr || []).reduce((s, n) => s + (n || 0), 0);
  const perLabel = (p) => (p === "OT" ? "Hosszabbítás" : p === "SO" ? "Szétlövés" : p + ". harmad");

  // A team.js keretéből a játékos saját fotója (ha van) – a sorok
  // korongjaihoz. Ha nincs, a mezszáma látszik: az MJSZ-es profilképeket
  // (a jegyzőkönyv `pic` mezője) szándékosan nem használjuk.
  const rosterPhoto = (() => {
    const map = {};
    if (typeof TEAMS !== "undefined") {
      Object.values(TEAMS).forEach((t) =>
        (t.zones || []).forEach((z) => (z.players || []).forEach((p) => { if (p.photo) map[p.nick] = p.photo; }))
      );
    }
    return (nick) => map[nick] || null;
  })();

  // A komoly csapatoknál (team.js: komoly: true) a jegyzőkönyvben is a
  // polgári név látszik. Az openGameModal állítja be az adott bajnoksághoz.
  let gmName = (nick) => nick;
  function namesFor(leagueKey) {
    const team = typeof TEAMS !== "undefined" ? TEAMS[leagueKey] : null;
    if (!team || !team.komoly) return (nick) => nick;
    const map = {};
    (team.zones || []).forEach((z) => (z.players || []).forEach((p) => { if (p.name) map[p.nick] = p.name; }));
    return (nick) => map[nick] || nick;
  }

  // Fejléc alatti harmad-bontás: „1–4 · 1–1 · 1–2”
  function gmPeriods(record) {
    if (!record || !(record.periods || []).length) return "";
    return record.periods
      .map((p) => {
        const cls = p.us > p.them ? " won" : p.us < p.them ? " lost" : "";
        const lbl = p.p === "OT" ? "H" : p.p === "SO" ? "SZL" : p.p + ".";
        return `<span class="gm-per${cls}"><small>${lbl}</small>${p.us}–${p.them}</span>`;
      })
      .join("");
  }

  // „Meccs számokban” – egymással szembeállított sávok (mi balra, ők jobbra),
  // az állás alakulása időben, és néhány érdekesség a jegyzőkönyvből
  const pct = (a, b) => (b > 0 ? (a / b) * 100 : null);
  const fmtPct = (v) => v.toFixed(1).replace(".", ",") + "%";
  const toSec = (t) => {
    const [m, s] = String(t || "").split(":").map(Number);
    return (m || 0) * 60 + (s || 0);
  };
  const fmtSec = (sec) => Math.floor(sec / 60) + ":" + String(Math.round(sec % 60)).padStart(2, "0");

  function gmCompare(record) {
    const ev = record.events || [];
    const goals = ev.filter((e) => e.kind === "gol");
    const shotsUs = record.shots ? sum(record.shots.us) : 0;
    const shotsThem = record.shots ? sum(record.shots.them) : 0;
    const ourGk = Object.values(record.goalies || {}).filter((l) => typeof l.sv === "number");
    const ourSv = ourGk.reduce((s, l) => s + l.sv, 0);

    // [címke, mi, ők, kiírás(mi), kiírás(ők)]
    const rows = [];
    if (record.shots) {
      rows.push(["Kapura lövés", shotsUs, shotsThem]);
      const a = pct(record.us, shotsUs);
      const b = pct(record.them, shotsThem);
      if (a !== null && b !== null) rows.push(["Lövéshatékonyság", a, b, fmtPct(a), fmtPct(b)]);
    }
    if (ourGk.length && record.oppGk) {
      const a = pct(ourSv, ourSv + record.them);
      const b = pct(record.oppGk.sv, record.oppGk.sv + record.oppGk.ga);
      if (a !== null && b !== null) rows.push(["Védési hatékonyság", a, b, fmtPct(a), fmtPct(b)]);
    }
    if (ev.length) {
      const pim = (us) => ev.filter((e) => e.kind === "kiall" && e.us === us).reduce((s, e) => s + (e.min || 0), 0);
      rows.push(["Kiállítás (perc)", pim(true), pim(false)]);
    }

    const bars = rows
      .map(([label, us, them, usTxt, themTxt]) => {
        const tot = us + them || 1;
        return `
        <div class="gm-cmp">
          <b class="gm-cmp-us">${usTxt ?? us}</b>
          <span class="gm-cmp-lbl">${label}</span>
          <b class="gm-cmp-them">${themTxt ?? them}</b>
          <div class="gm-cmp-bar"><i style="width:${(us / tot) * 100}%"></i></div>
        </div>`;
      })
      .join("");

    // Lövések harmadonként
    let perShots = "";
    if (record.shots && record.shots.us.length > 1) {
      perShots = `<div class="gm-split-h">Kapura lövés harmadonként</div><div class="gm-pershots">${record.shots.us
        .map((n, i) => {
          const p = (record.periods || [])[i];
          const lbl = p ? (p.p === "OT" ? "H" : p.p + ".") : i + 1 + ".";
          return `<span><small>${lbl} harmad</small><b>${n}–${record.shots.them[i] ?? 0}</b></span>`;
        })
        .join("")}</div>`;
    }

    // Az állás alakulása: mennyi ideig vezettünk / volt döntetlen / voltunk hátrányban
    let split = "";
    if (goals.length && goals.every((g) => g.score)) {
      const end = Math.max(3600, ...ev.map((e) => toSec(e.t)));
      const time = { lead: 0, tie: 0, trail: 0 };
      let at = 0;
      let diff = 0;
      goals.forEach((g) => {
        const t = toSec(g.t);
        time[diff > 0 ? "lead" : diff < 0 ? "trail" : "tie"] += t - at;
        at = t;
        diff = g.score[0] - g.score[1];
      });
      time[diff > 0 ? "lead" : diff < 0 ? "trail" : "tie"] += end - at;
      const seg = (k) => (time[k] > 0 ? `<i class="${k}" style="flex:${time[k]}"></i>` : "");
      split = `
        <div class="gm-split-h">Az állás alakulása</div>
        <div class="gm-split">${seg("lead")}${seg("tie")}${seg("trail")}</div>
        <div class="gm-split-lg">
          <span class="lead">Vezettünk <b>${fmtSec(time.lead)}</b></span>
          <span class="tie">Döntetlen <b>${fmtSec(time.tie)}</b></span>
          <span class="trail">Hátrányban <b>${fmtSec(time.trail)}</b></span>
        </div>`;
    }

    // Érdekességek
    const facts = [];
    if (record.pp) {
      facts.push(
        `Emberelőny: <b>${record.pp.g}/${record.pp.n}</b>` + (record.pp.t ? ` (${fmtSec(record.pp.t)} perc)` : "")
      );
      facts.push(`Emberhátrány kivédve: <b>${record.pk.n - record.pk.ga}/${record.pk.n}</b>`);
    }
    const ourGoals = goals.filter((g) => g.us);
    if (ourGoals.length) {
      facts.push(`Gólpasszos gólunk: <b>${ourGoals.filter((g) => (g.a || []).length).length}/${ourGoals.length}</b>`);
    }
    if (goals.length) {
      const first = goals[0];
      facts.push(`Első gól: <b>${first.us ? "a miénk" : "az ellenfélé"}</b> (${esc(first.t)})`);
    }
    // Leggyorsabb válaszunk egy kapott gólra
    let best = null;
    goals.forEach((g, i) => {
      const prev = goals[i - 1];
      if (g.us && prev && !prev.us) {
        const gap = toSec(g.t) - toSec(prev.t);
        if (gap >= 0 && (!best || gap < best.gap)) best = { gap, g };
      }
    });
    if (best && best.gap <= 120) {
      facts.push(`Válaszgól: <b>${best.gap} mp-cel</b> a kapott gól után – ${esc(gmName(best.g.who))}`);
    }

    if (!bars && !split && !facts.length) return "";
    return `<div class="gm-section"><h4>Meccs számokban</h4>${bars}${perShots}${split}${
      facts.length ? `<div class="gm-facts">${facts.map((f) => `<span>${f}</span>`).join("")}</div>` : ""
    }</div>`;
  }

  // Gól- és kiállításnapló harmadonként, futó állással
  function gmTimeline(record, clips) {
    const ev = record.events || [];
    if (!ev.length) return "";
    const pers = [];
    ev.forEach((e) => { if (!pers.includes(e.per)) pers.push(e.per); });
    const perScore = {};
    (record.periods || []).forEach((p) => (perScore[p.p] = `${p.us}–${p.them}`));

    const item = (e) => {
      const side = e.us ? "us" : "them";
      const num = e.num != null ? `<span class="gm-ev-num">#${e.num}</span>` : "";
      if (e.kind === "kiall") {
        return `
          <li class="gm-ev pen ${side}">
            <span class="gm-ev-t">${esc(e.t)}</span>
            <span class="gm-ev-ic" aria-hidden="true">${IKON.stopper}</span>
            <span class="gm-ev-txt"><b>${esc(e.us ? gmName(e.who) : e.who) || "Csapatbüntetés"}</b>${num}
              <small>${e.min} perc${e.cause ? " · " + esc(e.cause) : ""}</small></span>
          </li>`;
      }
      const tags = [];
      if (e.adv && /^PP/.test(e.adv)) tags.push("emberelőny");
      else if (e.adv && /^SH/.test(e.adv)) tags.push("emberhátrány");
      if (e.en) tags.push("üres kapu");
      if (e.ps) tags.push("büntetőlövés");
      if (e.gwg) tags.push("győztes gól");
      const assists = (e.a || []).map((n) => esc(e.us ? gmName(n) : n)).join(", ");
      const vids = e.us
        ? clips.filter((c) => c.type === "gol" && c.player === e.who && (!c.time || c.time === e.t))
            .map((c) => (typeof Klip !== "undefined" ? Klip.gomb(c, "gm-clip", undefined, "videó") : ""))
            .join("")
        : "";
      return `
        <li class="gm-ev goal ${side}">
          <span class="gm-ev-t">${esc(e.t)}</span>
          <span class="gm-ev-ic" aria-hidden="true">${IKON.gol}</span>
          <span class="gm-ev-txt"><b>${esc(e.us ? gmName(e.who) : e.who)}</b>${num}
            <small>${assists ? "Assz.: " + assists : "önálló gól"}${tags.length ? " · " + tags.join(" · ") : ""}${
              vids ? `<span class="gm-clips">${vids}</span>` : ""
            }</small></span>
          ${e.score ? `<span class="gm-ev-sc">${e.score[0]}–${e.score[1]}</span>` : ""}
        </li>`;
    };

    return `<div class="gm-section"><h4>Gólok és kiállítások</h4>${pers
      .map(
        (p) => `
        <div class="gm-period">
          <div class="gm-period-h"><span>${perLabel(p)}</span>${perScore[p] ? `<b>${perScore[p]}</b>` : ""}</div>
          <ol class="gm-evs">${ev.filter((e) => e.per === p).map(item).join("")}</ol>
        </div>`
      )
      .join("")}</div>`;
  }

  // Egy játékos korongja a sorok nézetben
  function gmPuck(p, line) {
    const photo = rosterPhoto(p.nick);
    const face = photo
      ? `<img src="${esc(photo)}" alt="" loading="lazy" onerror="this.remove()"><span class="gm-pk-num">${p.num}</span>`
      : `<span class="gm-pk-only">${p.num}</span>`;
    const badges = [];
    if (line) {
      if (line.g) badges.push(`<b class="gm-bd g" title="${line.g} gól">${line.g} G</b>`);
      if (line.a) badges.push(`<b class="gm-bd a" title="${line.a} gólpassz">${line.a} A</b>`);
      if (line.pim) badges.push(`<b class="gm-bd p" title="${line.pim} büntetőperc">${line.pim}'</b>`);
    }
    return `
      <div class="gm-pk${line && (line.g || line.a) ? " hot" : ""}">
        <span class="gm-pk-face">${face}${p.cap ? `<span class="gm-pk-cap">${p.cap}</span>` : ""}</span>
        <span class="gm-pk-nick">${esc(gmName(p.nick))}</span>
        ${badges.length ? `<span class="gm-bds">${badges.join("")}</span>` : ""}
      </div>`;
  }

  // Felállás: kapus(ok), majd soronként a csatárhármas és a védőpár
  function gmLines(record) {
    const lines = record.lines || [];
    if (!lines.length) return "";
    const order = (list, pos) => pos.map((k) => list.find((p) => p.pos === k)).filter(Boolean);
    const sk = record.skaters || {};

    const html = lines
      .map((ln) => {
        if (ln.row === "gk") {
          return ln.players
            .map((p) => {
              const g = (record.goalies || {})[p.nick];
              const stat = g
                ? `${typeof g.sv === "number" ? `<b>${g.sv}</b> védés · ` : ""}<b>${g.ga}</b> kapott gól` +
                  (g.min ? ` · ${g.min} perc` : "")
                : "nem lépett jégre";
              return `
                <div class="gm-line gk">
                  <span class="gm-line-h">Kapus</span>
                  <div class="gm-gk">${gmPuck(p)}<span class="gm-gk-stat">${stat}</span></div>
                </div>`;
            })
            .join("");
        }
        const fwd = order(ln.players, ["lw", "c", "rw"]);
        const def = order(ln.players, ["ld", "rd"]);
        const rest = ln.players.filter((p) => !fwd.includes(p) && !def.includes(p));
        const g = ln.players.reduce((s, p) => s + ((sk[p.nick] || {}).g || 0), 0);
        const pts = ln.players.reduce((s, p) => s + ((sk[p.nick] || {}).g || 0) + ((sk[p.nick] || {}).a || 0), 0);
        const row = (ps, cls) =>
          ps.length ? `<div class="gm-line-row ${cls}">${ps.map((p) => gmPuck(p, sk[p.nick])).join("")}</div>` : "";
        return `
          <div class="gm-line">
            <span class="gm-line-h">${esc(ln.row)}. sor${g || pts ? `<em>${g} gól · ${pts} pont</em>` : ""}</span>
            ${row(fwd.concat(rest), "fwd")}${row(def, "def")}
          </div>`;
      })
      .join("");
    return `<div class="gm-section"><h4>Felállás</h4><div class="gm-lines">${html}</div></div>`;
  }

  // A régi (sorok és gólnapló nélküli) jegyzőkönyvekhez: egyszerű listák
  function gmSimple(record) {
    const clips = record.clips || [];
    const scorers = Object.entries(record.skaters || {})
      .filter(([, l]) => l.g || l.a)
      .sort((a, b) => (b[1].g || 0) - (a[1].g || 0));
    const goalies = Object.entries(record.goalies || {});
    let html = "";
    if (scorers.length) {
      html += `<div class="gm-section"><h4>Gólszerzők</h4>${scorers
        .map(([nick, l]) =>
          gmRow(
            esc(gmName(nick)),
            `${l.g || 0} gól · ${l.a || 0} assziszt`,
            clips.filter((c) => c.type === "gol" && (c.player === nick || (c.assists || []).includes(nick))),
            nick
          )
        )
        .join("")}</div>`;
    }
    if (goalies.length) {
      html += `<div class="gm-section"><h4>Kapusok</h4>${goalies
        .map(([nick, l]) =>
          gmRow(
            esc(gmName(nick)),
            `${l.ga ?? 0} kapott gól` + (typeof l.sv === "number" ? ` · ${l.sv} védés` : ""),
            clips.filter((c) => c.player === nick && c.type === "vedes")
          )
        )
        .join("")}</div>`;
    }
    return html;
  }

  // Összefoglaló: a mi pontszerzőink és a kapus egy pillantásra
  function gmLeaders(record) {
    const sk = Object.entries(record.skaters || {})
      .filter(([, l]) => l.g || l.a)
      .sort((a, b) => (b[1].g || 0) + (b[1].a || 0) - ((a[1].g || 0) + (a[1].a || 0)) || (b[1].g || 0) - (a[1].g || 0));
    const gk = Object.entries(record.goalies || {});
    if (!sk.length && !gk.length) return "";
    const chip = (name, stat) => `<span class="gm-ldr"><b>${esc(gmName(name))}</b>${stat}</span>`;
    return `<div class="gm-section"><h4>Pontszerzőink</h4><div class="gm-ldrs">${
      sk.map(([n, l]) => chip(n, [l.g ? l.g + " G" : "", l.a ? l.a + " A" : ""].filter(Boolean).join(" · "))).join("") ||
      '<span class="gm-ldr-none">Ezen a meccsen nem szereztünk pontot.</span>'
    }</div>${
      gk.length
        ? `<h4>Kapus</h4><div class="gm-ldrs">${gk
            .map(([n, l]) => chip(n, (typeof l.sv === "number" ? l.sv + " védés · " : "") + (l.ga ?? 0) + " kapott gól"))
            .join("")}</div>`
        : ""
    }</div>`;
  }

  // Fülsor és panelek. Egyetlen fülnél nincs fülsor, csak a tartalom.
  function gmTabs(tabs) {
    if (!tabs.length) return "";
    if (tabs.length === 1) return tabs[0].html;
    const bar = tabs
      .map(
        (t, i) =>
          `<button type="button" role="tab" class="gm-tab" id="gm-tab-${t.id}" aria-controls="gm-panel-${t.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${t.label}</button>`
      )
      .join("");
    const panels = tabs
      .map(
        (t, i) =>
          `<div class="gm-panel" role="tabpanel" id="gm-panel-${t.id}" aria-labelledby="gm-tab-${t.id}"${i === 0 ? "" : " hidden"}>${t.html}</div>`
      )
      .join("");
    return `<div class="gm-tabs" role="tablist" aria-label="Jegyzőkönyv">${bar}</div>${panels}`;
  }

  function gmSelectTab(btn, focus) {
    const card = gmOverlay.querySelector(".gm-card");
    gmBody.querySelectorAll(".gm-tab").forEach((b) => {
      const on = b === btn;
      b.setAttribute("aria-selected", on);
      b.tabIndex = on ? 0 : -1;
      gmBody.querySelector("#" + b.getAttribute("aria-controls")).hidden = !on;
    });
    if (focus) btn.focus();
    // Fülváltáskor a panel elejére ugrunk (ha a fülsor már feljebb görgött)
    const bar = gmBody.querySelector(".gm-tabs");
    if (card.scrollTop > bar.offsetTop) card.scrollTop = bar.offsetTop;
  }

  gmBody.addEventListener("click", (e) => {
    const btn = e.target.closest(".gm-tab");
    if (btn) gmSelectTab(btn);
  });
  // Nyilakkal is lehet lépkedni a fülek között
  gmBody.addEventListener("keydown", (e) => {
    const btn = e.target.closest(".gm-tab");
    if (!btn || (e.key !== "ArrowRight" && e.key !== "ArrowLeft")) return;
    const all = [...gmBody.querySelectorAll(".gm-tab")];
    const i = all.indexOf(btn) + (e.key === "ArrowRight" ? 1 : -1);
    gmSelectTab(all[(i + all.length) % all.length], true);
    e.preventDefault();
  });

  // opts.fromHash: a címsor (#meccs-…) alapján nyílik – az előzményekhez nem nyúlunk
  function openGameModal(leagueKey, m, opts) {
    closeOpp(true); // egyszerre egy felugró ablak – az előzményekhez nem nyúl
    const record =
      typeof GAME_STATS !== "undefined"
        ? GAME_STATS.find((g) => g.league === leagueKey && g.date === m.date && g.opponent === m.opponent)
        : null;

    // Eredményjelző: mi mindig balra, az ellenfél jobbra, köztük az eredmény
    gmDate.textContent = [fmtWeekday(m.date), fmtDate(m.date), m.time].filter(Boolean).join(" · ");
    gmVenue.textContent = m.venue || "";
    gmUs.innerHTML = boardTeam("assets/logo/logo.jpg", "Ice Unicorns", m.home ? "hazai" : "vendég");
    gmThem.innerHTML = boardTeam(m.logo, m.opponent, m.home ? "vendég" : "hazai");
    // az ellenfél neve / logója az ellenfél-lapot nyitja
    gmThem.dataset.opp = m.opponent;
    gmThem.dataset.oppLeague = leagueKey;
    gmThem.tabIndex = 0;
    gmThem.setAttribute("role", "button");
    gmThem.title = m.opponent + " – egymás elleni mérleg";
    if (played(m)) {
      const o = outcome(m);
      gmScore.innerHTML = `<b>${m.us}</b><i>–</i><b>${m.them}</b>`;
      gmResult.className = "gm-result " + o.key;
      gmResult.textContent =
        { gy: "Győzelem", v: "Vereség", d: "Döntetlen" }[o.key] + (m.ot ? " · h.u." : "");
    } else {
      gmScore.innerHTML = `<span class="gm-vs">vs</span>`;
      gmResult.className = "gm-result";
      gmResult.textContent = "Közelgő meccs";
    }
    gmPers.innerHTML = gmPeriods(record);
    gmName = namesFor(leagueKey);

    let html = "";
    if (record && (record.lines || record.events)) {
      // Részletes jegyzőkönyv: fülekre bontva, hogy ne egy hosszú lista legyen
      const clips = record.clips || [];
      const tabs = [
        { id: "osszegzes", label: "Összefoglaló", html: gmCompare(record) + gmLeaders(record) },
        { id: "naplo", label: "Meccsnapló", html: gmTimeline(record, clips) },
        { id: "felallas", label: "Felállás", html: gmLines(record) },
        {
          id: "videok",
          label: "Videók",
          html: clips.length
            ? `<div class="gm-section"><h4>Videók</h4>${clips
                .map((c) => gmRow(esc(gmName(c.player)), c.type === "vedes" ? "védés" : "gól", [c]))
                .join("")}</div>`
            : "",
        },
      ].filter((t) => t.html);
      html = gmTabs(tabs);
    } else if (record) {
      html = gmSimple(record);
    }

    gmBody.innerHTML =
      html ||
      (played(m)
        ? `<p class="gm-empty">${gmIk("jegyzokonyv")}A jegyzőkönyv ehhez a meccshez még nem érkezett meg.</p>`
        : `<p class="gm-empty">${gmIk("uto")}A meccs után itt lesz a jegyzőkönyv: eredmény, gólok és felállás.</p>`);

    // Megosztás: mindig a bajnoksági oldalra mutat, a kezdőlapról nyitva is
    if (m.id != null) {
      gmShareData = {
        title:
          "Ice Unicorns – " + m.opponent + (played(m) ? " " + m.us + "–" + m.them : "") +
          " (" + (LEAGUES[leagueKey] ? LEAGUES[leagueKey].label : "") + ", " + fmtDate(m.date) + ")",
        url: new URL(leagueKey + ".html#meccs-" + m.id, location.href).href,
      };
      gmShareLabel.textContent = "Megosztás";
      gmShare.hidden = false;
      if (!(opts && opts.fromHash) && location.hash !== "#meccs-" + m.id) {
        if (history.pushState) history.pushState({ iuGame: true }, "", "#meccs-" + m.id);
        else setHash("meccs-" + m.id);
      }
    } else {
      gmShareData = null;
      gmShare.hidden = true;
    }

    gmOverlay.classList.add("open");
    gmOverlay.querySelector(".gm-card").scrollTop = 0;
    document.body.style.overflow = "hidden";
  }

  // ---- Ellenfél-lap ----
  // Bármelyik csapat nevére kattintva (tabella, fordulók, következő meccs,
  // jegyzőkönyv fejléce, kezdőlapi mini tabella) felugrik egy lap: az
  // egymás elleni mérleg (az archivált szezonokkal együtt), a meccseink
  // ellenük – a lejátszottak a jegyzőkönyvre nyílnak –, a csapat helyezése és
  // formája, valamint a legutóbbi meccseik. Saját címe van (#ellenfel-<név>),
  // a Vissza gomb pedig bezárja, ugyanúgy, mint a jegyzőkönyvet.
  const slugOf = (name) =>
    String(name)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  const pageLeagueKey = () => {
    const el = document.querySelector("[data-league]:not([data-league='mind'])");
    return el ? el.dataset.league : null;
  };
  // Melyik bajnokságban szerepel a csapat (előbb a megadott, aztán az oldalé)
  function leagueKeyOfTeam(name, prefer) {
    return [prefer, pageLeagueKey()]
      .concat(Object.keys(LEAGUES))
      .find((k) => k && LEAGUES[k] && (LEAGUES[k].teams || {})[name]);
  }
  // Kattintható csapatnév – a saját nevünk sima szöveg marad
  function teamBtn(name, leagueKey) {
    if (name === US) return escHtml(name);
    return (
      `<button type="button" class="team-link" data-opp="${escHtml(name)}"` +
      (leagueKey ? ` data-opp-league="${leagueKey}"` : "") +
      ` title="${escHtml(name)} – egymás elleni mérleg">${escHtml(name)}</button>`
    );
  }

  const opOverlay = document.createElement("div");
  opOverlay.className = "gm-overlay op-overlay";
  opOverlay.innerHTML = `
    <div class="gm-card" role="dialog" aria-modal="true" aria-label="Ellenfél">
      <button class="gm-close" type="button" aria-label="Bezárás">×</button>
      <div class="gm-head op-head"></div>
      <div class="gm-body"></div>
    </div>`;
  document.body.appendChild(opOverlay);
  const opHead = opOverlay.querySelector(".op-head");
  const opBody = opOverlay.querySelector(".gm-body");

  // fromPop: a Vissza gomb váltotta ki, vagy csak a felületet kell elrejteni
  function closeOpp(fromPop) {
    if (!opOverlay.classList.contains("open")) return;
    opOverlay.classList.remove("open");
    document.body.style.overflow = "";
    if (fromPop === true) return;
    if (history.state && history.state.iuOpp) history.back();
    else if (/^#ellenfel-/.test(location.hash)) setHash(currentTab);
  }
  opOverlay.querySelector(".gm-close").addEventListener("click", () => closeOpp());
  opOverlay.addEventListener("click", (e) => {
    if (e.target === opOverlay) closeOpp();
  });

  function openOppFromHash() {
    const hit = /^#ellenfel-([a-z0-9-]+)$/.exec(location.hash);
    if (!hit) return false;
    const keys = [pageLeagueKey()].concat(Object.keys(LEAGUES)).filter((k) => k && LEAGUES[k]);
    for (const key of keys) {
      const name = Object.keys(LEAGUES[key].teams || {}).find((n) => n !== US && slugOf(n) === hit[1]);
      if (name) {
        openOpp(key, name, { fromHash: true });
        return true;
      }
    }
    return false;
  }

  function openOpp(key, name, opts) {
    const league = LEAGUES[key];
    if (!league || name === US) return;
    closeGameModal(true); // egyszerre egy felugró ablak – az előzményekhez nem nyúl

    const info = (league.teams || {})[name] || {};
    const st = standingOf(league, name);
    const hasPlayed = st && (st.row.gp || 0) > 0;
    opHead.innerHTML = `
      <span class="gm-team-logo" data-init="${escHtml(String(name).charAt(0))}">${teamLogo(info.logo, "gm-logo")}</span>
      <h3 class="op-name">${escHtml(name)}</h3>
      <p class="op-meta"><span>${escHtml(
        [league.label, st && st.group, hasPlayed ? st.pos + ". hely" : ""].filter(Boolean).join(" · ")
      )}</span>${formDots(formOf(league, name))}</p>`;

    // A meccseink ellenük ebben a szezonban: elöl a közelgők, utána a lejátszottak
    const byDate = (a, b) => parseDate(a.date) - parseDate(b.date);
    const ours = (league.matches || []).filter((m) => m.opponent === name);
    const list = ours
      .filter((m) => !played(m))
      .sort(byDate)
      .concat(ours.filter(played).sort((a, b) => byDate(b, a)));

    // Az ellenfél legutóbbi öt meccse a bajnokságban (bárki ellen)
    const recent = (league.games || [])
      .filter((g) => gamePlayed(g) && (g.home === name || g.away === name))
      .sort((a, b) => byDate(b, a))
      .slice(0, 5);

    const r = st ? st.row : null;
    const facts = hasPlayed
      ? `<div class="gm-facts">
          <span><b>${r.gp}</b> meccs</span>
          <span><b>${(r.w || 0) + otWins(r)}</b> győzelem</span>
          <span><b>${(r.v || 0) + otLosses(r)}</b> vereség</span>
          <span>gólarány <b>${r.gf || 0}–${r.ga || 0}</b></span>
          <span><b>${r.pts ?? 0}</b> pont</span>
        </div>`
      : `<p class="op-note">Még nem játszottak meccset ebben a szezonban.</p>`;

    opBody.innerHTML = `
      <div class="gm-section">
        <h4>Egymás ellen</h4>
        <div data-op-h2h></div>
      </div>
      <div class="gm-section">
        <h4>Meccseink ellenük – ${escHtml(league.season || "")}</h4>
        ${list.length ? '<ul class="match-list" data-op-matches></ul>' : '<p class="op-note">Ebben a szezonban nincs kiírt meccsünk ellenük.</p>'}
      </div>
      <div class="gm-section">
        <h4>Így állnak a bajnokságban</h4>
        ${facts}
      </div>
      ${recent.length ? `<div class="gm-section"><h4>Legutóbbi meccseik</h4>${recent.map((g) => groupRow(g, league)).join("")}</div>` : ""}`;

    const ul = opBody.querySelector("[data-op-matches]");
    if (ul) list.forEach((m) => ul.appendChild(matchRow(m, key)));

    // Egymás elleni mérleg: az aktuális szezonból azonnal, az archivált
    // szezonokkal kiegészítve, amint betöltődtek
    const h2hHost = opBody.querySelector("[data-op-h2h]");
    const drawH2h = (games, withOld) => {
      const seen = {};
      games = games.filter((g) => (seen[g.key] ? false : (seen[g.key] = true)));
      if (!games.length) {
        h2hHost.innerHTML = '<p class="op-note">Még nem játszottunk ellenük bajnoki meccset.</p>';
        return;
      }
      const w = games.filter((g) => g.us > g.them).length;
      const gf = games.reduce((sum, g) => sum + g.us, 0);
      const ga = games.reduce((sum, g) => sum + g.them, 0);
      h2hHost.innerHTML = `
        <div class="op-tiles">
          <div class="ls-tile"><strong>${games.length}</strong><span>meccs</span></div>
          <div class="ls-tile"><strong>${w}–${games.length - w}</strong><span>győzelem–vereség</span></div>
          <div class="ls-tile"><strong>${gf}–${ga}</strong><span>gólarány</span></div>
        </div>${withOld ? '<p class="op-note">A korábbi szezonok meccseivel együtt.</p>' : ""}`;
    };
    const current = h2hGames(LEAGUES, name);
    drawH2h(current, false);
    loadArchives().then((old) => {
      // közben másik lapot nyithattak – csak a még látható lapot frissítjük
      if (!h2hHost.isConnected) return;
      const all = old.reduce((acc, l) => acc.concat(h2hGames(l, name)), current);
      if (all.length > current.length) drawH2h(all, true);
    });

    const slug = slugOf(name);
    if (!(opts && opts.fromHash) && location.hash !== "#ellenfel-" + slug) {
      if (history.pushState) history.pushState({ iuOpp: true }, "", "#ellenfel-" + slug);
      else setHash("ellenfel-" + slug);
    }
    opOverlay.classList.add("open");
    opOverlay.querySelector(".gm-card").scrollTop = 0;
    document.body.style.overflow = "hidden";
  }

  // Bármelyik [data-opp] elem (csapatnév-gomb, az eredményjelző ellenfél-oldala)
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-opp]");
    if (!el) return;
    const key = leagueKeyOfTeam(el.dataset.opp, el.dataset.oppLeague);
    if (!key) return;
    e.preventDefault();
    openOpp(key, el.dataset.opp);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const el = e.target.closest && e.target.closest('[data-opp][role="button"]');
    if (!el) return;
    e.preventDefault();
    el.click();
  });

  // Egy csoportmeccs sora (hazai – eredmény – vendég). A csapatnevek
  // kattinthatók: az ellenfél-lapot nyitják. A Fordulók fül és az ellenfél-lap
  // („Legutóbbi meccseik”) is ezt használja.
  function groupRow(g, league) {
    const teams = league.teams || {};
    const logoOf = (name) => teamLogo(teams[name] && teams[name].logo);
    const mine = g.home === US || g.away === US;
    const isDone = gamePlayed(g);
    const homeWon = isDone && g.hs > g.as;
    // Lejátszott meccsnél az eredmény, előtte a kezdés ideje áll
    // ugyanott – ha még az sincs kiírva, egy halvány „vs”.
    const middle = isDone
      ? `${g.hs}–${g.as}${g.ot ? '<span class="match-ot">h.u.</span>' : ""}`
      : g.time || "vs";
    return `
      <div class="gr-row${mine ? " is-us" : ""}${isDone ? "" : " upcoming"}">
        <span class="gr-team gr-home${homeWon ? " won" : ""}">
          <span class="gr-name">${teamBtn(g.home)}</span>${logoOf(g.home)}
        </span>
        <span class="gr-score">${middle}</span>
        <span class="gr-team gr-away${isDone && !homeWon ? " won" : ""}">
          ${logoOf(g.away)}<span class="gr-name">${teamBtn(g.away)}</span>
        </span>
      </div>`;
  }

  // Egy saját meccs sora (dátum, ellenfél, eredmény) – kattintásra a jegyzőkönyv
  // nyílik. A Menetrend fül és az ellenfél-lap is ezt használja.
  function matchRow(m, leagueKey) {
    const li = document.createElement("li");
    li.className = "match-row" + (played(m) ? "" : " upcoming");
    li.tabIndex = 0;
    li.setAttribute("role", "button");
    li.setAttribute("aria-label", "Jegyzőkönyv: Ice Unicorns – " + m.opponent);

    // Az eredmény-címke szóval áll: a „V” betű a vasárnapot is jelölhetné
    const right = played(m)
      ? `<span class="match-score">${m.us}–${m.them}${
          m.ot ? '<span class="match-ot">h.u.</span>' : ""
        }</span>
         <span class="result-pill ${outcome(m).key}">${RESULT_WORD[outcome(m).key]}</span>`
      : `<span class="match-time${m.time ? "" : " is-tbd"}">${m.time || "időpont később"}</span>`;

    // Van-e gólvideó ehhez a meccshez (statisztika.js KLIPPEK)
    const hasVideo = typeof KLIPPEK !== "undefined" && KLIPPEK.some((c) => c.date === m.date && c.league === leagueKey);
    const videoTag = hasVideo ? `<span class="match-video">${ikon("play")}Videó</span>` : "";
    if (hasVideo) li.setAttribute("aria-label", "Jegyzőkönyv és videó: Ice Unicorns – " + m.opponent);

    li.innerHTML = `
      <span class="match-date">
        <span class="md-wd">${fmtWeekday(m.date)}</span>
        <span class="md-d">${fmtDate(m.date)}</span>
      </span>
      <span class="match-teams">
        <span class="match-opp">${teamLogo(m.logo)}${escHtml(m.opponent)}</span>
        <span class="match-where">${m.stage ? escHtml(m.stage) + " · " : ""}${m.home ? "hazai" : "idegenben"}${!played(m) && m.venue ? " · " + escHtml(m.venue) : ""}${videoTag}</span>
      </span>
      <span class="match-right">${right}</span>`;
    li.addEventListener("click", () => openGameModal(leagueKey, m));
    li.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openGameModal(leagueKey, m);
      }
    });
    return li;
  }

  // ---- Menetrend és eredmények ----
  function renderMatches(host, league, leagueKey) {
    if (!league.matches.length) {
      host.appendChild(empty("Amint kijön a menetrend, itt látod majd a fordulókat.", "naptar"));
      return;
    }

    // Elöl a közelgő meccsek (a legközelebbivel kezdve), utána a lejátszottak
    // a legfrissebbtől visszafelé.
    const byDate = (a, b) => parseDate(a.date) - parseDate(b.date);
    const upcoming = league.matches.filter((m) => !played(m)).sort(byDate);
    const done = league.matches.filter(played).sort((a, b) => byDate(b, a));
    const row = (m) => matchRow(m, leagueKey);

    const section = (title, list) => {
      if (!list.length) return;
      const h = document.createElement("h3");
      h.className = "lg-sub";
      h.innerHTML = `${title}<span>${list.length}</span>`;
      const ul = document.createElement("ul");
      ul.className = "match-list";
      list.forEach((m) => ul.appendChild(row(m)));
      host.appendChild(h);
      host.appendChild(ul);
    };

    section("Következő meccseink", upcoming);
    section("Lejátszott meccsek", done);
  }

  // ---- Tabella ----
  // A bajnokság A/B csoportra oszlik, ezért csoportonként külön táblázat
  // jelenik meg, saját címmel.
  function renderStandingsGroup(host, group, league) {
    const rows = group.standings.slice().sort(standingsSort);
    // A formaoszlop csak akkor kerül ki, ha van már lejátszott meccs.
    const anyForm = !group.noForm && rows.some((r) => (r.gp || 0) > 0);

    if (group.name) {
      const title = document.createElement("h3");
      title.className = "standings-group-title";
      title.textContent = group.name;
      host.appendChild(title);
    }

    const wrap = document.createElement("div");
    wrap.className = "table-scroll";
    const table = document.createElement("table");
    table.className = "standings";
    table.innerHTML = `
      <thead>
        <tr>
          <th class="c-pos">#</th>
          <th class="c-team">Csapat</th>
          <th title="Lejátszott meccs">M</th>
          <th title="Győzelem rendes játékidőben">Gy</th>
          <th class="c-ot" title="Győzelem hosszabbításban vagy szétlövésben">H.Gy</th>
          <th class="c-ot" title="Vereség hosszabbításban vagy szétlövésben">H.V</th>
          <th title="Vereség rendes játékidőben">V</th>
          <th title="Lőtt és kapott gól">LG–KG</th>
          <th class="c-pts" title="Pont">P</th>
          ${anyForm ? '<th class="c-form" title="Az utolsó öt meccs">Forma</th>' : ""}
        </tr>
      </thead>
      <tbody></tbody>`;

    const tbody = table.querySelector("tbody");
    rows.forEach((r, i) => {
      const tr = document.createElement("tr");
      // A saját sorunkat vagy az us jelölő, vagy a csapatnév alapján emeljük ki
      if (r.us || r.team === US) tr.className = "us";
      tr.innerHTML = `
        <td class="c-pos">${i + 1}</td>
        <td class="c-team"><span class="team-cell">${teamLogo(r.logo)}${r.us ? escHtml(r.team) : teamBtn(r.team)}</span>${
          anyForm ? `<span class="team-form">${formDots(formOf(league, r.team))}</span>` : ""
        }</td>
        <td>${r.gp ?? "–"}</td>
        <td>${r.w ?? "–"}</td>
        <td class="c-ot">${otWins(r)}</td>
        <td class="c-ot">${otLosses(r)}</td>
        <td>${r.v ?? "–"}</td>
        <td>${(r.gf ?? "–") + "–" + (r.ga ?? "–")}</td>
        <td class="c-pts">${r.pts ?? "–"}</td>
        ${anyForm ? `<td class="c-form">${formDots(formOf(league, r.team))}</td>` : ""}`;
      tbody.appendChild(tr);
    });

    wrap.appendChild(table);
    host.appendChild(wrap);
  }

  // Csoportváltó gombsor (Tabella és Fordulók fül). A mi csoportunk áll
  // elöl, és alapból az van kiválasztva. A gombra
  // kattintva a draw(csoport) rajzolja újra a tartalmat.
  function groupSwitch(host, league, groupKeys, draw) {
    const names = {};
    (league.groups || []).forEach((g) => (names[g.group] = g.name || g.group + " csoport"));
    const keys = groupKeys
      .filter((g) => g === league.ourGroup)
      .concat(groupKeys.filter((g) => g !== league.ourGroup).sort());

    const body = document.createElement("div");
    if (keys.length > 1) {
      const sw = document.createElement("div");
      sw.className = "gr-switch";
      sw.setAttribute("role", "group");
      sw.setAttribute("aria-label", "Csoport");
      sw.innerHTML = keys
        .map(
          (g, i) =>
            `<button type="button" data-group="${g}" aria-pressed="${i === 0}">${names[g] || g + " csoport"}</button>`
        )
        .join("");
      sw.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-group]");
        if (!btn) return;
        sw.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        body.innerHTML = "";
        draw(body, btn.dataset.group);
      });
      host.appendChild(sw);
    }
    host.appendChild(body);
    draw(body, keys[0] || league.ourGroup);
  }

  function renderStandings(host, league) {
    const groups = (league.groups || []).filter((g) => g.standings && g.standings.length);
    if (!groups.length) {
      host.appendChild(empty("A tabella a szezon rajtja után jelenik meg.", "grafikon"));
      return;
    }

    groupSwitch(
      host,
      league,
      groups.map((g) => g.group),
      (body, key) => {
        const g = groups.find((x) => x.group === key) || groups[0];
        // A címet a váltó már mutatja, ezért itt nem ismételjük
        renderStandingsGroup(body, Object.assign({}, g, { name: "" }), league);
      }
    );

    const legend = document.createElement("p");
    legend.className = "lg-legend";
    legend.innerHTML =
      "<b>M</b> meccs · <b>Gy</b> győzelem · <b>H.Gy / H.V</b> győzelem / vereség hosszabbításban vagy szétlövésben · " +
      "<b>V</b> vereség · <b>LG–KG</b> lőtt–kapott gól · <b>P</b> pont" +
      (groups.some((g) => g.standings.some((r) => (r.gp || 0) > 0))
        ? " · <b>Forma</b> az utolsó öt meccs (zöld: győzelem, piros: vereség; telt: rendes játékidő, üres: hosszabbítás)"
        : "");
    host.appendChild(legend);
  }

  // ---- A csoport fordulói ----
  // A saját csoportunk meccsei – nemcsak a mieink, hanem a riválisoké is.
  // Elsősorban a már lejátszottak érdekesek (a legfrissebbel elöl), de amíg
  // azokból nincs elég, a soron következő fordulókkal töltjük fel a listát.
  // Így a szezon rajtja előtt is van mit mutatni.
  // Hány közelgő meccs látszik alapból – a többi lenyitható
  const GROUP_UPCOMING_LEN = 8;
  // Hány legutóbbi meccsnap eredménye látszik alapból
  const GROUP_RECENT_DAYS = 3;

  function renderGroupResults(host, league) {
    // Csak az alapszakasz csoportjai (A, B) – a helyosztók a Rájátszás fülön vannak
    const base = (league.groups || []).map((g) => g.group);
    const present = [...new Set((league.games || []).map((g) => g.group).filter((g) => g && base.includes(g)))];
    groupSwitch(host, league, present, (body, key) => drawGroupResults(body, league, key));
  }

  function drawGroupResults(host, league, group) {
    host.innerHTML = "";
    const ours = (league.games || []).filter((g) => (!group || g.group === group) && (!g.stage || g.stage === "Helyosztó"));
    const byDate = (a, b) => parseDate(a.date) - parseDate(b.date);
    const done = ours.filter(gamePlayed).sort((a, b) => byDate(b, a));
    const upcoming = ours.filter((g) => !gamePlayed(g)).sort(byDate);

    if (!done.length && !upcoming.length) {
      host.appendChild(empty("A csoport sorsolása hamarosan érkezik.", "naptar"));
      return;
    }

    const row = (g) => groupRow(g, league);

    // Meccsnaponként egy fejléc („Szo · okt. 3.”), alatta az aznapi meccsek
    const byDay = (list) => {
      const days = [];
      list.forEach((g) => {
        const last = days[days.length - 1];
        if (last && last.date === g.date) last.games.push(g);
        else days.push({ date: g.date, games: [g] });
      });
      return days
        .map(
          (d) => `
          <div class="gr-day">
            <div class="gr-day-h">${fmtWeekday(d.date)} · ${fmtDate(d.date)}</div>
            ${d.games.map(row).join("")}
          </div>`
        )
        .join("");
    };

    let html = "";
    if (done.length) {
      // Alapból csak az utolsó néhány meccsnap látszik, a régebbiek lenyithatók –
      // így a szezon végén sem lesz végtelen hosszú a lista
      const days = [...new Set(done.map((g) => g.date))];
      const recentDays = days.slice(0, GROUP_RECENT_DAYS);
      const recent = done.filter((g) => recentDays.includes(g.date));
      const older = done.filter((g) => !recentDays.includes(g.date));
      html += `<h3 class="lg-sub">Legutóbbi eredmények<span>${done.length}</span></h3>${byDay(recent)}`;
      if (older.length) {
        html += `<details class="lg-more"><summary>Korábbi eredmények (${older.length} meccs)</summary>${byDay(older)}</details>`;
      }
    }
    if (upcoming.length) {
      const first = upcoming.slice(0, GROUP_UPCOMING_LEN);
      const rest = upcoming.slice(GROUP_UPCOMING_LEN);
      html += `<h3 class="lg-sub">Következő meccsek<span>${upcoming.length}</span></h3>${byDay(first)}`;
      if (rest.length) {
        html += `<details class="lg-more"><summary>A teljes hátralévő sorsolás (még ${rest.length} meccs)</summary>${byDay(rest)}</details>`;
      }
    }
    host.innerHTML = html;
  }

  // ---- Rájátszás ----
  // Az alapszakasz után az MJSZ két dolgot rendez:
  //   • a bajnoki ágat (negyeddöntő → elődöntő → döntő + bronzmérkőzés):
  //     a negyed- és elődöntő oda-visszavágós párharc (a két meccs
  //     összesített gólkülönbsége dönt), a döntő és a bronz egy meccs;
  //   • helyosztókat (5–8., 9–12., …): négycsapatos körmérkőzéses csoportok.
  // Az API nem ad párharc-azonosítót, ezért a párokat a két csapat neve
  // alapján rakjuk össze. Az ágrajz NHL-stílusú: bal és jobb oldalról
  // halad a döntő felé, középen a döntő.
  const PO_ROUNDS = ["Nyolcaddöntő", "Negyeddöntő", "Elődöntő", "Döntő"];

  function poSeries(games, stage) {
    const map = new Map();
    games
      .filter((g) => g.stage === stage)
      .forEach((g) => {
        const key = [g.home, g.away].sort().join("|");
        if (!map.has(key)) map.set(key, []);
        map.get(key).push(g);
      });
    return [...map.values()]
      .map((list) => {
        list.sort((x, y) => parseDate(x.date) - parseDate(y.date) || (x.no || 0) - (y.no || 0));
        // A felső sor az első meccs hazai csapata
        const a = list[0].home;
        const b = list[0].away;
        const playedGames = list.filter(gamePlayed);
        const goals = (t) => playedGames.reduce((n, g) => n + (g.home === t ? g.hs : g.as), 0);
        return {
          a,
          b,
          games: list,
          sa: goals(a),
          sb: goals(b),
          played: playedGames.length,
          done: playedGames.length === list.length,
          no: Math.min(...list.map((g) => g.no || 1e9)),
        };
      })
      .sort((x, y) => x.no - y.no);
  }

  const poHas = (s, team) => s && (s.a === team || s.b === team);

  // Ki jutott tovább? Ha a csapat a következő körben is szerepel, az biztos.
  // Különben a lejátszott párharc összesítése dönt; döntetlennél az utolsó
  // meccs (hosszabbítás / szétlövés) győztese.
  function poWinner(s, nextRound) {
    if (nextRound) {
      if (nextRound.some((n) => poHas(n, s.a))) return s.a;
      if (nextRound.some((n) => poHas(n, s.b))) return s.b;
    }
    if (!s.done || !s.played) return null;
    if (s.sa !== s.sb) return s.sa > s.sb ? s.a : s.b;
    const last = s.games[s.games.length - 1];
    if (last.hs !== last.as) return last.hs > last.as ? last.home : last.away;
    return null;
  }

  function poCard(s, league, nextRound) {
    if (!s) {
      return `<div class="br-s br-tbd"><span>A párharc még nem dőlt el</span></div>`;
    }
    const teams = league.teams || {};
    const win = poWinner(s, nextRound);
    const line = (t, goals) => `
      <div class="br-t${win === t ? " win" : win ? " out" : ""}${t === US ? " us" : ""}">
        <span class="br-logo" data-init="${escHtml(String(t).charAt(0))}">${teamLogo(teams[t] && teams[t].logo) || teamChip(t)}</span>
        <span class="br-name">${escHtml(t)}</span>
        <b>${s.played ? goals : ""}</b>
      </div>`;
    // Meccsenként az eredmény a felső csapat szemszögéből, vagy a dátum
    const legs = s.games
      .map((g) =>
        gamePlayed(g)
          ? `${g.home === s.a ? g.hs : g.as}–${g.home === s.a ? g.as : g.hs}${g.ot ? " h.u." : ""}`
          : fmtDate(g.date)
      )
      .join(", ");
    return `
      <div class="br-s${poHas(s, US) ? " is-us" : ""}">
        ${line(s.a, s.sa)}${line(s.b, s.sb)}
        <div class="br-legs">${s.games.length > 1 ? "Meccsek: " : ""}${legs}</div>
      </div>`;
  }

  function renderBracket(league) {
    const games = league.games || [];
    const rounds = PO_ROUNDS.filter((r) => games.some((g) => g.stage === r));
    if (!rounds.length) return "";
    // Az első szereplő körtől a döntőig minden kör kell (a még ki nem
    // sorsoltak „még nem dőlt el” helyőrzővel)
    const first = PO_ROUNDS.indexOf(rounds[0]);
    const all = PO_ROUNDS.slice(first);
    const series = all.map((r) => poSeries(games, r));
    const want = all.map((r, i) => Math.max(1, Math.pow(2, all.length - 1 - i)));

    // Sorrend: a döntőtől visszafelé, hogy minden párharc a „gyermekei”
    // mellé kerüljön (azok a párharcok, ahonnan a résztvevői jöttek)
    const ordered = series.map((x) => x.slice());
    for (let i = all.length - 2; i >= 0; i--) {
      const parents = ordered[i + 1];
      if (!parents.length) continue;
      const out = [];
      parents.forEach((p) =>
        series[i].forEach((c) => {
          if (!out.includes(c) && (poHas(c, p.a) || poHas(c, p.b))) out.push(c);
        })
      );
      series[i].forEach((c) => out.includes(c) || out.push(c));
      ordered[i] = out;
    }

    const cards = (i, from, to) => {
      const list = [];
      for (let k = from; k < to; k++) list.push(poCard(ordered[i][k], league, series[i + 1]));
      return list.join("");
    };
    const col = (i, side) => {
      const half = want[i] / 2;
      const [from, to] = side === "left" ? [0, half] : [half, want[i]];
      return `
        <div class="br-col br-${side}" style="--r:${i}">
          <h4>${escHtml(all[i])}</h4>
          <div class="br-list">${cards(i, from, to)}</div>
        </div>`;
    };

    const last = all.length - 1;
    let html = "";
    for (let i = 0; i < last; i++) html += col(i, "left");
    const bronze = poSeries(games, "Bronzmérkőzés")[0];
    html += `
      <div class="br-col br-center" style="--r:${last}">
        <h4>${ikon("kupa")} Döntő</h4>
        <div class="br-list">
          ${poCard(ordered[last][0], league)}
          ${bronze ? `<div class="br-bronze"><h4>${ikon("erem", "bronz")} Bronzmérkőzés</h4>${poCard(bronze, league)}</div>` : ""}
        </div>
      </div>`;
    for (let i = last - 1; i >= 0; i--) html += col(i, "right");

    return `
      <div class="lg-po-block">
        <h3 class="lg-sub">Bajnoki ág · 1–${want[0] * 2}. hely</h3>
        <div class="br" style="--rounds:${last * 2 + 1}">${html}</div>
      </div>`;
  }

  // Helyosztó csoportok: tabella a meccseikből számolva (3 / 2 / 1 / 0 pont)
  function placementRows(games, league) {
    const teams = league.teams || {};
    const rows = {};
    const row = (t) =>
      rows[t] ||
      (rows[t] = { team: t, logo: teams[t] && teams[t].logo, us: t === US, gp: 0, w: 0, otw: 0, otl: 0, v: 0, gf: 0, ga: 0, pts: 0 });
    games.forEach((g) => {
      const h = row(g.home);
      const a = row(g.away);
      if (!gamePlayed(g)) return;
      const [win, lose] = g.hs > g.as ? [h, a] : [a, h];
      h.gp++, a.gp++;
      h.gf += g.hs, h.ga += g.as, a.gf += g.as, a.ga += g.hs;
      if (g.ot) win.otw++, win.pts += 2, lose.otl++, lose.pts += 1;
      else win.w++, win.pts += 3, lose.v++;
    });
    return Object.values(rows);
  }

  // A rájátszás állása a mi szemszögünkből – a csempék alatti csíkhoz.
  // null, ha még nincs rájátszás-meccsünk.
  function poStatus(league) {
    const games = league.games || [];
    const mine = games.filter((g) => g.stage && (g.home === US || g.away === US));
    if (!mine.length) return null;
    mine.sort((a, b) => parseDate(a.date) - parseDate(b.date));
    const last = mine[mine.length - 1];
    const stage = last.stage;
    const nextGame = mine.find((g) => !gamePlayed(g));
    const nextTxt = nextGame
      ? `Következő meccs: ${fmtWeekday(nextGame.date)} · ${fmtDate(nextGame.date)}${nextGame.time ? ", " + nextGame.time : ""}`
      : "";

    if (stage === "Helyosztó") {
      const list = games.filter((g) => g.stage === "Helyosztó" && g.group === last.group);
      const rows = placementRows(list, league).sort(standingsSort);
      const idx = rows.findIndex((r) => r.us);
      const done = list.every(gamePlayed);
      const base = parseInt(last.group, 10) || 1;
      return {
        title: `Helyosztó · ${last.group} hely`,
        main: done ? `Végeredmény: ${base + idx}. hely` : `Jelenleg a csoport ${idx + 1}. helyén`,
        sub: nextTxt,
      };
    }

    const series = poSeries(games, stage).find((x) => poHas(x, US));
    if (!series) return null;
    const opp = series.a === US ? series.b : series.a;
    const ours = series.a === US ? series.sa : series.sb;
    const theirs = series.a === US ? series.sb : series.sa;
    const nextIdx = PO_ROUNDS.indexOf(stage) + 1;
    const nextRound = PO_ROUNDS[nextIdx] ? poSeries(games, PO_ROUNDS[nextIdx]) : null;
    const win = poWinner(series, nextRound);
    const multi = series.games.length > 1;
    const score = series.played ? ` · ${multi ? "összesítve " : ""}${ours}–${theirs}` : "";

    let verdict = "";
    let verdictIk = "";
    if (win) {
      const won = win === US;
      if (stage === "Döntő") {
        verdict = won ? "Bajnokok vagyunk!" : "Ezüstérem";
        verdictIk = won ? ikon("kupa") : ikon("erem", "ezust");
      } else if (stage === "Bronzmérkőzés") {
        verdict = won ? "Bronzérem" : "4. hely";
        if (won) verdictIk = ikon("erem", "bronz");
      } else verdict = won ? "Továbbjutottunk" : "Itt búcsúztunk";
    }
    return {
      title: stage,
      main: `Ice Unicorns – ${opp}${score}`,
      sub: verdict || nextTxt,
      subIk: verdict ? verdictIk : "",
      won: win === US,
    };
  }

  function renderPlayoffs(host, league) {
    const games = league.games || [];
    const html = renderBracket(league);
    if (html) host.insertAdjacentHTML("beforeend", html);

    const placement = games.filter((g) => g.stage === "Helyosztó" && g.group);
    const keys = [...new Set(placement.map((g) => g.group))].sort((x, y) => parseInt(x, 10) - parseInt(y, 10));
    keys.forEach((k) => {
      const block = document.createElement("div");
      block.className = "lg-po-block";
      const list = placement.filter((g) => g.group === k);
      block.innerHTML = `<h3 class="lg-sub">Helyosztó · ${escHtml(k)} hely</h3>`;
      renderStandingsGroup(block, { name: "", standings: placementRows(list, league), noForm: true }, league);
      const det = document.createElement("details");
      det.className = "lg-more";
      det.innerHTML = `<summary>A helyosztó meccsei (${list.length})</summary>`;
      const inner = document.createElement("div");
      drawGroupResults(inner, league, k);
      det.appendChild(inner);
      block.appendChild(det);
      host.appendChild(block);
    });

    return !!html || keys.length > 0;
  }

  // ---- Bajnoki pontverseny ----
  // A saját csoportunk legjobb pontszerzői – a mi játékosaink kiemelve,
  // hogy egy pillantással látszódjon, hol állnak a mezőnyben.
  function renderLeagueScorers(host, league) {
    const rows = league.scorers || [];
    // A szezon rajtja előtt nincs kit rangsorolni. A szakaszt viszont nem
    // rejtjük el: ugyanúgy barátságos üzenet áll benne, mint a házi
    // pontvadászatnál, hogy látsszon, mi fog majd ide kerülni.
    if (!rows.length) {
      host.appendChild(
        empty("Az első forduló után itt jelenik meg a csoport pontversenye.", "grafikon")
      );
      return;
    }

    const teams = league.teams || {};
    const wrap = document.createElement("div");
    wrap.className = "table-scroll";
    const table = document.createElement("table");
    table.className = "standings scorers";
    table.innerHTML = `
      <thead>
        <tr>
          <th class="c-pos">#</th>
          <th class="c-team">Játékos</th>
          <th title="Lejátszott meccs">M</th>
          <th title="Gól">G</th>
          <th title="Gólpassz">A</th>
          <th class="c-pts" title="Pont">P</th>
        </tr>
      </thead>
      <tbody></tbody>`;

    const tbody = table.querySelector("tbody");
    rows.forEach((r, i) => {
      const tr = document.createElement("tr");
      if (r.us) tr.className = "us";
      const club = safeImg(teams[r.team] && teams[r.team].logo);
      tr.innerHTML = `
        <td class="c-pos">${i + 1}</td>
        <td class="c-team">
          <span class="sc-name">${escHtml(r.name)}</span>
          <span class="sc-club">${
            club
              ? `<img class="team-logo" src="${club}" alt="${escHtml(r.team)}" loading="lazy">`
              : teamChip(r.team)
          }${escHtml(r.team)}</span>
        </td>
        <td>${r.gp}</td>
        <td>${r.g}</td>
        <td>${r.a}</td>
        <td class="c-pts">${r.pts}</td>`;
      tbody.appendChild(tr);
    });

    // A halott emblémalinkeket kezdőbetűs koronggal pótoljuk
    tbody.querySelectorAll(".sc-club img").forEach(chipOnError);

    wrap.appendChild(table);
    host.appendChild(wrap);
  }

  // ---- Gyorsstatisztika-csempék (helyezés / mérleg / pont / gólkülönbség) ----
  // A tabellából számoljuk, külön adat nem kell hozzá. Ha még nincs tabella,
  // vagy nincs benne a mi sorunk, a csempesor eltűnik (nem hagyunk üres dobozt).
  function renderSummary(host, league) {
    // A helyezés csak a saját csoportunkon belül értelmes, ezért azt a
    // csoportot keressük meg, amelyikben a mi sorunk szerepel.
    const groups = league.groups || [];
    let rows = null;
    let idx = -1;
    for (const g of groups) {
      const sorted = (g.standings || []).slice().sort(standingsSort);
      const i = sorted.findIndex((r) => r.us || r.team === US);
      if (i >= 0) {
        rows = sorted;
        idx = i;
        break;
      }
    }
    if (!rows) {
      host.remove();
      return;
    }
    const r = rows[idx];
    const gd = (r.gf || 0) - (r.ga || 0);
    const tiles = [
      { v: idx + 1 + ".", l: "Helyezés" },
      {
        v: (r.w || 0) + otWins(r) + "–" + ((r.v || 0) + otLosses(r)),
        l: "Győzelem–vereség",
        // hosszabbításos / szétlövéses meccsnél kiírjuk, mennyi dőlt el úgy
        sub: otWins(r) + otLosses(r) ? "ebből h.u.: " + otWins(r) + "–" + otLosses(r) : "",
        title: "Győzelmek és vereségek összesen; h.u. = hosszabbításban vagy szétlövésben eldőlt meccsek",
      },
      { v: r.pts ?? 0, l: "Pont" },
      { v: (gd > 0 ? "+" : "") + gd, l: "Gólkülönbség" },
    ];
    // A nézőszám csak akkor kerül ki, ha az MJSZ fel is töltötte –
    // egy „0 néző” csempe rosszabb, mint a semmi.
    const att = league.attendance;
    if (att && att.totalAvg) {
      tiles.push({
        v: att.totalAvg,
        l: "Néző / meccs",
        title:
          `Hazai átlag: ${att.homeAvg} · idegenben: ${att.awayAvg} · ` +
          `összesen ${att.total} néző`,
      });
    }
    host.innerHTML = tiles
      .map(
        (t) =>
          `<div class="ls-tile${t.cls ? " " + t.cls : ""}"${
            t.title ? ` title="${t.title}"` : ""
          }>` + `<strong>${t.v}</strong><span>${t.l}</span>${t.sub ? `<small>${t.sub}</small>` : ""}</div>`
      )
      .join("");
  }

  // ---- Saját játékosaink statisztikái ----
  // Külön adat nem kell hozzá: a keret a team.js-ből, az összesítés a
  // statisztika.js-ből jön. Erre épül a Statisztika fül játékostáblázata és
  // a kezdőlapi csapatkártyák „Legjobb pontszerzők” listája.
  //
  // Egy keret mezőnyjátékosai pont szerint rendezve (aki már játszott). Null,
  // ha a keret vagy a statisztika nincs betöltve.
  function scorerRows(key) {
    if (typeof TEAMS === "undefined" || typeof Stats === "undefined") return null;
    const team = TEAMS[key];
    if (!team) return null;

    // Kapusok nélkül – nekik saját mutatóik vannak a kártyán
    const mezony = (team.zones || [])
      .reduce((all, z) => all.concat(z.players || []), [])
      .filter((p) => p.pos !== "Kapus");

    return mezony
      .map((p) => ({ p: p, st: Stats.skater(p.nick, key) }))
      .filter((r) => !r.st._empty)
      .sort((a, b) =>
        Number(b.st.P) - Number(a.st.P) ||
        Number(b.st.G) - Number(a.st.G) ||
        Number(a.st.M) - Number(b.st.M));
  }

  // Tizedes szám magyarosan (vesszővel)
  const fmtNum = (v, d) => v.toFixed(d == null ? 1 : d).replace(".", ",");

  // ---- Csapatstatisztika (Statisztika fül) ----
  // A szezon összesített csapatmutatói a lejátszott meccsek jegyzőkönyveiből
  // (GAME_STATS): ugyanazok a számok, amik egy-egy meccs „Összefoglaló”
  // fülén látszanak, csak az egész szezonra. A hazai/idegenbeli mérleg a
  // menetrendből jön, így akkor is megvan, ha egy jegyzőkönyv még hiányzik.
  function renderTeamStats(host, key, league) {
    const games = (typeof GAME_STATS !== "undefined" ? GAME_STATS : []).filter((g) => g.league === key);
    if (!games.length) {
      host.appendChild(empty("Az első meccs jegyzőkönyve után itt jelennek meg a csapat szezonstatisztikái."));
      return;
    }
    const n = games.length;
    const gf = sum(games.map((g) => g.us));
    const ga = sum(games.map((g) => g.them));

    // Kapura lövés – csak azokból a meccsekből, ahol vezették
    const shotGames = games.filter((g) => g.shots);
    const shotsUs = sum(shotGames.map((g) => sum(g.shots.us)));
    const shotsThem = sum(shotGames.map((g) => sum(g.shots.them)));

    // Védések: a mi kapusaink és az ellenfél kapusai
    const ourGk = games.reduce(
      (all, g) => all.concat(Object.values(g.goalies || {}).filter((l) => typeof l.sv === "number")),
      []
    );
    const ourSv = sum(ourGk.map((l) => l.sv));
    const ourGa = sum(ourGk.map((l) => l.ga));
    const oppGk = games.map((g) => g.oppGk).filter(Boolean);
    const oppSv = sum(oppGk.map((o) => o.sv));
    const oppGa = sum(oppGk.map((o) => o.ga));

    // Kiállítások percben (a meccsnaplóból)
    const evGames = games.filter((g) => (g.events || []).length);
    const pim = (us) =>
      sum(evGames.map((g) => sum(g.events.filter((e) => e.kind === "kiall" && e.us === us).map((e) => e.min || 0))));

    // [címke, mi, ők, kiírás(mi), kiírás(ők)]
    const rows = [["Gól / meccs", gf / n, ga / n, fmtNum(gf / n), fmtNum(ga / n)]];
    if (shotGames.length) {
      const m = shotGames.length;
      rows.push(["Kapura lövés / meccs", shotsUs / m, shotsThem / m, fmtNum(shotsUs / m), fmtNum(shotsThem / m)]);
      const x = pct(sum(shotGames.map((g) => g.us)), shotsUs);
      const y = pct(sum(shotGames.map((g) => g.them)), shotsThem);
      if (x !== null && y !== null) rows.push(["Lövéshatékonyság", x, y, fmtPct(x), fmtPct(y)]);
    }
    {
      const x = pct(ourSv, ourSv + ourGa);
      const y = pct(oppSv, oppSv + oppGa);
      if (x !== null && y !== null) rows.push(["Védési hatékonyság", x, y, fmtPct(x), fmtPct(y)]);
    }
    if (evGames.length) {
      const m = evGames.length;
      rows.push(["Kiállítás (perc) / meccs", pim(true) / m, pim(false) / m, fmtNum(pim(true) / m), fmtNum(pim(false) / m)]);
    }
    const bars = rows
      .map(([label, us, them, usTxt, themTxt]) => {
        const tot = us + them || 1;
        return `
        <div class="gm-cmp">
          <b class="gm-cmp-us">${usTxt}</b>
          <span class="gm-cmp-lbl">${label}</span>
          <b class="gm-cmp-them">${themTxt}</b>
          <div class="gm-cmp-bar"><i style="width:${(us / tot) * 100}%"></i></div>
        </div>`;
      })
      .join("");

    // Csempék: emberelőny, emberhátrány, hazai és idegenbeli mérleg
    const ppN = sum(games.map((g) => (g.pp ? g.pp.n : 0)));
    const ppG = sum(games.map((g) => (g.pp ? g.pp.g : 0)));
    const pkN = sum(games.map((g) => (g.pk ? g.pk.n : 0)));
    const pkGa = sum(games.map((g) => (g.pk ? g.pk.ga : 0)));
    const done = (league.matches || []).filter(played);
    const record = (home) => {
      const list = done.filter((m) => !!m.home === home);
      const w = list.filter((m) => m.us > m.them).length;
      return list.length ? w + "–" + (list.length - w) : "–";
    };
    const tiles = [
      {
        v: ppN ? fmtPct(pct(ppG, ppN)) : "–",
        l: "Emberelőny",
        sub: ppN ? ppG + " gól " + ppN + " emberelőnyből" : "még nem volt",
      },
      {
        v: pkN ? fmtPct(pct(pkN - pkGa, pkN)) : "–",
        l: "Emberhátrány kivédve",
        sub: pkN ? pkN - pkGa + " kivédve " + pkN + " emberhátrányból" : "még nem volt",
      },
      { v: record(true), l: "Hazai mérleg", sub: "győzelem–vereség" },
      { v: record(false), l: "Idegenbeli mérleg", sub: "győzelem–vereség" },
    ];

    // Gólok harmadonként (a hosszabbítás és a szétlövés külön oszlop, ha volt)
    const perOrder = [];
    const per = {};
    games.forEach((g) =>
      (g.periods || []).forEach((p) => {
        if (!per[p.p]) {
          per[p.p] = { us: 0, them: 0 };
          perOrder.push(p.p);
        }
        per[p.p].us += p.us || 0;
        per[p.p].them += p.them || 0;
      })
    );
    const perName = (p) => (p === "OT" ? "Hosszabbítás" : p === "SO" ? "Szétlövés" : p + ". harmad");
    const rank = (p) => (p === "OT" ? 90 : p === "SO" ? 91 : Number(p) || 50);
    perOrder.sort((x, y) => rank(x) - rank(y));
    const periods = perOrder.length
      ? `<div class="gm-split-h">Lőtt–kapott gól harmadonként</div><div class="gm-pershots">${perOrder
          .map((p) => `<span><small>${perName(p)}</small><b>${per[p].us}–${per[p].them}</b></span>`)
          .join("")}</div>`
      : "";

    host.innerHTML = `
      <div class="ts-tiles">${tiles
        .map((t) => `<div class="ls-tile"><strong>${t.v}</strong><span>${t.l}</span><small>${t.sub}</small></div>`)
        .join("")}</div>
      <div class="ts-cmp">
        <div class="ts-cmp-head"><span>Ice Unicorns</span><span>Ellenfelek</span></div>
        ${bars}
      </div>
      ${periods}
      <p class="lg-legend">${n} lejátszott meccs jegyzőkönyve alapján. A lövéshatékonyság a kapura lövésekből lett gólok aránya, a védési hatékonyság a kapusok védéseinek aránya a kapura lövésekhez képest.</p>`;
  }

  // ---- Játékosstatisztika (Statisztika fül) ----
  // A keret minden pályára lépett mezőnyjátékosa egy rendezhető táblázatban
  // (az oszlopfejre kattintva), alatta a kapusok a saját mutatóikkal. A névre
  // kattintva a játékos kártyája nyílik meg (team.js: window.IU_openPlayer).
  function renderPlayerStats(host, key) {
    const sorok = scorerRows(key);
    if (!sorok) return;
    if (!sorok.length) {
      host.appendChild(empty("Az első meccs után itt jelenik meg a játékosok statisztikája.", "kapu"));
      return;
    }
    const komoly = TEAMS[key] && TEAMS[key].komoly;
    const nev = (p) => (komoly && p.name ? p.name : p.nick);
    const nameBtn = (p) =>
      `<button type="button" class="pl-link" data-nick="${escHtml(p.nick)}">${escHtml(nev(p))}</button>`;

    const data = sorok.map((r) => {
      const M = Number(r.st.M) || 0;
      const P = Number(r.st.P) || 0;
      return {
        p: r.p,
        num: r.p.num == null ? 999 : Number(r.p.num),
        name: nev(r.p),
        pos: r.p.pos,
        M: M,
        G: Number(r.st.G) || 0,
        A: Number(r.st.A) || 0,
        P: P,
        PPG: M ? P / M : 0,
        BP: Number(r.st.BP) || 0,
        PM: Number(r.st.PM) || 0,
      };
    });

    // text: true → szöveges oszlop (növekvő az alap), különben csökkenő
    const cols = [
      { k: "num", l: "#", t: "Mezszám", text: true, cls: "c-pos c-opt" },
      { k: "name", l: "Játékos", t: "Név", text: true, cls: "c-team" },
      { k: "pos", l: "Poszt", t: "Poszt", text: true, cls: "c-opt" },
      { k: "M", l: "M", t: "Mérkőzés" },
      { k: "G", l: "G", t: "Gól" },
      { k: "A", l: "A", t: "Gólpassz" },
      { k: "P", l: "P", t: "Pont (gól + gólpassz)", cls: "c-pts" },
      { k: "PPG", l: "P/M", t: "Pont meccsenként", cls: "c-opt" },
      { k: "BP", l: "BP", t: "Büntetőperc" },
      { k: "PM", l: "+/−", t: "Plusz/mínusz" },
    ];
    let sortKey = "P";
    let dir = -1;

    const wrap = document.createElement("div");
    wrap.className = "table-scroll";
    const table = document.createElement("table");
    table.className = "standings scorers pstats";
    table.innerHTML =
      "<thead><tr>" +
      cols
        .map(
          (c) =>
            `<th class="${c.cls || ""}" data-k="${c.k}"><button type="button" class="th-sort" title="${c.t} – rendezés">${c.l}<i aria-hidden="true"></i></button></th>`
        )
        .join("") +
      "</tr></thead><tbody></tbody>";
    const tbody = table.querySelector("tbody");

    const cell = {
      num: (d) => (d.p.num != null ? d.p.num : "–"),
      name: (d) => nameBtn(d.p),
      pos: (d) => escHtml(d.pos),
      PPG: (d) => fmtNum(d.PPG, 2),
      PM: (d) => (d.PM > 0 ? "+" : "") + d.PM,
    };
    function draw() {
      const col = cols.find((c) => c.k === sortKey);
      const cmp = (x, y) =>
        col.text && col.k !== "num"
          ? String(x[sortKey]).localeCompare(String(y[sortKey]), "hu")
          : x[sortKey] - y[sortKey];
      const list = data
        .slice()
        .sort((x, y) => dir * cmp(x, y) || y.P - x.P || y.G - x.G || x.name.localeCompare(y.name, "hu"));
      tbody.innerHTML = list
        .map(
          (d) =>
            "<tr>" +
            cols
              .map((c) => `<td class="${c.cls || ""}${c.k === sortKey ? " is-sorted" : ""}">${cell[c.k] ? cell[c.k](d) : d[c.k]}</td>`)
              .join("") +
            "</tr>"
        )
        .join("");
      table.querySelectorAll("th").forEach((th) => {
        const on = th.dataset.k === sortKey;
        th.setAttribute("aria-sort", on ? (dir > 0 ? "ascending" : "descending") : "none");
      });
    }
    table.querySelector("thead").addEventListener("click", (e) => {
      const th = e.target.closest("th");
      if (!th) return;
      const col = cols.find((c) => c.k === th.dataset.k);
      if (sortKey === col.k) dir = -dir;
      else {
        sortKey = col.k;
        dir = col.text ? 1 : -1;
      }
      draw();
    });
    draw();
    wrap.appendChild(table);
    host.appendChild(wrap);

    // Kapusok – nekik saját mutatóik vannak
    const kapusok = ((TEAMS[key] || {}).zones || [])
      .reduce((all, z) => all.concat(z.players || []), [])
      .filter((p) => p.pos === "Kapus")
      .map((p) => ({ p: p, st: Stats.goalie(p.nick, key) }))
      .filter((r) => !r.st._empty);
    if (kapusok.length) {
      const h = document.createElement("h3");
      h.className = "lg-sub";
      h.innerHTML = `Kapusok<span>${kapusok.length}</span>`;
      const gw = document.createElement("div");
      gw.className = "table-scroll";
      gw.innerHTML = `<table class="standings scorers pstats">
        <thead><tr>
          <th class="c-team">Kapus</th>
          <th title="Mérkőzés">M</th>
          <th title="Kapott gól">KG</th>
          <th title="Védés">VÉD</th>
          <th class="c-pts" title="Védési hatékonyság">VÉD%</th>
          <th title="Kapott gól átlag (60 percre)">KGÁ</th>
          <th title="Kapott gól nélküli mérkőzés">SO</th>
        </tr></thead>
        <tbody>${kapusok
          .map(
            (r) => `<tr>
              <td class="c-team">${nameBtn(r.p)}</td>
              <td>${r.st.M}</td><td>${r.st.KG}</td><td>${r.st.V}</td>
              <td class="c-pts">${String(r.st.SZ).replace(".", ",")}</td>
              <td>${String(r.st.KGA).replace(".", ",")}</td><td>${r.st.SO}</td>
            </tr>`
          )
          .join("")}</tbody></table>`;
      host.appendChild(h);
      host.appendChild(gw);
    }

    const leg = document.createElement("p");
    leg.className = "lg-legend";
    leg.innerHTML =
      "<b>M</b> meccs · <b>G</b> gól · <b>A</b> gólpassz · <b>P</b> pont · <b>P/M</b> pont meccsenként · " +
      "<b>BP</b> büntetőperc · <b>+/−</b> plusz/mínusz · <b>KG</b> kapott gól · <b>VÉD%</b> védési hatékonyság · " +
      "<b>KGÁ</b> kapott gól átlag 60 percre · <b>SO</b> kapott gól nélküli meccs. " +
      "Az oszlopfejre kattintva rendezhető, a névre kattintva a játékos kártyája nyílik meg.";
    host.appendChild(leg);

    host.addEventListener("click", (e) => {
      const btn = e.target.closest(".pl-link");
      if (btn && typeof window.IU_openPlayer === "function") window.IU_openPlayer(btn.dataset.nick);
    });
  }

  // ---- Strukturált adat a keresőknek (schema.org SportsEvent) ----
  // A Google a JavaScripttel beszúrt JSON-LD-t is feldolgozza, így a
  // meccseink eseményként jelenhetnek meg a találatok között.

  // Budapesti időeltolódás egy adott napra ("+02:00" nyáron, "+01:00" télen)
  function budapestOffset(iso) {
    try {
      const part = new Intl.DateTimeFormat("en-US", {
        timeZone: "Europe/Budapest",
        timeZoneName: "shortOffset",
      })
        .formatToParts(new Date(iso + "T12:00:00Z"))
        .find((p) => p.type === "timeZoneName");
      const m = part && part.value.match(/GMT([+-])(\d+)/);
      if (m) return `${m[1]}${m[2].padStart(2, "0")}:00`;
    } catch (e) {}
    return "+01:00";
  }

  function addStructuredData(league, key) {
    const team = (name) => ({ "@type": "SportsTeam", name: name });
    const events = (league.matches || []).map((m) => {
      const ev = {
        "@type": "SportsEvent",
        name: m.home ? `${US} – ${m.opponent}` : `${m.opponent} – ${US}`,
        sport: "Ice hockey",
        // Pontos kezdés nélkül csak a nap ismert
        startDate: m.time ? `${m.date}T${m.time}:00${budapestOffset(m.date)}` : m.date,
        eventStatus: "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        homeTeam: team(m.home ? US : m.opponent),
        awayTeam: team(m.home ? m.opponent : US),
        url: `https://iceunicorns.hu/${key}.html`,
        description: `${league.label} bajnoki mérkőzés, ${league.season} szezon`,
      };
      if (m.venue) {
        ev.location = {
          "@type": "Place",
          name: m.venue,
          address: { "@type": "PostalAddress", addressCountry: "HU" },
        };
      }
      return ev;
    });
    if (!events.length) return;
    const s = document.createElement("script");
    s.type = "application/ld+json";
    s.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": events });
    document.head.appendChild(s);
  }

  // ---- Szezonválasztó ----
  // Ha a szezonok/lista.json-ben van archivált szezon, a bajnoksági oldal
  // tetején megjelenik egy választó. Archív szezon nézésekor (?szezon=…, lásd
  // szezon.js) a csak az aktuális szezonra érvényes elemek (pl. naptár-
  // feliratkozás) eltűnnek, és egy sáv jelzi, hogy régi adatot látsz.
  const ARCHIVE = (typeof window !== "undefined" && window.ARCHIVE_SEASON) || null;

  function setupSeasonBar(bar, key) {
    if (ARCHIVE) document.querySelectorAll("[data-current-only]").forEach((el) => el.remove());
    fetch("szezonok/lista.json", { cache: "no-cache" })
      .then((r) => (r.ok ? r.json() : []))
      .catch(() => [])
      .then((list) => {
        const current = !ARCHIVE && LEAGUES[key] ? LEAGUES[key].season : null;
        const seasons = (Array.isArray(list) ? list : []).filter(
          (x) => /^\d{4}-\d{4}$/.test(x) && x !== current
        );
        if (!seasons.length && !ARCHIVE) return;
        if (ARCHIVE && !seasons.includes(ARCHIVE)) seasons.unshift(ARCHIVE);

        const opts = [`<option value="">Aktuális szezon${current ? " (" + current + ")" : ""}</option>`]
          .concat(seasons.map((x) => `<option value="${x}"${x === ARCHIVE ? " selected" : ""}>${x}</option>`))
          .join("");
        const note = ARCHIVE
          ? LEAGUES[key]
            ? `<p class="season-note">Archív szezon: a ${ARCHIVE} szezon végeredményeit látod.</p>`
            : `<p class="season-note">Ehhez a szezonhoz nincs archív adat ebben a bajnokságban.</p>`
          : "";
        bar.innerHTML =
          `<label class="season-pick"><span>Szezon</span><select aria-label="Szezon kiválasztása">${opts}</select></label>` +
          note;
        bar.hidden = false;
        bar.querySelector("select").addEventListener("change", (e) => {
          const v = e.target.value;
          location.href = location.pathname + (v ? "?szezon=" + encodeURIComponent(v) : "") + location.hash;
        });
      });
  }

  const seasonBar = document.querySelector("[data-season-bar]");
  const barPanel = document.querySelector("[data-league]:not([data-league='mind'])");
  if (seasonBar && barPanel) setupSeasonBar(seasonBar, barPanel.dataset.league);

  panels.forEach((panel) => {
    const key = panel.dataset.league;
    const league = key === MIND ? { label: "Ice Unicorns" } : LEAGUES[key];
    if (!league) return;

    const seasonEl = panel.querySelector("[data-season]");
    if (seasonEl && league.season) seasonEl.textContent = league.season + " szezon";

    // Archív szezonban nincs „következő meccs” – a kártya el is tűnik
    const next = panel.querySelector("[data-next-match]");
    if (next && ARCHIVE) next.remove();
    else if (next) renderNext(next, key, league.label);

    // A többi blokknak konkrét bajnokság kell – a kezdőlapon nincsenek is meg
    if (key === MIND) return;

    if (!ARCHIVE) addStructuredData(league, key);

    const summary = panel.querySelector("[data-summary]");
    if (summary) renderSummary(summary, league);

    const matches = panel.querySelector("[data-matches]");
    if (matches) renderMatches(matches, league, key);

    const standings = panel.querySelector("[data-standings]");
    if (standings) renderStandings(standings, league);

    const teamStats = panel.querySelector("[data-team-stats]");
    if (teamStats) renderTeamStats(teamStats, key, league);

    const playerStats = panel.querySelector("[data-player-stats]");
    if (playerStats) renderPlayerStats(playerStats, key);

    const groupResults = panel.querySelector("[data-group-results]");
    if (groupResults) renderGroupResults(groupResults, league);

    // Rájátszás idején a Rájátszás fül kerül előre, és az nyílik meg alapból
    const playoffs = panel.querySelector("[data-playoffs]");
    if (playoffs && renderPlayoffs(playoffs, league)) {
      const tab = panel.querySelector('[data-lg-tab="rajatszas"]');
      if (tab) {
        tab.hidden = false;
        tab.parentElement.prepend(tab);
        tab.parentElement.dataset.default = "rajatszas";
      }
      const strip = panel.querySelector("[data-po-status]");
      const st = poStatus(league);
      if (strip && st) {
        strip.innerHTML = `
          <div class="po-text">
            <span class="po-kicker">Rájátszás · ${escHtml(st.title)}</span>
            <strong>${escHtml(st.main)}</strong>
            ${st.sub ? `<span class="po-sub">${escHtml(st.sub)}${st.subIk ? " " + st.subIk : ""}</span>` : ""}
          </div>
          <button type="button" class="btn btn-primary po-go">Ágrajz megnézése</button>`;
        strip.classList.toggle("is-won", !!st.won);
        strip.hidden = false;
        strip.querySelector(".po-go").addEventListener("click", () => {
          const t = panel.querySelector('[data-lg-tab="rajatszas"]');
          if (!t) return;
          t.click();
          t.parentElement.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
    }

    const leagueScorers = panel.querySelector("[data-league-scorers]");
    if (leagueScorers) renderLeagueScorers(leagueScorers, league);
  });

  const teamCards = document.querySelector("[data-team-cards]");
  if (teamCards) renderTeamCards(teamCards);

  // ---- Fülsor (Menetrend / Tabella / Statisztika / Fordulók / Keret) ----
  // A választott fül a címsorba kerül (pl. ob4c.html#tabella), így megosztható,
  // és a kezdőlap kártyái is egyenesen a megfelelő fülre visznek. Ha a link
  // nem mond fület, a legutóbb nézett nyílik meg (ezt csak ez a böngésző
  // jegyzi meg).
  const TAB_ALIAS = { csapat: "keret", bajnoksag: "menetrend", pontverseny: "statisztika" }; // régi linkek
  const HEADER_H = 76; // a rögzített fejléc magassága (styles.css: .nav-wrap)
  document.querySelectorAll(".lg-tabs").forEach((bar) => {
    const tabs = Array.from(bar.querySelectorAll("[data-lg-tab]"));
    const root = bar.parentElement;
    const store = "lg-tab:" + location.pathname + (bar.dataset.default ? ":" + bar.dataset.default : "");
    const byName = (name) => {
      name = TAB_ALIAS[name] || name;
      return tabs.find((t) => t.dataset.lgTab === name && !t.hidden);
    };
    const toBar = () => {
      window.scrollTo({ top: window.scrollY + root.getBoundingClientRect().top - HEADER_H - 16 });
    };
    // opts.hash: a címsorba is kiírjuk · opts.scroll: ha a fülsor már a fejléc
    // alá ragadt, az új fül elejére ugrunk · opts.focus: billentyűzetes váltás
    const select = (btn, opts) => {
      opts = opts || {};
      tabs.forEach((t) => {
        const on = t === btn;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        const panel = root.querySelector('[data-lg-panel="' + t.dataset.lgTab + '"]');
        if (panel) panel.hidden = !on;
      });
      currentTab = btn.dataset.lgTab;
      if (opts.focus) btn.focus();
      if (opts.hash) setHash(currentTab);
      // telefonon a fülsor vízszintesen görgethető: a kiválasztott legyen szem előtt
      bar.scrollLeft = btn.offsetLeft - (bar.clientWidth - btn.offsetWidth) / 2;
      if (opts.scroll && root.getBoundingClientRect().top < HEADER_H) toBar();
      try {
        localStorage.setItem(store, btn.dataset.lgTab);
      } catch (e) {}
    };
    tabs.forEach((t) => t.addEventListener("click", () => select(t, { hash: true, scroll: true })));
    // A rejtett fül (pl. Rájátszás az alapszakaszban) kimarad a léptetésből
    bar.addEventListener("keydown", (e) => {
      const shown = tabs.filter((t) => !t.hidden);
      const i = shown.indexOf(e.target);
      if (i < 0 || (e.key !== "ArrowRight" && e.key !== "ArrowLeft")) return;
      e.preventDefault();
      select(shown[(i + (e.key === "ArrowRight" ? 1 : -1) + shown.length) % shown.length], { hash: true, focus: true });
    });
    let saved = null;
    try {
      saved = localStorage.getItem(store);
    } catch (e) {}
    const linked = byName(location.hash.slice(1));
    const start =
      linked ||
      (saved && byName(saved)) ||
      tabs.find((t) => t.dataset.lgTab === bar.dataset.default && !t.hidden);
    if (start) select(start);
    else currentTab = (tabs.find((t) => t.getAttribute("aria-selected") === "true") || {}).dataset?.lgTab || "";
    // Fülre mutató linkről érkezve egyből a fülsorhoz görgetünk
    if (linked) requestAnimationFrame(toBar);
    window.addEventListener("hashchange", () => {
      const t = byName(location.hash.slice(1));
      if (t && t.dataset.lgTab !== currentTab) {
        select(t);
        toBar();
      }
    });
  });

  // Meccsre mutató link (#meccs-…) betöltéskor; a későbbi címváltozásokat
  // (Vissza / Előre, kézi átírás) a fenti popstate-kezelő követi.
  // Ugyanígy az ellenfél-lapra mutató link (#ellenfel-…).
  if (!openGameFromHash()) openOppFromHash();

  // A következő-meccs kártyák kirajzolása után indul a visszaszámláló.
  startCountdowns();
})();
