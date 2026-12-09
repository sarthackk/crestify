import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

/* ────────────────────────────────────────────────────────────────────────
   Crestify — test revamp (dark · premium · subtle glass · abstract type)
   Self-contained. Route: /revamp. Nothing existing is touched.
──────────────────────────────────────────────────────────────────────── */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap');

.rv {
  --bg:      #08090C;
  --bg-2:    #0C0D11;
  --bg-3:    #101218;
  --ink:     #F3F4F7;
  --ink-2:   #A4A8B2;
  --ink-3:   #6B6F7A;
  --line:    rgba(255,255,255,0.08);
  --line-2:  rgba(255,255,255,0.15);
  --accent:  #FF5A2B;
  --accent-soft: rgba(255,90,43,0.12);
  --glass:   rgba(255,255,255,0.045);
  --glass-2: rgba(255,255,255,0.075);
  --blur:    20px;
  --ease:    cubic-bezier(0.22, 1, 0.36, 1);
  --display: 'Space Grotesk', 'Inter', sans-serif;
  --sans:    'Inter', system-ui, sans-serif;
  --pad:     clamp(20px, 5vw, 72px);
  --maxw:    1360px;

  background: var(--bg);
  color: var(--ink);
  font-family: var(--sans);
  font-size: 16px;
  line-height: 1.55;
  -webkit-font-smoothing: antialiased;
  letter-spacing: -0.006em;
  overflow-x: hidden;
}
.rv *, .rv *::before, .rv *::after { box-sizing: border-box; margin: 0; padding: 0; }
.rv ::selection { background: var(--accent); color: #fff; }
.rv a { color: inherit; text-decoration: none; }
.rv-wrap { max-width: var(--maxw); margin: 0 auto; padding-left: var(--pad); padding-right: var(--pad); }

/* ambient gradient field — gives the glass something to refract */
.rv-bg { position: fixed; inset: 0; z-index: 0; pointer-events: none; overflow: hidden; }
.rv-bg .orb { position: absolute; border-radius: 50%; filter: blur(66px); opacity: 0.55; will-change: transform; }
.rv-bg .orb-1 { width: 52vw; height: 52vw; background: radial-gradient(circle at 50% 50%, rgba(255,90,43,0.55), transparent 62%); top: -16%; left: 48%; animation: rv-orb1 24s ease-in-out infinite; }
.rv-bg .orb-2 { width: 46vw; height: 46vw; background: radial-gradient(circle at 50% 50%, rgba(132,88,255,0.42), transparent 62%); top: 32%; left: -14%; animation: rv-orb2 30s ease-in-out infinite; }
.rv-bg .orb-3 { width: 44vw; height: 44vw; background: radial-gradient(circle at 50% 50%, rgba(10,185,150,0.34), transparent 62%); top: 66%; left: 58%; animation: rv-orb3 34s ease-in-out infinite; }
@keyframes rv-orb1 { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(-7%,9%) scale(1.15)} }
@keyframes rv-orb2 { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(10%,-7%) scale(1.1)} }
@keyframes rv-orb3 { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(-9%,-9%) scale(1.18)} }
@keyframes rv-bob { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-16px)} }
.rv-hero, .rv-watermark, .rv-trust, .rv-sec, .rv-stats, .rv-foot { position: relative; z-index: 1; }

/* reveal */
.rv [data-reveal] { opacity: 0; transform: translateY(26px); transition: opacity 0.9s var(--ease), transform 0.9s var(--ease); }
.rv [data-reveal].in { opacity: 1; transform: none; }
.rv [data-reveal][data-d="1"] { transition-delay: 0.07s; }
.rv [data-reveal][data-d="2"] { transition-delay: 0.14s; }
.rv [data-reveal][data-d="3"] { transition-delay: 0.21s; }
.rv [data-reveal][data-d="4"] { transition-delay: 0.28s; }

/* NAV */
.rv-nav { position: sticky; top: 0; z-index: 50; }
.rv-nav-in {
  display: flex; align-items: center; justify-content: space-between;
  gap: 20px; margin: 14px auto 0; max-width: var(--maxw);
  padding: 11px 16px 11px 20px;
  background: rgba(10,11,15,0.55);
  -webkit-backdrop-filter: blur(var(--blur)); backdrop-filter: blur(var(--blur));
  border: 1px solid var(--line); border-radius: 20px;
}
.rv-brand { font-family: var(--display); font-weight: 600; font-size: 18px; letter-spacing: -0.03em; display: flex; align-items: center; gap: 9px; }
.rv-dot { width: 9px; height: 9px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 14px var(--accent); }
.rv-nav-links { display: flex; gap: 28px; }
.rv-nav-links a { font-size: 14px; color: var(--ink-2); transition: color 0.3s var(--ease); }
.rv-nav-links a:hover { color: var(--ink); }
.rv-btn {
  font-family: var(--sans); font-size: 14px; font-weight: 500; color: #fff;
  background: var(--accent); border: none; cursor: pointer;
  padding: 12px 24px; border-radius: 999px; display: inline-flex; align-items: center; gap: 8px;
  transition: transform 0.4s var(--ease), box-shadow 0.4s var(--ease), background 0.3s var(--ease);
}
.rv-btn:hover { transform: translateY(-2px); box-shadow: 0 10px 30px rgba(255,90,43,0.35); }
.rv-btn:active { transform: translateY(0) scale(0.98); }
.rv-btn.ghost { background: var(--glass); color: var(--ink); border: 1px solid var(--line-2); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); }
.rv-btn.ghost:hover { background: var(--glass-2); box-shadow: none; }
.rv-nav .rv-nav-links, .rv-nav .rv-btn-nav { }
@media (max-width: 860px) { .rv-nav-links { display: none; } }

