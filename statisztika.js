// ===== Ice Unicorns – mérkőzés-statisztikák =====
//
// A meccsek jegyzőkönyvei AUTOMATIKUSAN jönnek: a scripts/bajnoksag-frissites.mjs
// minden lejátszott saját meccsünk jegyzőkönyvét lekéri az MJSZ API-jából, és
// a bajnoksag-adatok.js-be írja (window.GAME_STATS). Kézzel nem kell felvinni.
// Ebből számoljuk a játékosok szezonösszesítését (a kártyán ez látszik) és a
// meccsenkénti bontást.
//
// A játékosokat a team.js keretével párosítjuk: a polgári név (`name`), vagy
// ha az nincs, az egyértelmű mezszám (`num`) alapján. Aki így sem található,
// az a polgári nevével szerepel – a frissítés naplója figyelmeztet rá.
//
// EGY MECCS (generált):
//   id       – az MJSZ meccsazonosítója
//   date     – "2026-09-20" (ISO)
//   league   – "ob4d" | "ob4c"  (melyik csapat meccse)
//   opponent – ellenfél neve
//   home     – true = hazai
//   us/them  – végeredmény
//   skaters  – mezőnyjátékosok sorai, a JÁTÉKOS BECENEVÉVEL kulcsolva
//       g    – gól
//       a    – gólpassz (assziszt)
//       pim  – büntetőperc
//       pm   – plusz/mínusz (+2, -1, 0 …)
//       sog  – kapura lövés (csak ha vezették)
//   goalies  – kapusok sorai, szintén becenévvel kulcsolva
//       ga   – kapott gól
//       sv   – védés (csak ha a kapura lövéseket is vezették)
//       min  – a jégen töltött perc (a kapott gól átlaghoz kell)
//       w    – true, ha ő volt a győztes kapus
//
// GÓL- ÉS VÉDÉSVIDEÓK – ezeket továbbra is kézzel kell felvenni, az alábbi
// KLIPPEK tömbbe. A meccset a dátum és a bajnokság azonosítja:
//   { date: "2026-10-03", league: "ob4d", player: "Pitypang",
//     type: "gol" | "vedes", time: "12:34", url: "https://…", note: "" }
// A `player` a becenév – a meccs felugró ablakában és a játékos kártyáján
// a meccsenkénti bontásban automatikusan megjelenik a linkje.
//
// Ha egy becenév elgépelt, a böngésző konzoljába figyelmeztetés kerül,
// hogy ne vesszen el csendben a statisztika.
//
// GÓLVIDEÓK – minden gól egy saját, rövid YouTube-videó (pár másodperccel
// a gól előtt indul, a gól után nem sokkal véget ér). A teljes meccs nem
// kerül YouTube-ra.
//
// MECCS_VIDEOK: meccsenként az mjsz.tv meccsazonosító (a meccsoldal URL-jének
// vége). Amíg egy gólhoz nincs YouTube-klip, a gomb az mjsz.tv felvételre
// visz, a gól elé tekerve.
//
// A gólok `t` értéke az mjsz.tv felvétel másodperce: a meccsoldal „Idővonal”
// paneljén egy gólra kattintva a lejátszó a gól elé ugrik (kb. 10–25 mp-cel),
// ezt a pontot olvassuk ki. A klip kivágásához is ez a kiindulópont.
const MECCS_VIDEOK = {
  "2026-10-03|ob4d": { mjsz: "6aaf5dde0eb23147016fa052", mappa: "2026-10-03_Tatabanyai-Polipok_3-7" },
  "2026-10-10|ob4c": { mjsz: "6ab7e18c8775e6f416079e39", mappa: "2026-10-10_Sera-Team_4-2" },
  "2026-11-07|ob4d": { mjsz: "6add9070982fc701cdf84e6b", mappa: "2026-11-07_DJK-SE_3-4" },
  "2026-11-15|ob4c": { mjsz: "6ae6caf107cba18d267a728d", mappa: "2026-11-15_FTC-Telekom_8-7" },
  "2026-11-22|ob4c": { mjsz: "6acb0d5fafd804d213bee9c1", mappa: "2026-11-22_Kohasz_4-0" },
  "2026-11-22|ob4d": { mjsz: "6af08401a3f0bcbeb3c306e5", mappa: "2026-11-22_ESMTK-Jegparducok-B_3-6" },
  "2026-11-29|ob4c": { mjsz: "6af931df35f2a635ae505633", mappa: "2026-11-29_Ujpesti-Ragadozok_13-2" },
  "2026-12-19|ob4d": { mjsz: "6b14ef6f773df64e08b4c2a5", mappa: "2026-12-19_Korongozoo-VALOR_6-3" },
};

