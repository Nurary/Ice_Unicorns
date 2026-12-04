// Shared header/footer + behaviors for all pages.

// Saját ikonok (assets/ikonok.svg) az emojik helyett: ikon("kupa"), ikon("erem", "bronz")
function ikon(nev, cls) {
  return `<svg class="ik${cls ? " " + cls : ""}" aria-hidden="true" focusable="false"><use href="assets/ikonok.svg#${nev}"/></svg>`;
}
(function () {
  // ===== Beállítások =====
  //
  // Látogatottságmérés – Umami (https://cloud.umami.is, ingyenes csomag).
  // A „Website ID” a Umami felületén: Settings → Websites → Edit. Amíg üres,
  // nincs mérés. Sütit nem használ, ezért cookie-banner sem kell hozzá.
  const UMAMI_WEBSITE_ID = "66e84dea-85cb-4e5f-8625-8c13d0852b34";

  // Kapcsolatűrlap – Web3Forms (https://web3forms.com, ingyenes). Az
  // info@iceunicorns.hu címmel kért „Access Key” ide jön; ez nyilvános kulcs,
  // nyugodtan lehet a kódban. Amíg üres, az űrlap a látogató levelezőjét
  // nyitja meg (mailto), mint eddig.
  const WEB3FORMS_KEY = "42897af6-c0a3-43f5-845c-260152f942d8";

  // Támogatóink – a lábléc és a Támogatás oldal ebből építkezik. Egy sor:
  //   { name: "Cég neve", logo: "assets/tamogatok/ceg.png", url: "https://ceg.hu" }
  // A logó elhagyható (akkor a név látszik), az url is. Amíg a lista üres,
  // a láblécben nem jelenik meg semmi, a Támogatás oldalon pedig egy
  // „Itt lehetne a te logód” kártya.
  const TAMOGATOK = [];

  const esc = (v) =>
    String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Egy támogató: logó (ha van) vagy név, linkkel (ha van)
  const sponsorHTML = (t) => {
    const inner = t.logo
      ? `<img src="${esc(t.logo)}" alt="${esc(t.name)}" loading="lazy" />`
      : `<span>${esc(t.name)}</span>`;
    return t.url
      ? `<a class="sponsor" href="${esc(t.url)}" target="_blank" rel="noopener" title="${esc(t.name)}" data-umami-event="tamogato-kattintas" data-umami-event-nev="${esc(t.name)}">${inner}</a>`
      : `<span class="sponsor" title="${esc(t.name)}">${inner}</span>`;
  };
  // A főmenü. Egy pont lehet sima link, vagy `items`-szel lenyíló csoport
  // (asztalon kattintásra/egérrel nyílik, a telefonos menüben mindig nyitva
  // van). Új bajnokságot a „Bajnokság” csoportba vegyél fel.
  const NAV = [
    { href: "index.html", label: "Kezdőlap" },
    { href: "rolunk.html", label: "Rólunk" },
    {
      label: "Bajnokság",
      items: [
        { href: "ob4c.html", label: "OB4C" },
        { href: "ob4d.html", label: "OB4D" },
      ],
    },
    { href: "galeria.html", label: "Galéria" },
    { href: "tamogatas.html", label: "Támogatás" },
    { href: "kapcsolat.html", label: "Kapcsolat", cta: true },
  ];
  // A láblécben minden oldal elérhető – az is, ami a főmenüből kimaradt
  const FOOTER_NAV = [
    { href: "rolunk.html", label: "Rólunk" },
    { href: "ob4c.html", label: "OB4C" },
    { href: "ob4d.html", label: "OB4D" },
    { href: "galeria.html", label: "Galéria" },
    { href: "jatek.html", label: "Játék" },
    { href: "tamogatas.html", label: "Támogatás" },
    { href: "kapcsolat.html", label: "Kapcsolat" },
  ];

  // Current page filename (default to index.html)
  let current = location.pathname.split("/").pop();
  if (!current) current = "index.html";

  const navLink = (n) => {
    const cls = [n.cta ? "nav-cta" : "", n.href === current ? "active" : ""]
      .filter(Boolean)
      .join(" ");
    return `<a href="${n.href}"${cls ? ` class="${cls}"` : ""}>${n.label}</a>`;
  };
  const links = NAV.map((n) => {
    if (!n.items) return navLink(n);
    const on = n.items.some((i) => i.href === current);
    return `<div class="nav-group${on ? " active" : ""}">
          <button type="button" class="nav-drop" aria-expanded="false" aria-haspopup="true">${n.label}<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>
          <div class="nav-menu">${n.items.map(navLink).join("")}</div>
        </div>`;
  }).join("\n        ");

  const headerHTML = `
    <div class="aurora" aria-hidden="true">
      <span class="blob blob-1"></span>
      <span class="blob blob-2"></span>
      <span class="blob blob-3"></span>
    </div>
    <header class="site-header" id="header">
      <div class="container nav-wrap">
        <a href="index.html" class="brand">
          <img src="assets/logo/logo.jpg" alt="Ice Unicorns logó" class="brand-logo" onerror="this.style.display='none'" />
          <span class="brand-text">Ice <strong>Unicorns</strong></span>
        </a>
        <nav class="nav" id="nav">
        ${links}
        </nav>
        <button class="theme-toggle" id="themeToggle" type="button" aria-label="Sötét mód" aria-pressed="false">
          <svg class="ic-moon" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>
          <svg class="ic-sun" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
        </button>
        <button class="nav-toggle" id="navToggle" aria-label="Menü" aria-expanded="false">
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>`;

  const year = new Date().getFullYear();
  const footerHTML = `
    <footer class="site-footer">
      <div class="container footer-inner">
        <a href="index.html" class="brand">
          <img src="assets/logo/logo.jpg" alt="Ice Unicorns logó" class="brand-logo" onerror="this.style.display='none'" />
          <span class="brand-text">Ice <strong>Unicorns</strong></span>
        </a>
        <p class="footer-tag">Jégkorong szeretet Székesfehérváron</p>
        <nav class="footer-nav" aria-label="Lábléc">${FOOTER_NAV.map((n) => `<a href="${n.href}">${n.label}</a>`).join("")}</nav>
        ${TAMOGATOK.length ? `<div class="footer-sponsors"><span>Támogatóink</span><div class="sponsor-row">${TAMOGATOK.map(sponsorHTML).join("")}</div></div>` : ""}
        <div class="footer-social">
          <a href="https://facebook.com/iceunicorns" target="_blank" rel="noopener" class="social-btn" aria-label="Ice Unicorns a Facebookon" data-umami-event="facebook">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.9h2.54V9.85c0-2.52 1.49-3.91 3.78-3.91 1.1 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.88h2.78l-.44 2.9h-2.34V22c4.78-.76 8.44-4.92 8.44-9.94Z"/></svg>
          </a>
          <a href="kapcsolat.html#contactForm" class="social-btn" aria-label="Írj nekünk">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
          </a>
        </div>
        <p class="copyright">© ${year} Ice Unicorns Hockey Team. Minden jog fenntartva.</p>
      </div>
    </footer>`;

  // Inject
  const headerSlot = document.getElementById("app-header");
  const footerSlot = document.getElementById("app-footer");
  if (headerSlot) headerSlot.outerHTML = headerHTML;
  if (footerSlot) footerSlot.outerHTML = footerHTML;

  // ---- Behaviors ----
  const header = document.getElementById("header");

  // Vissza a tetejére gomb
  const toTop = document.createElement("button");
  toTop.className = "to-top";
  toTop.setAttribute("aria-label", "Vissza a tetejére");
  toTop.innerHTML =
    '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 15 6-6 6 6"/></svg>';
  toTop.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" })
  );
  document.body.appendChild(toTop);

  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle("scrolled", y > 20);
    toTop.classList.toggle("show", y > 500);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // ---- Sötét / világos mód ----
  // A választás előre, a <head>-ben lévő apró script alkalmazza, hogy ne
  // villanjon fel a másik mód. Itt már csak a gomb kezelése marad.
  const themeBtn = document.getElementById("themeToggle");
  if (themeBtn) {
    const root = document.documentElement;
    const rendszerSotet = window.matchMedia("(prefers-color-scheme: dark)");

    // Ha nincs kézi választás, a rendszerbeállítás dönt
    const aktualis = () =>
      root.dataset.theme || (rendszerSotet.matches ? "dark" : "light");

    const gombFrissit = () => {
      const sotet = aktualis() === "dark";
      themeBtn.classList.toggle("is-dark", sotet);
      themeBtn.setAttribute("aria-pressed", String(sotet));
      themeBtn.setAttribute("aria-label", sotet ? "Világos mód" : "Sötét mód");
      themeBtn.title = sotet ? "Váltás világos módra" : "Váltás sötét módra";
    };

    themeBtn.addEventListener("click", () => {
      const uj = aktualis() === "dark" ? "light" : "dark";
      root.dataset.theme = uj;
      try { localStorage.setItem("theme", uj); } catch (e) { /* privát mód */ }
      gombFrissit();
    });

    // Rendszerbeállítás változása csak akkor számít, ha nincs kézi választás
    rendszerSotet.addEventListener("change", () => {
      if (!root.dataset.theme) gombFrissit();
    });

    gombFrissit();
  }

  const navToggle = document.getElementById("navToggle");
  const nav = document.getElementById("nav");
  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
  }

  // Lenyíló menücsoport (Bajnokság): kattintásra nyit/zár, kívülre kattintva
  // vagy Esc-re bezárul. (Egérrel a CSS :hover is kinyitja.)
  document.querySelectorAll(".nav-group").forEach((group) => {
    const btn = group.querySelector(".nav-drop");
    const set = (open) => {
      group.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
    };
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      set(!group.classList.contains("open"));
    });
    document.addEventListener("click", (e) => {
      if (!group.contains(e.target)) set(false);
    });
    group.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        set(false);
        btn.focus();
      }
    });
  });

  // Reveal on scroll
  const revealTargets = document.querySelectorAll(
    ".section-head, .card, .work-item, .g-item, .player, .cta-banner, .next-match, .league-block, .contact-info, .contact-form, .about-lead, .page-hero"
  );
  revealTargets.forEach((el) => el.classList.add("reveal"));
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealTargets.forEach((el) => io.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("in"));
  }

  // (A bajnoksági oldalak fülsorát – Menetrend / Tabella / … / Keret – a
  // bajnoksag.js kezeli, a megosztható #fül és #meccs-… linkekkel együtt.)

  // ---- Kapcsolatűrlap ----
  // Web3Forms-kulccsal az üzenet közvetlenül az info@iceunicorns.hu-ra megy;
  // kulcs nélkül (vagy ha a küldés nem sikerül) a levelezőprogram nyílik meg.
  const form = document.getElementById("contactForm");
  if (form) {
    const status = document.getElementById("formStatus");
    const submitBtn = form.querySelector('button[type="submit"]');
    const setStatus = (text, ok) => {
      status.textContent = text;
      status.className = "form-status " + (ok ? "ok" : "err");
    };
    // kapcsolat.html?tema=tamogatas – a Támogatás oldal gombjai így hoznak
    // ide: a tárgyban látszik, hogy támogatásról van szó
    let tema = "";
    try {
      tema = new URLSearchParams(location.search).get("tema") || "";
    } catch (e) {}
    const subjectFor = (name) =>
      (tema === "tamogatas" ? "Támogatás" : "Üzenet az oldalról") + ` – ${name}`;
    if (tema === "tamogatas") {
      const msg = form.querySelector("#message");
      if (msg) msg.placeholder = "Hogyan támogatnád a csapatot? (cég, elérhetőség, elképzelés)";
    }
    const mailtoHref = (name, email, message) =>
      `mailto:info@iceunicorns.hu?subject=${encodeURIComponent(subjectFor(name))}` +
      `&body=${encodeURIComponent(`${message}\n\n— ${name} (${email})`)}`;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = (data.get("name") || "").toString().trim();
      const email = (data.get("email") || "").toString().trim();
      const message = (data.get("message") || "").toString().trim();
      const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!name || !validEmail || !message) {
        setStatus("Kérlek tölts ki minden mezőt érvényes email címmel.", false);
        return;
      }
      // Rejtett mező: ember nem látja, csak a spamrobotok töltik ki
      if (data.get("botcheck")) return;

      if (!WEB3FORMS_KEY) {
        window.location.href = mailtoHref(name, email, message);
        setStatus("Köszönjük! Megnyitottuk a levelezőt az üzenet elküldéséhez.", true);
        form.reset();
        return;
      }

      submitBtn.disabled = true;
      setStatus("Küldés…", true);
      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: subjectFor(name),
          from_name: "iceunicorns.hu",
          name,
          email,
          message,
        }),
      })
        .then((r) => r.json().catch(() => ({})).then((j) => (r.ok && j.success ? j : Promise.reject(j))))
        .then(() => {
          setStatus("Köszönjük, megkaptuk az üzeneted! Hamarosan válaszolunk. 🦄", true);
          form.reset();
          if (window.umami) window.umami.track("kapcsolat-urlap");
        })
        .catch(() => {
          status.className = "form-status err";
          status.innerHTML =
            "Hoppá, most nem sikerült elküldeni. " +
            `<a href="${esc(mailtoHref(name, email, message))}">Küldd el emailben</a>, vagy próbáld újra később.`;
        })
        .finally(() => {
          submitBtn.disabled = false;
        });
    });
  }

  // ---- Támogatók a Támogatás oldalon ----
  // Amíg nincs támogató, a „Itt lehetne a te logód” kártya csak felirat (a
  // fenti „Írj nekünk” gomb úgyis ott van); ha már van, a „+ Te is” kártya
  // kattintható, és emailt nyit.
  const sponsorsHost = document.querySelector("[data-sponsors]");
  if (sponsorsHost) {
    const ctaText = "<span>Írj nekünk, és a logód itt és az oldal láblécében is megjelenik.</span>";
    sponsorsHost.innerHTML = TAMOGATOK.length
      ? TAMOGATOK.map(sponsorHTML).join("") +
        `<a class="sponsor sponsor-cta" href="kapcsolat.html?tema=tamogatas#contactForm" data-umami-event="tamogatoi-ajanlat">` +
        `<strong>+ Te is</strong>${ctaText}</a>`
      : `<div class="sponsor sponsor-cta"><strong>Itt lehetne a te logód</strong>${ctaText}</div>`;
  }

  // ---- Látogatottságmérés (Umami) ----
  // Csak az éles domainen mér (data-domains), a helyi tesztelés nem számít bele.
  if (UMAMI_WEBSITE_ID) {
    const s = document.createElement("script");
    s.defer = true;
    s.src = "https://cloud.umami.is/script.js";
    s.dataset.websiteId = UMAMI_WEBSITE_ID;
    s.dataset.domains = "iceunicorns.hu,www.iceunicorns.hu";
    document.head.appendChild(s);
  }

  // ---- Telepíthető alkalmazás (PWA) ----
  // A service worker (sw.js) gyorsítótárazza az oldalt: térerő nélkül is
  // megnyílik a legutóbb látott menetrend, és a telefon kezdőképernyőjére
  // is ki lehet tenni az oldalt.
  if ("serviceWorker" in navigator && window.isSecureContext) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    });
  }

  // (A galéria + lightbox külön a gallery.js-ben van.)
})();