/* HERO */
.rv-hero { position: relative; min-height: min(90vh, 900px); display: flex; align-items: center; padding-top: clamp(40px, 6vw, 72px); padding-bottom: clamp(64px, 8vw, 110px); overflow: hidden; }
.rv-hero-glow { position: absolute; top: 46%; right: -8%; transform: translateY(-50%); width: 58vw; height: 58vw; max-width: 840px; max-height: 840px; border-radius: 50%; background: radial-gradient(circle, rgba(255,90,43,0.22) 0%, rgba(255,90,43,0.06) 38%, transparent 68%); filter: blur(14px); pointer-events: none; z-index: 0; }
.rv-hero-grid { display: grid; grid-template-columns: 1.06fr 0.94fr; gap: clamp(32px, 5vw, 76px); align-items: center; position: relative; z-index: 1; width: 100%; }
.rv-kicker { font-size: 13px; color: var(--ink-2); margin-bottom: clamp(22px,3vw,32px); display: inline-flex; align-items: center; gap: 10px; }
.rv-kicker b { color: var(--accent); font-weight: 500; }
.rv-h1 { font-family: var(--display); font-weight: 600; font-size: clamp(44px, 6.3vw, 88px); line-height: 0.96; letter-spacing: -0.042em; }
.rv-h1 .mut { color: var(--ink-3); }
.rv-rot-line { display: block; height: 0.98em; overflow: hidden; }
.rv-rot { display: inline-block; color: var(--accent); opacity: 1; will-change: transform, opacity; }
.rv-rot.in { animation: rv-wordup 0.7s var(--ease) both; }
@keyframes rv-wordup { 0% { opacity: 0; transform: translateY(0.78em); } 100% { opacity: 1; transform: translateY(0); } }
.rv-hero-sub { font-size: clamp(16px, 1.4vw, 19px); color: var(--ink-2); max-width: 44ch; margin-top: clamp(26px, 3vw, 36px); line-height: 1.65; }
.rv-hero-cta { display: flex; gap: 12px; margin-top: clamp(30px,3.5vw,40px); flex-wrap: wrap; align-items: center; }
.rv-proof { display: flex; gap: 10px; margin-top: clamp(30px,4vw,44px); flex-wrap: wrap; }
.rv-proof span { font-size: 12.5px; color: var(--ink-2); background: var(--glass); border: 1px solid var(--line); border-radius: 999px; padding: 8px 15px; -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); }