// GÓLVIDEÓK (mp4) – a kivágott gólklipek, meccsenként egy mappában.
// Fájlnév: <mappa>/<sorszám>-<játékos ékezet nélkül>-<pp-mm>.mp4,
// pl. 2026-11-29_Ujpesti-Ragadozok_13-2/01-Visnyei-Balazs-00-39.mp4.
//
// Honnan jönnek:
//   • localhoston a videok/ mappából (symlink a ~/Movies/IceUnicorns-golok
//     mappára, a git nem követi);
//   • az élő oldalon a VIDEO_KULSO címről (pl. Cloudflare R2 nyilvános bucket,
//     feltöltés: node scripts/videok-feltoltese.mjs). Amíg üres, az élő oldalon
//     nincs mp4 – ott a YouTube-klip, ha az sincs, az mjsz.tv felvétel a tartalék.
//   • localhoston a ?kulsovideo paraméterrel a külső cím is kipróbálható.
const VIDEO_KULSO = "https://pub-192a9a65b19b428cb68c2913f1a79b4c.r2.dev"; // pl. "https://videok.iceunicorns.hu" – perjel nélkül a végén

const HELYI_VIDEO =
  typeof location !== "undefined" && /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
const VIDEO_ALAP =
  HELYI_VIDEO && !(VIDEO_KULSO && /[?&]kulsovideo\b/.test(location.search)) ? "videok" : VIDEO_KULSO;

