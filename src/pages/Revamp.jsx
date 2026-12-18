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
  --blue:    #3A2DE8;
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
.cv ::selection { background: var(--blue); color: #fff; }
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
.cv-blue { color: var(--blue); }

/* engraving blend — ink dissolves into the paper via multiply */
.cv-eng { display: block; mix-blend-mode: multiply; filter: grayscale(1) contrast(1.06) brightness(1.03); }
.cv-eng-blue { filter: grayscale(1) sepia(1) hue-rotate(203deg) saturate(3.4) contrast(1.02) brightness(1.02); }

/* NAV */
.cv-nav { position: sticky; top: 0; z-index: 50; background: rgba(243,241,235,0.82); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); border-bottom: 1px solid var(--line); }
.cv-nav-in { display: flex; align-items: center; justify-content: space-between; gap: 20px; padding: 15px var(--pad); max-width: var(--maxw); margin: 0 auto; }
.cv-brand { font-family: var(--serif); font-size: 21px; letter-spacing: -0.02em; display: flex; align-items: center; gap: 9px; }
.cv-brand b { font-weight: 500; }
.cv-mark { width: 16px; height: 16px; position: relative; flex-shrink: 0; }
.cv-mark::before, .cv-mark::after { content: ''; position: absolute; background: var(--blue); }
.cv-mark::before { inset: 0 45% 0 45%; } .cv-mark::after { inset: 45% 0 45% 0; }
.cv-nav-links { display: flex; gap: 26px; }
.cv-nav-links a { font-size: 14px; color: var(--ink-2); transition: color 0.3s var(--ease); }
.cv-nav-links a:hover { color: var(--ink); }
.cv-btn { font-family: var(--sans); font-size: 13px; font-weight: 500; color: var(--paper); background: var(--ink); border: 1px solid var(--ink); cursor: pointer; padding: 11px 20px; border-radius: 7px; display: inline-flex; align-items: center; gap: 8px; transition: transform 0.4s var(--ease), background 0.3s var(--ease); white-space: nowrap; }
.cv-btn:hover { transform: translateY(-2px); background: var(--blue); border-color: var(--blue); }
.cv-btn.alt { background: transparent; color: var(--ink); }
.cv-btn.alt:hover { background: var(--ink); color: var(--paper); border-color: var(--ink); transform: translateY(-2px); }
@media (max-width: 820px) { .cv-nav-links { display: none; } }