/* hero showcase — one dominant tilted product frame */
.rv-stage { position: relative; perspective: 1600px; }
.rv-frame { position: relative; border-radius: 20px; overflow: hidden; border: 1px solid var(--line-2); background: rgba(16,18,24,0.6); -webkit-backdrop-filter: blur(var(--blur)); backdrop-filter: blur(var(--blur)); box-shadow: 0 44px 110px rgba(0,0,0,0.62); transform: rotateY(-9deg) rotateX(4deg); transform-style: preserve-3d; transition: transform 0.5s var(--ease); will-change: transform; }
.rv-frame-bar { display: flex; align-items: center; gap: 12px; padding: 12px 16px; border-bottom: 1px solid var(--line); background: rgba(255,255,255,0.03); }
.rv-frame-dots { display: flex; gap: 7px; }
.rv-frame-dots i { width: 11px; height: 11px; border-radius: 50%; background: rgba(255,255,255,0.16); display: block; }
.rv-frame-url { flex: 1; font-size: 12px; color: var(--ink-2); background: rgba(255,255,255,0.04); border: 1px solid var(--line); border-radius: 999px; padding: 6px 14px; text-align: center; }
.rv-frame-view { position: relative; aspect-ratio: 16 / 10.5; background: #0a0a0e; }
.rv-frame-view img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transition: opacity 0.9s var(--ease); }
.rv-frame-view img.on { opacity: 1; }
.rv-chip { position: absolute; z-index: 4; display: flex; align-items: center; gap: 9px; padding: 11px 15px; border-radius: 16px; border: 1px solid var(--line-2); background: rgba(14,16,22,0.55); -webkit-backdrop-filter: blur(16px); backdrop-filter: blur(16px); box-shadow: 0 22px 54px rgba(0,0,0,0.5); font-size: 13px; white-space: nowrap; will-change: transform, translate; }
.rv-chip .k { font-size: 11px; color: var(--ink-3); }
.rv-chip .v { font-family: var(--display); font-weight: 500; }
.rv-chip .live { width: 8px; height: 8px; border-radius: 50%; background: #35d07f; box-shadow: 0 0 12px #35d07f; }
.rv-chip-1 { top: -20px; left: -26px; animation: rv-bob 7s ease-in-out infinite; }
.rv-chip-2 { bottom: 40px; right: -26px; animation: rv-bob 8.4s ease-in-out 0.7s infinite; }
.rv-chip-3 { bottom: -20px; left: 20%; animation: rv-bob 6.6s ease-in-out 1.2s infinite; }
.rv-scrollcue { position: absolute; left: 50%; bottom: 24px; transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; gap: 9px; z-index: 1; color: var(--ink-3); font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; }
.rv-scrollcue .bar { width: 1px; height: 42px; background: rgba(255,255,255,0.12); position: relative; overflow: hidden; }
.rv-scrollcue .bar::after { content: ''; position: absolute; top: -45%; left: 0; width: 100%; height: 45%; background: var(--accent); animation: rv-cue 1.9s ease-in-out infinite; }
@keyframes rv-cue { 0% { top: -45%; } 100% { top: 130%; } }
@media (max-width: 980px) {
  .rv-hero { min-height: auto; }
  .rv-hero-grid { grid-template-columns: 1fr; }
  .rv-stage { margin-top: 40px; }
  .rv-frame { transform: none; }
  .rv-chip-1 { left: 0; } .rv-chip-2 { right: 0; } .rv-chip-3 { display: none; }
  .rv-scrollcue { display: none; }
}

/* giant watermark wordmark — abstract type */
.rv-watermark { position: relative; z-index: 0; overflow: hidden; border-bottom: 1px solid var(--line); }
.rv-watermark span { display: block; font-family: var(--display); font-weight: 700; font-size: clamp(90px, 23vw, 360px); line-height: 0.8; letter-spacing: -0.05em; text-align: center; color: transparent; -webkit-text-stroke: 1px rgba(255,255,255,0.1); white-space: nowrap; padding: clamp(24px,4vw,56px) 0; user-select: none; }

/* SECTION frame */
.rv-sec { padding: clamp(64px, 9vw, 130px) 0; position: relative; }
.rv-sec-head { display: flex; justify-content: space-between; align-items: flex-end; gap: 28px; flex-wrap: wrap; margin-bottom: clamp(40px, 5vw, 64px); }
.rv-h2 { font-family: var(--display); font-weight: 600; font-size: clamp(30px, 4.4vw, 60px); line-height: 1; letter-spacing: -0.035em; max-width: 18ch; }
.rv-h2 .mut { color: var(--ink-3); }
.rv-lead { font-size: 16px; color: var(--ink-2); max-width: 40ch; line-height: 1.6; }

/* TRUSTED */
.rv-trust { padding: clamp(40px, 6vw, 80px) 0; }
.rv-trust-bar { display: flex; align-items: stretch; border: 1px solid var(--line-2); border-radius: 18px; background: rgba(14,16,22,0.5); -webkit-backdrop-filter: blur(22px); backdrop-filter: blur(22px); box-shadow: 0 26px 64px rgba(0,0,0,0.42); overflow: hidden; }
.rv-trust-lbl { flex-shrink: 0; display: flex; align-items: center; padding: 0 clamp(18px,2vw,30px); font-size: 12.5px; color: var(--ink-2); border-right: 1px solid var(--line); background: rgba(255,255,255,0.03); white-space: nowrap; }
.rv-trust-marquee { flex: 1; min-width: 0; display: flex; overflow: hidden; -webkit-mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent); mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent); }
.rv-trust-track { display: flex; align-items: center; gap: clamp(40px, 5vw, 70px); padding: clamp(18px,2vw,24px) clamp(20px,2.5vw,35px) clamp(18px,2vw,24px) 0; flex-shrink: 0; animation: rv-marq 28s linear infinite; }
.rv-trust-bar:hover .rv-trust-track { animation-play-state: paused; }
.rv-trust-track img { height: 24px; width: auto; max-width: 122px; object-fit: contain; filter: brightness(0) invert(1); opacity: 0.5; transition: opacity 0.3s var(--ease); flex-shrink: 0; }
.rv-trust-track img:hover { opacity: 1; }
@keyframes rv-marq { from { transform: translateX(0); } to { transform: translateX(-100%); } }
@media (max-width: 620px) {
  .rv-trust-bar { flex-direction: column; }
  .rv-trust-lbl { border-right: none; border-bottom: 1px solid var(--line); justify-content: center; padding: 12px; }
}

