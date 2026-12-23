import { Fragment, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

/* ────────────────────────────────────────────────────────────────────────
   Crestify — AI-first studio landing (test page at /revamp)
   Direction: blueprint cobalt blue + warm off-white. Dark-blue hero with the
   classical engraving in a light blueprint treatment, big blue serif stats on
   off-white, Fraunces serif + Archivo sans. Copy is PLACEHOLDER-ish, swappable.
──────────────────────────────────────────────────────────────────────── */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..500&family=Archivo:wght@400;500;600;700;800&display=swap');

.cv {
  --blue:      #2B2BE6;
  --blue-deep: #1A1AC0;
  --blue-900:  #0F0F7A;
  --paper:     #F1E9D3;
  --paper-2:   #E8DFC4;
  --ink:       #15155A;
  --ink-2:     #53538C;
  --ink-3:     #8686AE;
  --on-blue:   #F1E9D3;
  --on-blue-2: rgba(241,233,211,0.66);
  --line:      rgba(21,21,90,0.14);
  --line-b:    rgba(241,233,211,0.2);
  --dot:       rgba(21,21,90,0.12);
  --serif:     'Fraunces', Georgia, serif;
  --sans:      'Archivo', system-ui, sans-serif;
  --pad:       clamp(20px, 5vw, 72px);
  --maxw:      1320px;
  --ease:      cubic-bezier(0.22, 1, 0.36, 1);

  background-color: var(--paper);
  background-image: linear-gradient(rgba(21,21,90,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(21,21,90,0.045) 1px, transparent 1px);
  background-size: 46px 46px;
  color: var(--ink);
  font-family: var(--sans);
  font-size: 16px; line-height: 1.55;
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}
.cv *, .cv *::before, .cv *::after { box-sizing: border-box; margin: 0; padding: 0; }
.cv ::selection { background: var(--blue); color: var(--on-blue); }
.cv a { text-decoration: none; }
.cv a:not(.cv-btn) { color: inherit; }
.cv-wrap { max-width: var(--maxw); margin: 0 auto; padding-left: var(--pad); padding-right: var(--pad); }

.cv [data-rv] { opacity: 0; transform: translateY(22px); transition: opacity 0.9s var(--ease), transform 0.9s var(--ease); }
.cv [data-rv].in { opacity: 1; transform: none; }
.cv [data-rv][data-d="1"] { transition-delay: 0.07s; }
.cv [data-rv][data-d="2"] { transition-delay: 0.14s; }
.cv [data-rv][data-d="3"] { transition-delay: 0.21s; }
.cv [data-rv][data-d="4"] { transition-delay: 0.28s; }

.cv-label { font-family: var(--sans); font-weight: 600; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; }
.cv-serif { font-family: var(--serif); font-weight: 400; letter-spacing: -0.015em; }

/* ─── HERO (dark blueprint blue) ─────────────────────────────── */
.cv-hero { position: relative; min-height: 96vh; display: flex; flex-direction: column; background:
    radial-gradient(ellipse 80% 60% at 50% 0%, var(--blue) 0%, var(--blue-deep) 42%, var(--blue-900) 100%);
  color: var(--on-blue); overflow: hidden; }
.cv-hero::after { content: ''; position: absolute; inset: 0; pointer-events: none;
  background-image: linear-gradient(rgba(241,233,211,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(241,233,211,0.07) 1px, transparent 1px); background-size: 46px 46px; z-index: 1; }
.cv-hero > * { position: relative; z-index: 3; }
.cv-schem { width: 100%; max-width: 740px; margin: clamp(34px, 5vw, 60px) auto 0; color: var(--on-blue-2); }
.cv-schem svg { width: 100%; height: auto; display: block; }
.cv-schem text { fill: var(--on-blue-2); stroke: none; font-family: var(--sans); font-size: 12px; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; }
.cv-nav-pill { display: inline-flex; align-items: center; gap: 2px; background: rgba(241,233,211,0.07); border: 1px solid var(--line-b); border-radius: 999px; padding: 5px; }
.cv-nav-pill a { font-size: 14px; color: var(--on-blue-2); padding: 7px 16px; border-radius: 999px; transition: color 0.3s var(--ease), background 0.3s var(--ease); }
.cv-nav-pill a:hover { color: var(--on-blue); background: rgba(241,233,211,0.08); }
@media (max-width: 880px) { .cv-nav-pill { display: none; } }
.cv-badge { display: inline-flex; align-items: center; gap: 10px; padding: 6px 8px 6px 16px; border: 1px solid var(--line-b); border-radius: 999px; background: rgba(241,233,211,0.06); font-size: 12.5px; color: var(--on-blue-2); margin-bottom: clamp(26px, 4vw, 40px); }
.cv-badge .chip { background: var(--paper); color: var(--blue); font-weight: 700; font-size: 10.5px; letter-spacing: 0.04em; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; }

.cv-nav { display: flex; align-items: center; justify-content: space-between; gap: 20px; padding: 18px var(--pad); max-width: var(--maxw); margin: 0 auto; position: relative; z-index: 3; }
.cv-brand { font-family: var(--serif); font-size: 21px; letter-spacing: -0.02em; display: flex; align-items: center; gap: 9px; color: var(--on-blue); }
.cv-brand b { font-weight: 500; }
.cv-mark { width: 15px; height: 15px; position: relative; flex-shrink: 0; }
.cv-mark::before, .cv-mark::after { content: ''; position: absolute; background: var(--on-blue); }
.cv-mark::before { inset: 0 45% 0 45%; } .cv-mark::after { inset: 45% 0 45% 0; }
.cv-nav-links { display: flex; gap: 26px; }
.cv-nav-links a { font-size: 14px; color: var(--on-blue-2); transition: color 0.3s var(--ease); }
.cv-nav-links a:hover { color: var(--on-blue); }
@media (max-width: 860px) { .cv-nav-links { display: none; } }

.cv-btn { font-family: var(--sans); font-size: 13px; font-weight: 600; cursor: pointer; padding: 11px 20px; border-radius: 6px; display: inline-flex; align-items: center; gap: 8px; white-space: nowrap; transition: transform 0.4s var(--ease), background 0.3s var(--ease), color 0.3s var(--ease); border: 1px solid transparent; }
/* light button (on blue) */
.cv-btn.light { background: var(--paper); color: var(--blue); }
.cv-btn.light:hover { transform: translateY(-2px); }
.cv-btn.ghost-b { background: transparent; color: var(--on-blue); border-color: var(--line-b); }
.cv-btn.ghost-b:hover { background: rgba(241,233,211,0.08); }
/* blue button (on paper) */
.cv-btn.blue { background: var(--blue); color: var(--on-blue); }
.cv-btn.blue:hover { transform: translateY(-2px); background: var(--blue-deep); }
.cv-btn.ghost { background: transparent; color: var(--ink); border-color: var(--line); }
.cv-btn.ghost:hover { background: var(--paper-2); }

.cv-hero-main { flex: 1; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; max-width: 1000px; width: 100%; margin: 0 auto; padding: clamp(32px, 5vw, 64px) var(--pad); }
.cv-hero-eyebrow { color: var(--on-blue-2); margin-bottom: clamp(26px, 4vw, 44px); display: inline-flex; align-items: center; gap: 9px; }
.cv-hero-eyebrow .yc { color: var(--paper); font-weight: 700; }
.cv-h1 { font-family: var(--serif); font-weight: 400; font-size: clamp(44px, 7vw, 100px); line-height: 0.98; letter-spacing: -0.035em; color: var(--on-blue); }
.cv-h1 .it { font-style: italic; color: var(--on-blue-2); }
.cv-h1 .hl { color: var(--blue); background: var(--paper); padding: 0 0.1em; border-radius: 3px; }
.cv-hero-sub { font-size: clamp(15px, 1.5vw, 18px); color: var(--on-blue-2); max-width: 46ch; margin: clamp(22px, 3vw, 30px) auto 0; line-height: 1.6; }
.cv-hero-cta { display: flex; gap: 12px; justify-content: center; margin-top: clamp(28px, 3.5vw, 40px); flex-wrap: wrap; }

/* dashboard / product mockup */
.cv-dash { border: 1px solid var(--line); border-radius: 12px; overflow: hidden; background: var(--paper); box-shadow: 0 34px 90px rgba(21,21,90,0.14); }
.cv-dash-bar { display: flex; align-items: center; gap: 12px; padding: 12px 16px; border-bottom: 1px solid var(--line); background: var(--paper-2); }
.cv-dash-dots { display: flex; gap: 6px; }
.cv-dash-dots i { width: 10px; height: 10px; border-radius: 50%; background: var(--line); display: block; }
.cv-dash-url { flex: 1; text-align: center; font-size: 12px; color: var(--ink-3); background: var(--paper); border: 1px solid var(--line); border-radius: 999px; padding: 6px 14px; max-width: 320px; margin: 0 auto; }
.cv-dash-img { width: 100%; display: block; }

/* logo strip */
.cv-logos { border-top: 1px solid var(--line-b); margin-top: clamp(20px, 3vw, 36px); }
.cv-logos-in { display: flex; align-items: center; justify-content: space-between; gap: clamp(20px, 4vw, 48px); padding: 24px var(--pad); max-width: var(--maxw); margin: 0 auto; flex-wrap: wrap; }
.cv-logos-in img { height: 22px; width: auto; max-width: 116px; object-fit: contain; filter: brightness(0) invert(1); opacity: 0.62; transition: opacity 0.3s var(--ease); }
.cv-logos-in img:hover { opacity: 1; }

/* ─── SECTION ─────────────────────────────────────────────────── */
.cv-sec { position: relative; padding: clamp(64px, 9vw, 130px) 0; }
.cv-kick { display: inline-flex; align-items: center; gap: 8px; color: var(--ink-2); margin-bottom: clamp(24px, 3vw, 36px); }
.cv-kick::before { content: ''; width: 22px; height: 1px; background: var(--blue); }
.cv-h2 { font-family: var(--serif); font-weight: 400; font-size: clamp(32px, 5vw, 66px); line-height: 1.0; letter-spacing: -0.03em; }
.cv-h2 .mut { color: var(--ink-3); }

/* stats (Bemark-style) */
.cv-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: clamp(20px, 3vw, 44px); }
.cv-stat .sl { color: var(--ink-2); display: flex; width: fit-content; align-items: center; gap: 7px; margin-bottom: 16px; }
.cv-stat .sl::after { content: '→'; color: var(--blue); }
.cv-stat .sn { font-family: var(--serif); font-weight: 400; font-size: clamp(44px, 6.4vw, 94px); line-height: 0.88; letter-spacing: -0.035em; color: var(--blue); }
.cv-stat .sn-wrap { display: inline-block; }
.cv-stat .cv-dim { position: relative; height: 1px; background: rgba(43,43,230,0.34); margin-top: 15px; }
.cv-stat .cv-dim::before, .cv-stat .cv-dim::after { content: ''; position: absolute; top: -4px; width: 1px; height: 9px; background: rgba(43,43,230,0.34); }
.cv-stat .cv-dim::before { left: 0; }
.cv-stat .cv-dim::after { right: 0; }
@media (max-width: 680px) { .cv-stats { grid-template-columns: 1fr 1fr; gap: 40px 24px; } }

/* big statement */
.cv-statement { text-align: center; }
.cv-statement .big { font-family: var(--serif); font-weight: 400; font-size: clamp(27px, 4vw, 54px); line-height: 1.14; letter-spacing: -0.02em; max-width: 24ch; margin: 0 auto; }
.cv-statement .big .bl { color: var(--blue); }

/* services list */
.cv-svc-list { border-top: 1px solid var(--line); }
.cv-svc-group { color: var(--ink-2); padding: clamp(18px,2.4vw,26px) 0 10px; border-bottom: 1px solid var(--line); }
.cv-svc-group::before { content: ''; display: inline-block; width: 22px; height: 1px; background: var(--blue); vertical-align: middle; margin-right: 10px; }
.cv-do-head { display: grid; grid-template-columns: 1.1fr 0.9fr; gap: clamp(28px,5vw,64px); align-items: end; margin-bottom: clamp(40px,6vw,72px); }
.cv-do-head p { font-size: 15px; color: var(--ink-2); line-height: 1.7; max-width: 46ch; }
.cv-svc-row { display: grid; grid-template-columns: 58px 1fr 1.15fr; gap: clamp(16px,3vw,48px); align-items: baseline; padding: clamp(24px,3vw,38px) 0; border-bottom: 1px solid var(--line); transition: padding-left 0.4s var(--ease), background 0.4s var(--ease); }
.cv-svc-row:hover { padding-left: 14px; background: linear-gradient(to right, var(--paper-2), transparent 70%); }
.cv-svc-ic { display: flex; flex-direction: column; gap: 12px; align-items: flex-start; }
.cv-svc-ic .cv-svc-num { color: var(--blue); font-weight: 700; }
.cv-ic { width: 42px; height: 42px; border: 1px solid var(--line); border-radius: 9px; display: inline-flex; align-items: center; justify-content: center; color: var(--blue); background: var(--paper); flex-shrink: 0; position: relative; }
.cv-ic svg { width: 22px; height: 22px; }
.cv-ic::before, .cv-ic::after { content: ''; position: absolute; width: 5px; height: 5px; border: 1px solid var(--blue); opacity: 0.4; }
.cv-ic::before { top: 3px; left: 3px; border-right: none; border-bottom: none; }
.cv-ic::after { bottom: 3px; right: 3px; border-left: none; border-top: none; }
.cv-card .cv-ic { margin-bottom: 14px; }
.cv-svc-t { font-family: var(--serif); font-size: clamp(23px,2.8vw,36px); letter-spacing: -0.02em; line-height: 1.05; }
.cv-svc-d { font-size: 15px; color: var(--ink-2); line-height: 1.65; max-width: 48ch; }
@media (max-width: 760px) { .cv-do-head { grid-template-columns: 1fr; } .cv-svc-row { grid-template-columns: 1fr; gap: 8px; } }

/* figure (statement) */
.cv-statement-grid { display: grid; grid-template-columns: 1fr clamp(220px, 28vw, 360px); gap: clamp(32px,6vw,80px); align-items: center; text-align: left; }
.cv-ssent { font-family: var(--serif); font-weight: 400; font-size: clamp(26px,3.6vw,50px); line-height: 1.14; letter-spacing: -0.02em; }
.cv-ssent .bl { color: var(--blue); }
.cv-lead { font-family: var(--sans); font-weight: 800; text-transform: uppercase; font-size: clamp(22px,2.8vw,38px); letter-spacing: -0.015em; line-height: 1; margin-bottom: 16px; color: var(--blue); }
.cv-fig { position: relative; aspect-ratio: 3/4.2; }
.cv-fig .blk { position: absolute; left: 10%; top: 8%; width: 74%; height: 80%; background: var(--blue); }
.cv-fig img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; object-position: bottom; mix-blend-mode: multiply; filter: grayscale(1) contrast(1.05); }
@media (max-width: 820px) { .cv-statement-grid { grid-template-columns: 1fr; } .cv-fig { width: min(300px, 72vw); margin: 0 auto; } }

/* AI cards */
.cv-cards { display: grid; grid-template-columns: repeat(3, 1fr); border: 1px solid var(--line); background: var(--paper); }
.cv-card { padding: clamp(26px,3vw,40px) clamp(22px,2.6vw,34px); border-right: 1px solid var(--line); min-height: clamp(220px,24vw,300px); display: flex; flex-direction: column; transition: background 0.4s var(--ease); }
.cv-card:last-child { border-right: none; }
.cv-card:hover { background: var(--paper-2); }
.cv-card .cv-cn { font-size: 12px; color: var(--ink-3); margin-bottom: auto; }
.cv-card .cv-ct { font-family: var(--serif); font-size: clamp(23px,2.4vw,30px); letter-spacing: -0.02em; margin-top: clamp(40px,6vw,80px); }
.cv-card .cv-cd { font-size: 14px; color: var(--ink-2); line-height: 1.6; margin-top: 12px; }
@media (max-width: 760px) { .cv-cards { grid-template-columns: 1fr; } .cv-card { border-right: none; border-bottom: 1px solid var(--line); } .cv-card:last-child { border-bottom: none; } }

/* work — folder stacks (filed by discipline) */
.cv-wk { --wk-ink: #17171c; }
.cv-wkstacks { display: grid; grid-template-columns: repeat(3, 1fr); gap: clamp(22px,4vw,52px); perspective: 1600px; }
.cv-wkcol .cv-wkcl { display: flex; align-items: center; gap: 10px; margin-bottom: 18px; }
.cv-wkcol .cv-wkcl .d { width: 9px; height: 9px; background: var(--accent); }
.cv-wkcol .cv-wkcl b { font-weight: 800; font-size: 12px; letter-spacing: 0.06em; text-transform: uppercase; }
.cv-wkcol .cv-wkcl .ct { margin-left: auto; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--ink-3); font-weight: 600; }
.cv-wkstack { position: relative; height: 400px; transition: transform 0.5s var(--ease); }
.cv-wkstack:hover { transform: translateY(-6px); }
.cv-wkfolder { --d: calc(var(--n) - 1 - var(--i)); position: absolute; left: 0; right: 0; bottom: 0; height: 284px; cursor: pointer; z-index: var(--i); transform-origin: bottom center; transform: translateY(calc(var(--d) * -10px)) scale(calc(1 - var(--d) * 0.035)); transition: transform 0.6s var(--ease), box-shadow 0.45s ease; transition-delay: calc(var(--d) * 45ms); will-change: transform; }
.cv-wkstack:hover .cv-wkfolder { transform: translateY(calc(var(--d) * -80px)) scale(1) rotate(calc(var(--d) * -0.4deg)); }
.cv-wkstack:hover .cv-wkfolder:hover { transform: translateY(calc(var(--d) * -80px - 28px)) scale(1.035) rotate(0deg); z-index: 60; }
.cv-wkfolder:hover .cv-wkcard { box-shadow: 0 26px 50px -18px rgba(15,15,60,0.45); }
.cv-wkfolder:hover .cv-wktab { filter: brightness(1.08); }
.cv-wktab { position: absolute; top: -20px; left: calc(14px + var(--i) * 78px); height: 22px; padding: 0 13px; display: flex; align-items: center; background: var(--accent); color: #fff; border: 1.5px solid var(--wk-ink); border-bottom: none; border-radius: 9px 9px 0 0; font-weight: 700; font-size: 10px; letter-spacing: 0.05em; white-space: nowrap; z-index: 2; transition: filter 0.3s; }
.cv-wkcard { position: relative; height: 100%; background: var(--paper); border: 1.5px solid var(--wk-ink); box-shadow: 0 14px 26px -16px rgba(15,15,60,0.4); transition: box-shadow 0.45s ease; display: flex; flex-direction: column; overflow: hidden; }
.cv-wkbar { background: var(--accent); color: #fff; display: flex; justify-content: space-between; align-items: center; padding: 9px 13px; font-weight: 800; }
.cv-wkbar .nm { font-size: 14px; }
.cv-wkbar .no { font-size: 9.5px; opacity: 0.85; letter-spacing: 0.14em; font-weight: 700; }
.cv-wkphoto { position: relative; flex: 1; overflow: hidden; border-bottom: 1.5px solid var(--wk-ink); background: #d9d1b8; }
.cv-wkphoto img { width: 100%; height: 100%; object-fit: cover; filter: grayscale(0.35) contrast(1.04); transition: transform 0.7s var(--ease); display: block; }
.cv-wkfolder:hover .cv-wkphoto img { transform: scale(1.05); }
.cv-wkphoto::after { content: ''; position: absolute; inset: 0; background: var(--accent); opacity: 0.13; mix-blend-mode: multiply; pointer-events: none; }
.cv-wkchip { position: absolute; left: 11px; bottom: 11px; display: flex; align-items: baseline; gap: 6px; background: var(--wk-ink); color: var(--paper); padding: 6px 10px; }
.cv-wkchip b { font-weight: 800; font-size: 15px; line-height: 1; }
.cv-wkchip span { font-size: 8px; letter-spacing: 0.14em; text-transform: uppercase; opacity: 0.75; font-weight: 600; }
.cv-wkfoot { display: flex; justify-content: space-between; align-items: center; padding: 10px 13px; }
.cv-wkfoot .ml { display: block; color: var(--ink-3); letter-spacing: 0.12em; font-size: 8px; margin-bottom: 2px; text-transform: uppercase; font-weight: 600; }
.cv-wkfoot .cl { font-family: var(--serif); font-size: 15px; }
.cv-wkfoot .op { color: var(--accent); font-weight: 800; font-size: 10.5px; letter-spacing: 0.04em; }

.cv-wkscrim { position: fixed; inset: 0; background: rgba(15,15,60,0.5); backdrop-filter: blur(3px); opacity: 0; pointer-events: none; transition: opacity 0.35s; z-index: 900; }
.cv-wkscrim.show { opacity: 1; pointer-events: auto; }
.cv-wkcase { position: fixed; z-index: 901; left: 50%; top: 50%; width: min(660px,92vw); max-height: 90vh; overflow: auto; transform: translate(-50%,-48%) scale(0.96); opacity: 0; pointer-events: none; transition: transform 0.45s cubic-bezier(.34,1.56,.64,1), opacity 0.3s; background: var(--paper); border: 1.5px solid var(--wk-ink); box-shadow: 0 40px 80px -24px rgba(10,10,40,0.6); }
.cv-wkcase.show { transform: translate(-50%,-50%) scale(1); opacity: 1; pointer-events: auto; }
.cv-wkcase .xb { display: flex; justify-content: space-between; align-items: center; background: var(--accent); color: #fff; padding: 11px 16px; }
.cv-wkcase .xb .t { font-weight: 800; font-size: 12px; letter-spacing: 0.06em; }
.cv-wkcase .xc { cursor: pointer; border: 1px solid rgba(255,255,255,0.5); width: 24px; height: 24px; display: flex; align-items: center; justify-content: center; background: none; color: #fff; font-size: 13px; }
.cv-wkcase .ph { height: 200px; overflow: hidden; border-bottom: 1.5px solid var(--wk-ink); position: relative; background: #d9d1b8; }
.cv-wkcase .ph img { width: 100%; height: 100%; object-fit: cover; filter: grayscale(0.3) contrast(1.04); }
.cv-wkcase .ph::after { content: ''; position: absolute; inset: 0; background: var(--accent); opacity: 0.1; mix-blend-mode: multiply; }
.cv-wkcase .hd { padding: clamp(20px,3vw,30px); border-bottom: 1.5px solid var(--wk-ink); }
.cv-wkcase .hd .ct { color: var(--accent); font-weight: 800; font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase; }
.cv-wkcase .hd h3 { font-family: var(--serif); font-weight: 400; font-size: clamp(28px,5vw,46px); line-height: 0.98; letter-spacing: -0.02em; margin: 8px 0 14px; }
.cv-wkcase .hd p { max-width: 52ch; color: var(--ink-2); line-height: 1.65; font-size: 15px; }
.cv-wkcase .st { display: grid; grid-template-columns: 1fr 1fr; border-bottom: 1.5px solid var(--wk-ink); }
.cv-wkcase .st .big { padding: clamp(18px,3vw,28px); border-right: 1.5px solid var(--wk-ink); background: var(--accent); color: #fff; }
.cv-wkcase .st .big .ml { font-size: 10px; letter-spacing: 0.16em; opacity: 0.85; margin-bottom: 8px; text-transform: uppercase; }
.cv-wkcase .st .big .mv { font-family: var(--serif); font-size: clamp(32px,6vw,54px); line-height: 0.9; letter-spacing: -0.02em; }
.cv-wkcase .st .sc { padding: clamp(18px,3vw,28px); }
.cv-wkcase .st .sc .ml { display: block; margin-bottom: 12px; font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: var(--ink-2); font-weight: 600; }
.cv-wkcase .st .sc .row { display: flex; align-items: center; gap: 9px; padding: 5px 0; font-size: 13px; }
.cv-wkcase .st .sc .row i { width: 12px; height: 12px; background: var(--accent); }
.cv-wkcase .ft { display: grid; grid-template-columns: repeat(3, 1fr); font-size: 12px; }
.cv-wkcase .ft > div { padding: 13px 18px; border-right: 1px solid var(--line); }
.cv-wkcase .ft > div:last-child { border-right: 0; }
.cv-wkcase .ft .ml { display: block; color: var(--ink-3); letter-spacing: 0.12em; margin-bottom: 3px; font-size: 9px; text-transform: uppercase; font-weight: 600; }
.cv-wkvisit { display: block; text-align: center; padding: 15px; background: var(--accent); color: #fff; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; font-size: 12px; text-decoration: none; }
.cv-wkhint { margin-top: 30px; text-align: center; }
.cv-wkmarq { overflow: hidden; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); padding: 16px 0; margin-bottom: clamp(44px,6vw,80px); -webkit-mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent); mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent); }
.cv-wkmarq .cv-wktrack { display: flex; width: max-content; animation: cv-wkmarq 46s linear infinite; }
.cv-wkmarq:hover .cv-wktrack { animation-play-state: paused; }
.cv-wkmarq .cv-wklogo { flex: 0 0 auto; width: 150px; height: 58px; margin: 0 8px; background: #fff; border: 1px solid var(--line); border-radius: 6px; display: flex; align-items: center; justify-content: center; padding: 10px 18px; }
.cv-wkmarq .cv-wklogo img { max-height: 30px; max-width: 110px; width: auto; object-fit: contain; filter: grayscale(1); opacity: 0.6; }
@keyframes cv-wkmarq { to { transform: translateX(-50%); } }
@media (prefers-reduced-motion: reduce) { .cv-wkmarq .cv-wktrack { animation: none; } }
@media (max-width: 860px) { .cv-wkstacks { grid-template-columns: 1fr; gap: 60px; } .cv-wkstack { height: 360px; } }

/* team */
.cv-team { display: grid; grid-template-columns: repeat(4, 1fr); gap: clamp(16px,2vw,24px); }
.cv-person .ph { aspect-ratio: 1/1; overflow: hidden; background: #d9d1b8; border: 1px solid var(--line); }
.cv-person .ph img { width: 100%; height: 100%; object-fit: cover; filter: grayscale(0.2); transition: filter 0.5s var(--ease), transform 1s var(--ease); }
.cv-person:hover .ph img { filter: none; transform: scale(1.03); }
.cv-person .pn { font-family: var(--serif); font-size: 20px; letter-spacing: -0.015em; margin-top: 16px; }
.cv-person .pr { font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em; color: var(--ink-2); margin-top: 6px; font-weight: 600; }
@media (max-width: 760px) { .cv-team { grid-template-columns: 1fr 1fr; } }

/* CTA band (blue) */
.cv-cta { background: var(--blue); color: var(--on-blue); position: relative; overflow: hidden; }
.cv-cta::after { content: ''; position: absolute; inset: 0; pointer-events: none; background-image: linear-gradient(rgba(241,233,211,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(241,233,211,0.08) 1px, transparent 1px); background-size: 46px 46px; }
.cv-cta > * { position: relative; }
.cv-cta-h { font-family: var(--serif); font-weight: 400; font-size: clamp(38px,6vw,86px); line-height: 0.98; letter-spacing: -0.035em; max-width: 16ch; }
.cv-cta-h .it { font-style: italic; color: var(--on-blue-2); }
.cv-cta-sub { font-size: 16px; color: var(--on-blue-2); margin-top: 22px; max-width: 42ch; }
.cv-cta-btns { margin-top: 34px; display: flex; gap: 12px; flex-wrap: wrap; }

/* footer */
.cv-foot { background: var(--blue-900); color: var(--on-blue); padding: clamp(48px,6vw,80px) 0 40px; }
.cv-foot-top { display: flex; justify-content: space-between; gap: 40px; flex-wrap: wrap; }
.cv-foot-links { display: flex; gap: clamp(28px,5vw,72px); flex-wrap: wrap; }
.cv-foot-col h4 { font-size: 10px; text-transform: uppercase; color: var(--on-blue-2); margin-bottom: 14px; font-weight: 600; letter-spacing: 0.08em; }
.cv-foot-col a { display: block; font-size: 14px; color: var(--on-blue-2); margin-bottom: 11px; transition: color 0.3s var(--ease); }
.cv-foot-col a:hover { color: var(--on-blue); }
.cv-foot-mark { font-family: var(--serif); font-weight: 400; font-size: clamp(60px,15vw,220px); line-height: 0.8; letter-spacing: -0.04em; color: transparent; -webkit-text-stroke: 1px rgba(241,233,211,0.28); margin-top: clamp(40px,7vw,90px); }
.cv-foot-base { display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; margin-top: 30px; font-size: 12.5px; color: var(--on-blue-2); }

@media (prefers-reduced-motion: reduce) {
  .cv [data-rv] { opacity: 1 !important; transform: none !important; transition: none !important; }
  .cv * { animation: none !important; }
}
`;

const CLIENTS = [
  { img: '/logos/giva.png', n: 'Giva' },
  { img: '/logos/haldirams.webp', n: "Haldiram's" },
  { img: '/logos/nirakaar.svg', n: 'Nirakaar' },
  { img: '/logos/jamesaston.png', n: 'James Aston' },
  { img: '/logos/veda.png', n: 'Veda' },
  { img: '/logos/berserkmode.png', n: 'Berserk' },
];

const STATS = [
  { n: '50+', l: 'Products shipped' },
  { n: '92%', l: 'Client retention' },
  { n: '2+',  l: 'Years operating' },
  { n: '11+', l: 'Industries served' },
];

const SERVICES = [
  { n: '01', ic: 'erp',    t: 'ERP & Core Software',        d: "The core software an enterprise runs on — built from scratch or modernising what's already there, with AI woven through it." },
  { n: '02', ic: 'tools',  t: 'Internal Tools on Your ERP', d: 'Dashboards, automations and internal systems layered on top of traditional ERPs like Marg, Tally and SAP.' },
  { n: '03', ic: 'mobile', t: 'Mobile & Web Applications',  d: 'Customer-facing apps and platforms — mobile and web — built for real usage, reliability and scale.' },
  { n: '04', ic: 'ecom',   t: 'E-commerce',                 d: 'High-performing stores and commerce systems for brands that sell — Shopify and fully custom builds.' },
  { n: '05', ic: 'ai',     t: 'Applied AI & Workflows',     d: 'AI features, agents and automations in production — plus the AI-assisted workflows that let us ship faster.' },
  { n: '06', ic: 'brand',  t: 'Branding & Identity',        d: 'Logos, identity systems and positioning — the full visual language that makes a brand recognisable.', grp: 'brand' },
  { n: '07', ic: 'design', t: 'Design & Content',           d: 'Websites, marketing design and content — a consistent look across every surface your audience sees.', grp: 'brand' },
  { n: '08', ic: 'social', t: 'Social & Brand Management',  d: 'We run the social channels and manage the brand day to day — taking full part of your digital footprint.', grp: 'brand' },
];

const AI_POINTS = [
  { k: 'Delivery',   ic: 'bolt', t: 'AI-assisted', d: 'Workflows that compress months of build into weeks — without giving up craft.' },
  { k: 'Product',    ic: 'chip', t: 'AI inside',   d: 'Agents, copilots and AI features built into the software we ship.' },
  { k: 'Operations', ic: 'loop', t: 'Automated',   d: 'The busywork runs itself — quietly, reliably, at scale.' },
];

/* small clean blueprint line icons */
const SVG = (kids) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{kids}</svg>
);
const ICONS = {
  erp:    SVG(<><rect x="4" y="3.5" width="16" height="6" rx="1" /><rect x="4" y="14.5" width="16" height="6" rx="1" /><path d="M7.5 6.5h.01M7.5 17.5h.01" /></>),
  tools:  SVG(<><path d="M12 3 3 8l9 5 9-5-9-5Z" /><path d="M3.5 13 12 18l8.5-5" /></>),
  mobile: SVG(<><rect x="2.5" y="4" width="12.5" height="10" rx="1" /><rect x="15" y="8.5" width="6.5" height="11.5" rx="1" /><path d="M18.2 17.5h.01" /></>),
  ecom:   SVG(<><path d="M6 8h12l-1 11.5H7L6 8Z" /><path d="M9 8a3 3 0 0 1 6 0" /></>),
  brand:  SVG(<><circle cx="12" cy="4.4" r="1.4" /><path d="M11.3 5.6 6.5 19.5M12.7 5.6 17.5 19.5" /><path d="M9 13.5h6" /></>),
  design: SVG(<><path d="M5 19h14L5 5Z" /><path d="M8.5 16h3M8.5 13h2" /></>),
  social: SVG(<><circle cx="6" cy="12" r="2.1" /><circle cx="18" cy="5.5" r="2.1" /><circle cx="18" cy="18.5" r="2.1" /><path d="M7.9 11 16.1 6.6M7.9 13 16.1 17.4" /></>),
  ai:     SVG(<><circle cx="12" cy="12" r="2.4" /><circle cx="5" cy="5.5" r="1.4" /><circle cx="19" cy="5.5" r="1.4" /><circle cx="5" cy="18.5" r="1.4" /><circle cx="19" cy="18.5" r="1.4" /><path d="M6.2 6.6 10 10.3M17.8 6.6 14 10.3M6.2 17.4 10 13.7M17.8 17.4 14 13.7" /></>),
  bolt:   SVG(<path d="M13 2.5 4.5 13.5H11l-1 8 8.5-11H12l1-8Z" />),
  chip:   SVG(<><rect x="7" y="7" width="10" height="10" rx="1" /><path d="M12 3v4M12 17v4M3 12h4M17 12h4" /></>),
  loop:   SVG(<><path d="M4 12a8 8 0 0 1 13.7-5.7L20 8" /><path d="M20 3.5V8h-4.5" /><path d="M20 12a8 8 0 0 1-13.7 5.7L4 16" /><path d="M4 20.5V16h4.5" /></>),
};

/* hero blueprint schematic — the system we build, drawn as a plan */
const SCHEMATIC = (
  <svg viewBox="0 0 680 290" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
    <path d="M165 140 H232 V70 H290" opacity="0.65" />
    <path d="M165 140 H232 V210 H290" opacity="0.65" />
    <path d="M430 70 H498 V140 H555" opacity="0.65" />
    <path d="M430 210 H498 V140 H555" opacity="0.65" />
    <circle cx="232" cy="140" r="3" fill="currentColor" stroke="none" />
    <circle cx="498" cy="140" r="3" fill="currentColor" stroke="none" />
    <rect x="45" y="110" width="120" height="60" rx="6" />
    <rect x="290" y="40" width="140" height="60" rx="6" />
    <rect x="290" y="180" width="140" height="60" rx="6" />
    <rect x="555" y="110" width="120" height="60" rx="6" />
    <text x="105" y="145" textAnchor="middle">ERP</text>
    <text x="360" y="75" textAnchor="middle">Tools</text>
    <text x="360" y="215" textAnchor="middle">Apps</text>
    <text x="615" y="145" textAnchor="middle">AI</text>
    <path d="M45 272 H675 M45 267 V277 M675 267 V277" opacity="0.4" />
    <text x="360" y="264" textAnchor="middle" opacity="0.7">End to end</text>
    <path d="M14 14 h14 M14 14 v14" opacity="0.5" />
    <path d="M666 276 h-14 M666 276 v-14" opacity="0.5" />
  </svg>
);

const CASES = {
  nirakaar:  { cat: 'Branding & Design', name: 'NIRAKAAR', no: 'BD-01', img: '/nirakaar.png', client: 'Nirakaar', year: '2025', place: 'Identity', role: 'Brand identity', big: '+2.3×', bigL: 'Brand recall', scope: ['Logo & identity', 'Type system', 'Guidelines', 'Packaging'], blurb: 'A ground-up identity for a contemporary jewellery house — a mark, a modular type system and a guideline kit that scales from a ring tag to a storefront.' },
  commontime:{ cat: 'Branding & Design', name: 'COMMON TIME', no: 'BD-02', img: '/commontime.png', client: 'Common Time', year: '2025', place: 'Remote', role: 'Naming + identity', big: '6 wks', bigL: 'Name to launch', scope: ['Naming', 'Identity', 'Web design', 'Launch kit'], blurb: 'Named the product, built the identity and shipped the launch system — one studio from blank page to live brand.' },
  veda:      { cat: 'Branding & Design', name: 'VEDA', no: 'BD-03', img: '/veda.png', client: 'Veda', year: '2024', place: 'Jewellery', role: 'Brand + web', big: 'Rebrand', bigL: 'Full identity', scope: ['Identity', 'Web design', 'Packaging', 'Social'], blurb: 'A full rebrand for a jewellery label — a refined identity, a new storefront and a packaging system carried across every touchpoint.' },

  giva:      { cat: 'E-commerce', name: 'GIVA', no: 'EC-01', img: '/giva-store.png', client: 'Giva', year: '2025', place: 'Shopify', role: 'Store build', big: '+41%', bigL: 'Conversion', href: 'https://giva.co', scope: ['Theme build', 'PDP system', 'Checkout', 'Speed'], blurb: 'A high-performing jewellery store — a custom PDP system, a faster checkout and a rebuilt front end that lifted conversion 41%.' },
  haldirams: { cat: 'E-commerce', name: "HALDIRAM'S UK", no: 'EC-02', img: '/haldiram-retail.jpg', client: "Haldiram's", year: '2025', place: 'United Kingdom', role: 'Store build', big: 'Live', bigL: 'UK storefront', href: 'https://myhaldirams.uk', scope: ['Store build', 'Catalog', 'Checkout', 'Launch'], blurb: 'The UK storefront for an iconic food brand — a full commerce build, catalog and checkout, shipped and live.' },
  galli:     { cat: 'E-commerce', name: 'GALLI', no: 'EC-03', img: '/galli.png', client: 'Galli', year: '2024', place: 'Streetwear', role: 'Store build', big: 'Live', bigL: 'D2C store', href: 'https://galli.co.in', scope: ['Design', 'Build', 'Drops', 'Email'], blurb: 'A direct-to-consumer streetwear store built to move drops — designed, built and tuned for release-day traffic.' },

  eatops:    { cat: 'Software', name: 'EATOPS', no: 'SW-01', img: '/eatops.png', client: 'Eatops', year: '2025', place: 'Web app', role: 'Platform', big: '+38%', bigL: 'Ops efficiency', href: 'https://eatops.co', scope: ['Dashboards', 'Inventory', 'Automations', 'AI reports'], blurb: 'An operations platform restaurants actually run on — live dashboards, inventory, automations and AI-written reports.' },
  mockzy:    { cat: 'Software', name: 'MOCKZY', no: 'SW-02', img: '/mockzy.png', client: 'Mockzy', year: '2024', place: 'Web app', role: 'SaaS', big: '1.2s', bigL: 'Render time', to: '/work/mockzy', scope: ['Editor', 'Render pipeline', 'Billing', 'Exports'], blurb: 'A browser mockup engine with a fast render pipeline and a full editor — from upload to export in a tab.' },
  quickhunt: { cat: 'Software', name: 'QUICKHUNT', no: 'SW-03', img: '/quickhunt.png', client: 'Quickhunt', year: '2025', place: 'SaaS', role: 'Product', big: 'Signups ↑', bigL: 'Growth', to: '/work/quickhunt', scope: ['Product', 'Onboarding', 'Dashboard', 'Billing'], blurb: 'A product built to convert — a sharper onboarding, a cleaner dashboard and a billing flow that lifted signups.' },
};

const WORK_CATS = [
  { key: 'brand', label: 'Branding & Design', accent: '#E4572E', items: ['nirakaar', 'commontime', 'veda'] },
  { key: 'ecom',  label: 'E-commerce',        accent: '#1F8A4C', items: ['giva', 'haldirams', 'galli'] },
  { key: 'soft',  label: 'Software',          accent: '#2B2BE6', items: ['eatops', 'mockzy', 'quickhunt'] },
];
WORK_CATS.forEach(c => c.items.forEach(id => { CASES[id].accent = c.accent; }));

const LOGOS = [
  'quickhunt.png', 'giva.png', 'veda-jewel.png', 'james-aston.png', 'haldirams.webp', 'commontime.jpg',
  'cafoco-logo-purple-on-transparent.png', 'dotty.png', 'ethartics.png', 'fabnor.png',
  'gloat-logo-single-01-1-png.png', 'house-of-pratap.png', 'khaabka-logo-transparent-cmyk-sqaure-1.png',
  'melfi.png', 'nbc-1.png', 'olivia-new-logo512x512-3.png', 'prep-nest.png', 'underated-logo-1.png',
  'wink-condoms-1207114599-1.png', 'link-dignity-full-color-200x-png.png',
];

const TEAM = [
  { nm: 'Sarthak Tiwari',  rl: 'Founder · Your prime POC', img: '/sarthak .jpeg' },
  { nm: 'Aditya Pati',     rl: 'Head of AI',               img: '/aditya-pati.jpg' },
  { nm: 'Amit Bhatia',     rl: 'Head of Design',           img: '/amit-bhatia.jpg' },
  { nm: 'Aditya Tripathi', rl: 'Operations · PM',          img: '/aditya.jpeg' },
];

export default function Revamp() {
  const rootRef = useRef(null);
  const [openCase, setOpenCase] = useState(null);

  useEffect(() => {
    const els = rootRef.current?.querySelectorAll('[data-rv]') || [];
    const io = new IntersectionObserver((e) => {
      e.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setOpenCase(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const cs = openCase ? CASES[openCase] : null;

  return (
    <div className="cv" ref={rootRef}>
      <style>{CSS}</style>

      {/* HERO */}
      <header className="cv-hero">
        <nav className="cv-nav">
          <a href="/revamp" className="cv-brand"><span className="cv-mark" /><b>Crestify</b></a>
          <div className="cv-nav-pill">
            <a href="#studio">Services</a>
            <a href="#work">Work</a>
            <a href="#team">Team</a>
            <Link to="/about">About</Link>
          </div>
          <Link to="/contact" className="cv-btn light">Start a project</Link>
        </nav>

        <div className="cv-hero-main">
          <div className="cv-badge" data-rv><span className="chip">AI-first</span> Software &amp; brand studio · Dehradun, India</div>
          <h1 className="cv-h1" data-rv data-d="1">The <span className="it">software</span> that runs<br />your business — and the<br /><span className="hl">brand</span> that grows it.</h1>
          <p className="cv-hero-sub" data-rv data-d="2">The software an enterprise runs on — ERPs, internal systems and e-commerce — plus the branding and brand management behind it. We take full part of your digital footprint, AI-first.</p>
          <div className="cv-hero-cta" data-rv data-d="3">
            <Link to="/contact" className="cv-btn light">Start a project →</Link>
            <a href="#work" className="cv-btn ghost-b">See the work</a>
          </div>
          <div className="cv-schem" data-rv data-d="3" aria-hidden>{SCHEMATIC}</div>
        </div>

        <div className="cv-logos">
          <div className="cv-logos-in">
            {CLIENTS.map(c => <img key={c.n} src={c.img} alt={c.n} />)}
          </div>
        </div>
      </header>

      {/* STATS */}
      <section className="cv-sec">
        <div className="cv-wrap">
          <div className="cv-stats">
            {STATS.map((s, i) => (
              <div className="cv-stat" key={s.l} data-rv data-d={(i % 4) + 1}>
                <div className="sl cv-label">{s.l}</div>
                <div className="sn-wrap">
                  <div className="sn">{s.n}</div>
                  <div className="cv-dim" aria-hidden />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATEMENT */}
      <section className="cv-sec cv-statement" style={{ paddingTop: 0 }}>
        <div className="cv-wrap">
          <p className="big" data-rv>One studio for the <span className="bl">software</span>, the <span className="bl">commerce</span> and the <span className="bl">brand</span> — we take full part of your digital footprint.</p>
        </div>
      </section>

      {/* SERVICES */}
      <section className="cv-sec" id="studio" style={{ background: 'var(--paper-2)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
        <div className="cv-wrap">
          <div className="cv-do-head">
            <div>
              <div className="cv-kick cv-label" data-rv>What we do</div>
              <h2 className="cv-h2" data-rv data-d="1">Software, commerce,<br />and <span className="mut">brand.</span></h2>
            </div>
            <p data-rv data-d="2">Two sides, one studio. The software an enterprise runs on — ERPs, apps and e-commerce — and the branding, design and social that grow it. We take full part of your digital footprint, AI-first.</p>
          </div>
          <div className="cv-svc-list">
            {SERVICES.map((s, i) => (
              <Fragment key={s.n}>
                {i === 0 && <div className="cv-svc-group cv-label" data-rv>Software &amp; systems</div>}
                {s.grp === 'brand' && SERVICES[i - 1]?.grp !== 'brand' && (
                  <div className="cv-svc-group cv-label" data-rv>Brand &amp; digital</div>
                )}
                <div className="cv-svc-row" data-rv>
                  <div className="cv-svc-ic">
                    <span className="cv-ic">{ICONS[s.ic]}</span>
                    <span className="cv-svc-num cv-label">{s.n}</span>
                  </div>
                  <div className="cv-svc-t">{s.t}</div>
                  <div className="cv-svc-d">{s.d}</div>
                </div>
              </Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* AI-FIRST */}
      <section className="cv-sec" id="ai">
        <div className="cv-wrap">
          <div className="cv-do-head">
            <div>
              <div className="cv-kick cv-label" data-rv>AI-first</div>
              <h2 className="cv-h2" data-rv data-d="1">Built with <span className="mut">AI at the core.</span></h2>
            </div>
            <p data-rv data-d="2">We're heavily AI-assisted. The workflows we've built let a small, senior team ship software and brand work at a pace a traditional studio can't match — without giving up craft.</p>
          </div>
          <div className="cv-cards" data-rv>
            {AI_POINTS.map(p => (
              <div className="cv-card" key={p.t}>
                <span className="cv-ic">{ICONS[p.ic]}</span>
                <div className="cv-cn cv-label">{p.k}</div>
                <div className="cv-ct">{p.t}</div>
                <div className="cv-cd">{p.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DASHBOARD / IN PRODUCTION */}
      <section className="cv-sec" style={{ background: 'var(--paper-2)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
        <div className="cv-wrap">
          <div className="cv-do-head">
            <div>
              <div className="cv-kick cv-label" data-rv>In production</div>
              <h2 className="cv-h2" data-rv data-d="1">The software,<br /><span className="mut">running.</span></h2>
            </div>
            <p data-rv data-d="2">Dashboards, internal tools and platforms we've shipped — real software in daily use, not demos.</p>
          </div>
          <div className="cv-dash" data-rv>
            <div className="cv-dash-bar"><div className="cv-dash-dots"><i /><i /><i /></div><span className="cv-dash-url">app.crestify.co</span></div>
            <img className="cv-dash-img" src="/pms/dashboard.png" alt="A Crestify-built dashboard in production" loading="lazy" />
          </div>
        </div>
      </section>

      {/* WORK — folder stacks */}
      <section className="cv-sec cv-wk" id="work">
        <div className="cv-wkmarq" data-rv aria-hidden>
          <div className="cv-wktrack">
            {[...LOGOS, ...LOGOS].map((file, i) => (
              <div className="cv-wklogo" key={`${file}-${i}`}><img src={`/brand-logos/${file}`} alt="" loading="lazy" /></div>
            ))}
          </div>
        </div>
        <div className="cv-wrap">
          <div className="cv-do-head">
            <div>
              <div className="cv-kick cv-label" data-rv>Selected work · filed by discipline</div>
              <h2 className="cv-h2" data-rv data-d="1">Open a drawer,<br /><span className="mut">pull a file.</span></h2>
            </div>
            <p data-rv data-d="2">Everything we ship, filed into three drawers. Hover a stack to fan it open, then pull any file to read the case study.</p>
          </div>

          <div className="cv-wkstacks">
            {WORK_CATS.map(cat => (
              <div className="cv-wkcol" key={cat.key} style={{ '--accent': cat.accent }} data-rv>
                <div className="cv-wkcl"><span className="d" /><b>{cat.label}</b><span className="ct">{cat.items.length} files</span></div>
                <div className="cv-wkstack" style={{ '--n': cat.items.length }}>
                  {cat.items.map((id, i) => {
                    const d = CASES[id];
                    return (
                      <div className="cv-wkfolder" key={id} style={{ '--i': i, '--accent': cat.accent }} onClick={() => setOpenCase(id)}>
                        <div className="cv-wktab">{d.name}</div>
                        <div className="cv-wkcard">
                          <div className="cv-wkbar"><span className="nm">{d.name}</span><span className="no">{d.no}</span></div>
                          <div className="cv-wkphoto">
                            <img src={d.img} alt={d.name} loading="lazy" />
                            <span className="cv-wkchip"><b>{d.big}</b><span>{d.bigL}</span></span>
                          </div>
                          <div className="cv-wkfoot">
                            <div><span className="ml">Client · {d.year}</span><span className="cl">{d.client}</span></div>
                            <span className="op">OPEN →</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <p className="cv-wkhint cv-label" data-rv>Hover a stack → it fans · click a file → case study</p>
        </div>

        <div className={`cv-wkscrim${openCase ? ' show' : ''}`} onClick={() => setOpenCase(null)} aria-hidden />
        <div className={`cv-wkcase${openCase ? ' show' : ''}`} role="dialog" aria-modal="true" style={cs ? { '--accent': cs.accent } : undefined}>
          {cs && (
            <>
              <div className="xb"><span className="t">{cs.no} · {cs.name}</span><button className="xc" aria-label="Close" onClick={() => setOpenCase(null)}>✕</button></div>
              <div className="ph"><img src={cs.img} alt={cs.name} /></div>
              <div className="hd"><span className="ct">{cs.cat}</span><h3>{cs.name}</h3><p>{cs.blurb}</p></div>
              <div className="st">
                <div className="big"><div className="ml">{cs.bigL}</div><div className="mv">{cs.big}</div></div>
                <div className="sc"><span className="ml">Scope</span>{cs.scope.map(s => <div className="row" key={s}><i />{s}</div>)}</div>
              </div>
              <div className="ft">
                <div><span className="ml">Client</span>{cs.client}</div>
                <div><span className="ml">Role</span>{cs.role}</div>
                <div><span className="ml">Year · Place</span>{cs.year} · {cs.place}</div>
              </div>
              {cs.href
                ? <a className="cv-wkvisit" href={cs.href} target="_blank" rel="noopener noreferrer">Visit {cs.name} →</a>
                : cs.to
                ? <Link className="cv-wkvisit" to={cs.to}>View the case study →</Link>
                : null}
            </>
          )}
        </div>
      </section>

      {/* TEAM */}
      <section className="cv-sec" id="team" style={{ background: 'var(--paper-2)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
        <div className="cv-wrap">
          <div className="cv-do-head">
            <div>
              <div className="cv-kick cv-label" data-rv>The team</div>
              <h2 className="cv-h2" data-rv data-d="1">Small team,<br /><span className="mut">senior hands.</span></h2>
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
      <section className="cv-sec cv-cta">
        <div className="cv-wrap">
          <div className="cv-kick cv-label" data-rv style={{ color: 'var(--on-blue-2)' }}>Let's build</div>
          <h2 className="cv-cta-h" data-rv data-d="1">Bring your business<br />into the <span className="it">AI era.</span></h2>
          <p className="cv-cta-sub" data-rv data-d="2">Software to build or a brand to grow — tell us where you are today. We'll come back with a point of view, a plan and a fixed price, no pitch deck.</p>
          <div className="cv-cta-btns" data-rv data-d="3">
            <Link to="/contact" className="cv-btn light">Start a project →</Link>
            <a href="https://wa.me/919820611285" target="_blank" rel="noopener noreferrer" className="cv-btn ghost-b">WhatsApp us</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="cv-foot">
        <div className="cv-wrap">
          <div className="cv-foot-top">
            <div style={{ maxWidth: '34ch' }}>
              <div className="cv-brand" style={{ fontSize: 24, marginBottom: 12, color: 'var(--on-blue)' }}><span className="cv-mark" /><b>Crestify</b></div>
              <p style={{ fontSize: 14, color: 'var(--on-blue-2)', lineHeight: 1.6 }}>An AI-first software &amp; brand studio. Software, e-commerce and brand — owned end to end.</p>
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
            <span>© {new Date().getFullYear()} · Dehradun, India</span>
            <span>Test revamp · /revamp</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
