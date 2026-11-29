/**
 * Dashboard des Lead-Dienstes (nur mit Passwort erreichbar, siehe server.mjs).
 *
 *   /leads              Übersicht: Kennzahlen, Anmeldungen pro Tag, Guides, Leadliste
 *   /leads/<id>         ein Lead: Angaben, Verlauf, Vertriebsstatus, Notiz
 *   /leads/mails        jede verschickte Mail an Leads
 *
 * Reines HTML vom Server, ein paar Zeilen JavaScript nur für Suche und Filter.
 */

export const STAGES = {
  neu: "Neu",
  angeschrieben: "Angeschrieben",
  gespraech: "Gespräch",
  kunde: "Kunde",
  kein_interesse: "Kein Interesse",
};

const STATUS = { confirmed: "bestätigt", pending: "offen", unsubscribed: "abgemeldet" };
const MAIL_NAMES = { bestaetigung: "Bestätigungsmail", willkommen: "Willkommensmail" };
const TZ = "Europe/Berlin";

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const fmt = (iso, opts = { dateStyle: "short", timeStyle: "short" }) => (iso ? new Date(iso).toLocaleString("de-DE", { timeZone: TZ, ...opts }) : "");
const dayKey = (d) => new Date(d).toLocaleDateString("sv-SE", { timeZone: TZ }); // YYYY-MM-DD
const slugLabel = (slug) => slug.replace(/-/g, " ").replace(/\b(ki)\b/gi, "KI").replace(/^\w/, (c) => c.toUpperCase());