/* WORK grid */
.rv-work { display: grid; grid-template-columns: repeat(12, 1fr); gap: clamp(16px, 2vw, 26px); }
.rv-card { display: block; border-radius: 22px; overflow: hidden; position: relative; border: 1px solid var(--line); background: rgba(14,16,22,0.55); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); transition: transform 0.6s var(--ease), border-color 0.4s var(--ease), box-shadow 0.6s var(--ease); }
.rv-card:hover { transform: translateY(-7px); border-color: var(--line-2); box-shadow: 0 32px 70px rgba(0,0,0,0.5); }
.rv-card .shot { aspect-ratio: 16/11; overflow: hidden; position: relative; background: #0a0a0e; }
.rv-card .shot img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 1s var(--ease), filter 0.6s var(--ease); filter: saturate(0.95) brightness(0.92); }
.rv-card:hover .shot img { transform: scale(1.045); filter: saturate(1.05) brightness(1); }
.rv-card .shot::after { content: ''; position: absolute; inset: 0; background: linear-gradient(to top, rgba(8,9,12,0.5) 0%, transparent 46%); }
.rv-card .tag { position: absolute; top: 14px; left: 14px; z-index: 2; font-size: 11px; color: var(--ink); background: rgba(10,11,15,0.5); -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px); border: 1px solid var(--line-2); border-radius: 999px; padding: 6px 12px; }
.rv-card .meta { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; padding: 20px 22px 22px; }
.rv-card .meta .nm { font-family: var(--display); font-weight: 500; font-size: clamp(20px, 2.1vw, 27px); letter-spacing: -0.02em; }
.rv-card .meta .ds { font-size: 13px; color: var(--ink-2); margin-top: 7px; max-width: 34ch; line-height: 1.5; }
.rv-card .meta .res { text-align: right; flex-shrink: 0; }
.rv-card .meta .res i { font-style: normal; font-size: 11px; color: var(--accent); display: block; }
.rv-card .meta .res b { font-size: 14px; font-weight: 500; display: block; margin-top: 4px; white-space: nowrap; }
.rv-col7 { grid-column: span 7; } .rv-col5 { grid-column: span 5; } .rv-col6 { grid-column: span 6; }
@media (max-width: 760px) { .rv-col7, .rv-col5, .rv-col6 { grid-column: span 12; } }

/* SERVICES */
.rv-svc { border-top: 1px solid var(--line); }
.rv-svc-row { display: grid; grid-template-columns: 0.9fr 1.3fr auto; gap: clamp(16px,3vw,48px); align-items: baseline; padding: clamp(26px, 3.4vw, 40px) 4px; border-bottom: 1px solid var(--line); transition: padding-left 0.5s var(--ease), background 0.5s var(--ease); cursor: default; }
.rv-svc-row:hover { padding-left: 20px; background: linear-gradient(to right, var(--glass), transparent 70%); }
.rv-svc-row .t { font-family: var(--display); font-weight: 500; font-size: clamp(22px, 2.6vw, 34px); letter-spacing: -0.025em; }
.rv-svc-row:hover .t { color: var(--ink); }
.rv-svc-row .b { font-size: 15px; color: var(--ink-2); line-height: 1.6; max-width: 50ch; }
.rv-svc-row .tags { display: flex; gap: 8px; flex-wrap: wrap; justify-content: flex-end; }
.rv-svc-row .tags span { font-size: 11.5px; color: var(--ink-3); border: 1px solid var(--line); border-radius: 999px; padding: 5px 11px; white-space: nowrap; }
@media (max-width: 820px) { .rv-svc-row { grid-template-columns: 1fr; gap: 12px; } .rv-svc-row .tags { justify-content: flex-start; } }

/* STATS band */
.rv-stats { background: rgba(10,11,15,0.46); -webkit-backdrop-filter: blur(16px); backdrop-filter: blur(16px); border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
.rv-stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: clamp(24px, 3vw, 40px); padding: clamp(56px, 7vw, 100px) 0; }
.rv-stat .n { font-family: var(--display); font-weight: 600; font-size: clamp(50px, 8vw, 104px); line-height: 0.85; letter-spacing: -0.04em; }
.rv-stat .n em { font-style: normal; color: var(--accent); }
.rv-stat .l { font-size: 13px; color: var(--ink-2); margin-top: 18px; }
@media (max-width: 760px) { .rv-stats-grid { grid-template-columns: 1fr 1fr; gap: 40px 24px; } }

/* PROCESS */
.rv-proc { display: grid; grid-template-columns: repeat(3, 1fr); gap: clamp(14px, 1.6vw, 22px); }
.rv-step { position: relative; overflow: hidden; border: 1px solid var(--line); border-radius: 20px; padding: clamp(22px, 2.4vw, 30px); background: var(--glass); -webkit-backdrop-filter: blur(var(--blur)); backdrop-filter: blur(var(--blur)); transition: border-color 0.4s var(--ease), transform 0.5s var(--ease), background 0.4s var(--ease); }
.rv-step:hover { border-color: var(--line-2); transform: translateY(-4px); background: var(--glass-2); }
.rv-step .dur { font-size: 11.5px; color: var(--accent); margin-bottom: 14px; }
.rv-step .t { font-family: var(--display); font-weight: 500; font-size: clamp(19px, 2vw, 24px); letter-spacing: -0.02em; }
.rv-step .b { font-size: 14px; color: var(--ink-2); margin-top: 10px; line-height: 1.6; }
@media (max-width: 920px) { .rv-proc { grid-template-columns: 1fr 1fr; } }
@media (max-width: 560px) { .rv-proc { grid-template-columns: 1fr; } }