function fajlnev(s) {
  return String(s || "ismeretlen")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^A-Za-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// A YouTube-link bármilyen formája jó (youtu.be/…, watch?v=…, shorts/…),
// vagy csak maga a 11 karakteres azonosító.
function ytId(s) {
  if (!s) return "";
  const m = String(s).match(/(?:youtu\.be\/|[?&]v=|shorts\/|embed\/)([\w-]{11})/);
  return m ? m[1] : /^[\w-]{11}$/.test(s) ? s : "";
}

function meccsKlippek(date, league, sorok) {
  const v = MECCS_VIDEOK[date + "|" + league] || {};
  return sorok.map(([player, time, t, yt, type], i) => {
    const c = { date, league, player, type: type || "gol", time, t, note: "" };
    const id = ytId(yt);
    if (id) {
      c.yt = id;
      c.url = `https://www.youtube.com/watch?v=${id}`;
    } else if (v.mjsz) {
      c.url = `https://www.mjsz.tv/hu/game/${v.mjsz}?t=${t}`;
    }
    if (VIDEO_ALAP && v.mappa) {
      const nn = String(i + 1).padStart(2, "0");
      const fajl = `${nn}-${fajlnev(player)}-${String(time).replace(":", "-")}.mp4`;
      c.mp4 = `${VIDEO_ALAP}/${encodeURIComponent(v.mappa)}/${encodeURIComponent(fajl)}`;
    }
    return c;
  });
}

// Sorok: [becenév, játékidő a jegyzőkönyv szerint, mjsz.tv másodperc, YouTube-klip, típus = "gol"]
// A YouTube-klip helyére a feltöltött gólvideó linkje kerül, pl.
//   ["Varga Attila", "07:40", 1208, "https://youtu.be/AbCdEfGhIjK"],
const KLIPPEK = [
  // Ice Unicorns – Tatabányai Polipok 3–7
  ...meccsKlippek("2026-10-03", "ob4d", [
    ["Incze Péter", "07:18", 1260],
    ["Incze Péter", "29:34", 4079],
    ["Tóth Dávid", "40:15", 5829],
  ]),
  // Séra Team – Ice Unicorns 2–4
  ...meccsKlippek("2026-10-10", "ob4c", [
    ["Schmidt Zsolt", "02:27", 723],
    ["", "09:21", 1203], // a jegyzőkönyvben nincs gólszerző
    ["KristályPatkó", "50:42", 6676],
    ["Pintér Mátyás", "57:09", 7474],
  ]),
  // DJK SE – Ice Unicorns 4–3 (bü.)
  ...meccsKlippek("2026-11-07", "ob4d", [
    ["Incze Péter", "09:16", 1192],
    ["Kinda Csaba", "38:59", 4620],
    ["Villámpatkó", "58:19", 6534],
  ]),
  // FTC-Telekom – Ice Unicorns 7–8
  ...meccsKlippek("2026-11-15", "ob4c", [
    ["Visnyei Balázs", "29:07", 4085],
    ["Fischer Zsolt", "32:42", 4536],
    ["Maszat", "39:38", 5236],
    ["László Zoltán", "40:29", 6308],
    ["Visnyei Balázs", "41:20", 6406],
    ["Tobik János", "43:00", 6557],
    ["Varga Attila", "53:37", 7557],
    ["Schmidt Zsolt", "59:26", 8176],
  ]),
  // Ice Unicorns – Kohász 4–0
  ...meccsKlippek("2026-11-22", "ob4c", [
    ["Visnyei Balázs", "10:16", 1535],
    ["Fischer Zsolt", "15:09", 2086],
    ["Visnyei Balázs", "40:55", 6237],
    ["Kovács Péter", "45:05", 6789],
  ]),
  // ESMTK Jégpárducok B – Ice Unicorns 6–3
  ...meccsKlippek("2026-11-22", "ob4d", [
    ["Incze Péter", "10:01", 1417],
    ["Hópehely", "28:05", 3879],
    ["Incze Péter", "54:50", 7172],
  ]),
  // Ice Unicorns – Újpesti Ragadozók 13–2
  ...meccsKlippek("2026-11-29", "ob4c", [
    ["Visnyei Balázs", "00:39", 725],
    ["Varga Attila", "07:40", 1208],
    ["Schmidt Zsolt", "15:56", 1889],
    ["Visnyei Balázs", "20:48", 3271],
    ["Schmidt Zsolt", "24:36", 3680],
    ["Tobik János", "25:23", 3771],
    ["Schmidt Zsolt", "34:11", 4633],
    ["Visnyei Balázs", "37:27", 5012],
    ["Patay Péter", "39:26", 5194],
    ["Hadnagy Csongor", "41:24", 6464],
    ["Schmidt Zsolt", "48:34", 7057],
    ["Kovács Péter", "53:42", 7737],
    ["Tobik János", "56:45", 8006],
  ]),
  // Ice Unicorns – Korongozoo VALOR 6–3
  ...meccsKlippek("2026-12-19", "ob4d", [
    ["Pöttömke", "20:36", 2915],
    ["Pöttömke", "30:06", 3780],
    ["Vajda Krisztián", "36:14", 4341],
    ["Kis Balázs", "46:24", 6380],
    ["Incze Péter", "47:33", 6500],
    ["Incze Péter", "57:35", 7552],
  ]),
];

// ---- Videólejátszó ----
// A YouTube-os klipek gombjai (data-yt) nem új lapon nyílnak, hanem egy
// oldalon belüli lejátszóban.
// A jegyzőkönyv- és a játékoskártya-ablak fölött jelenik meg.
const Klip = (function () {
  if (typeof document === "undefined") return { gomb: () => "" };
  const escA = (s) => String(s == null ? "" : s).replace(/[&"<>]/g, (ch) => ({ "&": "&amp;", '"': "&quot;", "<": "&lt;", ">": "&gt;" })[ch]);

  // Saját ikonok (emoji helyett): lejátszás és védés
  const ik = (n) => (typeof ikon === "function" ? ikon(n) : "");
  const IKON_PLAY = ik("play");
  const IKON_VEDES = ik("kesztyu");

  // A gomb <a> elemére kerülő adat – a `href` marad tartaléknak (új lap, ctrl+klikk)
  // A saját mp4 (helyi mappa vagy VIDEO_KULSO) elsőbbséget kap a YouTube-bal szemben
  const attrs = (c) =>
    c && c.mp4 ? ` data-mp4="${escA(c.mp4)}"` : c && c.yt ? ` data-yt="${escA(c.yt)}"` : "";

  // Egy gól-/védésvideó gombja: kicsi, visszafogott „▶ 12:34” címke.
  // `nick` megadásakor (játékoskártya) a gólpasszt adónál „A” jelzést kap.
  // `felirat`: a címke szövege, ha az idő már ott áll a sorban (meccsnapló).
  function gomb(c, cls, nick, felirat) {
    const isSave = c.type === "vedes";
    const isAssist = !!nick && nick !== c.player && (c.assists || []).includes(nick);
    const kind = isSave ? "Védés" : isAssist ? "Gólpassz" : "Gól";
    const title =
      kind + (c.time ? " – " + c.time : "") + (isAssist && c.player ? " (gól: " + c.player + ")" : "") +
      (c.note ? " (" + c.note + ")" : "") + " – videó";
    return `<a class="${cls}${isAssist ? " is-assist" : ""}" href="${escA(c.url)}" target="_blank" rel="noopener" title="${escA(
      title
    )}" aria-label="${escA(title)}"${attrs(c)}>${isSave ? IKON_VEDES : IKON_PLAY}<span>${
      felirat ? escA(felirat) : c.time ? escA(c.time) : kind
    }</span>${isAssist ? '<em aria-hidden="true">A</em>' : ""}</a>`;
  }

  let overlay, frame, titleEl, ytLink, prevOverflow;
  function build() {
    overlay = document.createElement("div");
    overlay.className = "klip-overlay";
    overlay.innerHTML = `
      <div class="klip-box" role="dialog" aria-modal="true" aria-label="Videó">
        <button class="klip-close" type="button" aria-label="Bezárás">×</button>
        <div class="klip-frame"></div>
        <div class="klip-foot">
          <span class="klip-title"></span>
          <a class="klip-yt" target="_blank" rel="noopener">Megnyitás a YouTube-on ↗</a>
        </div>
      </div>`;
    document.body.appendChild(overlay);
    frame = overlay.querySelector(".klip-frame");
    titleEl = overlay.querySelector(".klip-title");
    ytLink = overlay.querySelector(".klip-yt");
    overlay.querySelector(".klip-close").addEventListener("click", close);
    overlay.addEventListener("click", (e) => { if (e.target === overlay) close(); });
  }

  function open(a) {
    if (!overlay) build();
    if (a.dataset.mp4) {
      frame.innerHTML = `<video src="${escA(a.dataset.mp4)}" controls autoplay playsinline preload="auto"></video>`;
      ytLink.textContent = "Teljes meccs az mjsz.tv-n ↗";
    } else {
      const id = encodeURIComponent(a.dataset.yt);
      const q = "autoplay=1&rel=0&playsinline=1&modestbranding=1";
      frame.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?${q}" title="${escA(a.title || "Videó")}"
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
      ytLink.textContent = "Megnyitás a YouTube-on ↗";
    }
    titleEl.textContent = a.title || "";
    ytLink.href = a.href;
    prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    overlay.classList.add("open");
    overlay.querySelector(".klip-close").focus();
  }

  function close() {
    if (!overlay || !overlay.classList.contains("open")) return;
    overlay.classList.remove("open");
    frame.innerHTML = ""; // a lejátszás is álljon le
    document.body.style.overflow = prevOverflow || "";
  }

  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest("a[data-yt], a[data-mp4]");
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    open(a);
  });
  // Elfogjuk az Escape-et, hogy csak a videó záródjon be, az alatta lévő ablak ne
  document.addEventListener(
    "keydown",
    (e) => {
      if (e.key === "Escape" && overlay && overlay.classList.contains("open")) {
        e.stopImmediatePropagation();
        close();
      }
    },
    true
  );

  return { gomb };
})();

const GAME_STATS = ((typeof window !== "undefined" && window.GAME_STATS) || []).map((g) => {
  // A gólpasszt adók is megkapják a klipet: az asszisztokat a jegyzőkönyv
  // gólnaplójából (events) vesszük, a gól ideje és a gólszerző alapján.
  const clips = KLIPPEK.filter((c) => c.date === g.date && c.league === g.league).map((c) => {
    const ev = (g.events || []).find((e) => e.kind === "gol" && e.us && e.t === c.time && e.who === c.player);
    return ev && ev.a && ev.a.length ? Object.assign({}, c, { assists: ev.a }) : c;
  });
  return clips.length ? Object.assign({}, g, { clips: clips }) : g;
});

const Stats = (function () {
  const num = (v) => (typeof v === "number" && isFinite(v) ? v : 0);

  function games(leagueKey) {
    return GAME_STATS.filter((g) => !leagueKey || g.league === leagueKey);
  }

  // Egy játékos meccssorai – erre épül majd a meccsenkénti részletes nézet.
  function rowsOf(nick, leagueKey) {
    const out = [];
    games(leagueKey).forEach((g) => {
      // A kapus a mezőnyjátékosok között is szerepel (g/a/pim) – a kapus-sor
      // külön kerül a `gk` mezőbe, hogy a kapott gól / védés ne vesszen el.
      const gk = g.goalies && g.goalies[nick];
      const line = (g.skaters && g.skaters[nick]) || gk;
      if (line) out.push({ game: g, line, gk });
    });
    return out.sort((a, b) => (a.game.date < b.game.date ? 1 : -1));
  }

  // Mezőnyjátékos szezonösszesítése
  function skater(nick, leagueKey) {
    const rows = games(leagueKey)
      .map((g) => g.skaters && g.skaters[nick])
      .filter(Boolean);

    if (!rows.length) {
      return { M: "–", G: "–", A: "–", P: "–", BP: "–", PM: "–", _empty: true };
    }

    const G = rows.reduce((s, r) => s + num(r.g), 0);
    const A = rows.reduce((s, r) => s + num(r.a), 0);
    const BP = rows.reduce((s, r) => s + num(r.pim), 0);
    const PM = rows.reduce((s, r) => s + num(r.pm), 0);

    return {
      M: String(rows.length),
      G: String(G),
      A: String(A),
      P: String(G + A),
      BP: String(BP),
      PM: (PM > 0 ? "+" : "") + PM,
    };
  }

  // Kapus szezonösszesítése
  function goalie(nick, leagueKey) {
    const rows = games(leagueKey)
      .map((g) => g.goalies && g.goalies[nick])
      .filter(Boolean);

    if (!rows.length) {
      return { M: "–", KG: "–", V: "–", SZ: "–", KGA: "–", SO: "–", _empty: true };
    }

    const KG = rows.reduce((s, r) => s + num(r.ga), 0);
    const MIN = rows.reduce((s, r) => s + num(r.min), 0);
    // Védést csak ott vezetnek, ahol a kapura lövéseket is számolják. A
    // hatékonyságot ezért csak azokból a meccsekből számoljuk, ahol van
    // védésszám – különben a hiányzó adat 0%-nak látszana.
    const svRows = rows.filter((r) => typeof r.sv === "number");
    const V = svRows.reduce((s, r) => s + r.sv, 0);
    const lovesek = V + svRows.reduce((s, r) => s + num(r.ga), 0); // kapura lövés
    // Kapott gól átlag = kapott gól / 60 perc
    const KGA = MIN > 0 ? ((KG * 60) / MIN).toFixed(2) : "–";
    // Védési hatékonyság = védés / kapura lövés
    const SZ = lovesek > 0 ? ((V / lovesek) * 100).toFixed(1) + "%" : "–";
    const SO = rows.filter((r) => num(r.ga) === 0 && num(r.min) > 0).length;

    return {
      M: String(rows.length),
      KG: String(KG),
      V: svRows.length ? String(V) : "–",
      SZ: SZ,
      KGA: KGA,
      SO: String(SO),
    };
  }

  // Elgépelt becenevek kiszűrése – csak fejlesztői figyelmeztetés
  function validate(knownNicks) {
    const known = new Set(knownNicks);
    const bad = new Set();
    GAME_STATS.forEach((g) => {
      Object.keys(g.skaters || {}).forEach((n) => { if (!known.has(n)) bad.add(n); });
      Object.keys(g.goalies || {}).forEach((n) => { if (!known.has(n)) bad.add(n); });
    });
    if (bad.size) {
      console.warn(
        "[statisztika] Ezek a játékosok nincsenek a team.js keretben, ezért a " +
        "statisztikájuk csak a meccsek jegyzőkönyvében látszik, a kártyákon nem " +
        "(töltsd ki a name mezőjüket): " + Array.from(bad).join(", ")
      );
    }
  }

  return { games, rowsOf, skater, goalie, validate };
})();