export function createDashboard(db, { pendingDays }) {
  const q = {
    leads: db.prepare("SELECT * FROM leads ORDER BY created_at DESC"),
    lead: db.prepare("SELECT * FROM leads WHERE id = ?"),
    mailsFor: db.prepare("SELECT kind, subject, sent_at FROM mail_log WHERE lead_id = ? ORDER BY sent_at"),
    mailCounts: db.prepare("SELECT lead_id, COUNT(*) AS n, MAX(sent_at) AS last FROM mail_log GROUP BY lead_id"),
    eventsFor: db.prepare("SELECT kind, guide, detail, at FROM events WHERE lead_id = ? ORDER BY at"),
    guideTitles: db.prepare("SELECT guide, detail FROM events WHERE kind IN ('anmeldung','guide') AND guide <> '' GROUP BY guide"),
    allMails: db.prepare(`SELECT m.kind, m.subject, m.sent_at, l.id AS lead_id, l.name, l.email
                          FROM mail_log m LEFT JOIN leads l ON l.id = m.lead_id ORDER BY m.sent_at DESC LIMIT 500`),
  };

  /** Lesbarer Titel je Guide-Slug (aus dem Verlauf, sonst aus dem Slug). */
  function titles(leads) {
    const map = {};
    for (const r of q.guideTitles.all()) if (r.detail) map[r.guide] = r.detail;
    for (const l of leads) {
      const last = l.guides.split(",").filter(Boolean).pop();
      if (last && l.guide_title && !map[last]) map[last] = l.guide_title;
    }
    return (slug) => map[slug] || slugLabel(slug);
  }

  // ------------------------------------------------------------ Bausteine

  const statusPill = (s) => `<span class="pill ${s}">${STATUS[s] || s}</span>`;
  const stagePill = (s) => (s && s !== "neu" ? `<span class="pill stage-${s}">${STAGES[s] || s}</span>` : `<span class="muted">–</span>`);

  function layout(title, active, inner) {
    const nav = [
      ["/leads", "Übersicht"],
      ["/leads/mails", "Mail-Protokoll"],
    ]
      .map(([h, l]) => `<a href="${h}" class="${active === h ? "on" : ""}">${l}</a>`)
      .join("");
    return `<!doctype html>
<html lang="de"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>${esc(title)} · Leads · solvomind</title>
<style>${CSS}</style></head>
<body>
<header class="top"><div class="in">
  <a href="/leads" class="brand"><img class="logo" src="data:image/png;base64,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" alt=""> solvomind <span class="muted">Leads</span></a>
  <nav>${nav}<a href="/leads.csv">CSV</a></nav>
</div></header>
<main class="in">${inner}</main>
</body></html>`;
  }

  function kpi(label, value, note = "") {
    return `<div class="kpi"><div class="kpi-l">${label}</div><div class="kpi-v">${value}</div>${note ? `<div class="kpi-n">${note}</div>` : ""}</div>`;
  }

  /** Balkendiagramm: Anmeldungen pro Tag (letzte 30 Tage), bestätigte Anteile in Grün. */
  function dailyChart(leads) {
    const days = [];
    for (let i = 29; i >= 0; i--) days.push(dayKey(Date.now() - i * 864e5));
    const by = Object.fromEntries(days.map((d) => [d, { all: 0, ok: 0 }]));
    for (const l of leads) {
      const d = dayKey(l.created_at);
      if (by[d]) {
        by[d].all++;
        if (l.confirmed_at) by[d].ok++;
      }
    }
    const max = Math.max(1, ...days.map((d) => by[d].all));
    const W = 720, H = 160, pad = 22, bw = W / days.length;
    const bars = days
      .map((d, i) => {
        const { all, ok } = by[d];
        const h = ((H - pad) * all) / max;
        const hk = ((H - pad) * ok) / max;
        const x = i * bw + 3;
        const label = `${fmt(d + "T12:00:00Z", { dateStyle: "medium" })}: ${all} Anmeldung${all === 1 ? "" : "en"}, ${ok} bestätigt`;
        return `<g><title>${esc(label)}</title>
          <rect x="${x}" y="${H - pad - h}" width="${bw - 6}" height="${Math.max(h, all ? 2 : 0)}" rx="3" class="bar-all"/>
          <rect x="${x}" y="${H - pad - hk}" width="${bw - 6}" height="${hk}" rx="3" class="bar-ok"/>
          <rect x="${i * bw}" y="0" width="${bw}" height="${H}" fill="transparent"/></g>`;
      })
      .join("");
    const ticks = [0, 7, 14, 21, 29]
      .map((i) => `<text x="${i === 0 ? 0 : i === 29 ? W : i * bw + bw / 2}" y="${H - 4}" text-anchor="${i === 0 ? "start" : i === 29 ? "end" : "middle"}">${fmt(days[i] + "T12:00:00Z", { day: "2-digit", month: "2-digit" })}</text>`)
      .join("");
    return `<svg viewBox="0 0 ${W} ${H}" class="chart" role="img" aria-label="Anmeldungen pro Tag, letzte 30 Tage">
      <line x1="0" x2="${W}" y1="${H - pad}" y2="${H - pad}" class="axis"/>${bars}${ticks}</svg>
      <div class="legend"><span><i class="sw all"></i>Anmeldungen</span><span><i class="sw ok"></i>davon bestätigt</span><span class="muted">höchster Tag: ${max}</span></div>`;
  }

  // ------------------------------------------------------------ Seiten

  function overview() {
    const leads = q.leads.all();
    const title = titles(leads);
    const mails = Object.fromEntries(q.mailCounts.all().map((r) => [r.lead_id, r]));
    const total = leads.length;
    const count = (f) => leads.filter(f).length;
    const confirmed = count((l) => l.status === "confirmed");
    const pending = count((l) => l.status === "pending");
    const unsub = count((l) => l.status === "unsubscribed");
    const everConfirmed = count((l) => l.confirmed_at);
    const week = count((l) => Date.now() - Date.parse(l.created_at) < 7 * 864e5);
    const talks = count((l) => l.stage === "gespraech" || l.stage === "kunde");
    const rate = total ? Math.round((everConfirmed / total) * 100) : 0;

    // Guides
    const g = {};
    for (const l of leads)
      for (const s of l.guides.split(",").filter(Boolean)) {
        g[s] ??= { all: 0, ok: 0 };
        g[s].all++;
        if (l.confirmed_at) g[s].ok++;
      }
    const guideRows = Object.entries(g)
      .sort((a, b) => b[1].all - a[1].all)
      .map(([s, v]) => {
        const w = Math.round((v.all / Math.max(...Object.values(g).map((x) => x.all))) * 100);
        return `<tr><td>${esc(title(s))}</td><td class="num">${v.all}</td><td class="num">${v.ok}</td>
          <td class="barcell"><div class="hbar"><span style="width:${w}%"></span></div></td></tr>`;
      })
      .join("");

    const rows = leads
      .map((l) => {
        const m = mails[l.id];
        const search = [l.name, l.company, l.email, l.answer, l.notes].join(" ").toLowerCase();
        return `<tr data-status="${l.status}" data-stage="${esc(l.stage || "neu")}" data-q="${esc(search)}" onclick="location.href='/leads/${l.id}'">
          <td class="nowrap">${esc(fmt(l.created_at))}</td>
          <td><a href="/leads/${l.id}"><b>${esc(l.name) || "–"}</b></a><div class="muted small">${esc(l.email)}</div></td>
          <td>${esc(l.company) || "–"}</td>
          <td>${esc(l.guides.split(",").filter(Boolean).map(title).join(", "))}</td>
          <td class="clip">${esc(l.answer) || "<span class='muted'>–</span>"}</td>
          <td>${statusPill(l.status)}</td>
          <td>${stagePill(l.stage)}</td>
          <td class="nowrap small">${m ? `${m.n} · zuletzt ${esc(fmt(m.last, { dateStyle: "short" }))}` : "–"}</td>
        </tr>`;
      })
      .join("");

    const filters = [
      ["all", `Alle <b>${total}</b>`],
      ["confirmed", `Bestätigt <b>${confirmed}</b>`],
      ["pending", `Offen <b>${pending}</b>`],
      ["unsubscribed", `Abgemeldet <b>${unsub}</b>`],
    ]
      .map(([v, l], i) => `<button type="button" data-f="${v}" class="${i === 0 ? "on" : ""}">${l}</button>`)
      .join("");

    return layout(
      "Übersicht",
      "/leads",
      `<h1>Übersicht</h1>
      <div class="kpis">
        ${kpi("Leads gesamt", total, `${week} in den letzten 7 Tagen`)}
        ${kpi("Bestätigt", confirmed, "dürfen angeschrieben werden")}
        ${kpi("Bestätigungsquote", `${rate}&thinsp;%`, `${pending} warten noch auf Bestätigung`)}
        ${kpi("Gespräche", talks, "Vertriebsstatus Gespräch oder Kunde")}
      </div>

      <div class="grid2">
        <section class="card"><h2>Anmeldungen pro Tag <span class="muted">· letzte 30 Tage</span></h2>${dailyChart(leads)}</section>
        <section class="card"><h2>Guides</h2>
          ${guideRows ? `<table class="t"><thead><tr><th>Guide</th><th class="num">Leads</th><th class="num">bestätigt</th><th></th></tr></thead><tbody>${guideRows}</tbody></table>` : `<p class="muted">Noch keine Anmeldungen.</p>`}
        </section>
      </div>

      <section class="card">
        <div class="bar">
          <h2>Leads</h2>
          <div class="tools">
            <div class="seg" id="f">${filters}</div>
            <input id="s" type="search" placeholder="Suchen: Name, Firma, E-Mail, Notiz …" aria-label="Leads durchsuchen">
          </div>
        </div>
        <p class="muted small">Anschreiben dürfen Sie nur <b>bestätigte</b> Kontakte. Offene werden nach ${pendingDays} Tagen automatisch gelöscht. Zeile anklicken für Details.</p>
        <div class="wrap"><table class="t rows" id="t">
          <thead><tr><th>Datum</th><th>Name</th><th>Firma</th><th>Guides</th><th>Vorhaben</th><th>Status</th><th>Vertrieb</th><th>Mails</th></tr></thead>
          <tbody>${rows || `<tr><td colspan="8" class="muted">Noch keine Leads.</td></tr>`}</tbody>
        </table></div>
        <p id="none" class="muted" hidden>Keine Treffer.</p>
      </section>
      <script>
        const f = document.getElementById("f"), s = document.getElementById("s"), rows = [...document.querySelectorAll("#t tbody tr[data-status]")];
        let st = "all";
        function apply() {
          const t = s.value.trim().toLowerCase(); let n = 0;
          for (const r of rows) { const ok = (st === "all" || r.dataset.status === st) && (!t || r.dataset.q.includes(t)); r.hidden = !ok; n += ok; }
          document.getElementById("none").hidden = n > 0 || !rows.length;
        }
        f.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; st = b.dataset.f; for (const x of f.children) x.classList.toggle("on", x === b); apply(); });
        s.addEventListener("input", apply);
      </script>`,
    );
  }

  function leadPage(id) {
    const l = q.lead.get(id);
    if (!l) return null;
    const title = titles([l]);
    const events = q.eventsFor.all(id);
    const has = (k) => events.some((e) => e.kind === k);

    // Verlauf: Ereignisse + Mails; ältere Leads ohne Ereignisse aus den Zeitstempeln ergänzen
    const tl = [];
    if (!has("anmeldung")) tl.push({ at: l.created_at, t: "Angemeldet", d: title(l.guides.split(",")[0] || "") });
    if (l.confirmed_at && !has("bestaetigt")) tl.push({ at: l.confirmed_at, t: "Bestätigt", d: "", ok: true });
    if (l.unsubscribed_at && !has("abgemeldet")) tl.push({ at: l.unsubscribed_at, t: "Abgemeldet", d: "" });
    const NAMES = {
      anmeldung: "Angemeldet",
      guide: "Weiteren Guide geholt",
      erneut: "Erneut eingetragen",
      bestaetigt: "Bestätigt",
      abgemeldet: "Abgemeldet",
      antwort: "Vorhaben angegeben",
      vertrieb: "Vertriebsstatus geändert",
    };
    for (const e of events) {
      const d = e.kind === "vertrieb" ? STAGES[e.detail] || e.detail : e.detail;
      tl.push({ at: e.at, t: NAMES[e.kind] || e.kind, d, ok: e.kind === "bestaetigt" });
    }
    for (const m of q.mailsFor.all(id)) tl.push({ at: m.sent_at, t: `${MAIL_NAMES[m.kind] || m.kind} verschickt`, d: m.subject, mail: true });
    tl.sort((a, b) => (a.at < b.at ? 1 : -1));

    const timeline = tl
      .map(
        (e) => `<li class="${e.ok ? "ok" : e.mail ? "mail" : ""}"><div class="when">${esc(fmt(e.at))}</div>
          <div><b>${esc(e.t)}</b>${e.d ? `<div class="muted small">${esc(e.d)}</div>` : ""}</div></li>`,
      )
      .join("");

    const stageOptions = Object.entries(STAGES)
      .map(([v, label]) => `<option value="${v}" ${(l.stage || "neu") === v ? "selected" : ""}>${label}</option>`)
      .join("");

    const field = (label, value) => `<div class="f"><div class="f-l">${label}</div><div class="f-v">${value || "<span class='muted'>–</span>"}</div></div>`;

    return layout(
      l.name || l.email,
      "",
      `<a href="/leads" class="back">← Alle Leads</a>
      <div class="head">
        <div>
          <h1>${esc(l.name) || esc(l.email)} ${statusPill(l.status)}</h1>
          <p class="muted">${esc(l.company) || "Keine Firma angegeben"} · eingetragen am ${esc(fmt(l.created_at, { dateStyle: "long" }))}</p>
        </div>
        <a class="btn" href="mailto:${esc(l.email)}">E-Mail schreiben</a>
      </div>
      ${l.status === "pending" ? `<p class="warn">Noch nicht bestätigt: Diesen Kontakt bitte noch nicht anschreiben.</p>` : ""}
      ${l.status === "unsubscribed" ? `<p class="warn">Abgemeldet: Dieser Kontakt möchte keine E-Mails mehr.</p>` : ""}

      <div class="grid2 detail">
        <div>
          <section class="card">
            <h2>Angaben</h2>
            ${field("E-Mail", `<a href="mailto:${esc(l.email)}">${esc(l.email)}</a>`)}
            ${field("Vorname", esc(l.name))}
            ${field("Firma", esc(l.company))}
            ${field("Guides", esc(l.guides.split(",").filter(Boolean).map(title).join(", ")))}
            ${field("Vorhaben", esc(l.answer))}
            ${field("Einwilligung", `${esc(fmt(l.consent_at))}${l.consent_ip ? ` · IP ${esc(l.consent_ip)}` : ""}`)}
            ${field("Bestätigt", l.confirmed_at ? `${esc(fmt(l.confirmed_at))}${l.confirm_ip ? ` · IP ${esc(l.confirm_ip)}` : ""}` : "")}
          </section>

          <section class="card">
            <h2>Vertrieb</h2>
            <form method="post" action="/leads/${l.id}/speichern" class="crm">
              <label class="f-l" for="stage">Status</label>
              <select id="stage" name="stage">${stageOptions}</select>
              <label class="f-l" for="notes">Notiz</label>
              <textarea id="notes" name="notes" rows="6" maxlength="5000" placeholder="z. B. 24.11. angeschrieben, nutzt DATEV, Termin am …">${esc(l.notes)}</textarea>
              <button class="btn" type="submit">Speichern</button>
            </form>
          </section>

          <section class="card danger">
            <h2>Verwalten</h2>
            <div class="row">
              ${l.status !== "unsubscribed" ? `<form method="post" action="/leads/${l.id}/abmelden" onsubmit="return confirm('Als abgemeldet markieren? Der Kontakt bekommt dann keine Mails mehr.')"><button class="ghost" type="submit">Als abgemeldet markieren</button></form>` : ""}
              <form method="post" action="/leads/${l.id}/loeschen" onsubmit="return confirm('${esc(l.email)} endgültig löschen? Das kann nicht rückgängig gemacht werden.')"><button class="ghost red" type="submit">Endgültig löschen</button></form>
            </div>
          </section>
        </div>

        <section class="card">
          <h2>Verlauf</h2>
          <ol class="tl">${timeline}</ol>
        </section>
      </div>`,
    );
  }

  function mailsPage() {
    const rows = q.allMails
      .all()
      .map(
        (m) => `<tr${m.lead_id ? ` onclick="location.href='/leads/${m.lead_id}'"` : ""}>
        <td class="nowrap">${esc(fmt(m.sent_at))}</td>
        <td>${m.lead_id ? `<a href="/leads/${m.lead_id}"><b>${esc(m.name) || "–"}</b></a><div class="muted small">${esc(m.email)}</div>` : "<span class='muted'>gelöschter Lead</span>"}</td>
        <td>${esc(MAIL_NAMES[m.kind] || m.kind)}</td>
        <td class="muted">${esc(m.subject)}</td></tr>`,
      )
      .join("");
    return layout(
      "Mail-Protokoll",
      "/leads/mails",
      `<h1>Mail-Protokoll</h1>
      <p class="muted">Jede Mail, die der Dienst an Leads geschickt hat, neueste zuerst. Mails, die Sie selbst aus Ihrem Postfach schreiben, tauchen hier nicht auf.</p>
      <section class="card"><div class="wrap"><table class="t rows">
        <thead><tr><th>Datum</th><th>Empfänger</th><th>Mail</th><th>Betreff</th></tr></thead>
        <tbody>${rows || `<tr><td colspan="4" class="muted">Noch keine Mails verschickt.</td></tr>`}</tbody>
      </table></div></section>`,
    );
  }

  return { overview, leadPage, mailsPage };
}