/* TEAM */
.rv-team { display: grid; grid-template-columns: repeat(4, 1fr); gap: clamp(14px, 1.6vw, 22px); }
.rv-person { border-radius: 20px; overflow: hidden; border: 1px solid var(--line); background: var(--bg-2); transition: border-color 0.4s var(--ease), transform 0.5s var(--ease); }
.rv-person:hover { border-color: var(--line-2); transform: translateY(-5px); }
.rv-person .ph { aspect-ratio: 1/1; overflow: hidden; background: #0a0a0e; }
.rv-person .ph img { width: 100%; height: 100%; object-fit: cover; filter: grayscale(0.2) brightness(0.95); transition: filter 0.5s var(--ease), transform 1s var(--ease); }
.rv-person:hover .ph img { filter: grayscale(0) brightness(1); transform: scale(1.04); }
.rv-person .nm { font-family: var(--display); font-weight: 500; font-size: 18px; letter-spacing: -0.02em; padding: 16px 18px 2px; }
.rv-person .rl { font-size: 12.5px; color: var(--ink-2); padding: 0 18px 18px; line-height: 1.45; }
@media (max-width: 860px) { .rv-team { grid-template-columns: 1fr 1fr; } }

/* CTA */
.rv-cta { position: relative; overflow: hidden; border-radius: 28px; border: 1px solid var(--line-2); background: rgba(12,13,17,0.5); -webkit-backdrop-filter: blur(20px); backdrop-filter: blur(20px); padding: clamp(48px, 7vw, 100px) clamp(28px, 5vw, 72px); text-align: center; }
.rv-cta-glow { position: absolute; left: 50%; top: 40%; transform: translate(-50%,-50%); width: 70vw; max-width: 720px; height: 420px; background: radial-gradient(circle, rgba(255,90,43,0.18) 0%, transparent 65%); pointer-events: none; }
.rv-cta h2 { position: relative; font-family: var(--display); font-weight: 600; font-size: clamp(34px, 5.4vw, 72px); line-height: 0.98; letter-spacing: -0.04em; max-width: 20ch; margin: 0 auto; }
.rv-cta p { position: relative; font-size: 17px; color: var(--ink-2); margin: 22px auto 0; max-width: 42ch; }
.rv-cta-btns { position: relative; display: flex; gap: 12px; justify-content: center; margin-top: 36px; flex-wrap: wrap; }

/* FOOTER */
.rv-foot { border-top: 1px solid var(--line); padding: clamp(48px,6vw,80px) 0 40px; }
.rv-foot-top { display: flex; justify-content: space-between; gap: 40px; flex-wrap: wrap; margin-bottom: clamp(48px,7vw,90px); }
.rv-foot-links { display: flex; gap: clamp(32px, 5vw, 72px); flex-wrap: wrap; }
.rv-foot-col h4 { font-size: 12px; color: var(--ink-3); margin-bottom: 16px; font-weight: 500; }
.rv-foot-col a { display: block; font-size: 14px; color: var(--ink-2); margin-bottom: 11px; transition: color 0.3s var(--ease); }
.rv-foot-col a:hover { color: var(--ink); }
.rv-foot-mark { font-family: var(--display); font-weight: 700; font-size: clamp(60px, 15vw, 210px); line-height: 0.8; letter-spacing: -0.05em; color: transparent; -webkit-text-stroke: 1px rgba(255,255,255,0.12); }
.rv-foot-base { display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap; margin-top: 30px; font-size: 12.5px; color: var(--ink-3); }

/* frosted grain on glass cards */
.rv-step::after, .rv-cta::after, .rv-chip::after {
  content: ''; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; z-index: 2;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E");
  background-size: 170px 170px;
  mix-blend-mode: overlay;
}
.rv-step::after  { opacity: 0.10; }
.rv-cta::after   { opacity: 0.08; }
.rv-chip::after  { opacity: 0.12; }

@media (prefers-reduced-motion: reduce) {
  .rv [data-reveal] { opacity: 1 !important; transform: none !important; transition: none !important; }
  .rv * { animation: none !important; }
}
`;

const WORK = [
  { col: 'rv-col7', nm: 'Giva',               ds: 'Embedded dev retainer across multiple Shopify stores for a fast-growing fine-jewellery brand.', tag: 'Shopify · Retainer', res: 'Multi-store · Live', img: '/giva-store.png',       href: 'https://giva.co' },
  { col: 'rv-col5', nm: 'Mockzy',             ds: 'A smartphone photo in. Ad-grade product imagery out — no prompts, no designer.',               tag: 'AI · SaaS',          res: 'Live · Paying', img: '/mockzy.png',             href: 'https://mockzy.app' },
  { col: 'rv-col5', nm: "Haldiram's UK",      ds: 'Retail pages redesigned with e-commerce and in-outlet booking integrations.',                 tag: 'Redesign · E-com',   res: 'Live',          img: '/haldiram-retail.jpg',    href: 'https://myhaldirams.uk' },
  { col: 'rv-col7', nm: 'Art of Motorcycles', ds: 'Custom Shopify store with shop-by-bike filtering for a premium aftermarket brand.',             tag: 'Custom Shopify',     res: 'Live',          img: '/artofmotorcycles.png',   href: 'https://artofmotorcycles.co' },
  { col: 'rv-col6', nm: 'Eatops',             ds: 'Café ERP — orders, kitchen ops, inventory and loyalty in one operating system.',               tag: 'Product · ERP',      res: 'Live',          img: '/eatops.png',             href: 'https://eatops.co' },
  { col: 'rv-col6', nm: 'Galli',              ds: 'Full custom Shopify development for a streetwear label — shop-ready and on-brand.',             tag: 'Custom Shopify',     res: 'Live',          img: '/galli.png',              href: 'https://galli.co.in' },
];

const CLIENTS = [
  { img: '/logos/giva.png', n: 'Giva' },
  { img: '/logos/haldirams.webp', n: "Haldiram's" },
  { img: '/logos/nirakaar.svg', n: 'Nirakaar' },
  { img: '/logos/jamesaston.png', n: 'James Aston' },
  { img: '/logos/veda.png', n: 'Veda' },
  { img: '/logos/berserkmode.png', n: 'Berserk' },
  { img: '/logos/prepnest.png', n: 'Prepnest' },
];

const SERVICES = [
  { t: 'Solution Architecture', b: 'We step in before anything gets built — defining the structure, system logic and technical foundation your product actually needs to scale.', tags: ['Architecture', 'Data model', 'Stack'] },
  { t: 'MVP Development',        b: 'The first version, right — not just fast. An MVP with clean foundations that can evolve into a real product.', tags: ['Scope', 'Rapid build', 'Launch'] },
  { t: 'SaaS & Web Apps',       b: 'Full-scale web products built for real users, real complexity and long-term growth — from internal dashboards to customer-facing platforms.', tags: ['Backend', 'Frontend', 'APIs'] },
  { t: 'Mobile Applications',   b: 'Apps that feel smooth, intuitive and stable — designed and built for real usage, not just app-store presence.', tags: ['iOS · Android', 'Sync', 'Performance'] },
  { t: 'Internal Tools',        b: 'Operational software that removes friction and gives visibility — dashboards, automations and role-based systems tuned to how you work.', tags: ['Dashboards', 'Automation', 'Access'] },
];

const STATS = [
  { n: '50+', l: 'Products shipped' },
  { n: '92%', l: 'Client retention' },
  { n: '2+',  l: 'Years operating' },
  { n: '11+', l: 'Industries served' },
];

const PROCESS = [
  { dur: '1–2 days',  t: 'Discovery',             b: 'A real founders call — your users, constraints, timeline and goals. No intake forms. A written summary follows.' },
  { dur: '2–3 days',  t: 'Scoping & proposal',    b: 'Scope, stack, milestones and a fixed price. You see exactly what we build, how long it takes and what it costs.' },
  { dur: '1–2 weeks', t: 'Design & architecture', b: 'We design the system before building it — wireframes, data models and API contracts, shared for review.' },
  { dur: '2–8 weeks', t: 'Build sprints',         b: 'Tight two-week sprints with a working, clickable demo at the end of every one. Direct access, no black boxes.' },
  { dur: '3–5 days',  t: 'QA & launch',           b: 'Tested across devices, edge cases and load before it ships. When it goes live, it goes live clean.' },
  { dur: 'Ongoing',   t: 'Handoff & support',     b: 'You own everything — code, repos, infra. Documented, with 30 days of post-launch support.' },
];

const TEAM = [
  { nm: 'Sarthak Tiwari', rl: 'Founder · Your prime POC', img: '/sarthak .jpeg' },
  { nm: 'Aditya Pati',    rl: 'Head of AI',               img: '/aditya-pati.jpg' },
  { nm: 'Amit Bhatia',    rl: 'Head of Design — Branding & Visual Identity', img: '/amit-bhatia.jpg' },
  { nm: 'Aditya Tripathi',rl: 'Operations · Project Management', img: '/aditya.jpeg' },
];

/* hero showcase — the key word + product rotate together */
const SHOW = [
  { word: 'software',    nm: 'Mockzy', url: 'mockzy.app',   img: '/mockzy.png',     tag: 'AI · SaaS' },
  { word: 'platforms',   nm: 'Eatops', url: 'eatops.co',    img: '/eatops.png',     tag: 'Café ERP' },
  { word: 'storefronts', nm: 'Giva',   url: 'giva.co',      img: '/giva-store.png', tag: 'Shopify' },
];

export default function Revamp() {
  const rootRef = useRef(null);
  const heroVisual = useRef(null);
  const [hi, setHi] = useState(0);

  // rotate the headline word + product in sync
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setHi(i => (i + 1) % SHOW.length), 3200);
    return () => clearInterval(t);
  }, []);

  // scroll reveal
  useEffect(() => {
    const els = rootRef.current?.querySelectorAll('[data-reveal]') || [];
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  // subtle apple-style tilt + parallax on the hero showcase (pointer)
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    const v = heroVisual.current;
    if (!v) return;
    const frame = v.querySelector('.rv-frame');
    const chips = v.querySelectorAll('.rv-chip');
    let raf = 0;
    const onMove = (ev) => {
      const r = v.getBoundingClientRect();
      const mx = (ev.clientX - r.left) / r.width - 0.5;
      const my = (ev.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (frame) frame.style.transform = `rotateY(${-9 + mx * 6}deg) rotateX(${4 - my * 6}deg)`;
        // `translate` composes with each chip's CSS bob (transform)
        chips.forEach((c, i) => { const d = (i + 1) * 9; c.style.translate = `${mx * d}px ${my * d}px`; });
      });
    };
    const onLeave = () => {
      if (frame) frame.style.transform = 'rotateY(-9deg) rotateX(4deg)';
      chips.forEach(c => { c.style.translate = '0px 0px'; });
    };
    v.addEventListener('pointermove', onMove);
    v.addEventListener('pointerleave', onLeave);
    return () => { v.removeEventListener('pointermove', onMove); v.removeEventListener('pointerleave', onLeave); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div className="rv" ref={rootRef}>
      <style>{CSS}</style>

      {/* ambient gradient field */}
      <div className="rv-bg" aria-hidden>
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>

      {/* NAV */}
      <nav className="rv-nav">
        <div className="rv-nav-in">
          <a href="/revamp" className="rv-brand"><span className="rv-dot" />Crestify</a>
          <div className="rv-nav-links">
            <a href="#work">Work</a>
            <a href="#services">Services</a>
            <a href="#studio">Studio</a>
            <a href="#contact">Contact</a>
          </div>
          <Link to="/contact" className="rv-btn">Start a project →</Link>
        </div>
      </nav>

      {/* HERO */}
      <header className="rv-hero">
        <div className="rv-hero-glow" />
        <div className="rv-wrap rv-hero-grid">
          <div>
            <div className="rv-kicker" data-reveal><b>●</b> Founder-led execution studio · Dehradun, India</div>
            <h1 className="rv-h1" data-reveal data-d="1">
              We build the<br />
              <span className="rv-rot-line"><span className="rv-rot in" key={hi}>{SHOW[hi].word}</span></span>
              your business<br /><span className="mut">runs on.</span>
            </h1>
            <p className="rv-hero-sub" data-reveal data-d="2">E-commerce systems, software platforms and embedded teams — built by founders, owned end to end. No juniors, no handoffs, no middle-man.</p>
            <div className="rv-hero-cta" data-reveal data-d="3">
              <Link to="/contact" className="rv-btn">Start a project →</Link>
              <a href="#work" className="rv-btn ghost">See the work</a>
            </div>
            <div className="rv-proof" data-reveal data-d="4">
              {['50+ products shipped', '92% client retention', '2+ years operating', 'Remote · Global'].map(t => <span key={t}>{t}</span>)}
            </div>
          </div>

          <div className="rv-stage" ref={heroVisual} data-reveal data-d="2">
            <div className="rv-frame">
              <div className="rv-frame-bar">
                <div className="rv-frame-dots"><i /><i /><i /></div>
                <span className="rv-frame-url">{SHOW[hi].url}</span>
              </div>
              <div className="rv-frame-view">
                {SHOW.map((s, i) => (
                  <img key={s.nm} src={s.img} alt={`${s.nm} — ${s.tag}`} className={i === hi ? 'on' : ''} loading="eager" />
                ))}
              </div>
            </div>
            <div className="rv-chip rv-chip-1"><span className="live" /><span className="v">{SHOW[hi].nm}</span><span className="k">live</span></div>
            <div className="rv-chip rv-chip-2"><span className="v">92%</span><span className="k">retention</span></div>
            <div className="rv-chip rv-chip-3"><span className="v">50+</span><span className="k">shipped</span></div>
          </div>
        </div>
        <div className="rv-scrollcue" aria-hidden><span>Scroll</span><span className="bar" /></div>
      </header>

      {/* ABSTRACT WATERMARK */}
      <div className="rv-watermark" aria-hidden><span>CRESTIFY</span></div>

      {/* TRUSTED */}
      <div className="rv-trust">
        <div className="rv-wrap">
          <div className="rv-trust-bar">
            <span className="rv-trust-lbl">Trusted by teams at</span>
            <div className="rv-trust-marquee">
              <div className="rv-trust-track">
                {CLIENTS.map(c => <img key={c.n} src={c.img} alt={c.n} />)}
              </div>
              <div className="rv-trust-track" aria-hidden>
                {CLIENTS.map(c => <img key={c.n + '2'} src={c.img} alt="" />)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* WORK */}
      <section className="rv-sec" id="work">
        <div className="rv-wrap">
          <div className="rv-sec-head">
            <h2 className="rv-h2" data-reveal>Built. Shipped.<br /><span className="mut">Still live.</span></h2>
            <p className="rv-lead" data-reveal data-d="1">A selection of products and platforms we own end to end — click any to visit it live.</p>
          </div>
          <div className="rv-work">
            {WORK.map((p, i) => (
              <a key={p.nm} href={p.href} target="_blank" rel="noopener noreferrer" className={`rv-card ${p.col}`} data-reveal data-d={(i % 2) + 1}>
                <div className="shot">
                  <span className="tag">{p.tag}</span>
                  <img src={p.img} alt={`${p.nm} — ${p.tag}`} loading="lazy" />
                </div>
                <div className="meta">
                  <div>
                    <div className="nm">{p.nm}</div>
                    <div className="ds">{p.ds}</div>
                  </div>
                  <div className="res"><i>Result</i><b>{p.res}</b></div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="rv-sec" id="services" style={{ background: 'rgba(10,11,15,0.5)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', borderTop: '1px solid var(--line)' }}>
        <div className="rv-wrap">
          <div className="rv-sec-head">
            <h2 className="rv-h2" data-reveal>Five services.<br /><span className="mut">All founder-led.</span></h2>
            <p className="rv-lead" data-reveal data-d="1">From the first architecture decision to the tools your team works in — built by the people who ship it.</p>
          </div>
          <div className="rv-svc">
            {SERVICES.map((s, i) => (
              <div className="rv-svc-row" key={s.t} data-reveal data-d={(i % 3) + 1}>
                <div className="t">{s.t}</div>
                <div className="b">{s.b}</div>
                <div className="tags">{s.tags.map(t => <span key={t}>{t}</span>)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="rv-stats">
        <div className="rv-wrap rv-stats-grid">
          {STATS.map((s, i) => (
            <div className="rv-stat" key={s.l} data-reveal data-d={i + 1}>
              <div className="n"><em>{s.n}</em></div>
              <div className="l">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="rv-sec" id="studio">
        <div className="rv-wrap">
          <div className="rv-sec-head">
            <h2 className="rv-h2" data-reveal>Six steps.<br /><span className="mut">No surprises.</span></h2>
            <p className="rv-lead" data-reveal data-d="1">From first call to launch — a fixed, transparent process with a working demo every sprint.</p>
          </div>
          <div className="rv-proc">
            {PROCESS.map((s, i) => (
              <div className="rv-step" key={s.t} data-reveal data-d={(i % 3) + 1}>
                <div className="dur">{s.dur}</div>
                <div className="t">{s.t}</div>
                <div className="b">{s.b}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="rv-sec" style={{ background: 'rgba(10,11,15,0.5)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', borderTop: '1px solid var(--line)' }}>
        <div className="rv-wrap">
          <div className="rv-sec-head">
            <h2 className="rv-h2" data-reveal>The people<br /><span className="mut">who build it.</span></h2>
            <p className="rv-lead" data-reveal data-d="1">Small team, senior hands. You work directly with the people writing the code and shaping the design.</p>
          </div>
          <div className="rv-team">
            {TEAM.map((p, i) => (
              <div className="rv-person" key={p.nm} data-reveal data-d={(i % 4) + 1}>
                <div className="ph"><img src={p.img} alt={p.nm} loading="lazy" /></div>
                <div className="nm">{p.nm}</div>
                <div className="rl">{p.rl}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="rv-sec" id="contact">
        <div className="rv-wrap">
          <div className="rv-cta" data-reveal>
            <div className="rv-cta-glow" />
            <h2>Let's build what your business runs on.</h2>
            <p>Tell us what you're building. We'll come back with scope, stack and a fixed price — no sales pitch.</p>
            <div className="rv-cta-btns">
              <Link to="/contact" className="rv-btn">Start a project →</Link>
              <a href="https://wa.me/919820611285" target="_blank" rel="noopener noreferrer" className="rv-btn ghost">WhatsApp us</a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="rv-foot">
        <div className="rv-wrap">
          <div className="rv-foot-top">
            <div style={{ maxWidth: '34ch' }}>
              <div className="rv-brand" style={{ fontSize: 22, marginBottom: 14 }}><span className="rv-dot" />Crestify</div>
              <p style={{ fontSize: 14, color: 'var(--ink-2)', lineHeight: 1.6 }}>A founder-led execution studio building the software businesses run on. Remote, global, owned end to end.</p>
            </div>
            <div className="rv-foot-links">
              <div className="rv-foot-col">
                <h4>Studio</h4>
                <Link to="/work">Work</Link>
                <Link to="/services">Services</Link>
                <Link to="/about">About</Link>
                <Link to="/careers">Careers</Link>
              </div>
              <div className="rv-foot-col">
                <h4>Products</h4>
                <a href="https://mockzy.app" target="_blank" rel="noopener noreferrer">Mockzy</a>
                <a href="https://eatops.co" target="_blank" rel="noopener noreferrer">Eatops</a>
                <Link to="/kaart">Kaart Studio</Link>
              </div>
              <div className="rv-foot-col">
                <h4>Connect</h4>
                <Link to="/contact">Contact</Link>
                <a href="https://wa.me/919820611285" target="_blank" rel="noopener noreferrer">WhatsApp</a>
                <a href="https://www.linkedin.com/in/sarthackk/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              </div>
            </div>
          </div>
          <div className="rv-foot-mark" aria-hidden>Crestify</div>
          <div className="rv-foot-base">
            <span>© {new Date().getFullYear()} Crestify · Dehradun, India</span>
            <span>Test revamp · /revamp</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