/* HERO */
.cv-hero { position: relative; min-height: 96vh; display: flex; flex-direction: column; justify-content: flex-start; padding-top: clamp(48px, 7vw, 92px); overflow: hidden; }
.cv-hero-inner { position: relative; z-index: 2; text-align: center; max-width: 960px; margin: 0 auto; padding: 0 var(--pad); }
.cv-eyebrow { margin-bottom: clamp(24px, 3.5vw, 36px); }
.cv-h1 { font-family: var(--sans); font-weight: 800; text-transform: uppercase; font-size: clamp(40px, 6.6vw, 92px); line-height: 0.9; letter-spacing: -0.025em; }
.cv-h1 .cv-g { color: var(--ink-3); }
.cv-hero-sub { font-family: var(--serif); font-weight: 400; font-size: clamp(18px, 2vw, 25px); color: var(--ink-2); max-width: 40ch; margin: clamp(22px,3vw,30px) auto 0; line-height: 1.5; letter-spacing: -0.01em; }
.cv-hero-cta { margin-top: clamp(28px, 3.5vw, 40px); display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
.cv-hero-art { position: absolute; left: 0; right: 0; bottom: 0; height: 43%; z-index: 1; pointer-events: none; }
.cv-hero-art img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 16%;
  -webkit-mask-image: linear-gradient(to bottom, transparent 0%, #000 26%, #000 100%); mask-image: linear-gradient(to bottom, transparent 0%, #000 26%, #000 100%); }
.cv-hero-art .blue { -webkit-mask-image: linear-gradient(105deg, #000 6%, transparent 46%), linear-gradient(to bottom, transparent 0%, #000 26%, #000 100%); -webkit-mask-composite: source-in; mask-image: linear-gradient(105deg, #000 6%, transparent 46%), linear-gradient(to bottom, transparent 0%, #000 26%, #000 100%); mask-composite: intersect; }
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
.cv-card .cv-cn b { color: var(--blue); font-weight: 400; }
.cv-card .cv-ct { font-family: var(--serif); font-size: clamp(23px, 2.4vw, 30px); letter-spacing: -0.02em; margin-top: clamp(40px,6vw,80px); }
.cv-card .cv-cd { font-size: 14px; color: var(--ink-2); line-height: 1.6; margin-top: 12px; }
@media (max-width: 760px) { .cv-do-head { grid-template-columns: 1fr; } .cv-cards { grid-template-columns: 1fr; } .cv-card { border-right: none; border-bottom: 1px solid var(--line); } .cv-card:last-child { border-bottom: none; } }

/* statement */
.cv-statement { position: relative; }
.cv-statement-grid { display: grid; grid-template-columns: 1fr clamp(220px, 28vw, 360px); gap: clamp(32px,6vw,80px); align-items: center; }
.cv-lead { font-family: var(--sans); font-weight: 800; text-transform: uppercase; font-size: clamp(22px, 2.8vw, 38px); letter-spacing: -0.015em; line-height: 1; margin-bottom: 16px; }
.cv-ssent { font-family: var(--serif); font-weight: 400; font-size: clamp(26px, 3.6vw, 50px); line-height: 1.14; letter-spacing: -0.02em; }
.cv-fig { position: relative; aspect-ratio: 3/4.2; }
.cv-fig .blk { position: absolute; left: 10%; top: 8%; width: 74%; height: 80%; background: var(--blue); }
.cv-fig img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; object-position: bottom; }
@media (max-width: 820px) { .cv-statement-grid { grid-template-columns: 1fr; } .cv-fig { max-width: 300px; margin: 0 auto; } }

/* proof */
.cv-proof { display: grid; grid-template-columns: repeat(4, 1fr); gap: clamp(20px,3vw,40px); border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); padding: clamp(40px,5vw,64px) 0; }
.cv-stat .n { font-family: var(--serif); font-weight: 400; font-size: clamp(44px, 6vw, 88px); line-height: 0.9; letter-spacing: -0.03em; }
.cv-stat .n em { font-style: normal; color: var(--blue); }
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
.cv-cta-art { position: absolute; right: -4%; top: 50%; transform: translateY(-50%); width: clamp(280px, 42vw, 620px); z-index: 0; pointer-events: none; opacity: 0.9; }
.cv-cta-art img { width: 100%; -webkit-mask-image: radial-gradient(ellipse 70% 70% at 60% 50%, #000 40%, transparent 78%); mask-image: radial-gradient(ellipse 70% 70% at 60% 50%, #000 40%, transparent 78%); }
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

/* placeholder data — swap for real content */
const CARDS = [
  { n: '01', t: 'Strategy', d: 'We shape what to build and why — the product thesis, the system, the sharpest version of the idea.' },
  { n: '02', t: 'Design & Build', d: 'Interfaces and software, designed and engineered end to end by the people who ship them.' },
  { n: '03', t: 'Applied AI', d: 'Agents, automations and AI features that do real work in production — not demos.' },
];

const STATS = [
  { n: '50+',  l: 'Products shipped' },
  { n: '92%',  l: 'Client retention' },
  { n: '11+',  l: 'Industries' },
  { n: '2yr+', l: 'Operating' },
];

const POSTERS = [
  { ink: false, art: '/revamp/colosseum.jpg', x: 'Studio', t: 'Built to outlast the trend cycle.', d: 'Approach' },
  { ink: true,  art: '/revamp/figure.jpg',    x: 'Intelligence', t: 'Systems with judgement, not just output.', d: 'Applied AI' },
  { ink: false, art: '/revamp/arch.jpg',       x: 'Craft', t: 'Engineering as a first principle.', d: 'Build' },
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
            <a href="#studio">Studio</a>
            <a href="#work">Work</a>
            <a href="#approach">Approach</a>
            <a href="#journal">Journal</a>
          </div>
          <Link to="/contact" className="cv-btn">Book a call</Link>
        </div>
      </nav>

      {/* HERO */}
      <header className="cv-hero">
        <div className="cv-hero-inner">
          <div className="cv-eyebrow cv-mono" data-rv>( Crestify — an AI-first product studio )</div>
          <h1 className="cv-h1" data-rv data-d="1">We build<br /><span className="cv-g">intelligent</span> products.</h1>
          <p className="cv-hero-sub" data-rv data-d="2">Strategy, design and engineering for the software and AI systems modern companies run on — shaped by the people who ship them.</p>
          <div className="cv-hero-cta" data-rv data-d="3">
            <Link to="/contact" className="cv-btn">Book a call</Link>
            <a href="#work" className="cv-btn alt">See the work</a>
          </div>
        </div>
        <div className="cv-hero-art" ref={heroArt}>
          <img className="cv-eng nat" src="/revamp/colosseum.jpg" alt="Classical engraving of the Colosseum, Rome" />
          <img className="cv-eng cv-eng-blue blue" src="/revamp/colosseum.jpg" alt="" aria-hidden="true" />
        </div>
        <div className="cv-scrollcue cv-mono" aria-hidden>↓ scroll</div>
      </header>

      {/* WHAT WE DO */}
      <section className="cv-sec" id="studio">
        <div className="cv-wrap">
          <div className="cv-do-head">
            <div>
              <div className="cv-kick cv-mono" data-rv>( What we do )</div>
              <h2 className="cv-h2" data-rv data-d="1">Products that think,<br />systems that <span className="cv-g">ship.</span></h2>
            </div>
            <p data-rv data-d="2">An AI-first studio built for companies that want to move. We take the ambiguous idea and return a working product — strategy, craft and intelligence under one roof.</p>
          </div>
          <div className="cv-cards" data-rv>
            {CARDS.map(c => (
              <div className="cv-card" key={c.n}>
                <div className="cv-cn"><b>{c.n}</b> / {c.t}</div>
                <div className="cv-ct">{c.t}</div>
                <div className="cv-cd">{c.d}</div>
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
            <p className="cv-ssent">unifies <span className="cv-blue">strategy</span>, design, engineering and <span className="cv-blue">applied&nbsp;AI</span> into one studio that turns ambiguous ideas into software people actually run on.</p>
          </div>
          <div className="cv-fig" data-rv data-d="1">
            <div className="blk" />
            <img className="cv-eng" src="/revamp/figure.jpg" alt="Classical engraving of a figure" />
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

      {/* POSTERS / WORK */}
      <section className="cv-sec" style={{ paddingTop: 0 }} id="work">
        <div className="cv-wrap">
          <div className="cv-do-head">
            <div>
              <div className="cv-kick cv-mono" data-rv>( Selected work )</div>
              <h2 className="cv-h2" data-rv data-d="1">Things we've built,<br />still <span className="cv-g">running.</span></h2>
            </div>
            <p data-rv data-d="2">A studio is only as good as what it ships. A selection of products, platforms and systems — placeholders for now, real case studies to follow.</p>
          </div>
          <div className="cv-posters">
            {POSTERS.map((p, i) => (
              <div className={`cv-poster ${p.ink ? 'ink' : ''}`} key={i} data-rv data-d={(i % 3) + 1}>
                <div className="cv-poster-art"><img className={p.ink ? '' : 'cv-eng'} src={p.art} alt="" /></div>
                <div className="cv-poster-top"><span className="pm">Crestify</span><span className="px">{p.x}</span></div>
                <div className="cv-poster-cap"><div className="pt">{p.t}</div><div className="pd">{p.d}</div></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cv-sec cv-cta" style={{ borderTop: '1px solid var(--line)' }} id="journal">
        <div className="cv-cta-art" aria-hidden><img className="cv-eng cv-eng-blue" src="/revamp/arch.jpg" alt="" /></div>
        <div className="cv-wrap">
          <div className="cv-cta-in">
            <div className="cv-kick cv-mono" data-rv>( Let's build )</div>
            <h2 className="cv-cta-h" data-rv data-d="1">Build something<br />that <span className="cv-g">lasts.</span></h2>
            <p className="cv-cta-sub" data-rv data-d="2">Tell us what you're building. We'll come back with a point of view, a plan and a fixed price — no pitch deck.</p>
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
              <p style={{ fontSize: 14, color: 'var(--ink-2)', lineHeight: 1.6 }}>An AI-first product studio. Strategy, design, engineering and applied AI, owned end to end.</p>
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