const CSS = `
:root{--bg:#0b0c0e;--surface:#121316;--surface2:#17191c;--fg:#efefed;--muted:#9b9ea5;--line:rgba(239,239,237,.09);--line2:rgba(239,239,237,.16);--accent:#a4e63a;--warn:#F5A524;--red:#ff6b6b}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--fg);font:15px/1.55 system-ui,-apple-system,"Segoe UI",sans-serif}
a{color:inherit}
.in{max-width:1200px;margin:0 auto;padding:0 16px}
.top{position:sticky;top:0;z-index:5;background:rgba(11,12,14,.85);backdrop-filter:blur(8px);border-bottom:1px solid var(--line)}
.top .in{display:flex;align-items:center;justify-content:space-between;gap:16px;height:60px}
.brand{display:flex;align-items:center;gap:8px;font-weight:700;text-decoration:none}
.logo{display:block;width:26px;height:26px}
nav{display:flex;gap:4px;flex-wrap:wrap}
nav a{padding:6px 12px;border-radius:999px;text-decoration:none;color:var(--muted);font-size:14px}
nav a:hover{color:var(--fg)} nav a.on{background:var(--surface2);color:var(--fg)}
main{padding-top:28px;padding-bottom:64px}
h1{font-size:28px;line-height:1.2;letter-spacing:-.02em;margin:0 0 20px;display:flex;align-items:center;gap:12px;flex-wrap:wrap}
h2{font-size:16px;margin:0 0 14px;letter-spacing:-.01em}
.muted{color:var(--muted)} .small{font-size:13px}
.card{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:20px;margin-bottom:16px;min-width:0}
.kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:16px}
.kpi{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:16px 18px}
.kpi-l{color:var(--muted);font-size:13px} .kpi-v{font-size:30px;font-weight:700;letter-spacing:-.03em;margin-top:2px} .kpi-n{color:var(--muted);font-size:12.5px}
.grid2{display:grid;grid-template-columns:1.4fr 1fr;gap:16px}
.grid2.detail{grid-template-columns:1fr 1fr}
.chart{width:100%;height:auto;display:block} .chart text{fill:var(--muted);font-size:11px}
.axis{stroke:var(--line2)} .bar-all{fill:rgba(239,239,237,.18)} .bar-ok{fill:var(--accent)}
.legend{display:flex;gap:16px;flex-wrap:wrap;font-size:12.5px;margin-top:8px}
.sw{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px;vertical-align:-1px} .sw.all{background:rgba(239,239,237,.18)} .sw.ok{background:var(--accent)}
.t{width:100%;border-collapse:collapse;font-size:14px}
.t th{color:var(--muted);font-weight:600;text-align:left;padding:8px;border-bottom:1px solid var(--line2);white-space:nowrap;font-size:12.5px}
.t td{padding:10px 8px;border-bottom:1px solid var(--line);vertical-align:top}
.t.rows tbody tr{cursor:pointer} .t.rows tbody tr:hover{background:var(--surface2)}
.t a{text-decoration:none}
.num{text-align:right!important;font-variant-numeric:tabular-nums}
.nowrap{white-space:nowrap} .clip{max-width:240px}
.barcell{width:35%} .hbar{height:8px;border-radius:99px;background:var(--surface2);overflow:hidden} .hbar span{display:block;height:100%;background:var(--accent);border-radius:99px}
.wrap{overflow-x:auto}
.pill{display:inline-block;padding:2px 9px;border-radius:999px;font-size:12px;font-weight:600;border:1px solid var(--line2);color:var(--muted);white-space:nowrap}
.pill.confirmed{color:var(--accent);border-color:rgba(164,230,58,.4)} .pill.unsubscribed{color:var(--red);border-color:rgba(255,107,107,.35)}
.pill.stage-angeschrieben{color:#8fc7ff;border-color:rgba(143,199,255,.35)} .pill.stage-gespraech{color:var(--warn);border-color:rgba(245,165,36,.4)}
.pill.stage-kunde{color:#0b0c0e;background:var(--accent);border-color:var(--accent)} .pill.stage-kein_interesse{opacity:.7}
h1 .pill{font-size:13px}
.bar{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:6px} .bar h2{margin:0}
.tools{display:flex;gap:8px;flex-wrap:wrap}
.seg{display:flex;background:var(--surface2);border-radius:999px;padding:3px}
.seg button{border:0;background:none;color:var(--muted);padding:6px 12px;border-radius:999px;font:inherit;font-size:13px;cursor:pointer}
.seg button.on{background:var(--bg);color:var(--fg)} .seg b{font-weight:600;margin-left:2px}
input[type=search],select,textarea{background:var(--bg);color:var(--fg);border:1px solid var(--line2);border-radius:10px;padding:8px 12px;font:inherit;font-size:14px;outline:none}
input[type=search]{min-width:260px} input:focus,select:focus,textarea:focus{border-color:var(--accent)}
.btn{display:inline-flex;align-items:center;height:40px;padding:0 18px;border:0;border-radius:999px;background:var(--accent);color:#0b0c0e;font:600 14px system-ui,sans-serif;cursor:pointer;text-decoration:none;white-space:nowrap}
.ghost{background:none;border:1px solid var(--line2);color:var(--fg);border-radius:999px;padding:8px 14px;font:inherit;font-size:13px;cursor:pointer}
.ghost.red{color:var(--red);border-color:rgba(255,107,107,.35)}
.row{display:flex;gap:8px;flex-wrap:wrap}
.back{color:var(--muted);text-decoration:none;font-size:14px}
.head{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;flex-wrap:wrap;margin:12px 0 8px} .head h1{margin:0 0 4px} .head p{margin:0}
.warn{background:rgba(245,165,36,.08);border:1px solid rgba(245,165,36,.3);border-radius:12px;padding:10px 14px;margin:12px 0 16px;font-size:14px}
.f{display:grid;grid-template-columns:120px 1fr;gap:12px;padding:8px 0;border-bottom:1px solid var(--line);font-size:14px} .f:last-child{border-bottom:0}
.f-l{color:var(--muted);font-size:13px} .f-v{overflow-wrap:anywhere}
.crm{display:grid;gap:8px} .crm select{max-width:240px} .crm .btn{justify-self:start;margin-top:6px} .crm textarea{resize:vertical}
.tl{list-style:none;margin:0;padding:0 0 0 18px;border-left:2px solid var(--line2)}
.tl li{position:relative;display:grid;grid-template-columns:120px 1fr;gap:12px;padding:0 0 18px 8px;font-size:14px}
.tl li::before{content:"";position:absolute;left:-25px;top:5px;width:10px;height:10px;border-radius:50%;background:var(--surface);border:2px solid var(--line2)}
.tl li.ok::before{background:var(--accent);border-color:var(--accent)} .tl li.mail::before{border-color:#8fc7ff}
.when{color:var(--muted);font-size:12.5px;font-variant-numeric:tabular-nums}
[hidden]{display:none!important}
@media (max-width:900px){.kpis{grid-template-columns:repeat(2,1fr)}.grid2,.grid2.detail{grid-template-columns:1fr}input[type=search]{min-width:0;width:100%}.tools{width:100%}}
@media (max-width:520px){.f,.tl li{grid-template-columns:1fr;gap:2px}.kpi-v{font-size:24px}.brand .muted{display:none}nav{flex-wrap:nowrap;gap:0}nav a{padding:6px 8px;font-size:13px;white-space:nowrap}}
`;
