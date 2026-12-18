import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

/* ────────────────────────────────────────────────────────────────────────
   Crestify — AI-first studio landing (test page at /revamp)
   Direction: editorial · warm paper · dotted grid · Fraunces serif + mono
   labels · electric-indigo accent · classical engravings (blue duotone).
   Copy is PLACEHOLDER — real positioning/messaging to be swapped in.
   Engravings are public-domain (CC0) placeholders — credited in footer,
   to be swapped for Crestify's own illustrations.
──────────────────────────────────────────────────────────────────────── */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..500&family=Archivo:wght@400;500;600;700;800&display=swap');

.cv {
  --paper:   #F3F1EB;
  --paper-2: #ECEAE2;
  --ink:     #191814;
  --ink-2:   #6A665C;
  --ink-3:   #9D998D;
  --line:    #DBD8CE;
  --line-2:  #CBC7BA;
  --orange:  #FF4D1F;
  --dot:     #D6D3C7;
  --serif:   'Fraunces', Georgia, serif;
  --sans:    'Archivo', system-ui, sans-serif;
  --label:   'Archivo', system-ui, sans-serif;
  --mono:    'Archivo', system-ui, sans-serif;
  --pad:     clamp(20px, 5vw, 72px);
  --maxw:    1280px;
  --ease:    cubic-bezier(0.22, 1, 0.36, 1);

  background-color: var(--paper);
  background-image: radial-gradient(var(--dot) 1px, transparent 1px);
  background-size: 23px 23px;
  color: var(--ink);
  font-family: var(--sans);
  font-size: 16px;
  line-height: 1.55;
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}
.cv *, .cv *::before, .cv *::after { box-sizing: border-box; margin: 0; padding: 0; }
.cv ::selection { background: var(--orange); color: #fff; }
.cv a { text-decoration: none; }
.cv a:not(.cv-btn) { color: inherit; }
.cv-wrap { max-width: var(--maxw); margin: 0 auto; padding-left: var(--pad); padding-right: var(--pad); }

/* reveal */
.cv [data-rv] { opacity: 0; transform: translateY(22px); transition: opacity 1s var(--ease), transform 1s var(--ease); }
.cv [data-rv].in { opacity: 1; transform: none; }
.cv [data-rv][data-d="1"] { transition-delay: 0.08s; }
.cv [data-rv][data-d="2"] { transition-delay: 0.16s; }
.cv [data-rv][data-d="3"] { transition-delay: 0.24s; }

/* type helpers */
.cv-mono { font-family: var(--label); font-weight: 600; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--ink-2); }
.cv-serif { font-family: var(--serif); font-weight: 400; letter-spacing: -0.015em; }
.cv-g { color: var(--ink-3); }
.cv-orange { color: var(--orange); }

/* engraving blend — ink dissolves into the paper via multiply */
.cv-eng { display: block; mix-blend-mode: multiply; filter: grayscale(1) contrast(1.06) brightness(1.03); }
.cv-eng-orange { filter: grayscale(1) sepia(1) saturate(4.2) hue-rotate(-16deg) brightness(1.02) contrast(1.02); }

/* NAV */
.cv-nav { position: sticky; top: 0; z-index: 50; background: rgba(243,241,235,0.82); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); border-bottom: 1px solid var(--line); }
.cv-nav-in { display: flex; align-items: center; justify-content: space-between; gap: 20px; padding: 15px var(--pad); max-width: var(--maxw); margin: 0 auto; }
.cv-brand { font-family: var(--serif); font-size: 21px; letter-spacing: -0.02em; display: flex; align-items: center; gap: 9px; }
.cv-brand b { font-weight: 500; }
.cv-mark { width: 16px; height: 16px; position: relative; flex-shrink: 0; }
.cv-mark::before, .cv-mark::after { content: ''; position: absolute; background: var(--orange); }
.cv-mark::before { inset: 0 45% 0 45%; } .cv-mark::after { inset: 45% 0 45% 0; }
.cv-nav-links { display: flex; gap: 26px; }
.cv-nav-links a { font-size: 14px; color: var(--ink-2); transition: color 0.3s var(--ease); }
.cv-nav-links a:hover { color: var(--ink); }
.cv-btn { font-family: var(--sans); font-size: 13px; font-weight: 500; color: var(--paper); background: var(--ink); border: 1px solid var(--ink); cursor: pointer; padding: 11px 20px; border-radius: 7px; display: inline-flex; align-items: center; gap: 8px; transition: transform 0.4s var(--ease), background 0.3s var(--ease); white-space: nowrap; }
.cv-btn:hover { transform: translateY(-2px); background: var(--orange); border-color: var(--orange); }
.cv-btn.alt { background: transparent; color: var(--ink); }
.cv-btn.alt:hover { background: var(--ink); color: var(--paper); border-color: var(--ink); transform: translateY(-2px); }
@media (max-width: 820px) { .cv-nav-links { display: none; } }

/* HERO */
.cv-hero { position: relative; display: flex; flex-direction: column; padding-top: clamp(34px, 4.5vw, 68px); overflow: hidden; }
.cv-hero-inner { position: relative; z-index: 2; text-align: center; max-width: 1060px; margin: 0 auto clamp(6px, 1.5vw, 20px); padding: 0 var(--pad); }
.cv-eyebrow { margin-bottom: clamp(22px, 3vw, 32px); }
.cv-h1 { font-family: var(--sans); font-weight: 800; text-transform: uppercase; font-size: clamp(38px, 5.7vw, 78px); line-height: 0.96; letter-spacing: -0.02em; }
.cv-h1 .cv-g { color: var(--ink-3); }
/* serif word mixed into the sans caps headline */
.cv-h1 .ser { font-family: var(--serif); font-style: italic; font-weight: 400; text-transform: none; letter-spacing: -0.005em; font-size: 1.08em; padding-right: 0.06em; }
/* orange highlight overlay on a word */
.cv-h1 .hl { position: relative; display: inline-block; color: var(--paper); padding: 0 0.12em; }
.cv-h1 .hl::before { content: ''; position: absolute; left: 0; right: 0; top: 0.1em; bottom: 0.08em; background: var(--orange); z-index: -1; }
.cv-hero-sub { font-family: var(--serif); font-weight: 400; font-size: clamp(18px, 2vw, 25px); color: var(--ink-2); max-width: 40ch; margin: clamp(22px,3vw,30px) auto 0; line-height: 1.5; letter-spacing: -0.01em; }
.cv-hero-cta { margin-top: clamp(28px, 3.5vw, 40px); display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
.cv-hero-art { position: relative; width: 100%; height: clamp(420px, 56vw, 740px); z-index: 1; pointer-events: none; overflow: hidden; }
.cv-hero-art img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 20%;
  -webkit-mask-image: linear-gradient(to bottom, transparent 0%, #000 7%, #000 100%); mask-image: linear-gradient(to bottom, transparent 0%, #000 7%, #000 100%); }
.cv-hero-art .blue { -webkit-mask-image: linear-gradient(100deg, #000 0%, transparent 30%), linear-gradient(to bottom, transparent 0%, #000 7%, #000 100%); -webkit-mask-composite: source-in; mask-image: linear-gradient(100deg, #000 0%, transparent 30%), linear-gradient(to bottom, transparent 0%, #000 7%, #000 100%); mask-composite: intersect; opacity: 0.85; }

/* hero illustration framed as an engraving plate */
.cv-hero-plate { position: relative; margin-top: clamp(16px, 3vw, 34px); border-top: 1px solid var(--line-2); }
.cv-plate-head, .cv-plate-foot { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 11px var(--pad); }
.cv-plate-head { border-bottom: 1px solid var(--line); }
.cv-plate-foot { border-top: 1px solid var(--line); }
.cv-plate-head .cv-mono, .cv-plate-foot .cv-mono, .cv-plate-head > span, .cv-plate-foot > span { color: var(--ink-3); }
.cv-plate-mid { color: var(--ink-2) !important; }
.cv-plate-scroll { display: inline-block; animation: cv-nudge 1.8s ease-in-out infinite; }
@keyframes cv-nudge { 0%,100%{transform:translateY(0)} 50%{transform:translateY(3px)} }
/* construction guide lines down the content edges */
.cv-hero-art::before, .cv-hero-art::after { content: ''; position: absolute; top: 0; bottom: 0; width: 1px; background: var(--line); z-index: 3; }
.cv-hero-art::before { left: var(--pad); }
.cv-hero-art::after { right: var(--pad); }
/* vertical margin labels */
.cv-plate-side { position: absolute; top: 50%; writing-mode: vertical-rl; text-orientation: mixed; color: var(--ink-3); letter-spacing: 0.26em; font-size: 10px; z-index: 4; }
.cv-plate-side.l { left: 12px; transform: translateY(-50%) rotate(180deg); }
.cv-plate-side.r { right: 12px; transform: translateY(-50%); }
@media (max-width: 760px) { .cv-plate-mid { display: none; } .cv-plate-side { display: none; } .cv-hero-art::before { left: 10px; } .cv-hero-art::after { right: 10px; } }
.cv-scrollcue { position: absolute; left: 50%; bottom: 22px; transform: translateX(-50%); z-index: 3; }

/* SECTION */
.cv-sec { position: relative; padding: clamp(72px, 11vw, 150px) 0; }
.cv-rule { border: none; border-top: 1px solid var(--line); }
.cv-kick { display: flex; align-items: center; gap: 8px; margin-bottom: clamp(26px,3vw,38px); }
.cv-kick::before, .cv-kick::after { content: ''; }
.cv-h2 { font-family: var(--serif); font-weight: 400; font-size: clamp(34px, 5.2vw, 72px); line-height: 1.0; letter-spacing: -0.03em; }

/* what we do */
.cv-do-head { display: grid; grid-template-columns: 1.1fr 0.9fr; gap: clamp(28px,5vw,64px); align-items: end; margin-bottom: clamp(40px,6vw,72px); }
.cv-do-head p { font-size: 15px; color: var(--ink-2); line-height: 1.7; max-width: 46ch; }
.cv-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0; border: 1px solid var(--line); background: var(--paper); }
.cv-card { padding: clamp(26px, 3vw, 40px) clamp(22px,2.6vw,34px); border-right: 1px solid var(--line); min-height: clamp(220px, 24vw, 300px); display: flex; flex-direction: column; transition: background 0.4s var(--ease); }
.cv-card:last-child { border-right: none; }
.cv-card:hover { background: var(--paper-2); }
.cv-card .cv-cn { font-family: var(--mono); font-size: 12px; color: var(--ink-3); margin-bottom: auto; letter-spacing: 0.02em; }
.cv-card .cv-cn b { color: var(--orange); font-weight: 400; }
.cv-card .cv-ct { font-family: var(--serif); font-size: clamp(23px, 2.4vw, 30px); letter-spacing: -0.02em; margin-top: clamp(40px,6vw,80px); }
.cv-card .cv-cd { font-size: 14px; color: var(--ink-2); line-height: 1.6; margin-top: 12px; }
@media (max-width: 760px) { .cv-do-head { grid-template-columns: 1fr; } .cv-cards { grid-template-columns: 1fr; } .cv-card { border-right: none; border-bottom: 1px solid var(--line); } .cv-card:last-child { border-bottom: none; } }

/* services list */
.cv-svc-list { border-top: 1px solid var(--line); }
.cv-svc-row { display: grid; grid-template-columns: 64px 1fr 1.15fr; gap: clamp(16px,3vw,48px); align-items: baseline; padding: clamp(24px,3vw,38px) 0; border-bottom: 1px solid var(--line); transition: padding-left 0.4s var(--ease), background 0.4s var(--ease); }
.cv-svc-row:hover { padding-left: 14px; background: linear-gradient(to right, var(--paper-2), transparent 70%); }
.cv-svc-n b { color: var(--orange); font-weight: 600; }
.cv-svc-t { font-family: var(--serif); font-size: clamp(23px,2.8vw,36px); letter-spacing: -0.02em; line-height: 1.05; }
.cv-svc-d { font-size: 15px; color: var(--ink-2); line-height: 1.65; max-width: 48ch; }
@media (max-width:760px){ .cv-svc-row { grid-template-columns: 1fr; gap: 8px; } }

/* work grid */
.cv-work { display: grid; grid-template-columns: repeat(3, 1fr); gap: clamp(16px,2vw,24px); }
.cv-work-card { display: block; border: 1px solid var(--line-2); overflow: hidden; background: var(--paper); transition: transform 0.6s var(--ease), border-color 0.4s var(--ease); }
.cv-work-card:hover { transform: translateY(-6px); border-color: var(--ink-3); }
.cv-work-shot { aspect-ratio: 16/11; overflow: hidden; background: #e7e5dd; }
.cv-work-shot img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.9s var(--ease); filter: saturate(0.96); }
.cv-work-card:hover .cv-work-shot img { transform: scale(1.04); }
.cv-work-meta { display: flex; align-items: baseline; justify-content: space-between; gap: 14px; padding: 18px 20px; border-top: 1px solid var(--line); }
.cv-work-meta .wn { font-family: var(--serif); font-size: clamp(20px,2vw,25px); letter-spacing: -0.015em; }
.cv-work-meta .ws { font-family: var(--label); font-size: 10px; text-transform: uppercase; letter-spacing: 0.08em; color: var(--ink-3); margin-top: 5px; }
.cv-work-meta .wr { font-family: var(--label); font-size: 10px; text-transform: uppercase; letter-spacing: 0.06em; color: var(--orange); white-space: nowrap; flex-shrink: 0; }
@media (max-width: 860px) { .cv-work { grid-template-columns: 1fr 1fr; } }
@media (max-width: 560px) { .cv-work { grid-template-columns: 1fr; } }

/* team */
.cv-team { display: grid; grid-template-columns: repeat(4, 1fr); gap: clamp(16px,2vw,24px); }
.cv-person { }
.cv-person .ph { aspect-ratio: 1/1; overflow: hidden; background: #e7e5dd; border: 1px solid var(--line-2); }
.cv-person .ph img { width: 100%; height: 100%; object-fit: cover; filter: grayscale(0.25) saturate(0.95); transition: filter 0.5s var(--ease), transform 1s var(--ease); }
.cv-person:hover .ph img { filter: none; transform: scale(1.03); }
.cv-person .pn { font-family: var(--serif); font-size: 20px; letter-spacing: -0.015em; margin-top: 16px; }
.cv-person .pr { font-family: var(--label); font-size: 10px; text-transform: uppercase; letter-spacing: 0.08em; color: var(--ink-2); margin-top: 6px; }
@media (max-width: 760px) { .cv-team { grid-template-columns: 1fr 1fr; } }

/* illustration placeholders — "plate to be engraved" */
.cv-ph { position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 9px; text-align: center; padding: 22px; border: 1px solid var(--line-2); background: var(--paper-2); background-image: radial-gradient(var(--dot) 1px, transparent 1px); background-size: 15px 15px; }
.cv-ph::before, .cv-ph::after { content: ''; position: absolute; width: 11px; height: 11px; border: 1px solid var(--ink-3); opacity: 0.45; }
.cv-ph::before { top: 7px; left: 7px; border-right: none; border-bottom: none; }
.cv-ph::after { bottom: 7px; right: 7px; border-left: none; border-top: none; }
.cv-ph-plus { width: 36px; height: 36px; border: 1px solid var(--line-2); border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 18px; color: var(--orange); background: var(--paper); margin-bottom: 2px; }
.cv-ph-k { font-family: var(--label); font-size: 9.5px; text-transform: uppercase; letter-spacing: 0.16em; color: var(--ink-3); }
.cv-ph-t { font-family: var(--serif); font-size: clamp(16px, 1.8vw, 22px); color: var(--ink-2); line-height: 1.1; max-width: 22ch; }
.cv-ph-s { font-family: var(--label); font-size: 9.5px; text-transform: uppercase; letter-spacing: 0.1em; color: var(--ink-3); max-width: 24ch; }
.cv-ph-row { display: grid; grid-template-columns: repeat(5, 1fr); gap: clamp(12px, 1.5vw, 18px); margin-top: clamp(32px, 4.5vw, 56px); }
.cv-ph-row .cv-ph { aspect-ratio: 3 / 4; padding: 16px 12px; gap: 7px; }
.cv-ph-row .cv-ph .cv-ph-plus { width: 30px; height: 30px; font-size: 16px; }
.cv-ph-row .cv-ph .cv-ph-t { font-size: 15px; }
@media (max-width: 860px) { .cv-ph-row { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 520px) { .cv-ph-row { grid-template-columns: 1fr; } }

/* statement */
.cv-statement { position: relative; }
.cv-statement-grid { display: grid; grid-template-columns: 1fr clamp(220px, 28vw, 360px); gap: clamp(32px,6vw,80px); align-items: center; }
.cv-lead { font-family: var(--sans); font-weight: 800; text-transform: uppercase; font-size: clamp(22px, 2.8vw, 38px); letter-spacing: -0.015em; line-height: 1; margin-bottom: 16px; }
.cv-ssent { font-family: var(--serif); font-weight: 400; font-size: clamp(26px, 3.6vw, 50px); line-height: 1.14; letter-spacing: -0.02em; }
.cv-fig { position: relative; aspect-ratio: 3/4.2; }
.cv-fig .blk { position: absolute; left: 10%; top: 8%; width: 74%; height: 80%; background: var(--orange); }
.cv-fig img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; object-position: bottom; }
@media (max-width: 820px) { .cv-statement-grid { grid-template-columns: 1fr; } .cv-fig { max-width: 300px; margin: 0 auto; } }

/* proof */
.cv-proof { display: grid; grid-template-columns: repeat(4, 1fr); gap: clamp(20px,3vw,40px); border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); padding: clamp(40px,5vw,64px) 0; }
.cv-stat .n { font-family: var(--serif); font-weight: 400; font-size: clamp(44px, 6vw, 88px); line-height: 0.9; letter-spacing: -0.03em; }
.cv-stat .n em { font-style: normal; color: var(--orange); }
.cv-stat .l { font-family: var(--mono); font-size: 11px; text-transform: uppercase; color: var(--ink-2); margin-top: 16px; letter-spacing: 0.03em; }
@media (max-width: 680px) { .cv-proof { grid-template-columns: 1fr 1fr; gap: 36px 24px; } }

/* posters */
.cv-posters { display: grid; grid-template-columns: repeat(3, 1fr); gap: clamp(16px,2vw,24px); }
.cv-poster { position: relative; aspect-ratio: 3/4; border: 1px solid var(--line-2); overflow: hidden; background: var(--paper); transition: transform 0.6s var(--ease); display: flex; flex-direction: column; }
.cv-poster:hover { transform: translateY(-6px); }
.cv-poster.ink { background: #1b1a16; }
.cv-poster-art { position: absolute; inset: 0; }
.cv-poster-art img { width: 100%; height: 100%; object-fit: cover; }
.cv-poster.ink .cv-poster-art img { mix-blend-mode: screen; filter: grayscale(1) contrast(1.1) brightness(1.1); opacity: 0.85; }
.cv-poster-top { position: relative; z-index: 2; display: flex; align-items: center; justify-content: space-between; padding: 18px 20px; }
.cv-poster-top .pm { font-family: var(--serif); font-size: 16px; }
.cv-poster.ink .cv-poster-top { color: #f3f1eb; }
.cv-poster-top .px { font-family: var(--mono); font-size: 10px; text-transform: uppercase; color: var(--ink-3); }
.cv-poster.ink .px { color: rgba(255,255,255,0.5); }
.cv-poster-cap { position: relative; z-index: 2; margin-top: auto; padding: 20px; }
.cv-poster-cap .pt { font-family: var(--serif); font-size: clamp(21px, 2.1vw, 27px); line-height: 1.08; letter-spacing: -0.015em; }
.cv-poster.ink .pt { color: #f3f1eb; }
.cv-poster-cap .pd { font-family: var(--mono); font-size: 11px; color: var(--ink-2); margin-top: 10px; text-transform: uppercase; }
.cv-poster.ink .pd { color: rgba(255,255,255,0.55); }
@media (max-width: 760px) { .cv-posters { grid-template-columns: 1fr; max-width: 420px; margin: 0 auto; } }

/* CTA */
.cv-cta { position: relative; overflow: hidden; }
.cv-cta-art { position: absolute; right: clamp(16px, 3vw, 56px); top: 50%; transform: translateY(-50%); width: clamp(240px, 32vw, 420px); z-index: 1; }
@media (max-width: 820px) { .cv-cta-art { display: none; } }
.cv-cta-in { position: relative; z-index: 1; max-width: 20ch; }
.cv-cta-h { font-family: var(--serif); font-weight: 400; font-size: clamp(40px, 6.4vw, 96px); line-height: 0.98; letter-spacing: -0.035em; }
.cv-cta-sub { font-size: 16px; color: var(--ink-2); margin-top: 22px; max-width: 42ch; }
.cv-cta-btns { margin-top: 34px; display: flex; gap: 12px; flex-wrap: wrap; }

/* FOOTER */
.cv-foot { border-top: 1px solid var(--line); padding: clamp(48px,6vw,72px) 0 40px; }
.cv-foot-top { display: flex; justify-content: space-between; gap: 40px; flex-wrap: wrap; }
.cv-foot-links { display: flex; gap: clamp(28px,5vw,64px); flex-wrap: wrap; }
.cv-foot-col h4 { font-family: var(--mono); font-size: 10px; text-transform: uppercase; color: var(--ink-3); margin-bottom: 14px; font-weight: 400; letter-spacing: 0.04em; }
.cv-foot-col a { display: block; font-size: 14px; color: var(--ink-2); margin-bottom: 10px; transition: color 0.3s var(--ease); }
.cv-foot-col a:hover { color: var(--ink); }
.cv-foot-mark { font-family: var(--serif); font-weight: 400; font-size: clamp(64px, 17vw, 240px); line-height: 0.82; letter-spacing: -0.04em; margin-top: clamp(40px,7vw,90px); }
.cv-foot-base { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; flex-wrap: wrap; margin-top: 30px; }
.cv-credits { font-family: var(--mono); font-size: 10px; color: var(--ink-3); line-height: 1.7; max-width: 70ch; margin-top: 26px; }
.cv-credits a { color: var(--ink-2); text-decoration: underline; text-underline-offset: 2px; }

@media (prefers-reduced-motion: reduce) {
  .cv [data-rv] { opacity: 1 !important; transform: none !important; transition: none !important; }
  .cv * { animation: none !important; }
}
`;

/* real homepage data */
const SERVICES = [
  { n: '01', t: 'ERP & Core Software',       d: "The core software an enterprise runs on — built from scratch or modernising what's already there, with AI woven through it." },
  { n: '02', t: 'Internal Tools on Your ERP', d: 'Dashboards, automations and internal systems layered on top of traditional ERPs like Marg, Tally and SAP.' },
  { n: '03', t: 'Mobile & Web Applications',  d: 'Customer-facing apps and platforms — mobile and web — built for real usage, reliability and scale.' },
  { n: '04', t: 'E-commerce',                 d: 'High-performing stores and commerce systems for brands that sell — Shopify and fully custom builds.' },
  { n: '05', t: 'Applied AI & Workflows',     d: 'AI features, agents and automations in production — plus the AI-assisted workflows that let us ship faster.' },
];

const AI_POINTS = [
  { k: '↳ Delivery',   t: 'AI-assisted', d: 'Workflows that compress months of build into weeks — without giving up craft.' },
  { k: '↳ Product',    t: 'AI inside',   d: 'Agents, copilots and AI features built into the software we ship.' },
  { k: '↳ Operations', t: 'Automated',   d: 'The busywork runs itself — quietly, reliably, at scale.' },
];

const STATS = [
  { n: '50+', l: 'Products shipped' },
  { n: '92%', l: 'Client retention' },
  { n: '2+',  l: 'Years operating' },
  { n: '11+', l: 'Industries served' },
];

const WORK = [
  { nm: 'Eatops',       sector: 'Café ERP · Software',    res: 'Live',          img: '/eatops.png',          href: 'https://eatops.co' },
  { nm: 'Mockzy',       sector: 'AI Product',             res: 'Live · Paying', img: '/mockzy.png',          to: '/work/mockzy' },
  { nm: 'Giva',         sector: 'Jewellery · E-commerce', res: 'Multi-store · Live', img: '/giva-store.png', href: 'https://giva.co' },
  { nm: "Haldiram's UK", sector: 'Retail · E-commerce',   res: 'Live',          img: '/haldiram-retail.jpg', href: 'https://myhaldirams.uk' },
  { nm: 'Quickhunt',    sector: 'SaaS · Product',         res: 'Signups ↑',     img: '/quickhunt.png',       to: '/work/quickhunt' },
  { nm: 'Galli',        sector: 'Streetwear · E-commerce', res: 'Live',         img: '/galli.png',           href: 'https://galli.co.in' },
];

const TEAM = [
  { nm: 'Sarthak Tiwari',  rl: 'Founder · Your prime POC', img: '/sarthak .jpeg' },
  { nm: 'Aditya Pati',     rl: 'Head of AI',               img: '/aditya-pati.jpg' },
  { nm: 'Amit Bhatia',     rl: 'Head of Design',           img: '/amit-bhatia.jpg' },
  { nm: 'Aditya Tripathi', rl: 'Operations · PM',          img: '/aditya.jpeg' },
];

export default function Revamp() {
  const rootRef = useRef(null);
  const heroArt = useRef(null);

  useEffect(() => {
    const els = rootRef.current?.querySelectorAll('[data-rv]') || [];
    const io = new IntersectionObserver((e) => {
      e.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  // slow parallax on hero engraving
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (heroArt.current) heroArt.current.style.transform = `translateY(${y * 0.12}px)`;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div className="cv" ref={rootRef}>
      <style>{CSS}</style>

      {/* NAV */}
      <nav className="cv-nav">
        <div className="cv-nav-in">
          <a href="/revamp" className="cv-brand"><span className="cv-mark" /><b>Crestify</b></a>
          <div className="cv-nav-links">
            <a href="#studio">Services</a>
            <a href="#work">Work</a>
            <a href="#team">Team</a>
            <Link to="/about">About</Link>
          </div>
          <Link to="/contact" className="cv-btn">Start a project</Link>
        </div>
      </nav>

      {/* HERO */}
      <header className="cv-hero">
        <div className="cv-hero-inner">
          <div className="cv-eyebrow cv-mono" data-rv>( AI-first software studio · Dehradun, India )</div>
          <h1 className="cv-h1" data-rv data-d="1">We build the<br /><span className="ser">software</span> your<br /><span className="hl">business</span> runs on.</h1>
          <p className="cv-hero-sub" data-rv data-d="2">The core software enterprises run on — ERPs, internal systems and e-commerce. Heavily AI-assisted, owned end to end.</p>
          <div className="cv-hero-cta" data-rv data-d="3">
            <Link to="/contact" className="cv-btn">Start a project</Link>
            <a href="#work" className="cv-btn alt">See the work</a>
          </div>
        </div>
        <div className="cv-hero-plate" data-rv data-d="2">
          <div className="cv-plate-head cv-mono">
            <span>Fig. I</span>
            <span className="cv-plate-mid">Minerva — the wisdom of systems</span>
            <span>MMXXIII</span>
          </div>
          <div className="cv-hero-art" ref={heroArt}>
            <img className="cv-eng nat" src="/revamp/hero.webp" alt="Engraving of Minerva, goddess of wisdom, holding a glowing network sphere beside an owl" />
            <img className="cv-eng cv-eng-orange blue" src="/revamp/hero.webp" alt="" aria-hidden="true" />
            <span className="cv-plate-side l">Antiquity</span>
            <span className="cv-plate-side r">Intelligence</span>
          </div>
          <div className="cv-plate-foot cv-mono">
            <span>The intelligence of antiquity — the systems of tomorrow.</span>
            <span aria-hidden><span className="cv-plate-scroll">Scroll ↓</span></span>
          </div>
        </div>
      </header>

      {/* WHAT WE DO */}
      <section className="cv-sec" id="studio">
        <div className="cv-wrap">
          <div className="cv-do-head">
            <div>
              <div className="cv-kick cv-mono" data-rv>( What we build )</div>
              <h2 className="cv-h2" data-rv data-d="1">Core software,<br />and <span className="cv-g">commerce.</span></h2>
            </div>
            <p data-rv data-d="2">Two things we're great at: the core software an enterprise runs on — ERPs, internal systems and apps — and the e-commerce that sells. Both, AI-first.</p>
          </div>
          <div className="cv-svc-list">
            {SERVICES.map(s => (
              <div className="cv-svc-row" key={s.n} data-rv>
                <div className="cv-svc-n cv-mono"><b>{s.n}</b></div>
                <div className="cv-svc-t">{s.t}</div>
                <div className="cv-svc-d">{s.d}</div>
              </div>
            ))}
          </div>
          <div className="cv-ph-row">
            {[
              { t: 'ERP & Core', s: 'Architect · blueprint' },
              { t: 'Internal Tools', s: 'Hephaestus · gears' },
              { t: 'Mobile & Web', s: 'Mercury · tablet' },
              { t: 'E-commerce', s: 'Mercury · caduceus' },
              { t: 'Applied AI', s: 'Clockwork mind' },
            ].map((m, i) => (
              <div className="cv-ph" key={m.t} data-rv data-d={(i % 3) + 1}>
                <div className="cv-ph-plus">+</div>
                <div className="cv-ph-k">Motif</div>
                <div className="cv-ph-t">{m.t}</div>
                <div className="cv-ph-s">{m.s}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATEMENT + FIGURE */}
      <section className="cv-sec cv-statement" style={{ background: 'var(--paper-2)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
        <div className="cv-wrap cv-statement-grid">
          <div data-rv>
            <div className="cv-lead">Crestify</div>
            <p className="cv-ssent">is an <span className="cv-orange">AI-first</span> software studio. We build the core software enterprises run on — <span className="cv-orange">ERPs</span>, internal systems and e-commerce — bringing traditional businesses into the modern, AI-driven era.</p>
          </div>
          <div className="cv-fig" data-rv data-d="1">
            <div className="cv-ph" style={{ position: 'absolute', inset: 0 }}>
              <div className="cv-ph-plus">+</div>
              <div className="cv-ph-k">Illustration · Fig. II</div>
              <div className="cv-ph-t">Minerva, standing</div>
              <div className="cv-ph-s">Portrait 3:4 · holding a tablet</div>
            </div>
          </div>
        </div>
      </section>

      {/* AI-FIRST */}
      <section className="cv-sec" id="ai">
        <div className="cv-wrap">
          <div className="cv-do-head">
            <div>
              <div className="cv-kick cv-mono" data-rv>( AI-first )</div>
              <h2 className="cv-h2" data-rv data-d="1">Built with <span className="cv-g">AI at the core.</span></h2>
            </div>
            <p data-rv data-d="2">We're heavily AI-assisted. The workflows we've built let a small, senior team ship enterprise software at a pace a traditional studio can't match — without giving up craft.</p>
          </div>
          <div className="cv-cards" data-rv>
            {AI_POINTS.map(p => (
              <div className="cv-card" key={p.t}>
                <div className="cv-cn">{p.k}</div>
                <div className="cv-ct">{p.t}</div>
                <div className="cv-cd">{p.d}</div>
              </div>
            ))}
          </div>
          <div className="cv-ph" data-rv style={{ marginTop: 'clamp(16px,2vw,24px)', aspectRatio: '16 / 5' }}>
            <div className="cv-ph-plus">+</div>
            <div className="cv-ph-k">Illustration · AI motif</div>
            <div className="cv-ph-t">Orrery / astrolabe as a network</div>
            <div className="cv-ph-s">Wide · constellation lattice</div>
          </div>
        </div>
      </section>

      {/* PROOF */}
      <section className="cv-sec" style={{ paddingTop: 'clamp(56px,7vw,96px)', paddingBottom: 'clamp(56px,7vw,96px)' }} id="approach">
        <div className="cv-wrap">
          <div className="cv-proof">
            {STATS.map((s, i) => (
              <div className="cv-stat" key={s.l} data-rv data-d={(i % 3) + 1}>
                <div className="n"><em>{s.n}</em></div>
                <div className="l">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SELECTED WORK */}
      <section className="cv-sec" style={{ paddingTop: 0 }} id="work">
        <div className="cv-wrap">
          <div className="cv-do-head">
            <div>
              <div className="cv-kick cv-mono" data-rv>( Selected work )</div>
              <h2 className="cv-h2" data-rv data-d="1">Built. Shipped.<br /><span className="cv-g">Still live.</span></h2>
            </div>
            <p data-rv data-d="2">A studio is only as good as what it ships. A selection of products and platforms we own end to end — click any to visit it live.</p>
          </div>
          <div className="cv-work">
            {WORK.map((p, i) => {
              const inner = (
                <>
                  <div className="cv-work-shot"><img src={p.img} alt={`${p.nm} — ${p.sector}`} loading="lazy" /></div>
                  <div className="cv-work-meta">
                    <div><div className="wn">{p.nm}</div><div className="ws">{p.sector}</div></div>
                    <div className="wr">{p.res}</div>
                  </div>
                </>
              );
              return p.to
                ? <Link className="cv-work-card" to={p.to} key={p.nm} data-rv data-d={(i % 3) + 1}>{inner}</Link>
                : <a className="cv-work-card" href={p.href} target="_blank" rel="noopener noreferrer" key={p.nm} data-rv data-d={(i % 3) + 1}>{inner}</a>;
            })}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="cv-sec" style={{ background: 'var(--paper-2)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }} id="team">
        <div className="cv-wrap">
          <div className="cv-do-head">
            <div>
              <div className="cv-kick cv-mono" data-rv>( The team )</div>
              <h2 className="cv-h2" data-rv data-d="1">Small team,<br /><span className="cv-g">senior hands.</span></h2>
            </div>
            <p data-rv data-d="2">You work directly with the people writing the code and shaping the design — no juniors, no handoffs, no middle-man.</p>
          </div>
          <div className="cv-team">
            {TEAM.map((p, i) => (
              <div className="cv-person" key={p.nm} data-rv data-d={(i % 4) + 1}>
                <div className="ph"><img src={p.img} alt={p.nm} loading="lazy" /></div>
                <div className="pn">{p.nm}</div>
                <div className="pr">{p.rl}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cv-sec cv-cta" style={{ borderTop: '1px solid var(--line)' }} id="journal">
        <div className="cv-cta-art">
          <div className="cv-ph" style={{ width: '100%', aspectRatio: '4 / 3' }}>
            <div className="cv-ph-plus">+</div>
            <div className="cv-ph-k">Illustration · Fig. III</div>
            <div className="cv-ph-t">Hands reaching</div>
            <div className="cv-ph-s">Landscape · network node</div>
          </div>
        </div>
        <div className="cv-wrap">
          <div className="cv-cta-in">
            <div className="cv-kick cv-mono" data-rv>( Let's build )</div>
            <h2 className="cv-cta-h" data-rv data-d="1">Bring your business<br />into the <span className="cv-g">AI era.</span></h2>
            <p className="cv-cta-sub" data-rv data-d="2">Tell us what you're running on today. We'll come back with a point of view, a plan and a fixed price — no pitch deck.</p>
            <div className="cv-cta-btns" data-rv data-d="3">
              <Link to="/contact" className="cv-btn">Start a project</Link>
              <a href="https://wa.me/919820611285" target="_blank" rel="noopener noreferrer" className="cv-btn alt">WhatsApp us</a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="cv-foot">
        <div className="cv-wrap">
          <div className="cv-foot-top">
            <div style={{ maxWidth: '34ch' }}>
              <div className="cv-brand" style={{ fontSize: 24, marginBottom: 12 }}><span className="cv-mark" /><b>Crestify</b></div>
              <p style={{ fontSize: 14, color: 'var(--ink-2)', lineHeight: 1.6 }}>A founder-led execution studio. E-commerce systems, software platforms and embedded teams, owned end to end.</p>
            </div>
            <div className="cv-foot-links">
              <div className="cv-foot-col">
                <h4>Studio</h4>
                <Link to="/work">Work</Link><Link to="/services">Services</Link><Link to="/about">About</Link><Link to="/careers">Careers</Link>
              </div>
              <div className="cv-foot-col">
                <h4>Connect</h4>
                <Link to="/contact">Contact</Link>
                <a href="https://wa.me/919820611285" target="_blank" rel="noopener noreferrer">WhatsApp</a>
                <a href="https://www.linkedin.com/in/sarthackk/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              </div>
            </div>
          </div>
          <div className="cv-foot-mark">Crestify</div>
          <div className="cv-foot-base">
            <span className="cv-mono">© {new Date().getFullYear()} · Dehradun, India</span>
            <span className="cv-mono">Test revamp · /revamp</span>
          </div>
          <p className="cv-credits">
            Placeholder imagery (public domain, to be replaced): “Colosseum, Rome” &amp; “The Triumphal Arch, from Grotteschi” by Giovanni Battista Piranesi, and “Diana” by Philips Galle — <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener noreferrer">CC0</a>, via the Rijksmuseum &amp; The Metropolitan Museum of Art.
          </p>
        </div>
      </footer>
    </div>
  );
}
