// Build script: generates static pages into ../public
const fs = require('fs');
const path = require('path');
const kits = require('./kits');
const PUB = path.join(__dirname, '..', 'public');
const SITE = 'https://izuchukwu.ca';

const CSS = `
:root{--ink:#0C1420;--ink2:#111D2E;--paper:#F7F3EA;--gold:#C9A227;--gold2:#D9A441;--muted:#9FB0C3;--line:rgba(201,162,39,.28);--card:#101B2B;--text:#EDE7DA;--sub:#B9C4D4}
html[data-theme=light]{--ink:#F7F3EA;--ink2:#FFFDF7;--paper:#0C1420;--gold:#9A7B14;--gold2:#B08A1E;--muted:#5A6B80;--line:rgba(154,123,20,.35);--card:#FFFDF7;--text:#16233A;--sub:#44546B}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{background:var(--ink);color:var(--text);font-family:Inter,system-ui,sans-serif;line-height:1.65;font-size:17px}
h1,h2,h3,.serif{font-family:Fraunces,Georgia,serif;font-weight:600;line-height:1.12;letter-spacing:-.01em}
a{color:var(--gold2);text-decoration:none}
a:hover{text-decoration:underline}
.wrap{max-width:1120px;margin:0 auto;padding:0 22px}
header{position:sticky;top:0;z-index:50;background:color-mix(in srgb,var(--ink) 88%,transparent);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
.nav{display:flex;align-items:center;gap:18px;padding:14px 0}
.brand{display:flex;align-items:center;gap:12px;color:var(--text);font-weight:700}
.brand-photo{width:42px;height:42px;border-radius:50%;object-fit:cover;object-position:center 20%;border:2px solid var(--gold);flex:none;background:var(--card)}
.brand:hover{text-decoration:none}
.mark{width:40px;height:40px;border:1.5px solid var(--gold);border-radius:50%;display:grid;place-items:center;font-family:Fraunces,serif;color:var(--gold2);font-size:17px}
.nav nav{margin-left:auto;display:flex;gap:20px;align-items:center;flex-wrap:wrap}
.nav nav a{color:var(--sub);font-size:15px}
.nav nav a:hover{color:var(--gold2);text-decoration:none}
.toggle{background:none;border:1px solid var(--line);color:var(--text);border-radius:999px;padding:6px 14px;cursor:pointer;font:inherit;font-size:14px}
.btn{display:inline-block;background:var(--gold);color:#0C1420;font-weight:700;padding:13px 26px;border-radius:999px;border:none;cursor:pointer;font:inherit}
.btn:hover{background:var(--gold2);text-decoration:none}
.btn.ghost{background:transparent;color:var(--gold2);border:1.5px solid var(--gold)}
.hero{padding:84px 0 64px;border-bottom:1px solid var(--line)}
.eyebrow{color:var(--gold2);letter-spacing:.22em;text-transform:uppercase;font-size:12.5px;font-weight:700}
.hero h1{font-size:clamp(38px,6.4vw,68px);margin:16px 0 18px;max-width:15ch}
.hero h1 em{color:var(--gold2);font-style:italic}
.lede{font-size:clamp(17px,2.2vw,20px);color:var(--sub);max-width:62ch}
.hero-cta{display:flex;gap:14px;margin-top:30px;flex-wrap:wrap}
.stats{display:flex;gap:34px;flex-wrap:wrap;margin-top:44px}
.stat b{font-family:Fraunces,serif;font-size:30px;color:var(--gold2);display:block}
.stat span{color:var(--muted);font-size:14px}
section{padding:72px 0}
.sec-head{display:flex;align-items:baseline;gap:16px;margin-bottom:34px}
.sec-head .no{font-family:Fraunces,serif;color:var(--gold2);font-size:20px}
.sec-head h2{font-size:clamp(28px,4vw,40px)}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:26px}
.card{background:var(--card);border:1px solid var(--line);border-radius:18px;overflow:hidden;display:flex;flex-direction:column}
.card .shot{aspect-ratio:16/10;overflow:hidden;border-bottom:1px solid var(--line)}
.card .shot img{width:100%;height:100%;object-fit:cover;object-position:top;display:block}
.card .body{padding:24px;display:flex;flex-direction:column;gap:10px;flex:1}
.tag{font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--gold2);font-weight:700}
.card h3{font-size:24px}
.card p{color:var(--sub);font-size:15.5px}
.card .links{margin-top:auto;display:flex;gap:16px;padding-top:8px;font-weight:600;font-size:15px}
.frame{border:1px solid var(--line);border-radius:16px;overflow:hidden;background:var(--card)}
.frame .bar{display:flex;gap:6px;padding:10px 14px;border-bottom:1px solid var(--line);align-items:center}
.frame .bar i{width:10px;height:10px;border-radius:50%;background:var(--gold);opacity:.55}
.frame .bar span{margin-left:10px;color:var(--muted);font-size:13px}
.frame img,.frame video{width:100%;display:block}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:36px;align-items:start}
@media(max-width:820px){.cols{grid-template-columns:1fr}}
.kv{display:grid;grid-template-columns:auto 1fr;gap:8px 18px;font-size:15.5px}
.kv dt{color:var(--muted)} .kv dd{color:var(--text)}
ul.tick{list-style:none;display:grid;gap:10px}
ul.tick li{padding-left:26px;position:relative;color:var(--sub)}
ul.tick li::before{content:"—";position:absolute;left:0;color:var(--gold2);font-weight:700}
.process{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:22px}
.step{border-top:2px solid var(--gold);padding-top:16px}
.step b{font-family:Fraunces,serif;font-size:22px;display:block;margin-bottom:6px}
.step p{color:var(--sub);font-size:15px}
.svc{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:24px}
.svc .card .body{gap:8px}
.tools{display:flex;flex-wrap:wrap;gap:10px}
.tools span{border:1px solid var(--line);border-radius:999px;padding:7px 15px;font-size:14px;color:var(--sub)}
.about{display:grid;grid-template-columns:200px 1fr;gap:36px;align-items:start}
@media(max-width:640px){.about{grid-template-columns:1fr}}
.about img{width:180px;height:180px;object-fit:cover;border-radius:50%;border:2px solid var(--gold)}
form{display:grid;gap:16px;max-width:640px}
label{font-size:14px;color:var(--muted);display:grid;gap:6px}
input,select,textarea{background:var(--ink2);border:1px solid var(--line);border-radius:10px;color:var(--text);padding:12px 14px;font:inherit;width:100%}
input:focus,select:focus,textarea:focus{outline:2px solid var(--gold);border-color:transparent}
.hp{position:absolute;left:-9999px}
.note{font-size:14px;color:var(--muted)}
footer{border-top:1px solid var(--line);padding:44px 0;color:var(--muted);font-size:15px}
footer .wrap{display:flex;gap:20px;flex-wrap:wrap;align-items:center}
footer nav{margin-left:auto;display:flex;gap:18px}
.reveal{opacity:0;transform:translateY(14px);transition:opacity .6s ease,transform .6s ease}
.reveal.in{opacity:1;transform:none}
@media(prefers-reduced-motion:reduce){.reveal{opacity:1;transform:none;transition:none}html{scroll-behavior:auto}}
.crumbs{color:var(--muted);font-size:14px;margin-bottom:14px}
@media(max-width:640px){.nav{flex-wrap:wrap;padding:12px 0}.brand{font-size:15px}.mark{flex:none;width:36px;height:36px}.brand-photo{width:38px;height:38px}.nav nav{margin-left:0;gap:14px}.hero{padding:56px 0 48px}section{padding:52px 0}}
.result{border-left:3px solid var(--gold);padding:6px 0 6px 18px;font-size:18px}
.swatches{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:14px}
.swatch{border:1px solid var(--line);border-radius:14px;overflow:hidden;background:var(--card)}
.swatch i{display:block;height:64px}
.swatch div{padding:10px 12px;font-size:13.5px}
.swatch b{display:block;font-size:14px}
.swatch span{color:var(--muted);font-family:ui-monospace,monospace;font-size:12.5px}
.shots{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:26px}
.shotfig{margin:0}
.shotfig figcaption{color:var(--sub);font-size:14.5px;margin-top:10px}
.phone{max-width:300px;margin:0 auto}
.ba{display:grid;grid-template-columns:1fr 1fr;gap:22px}
@media(max-width:820px){.ba{grid-template-columns:1fr}}
.ba figure{margin:0}
.ba figcaption{color:var(--sub);font-size:14.5px;margin-top:10px}
.labelrow{display:grid;grid-template-columns:auto 1fr;gap:10px 20px;font-size:15.5px}
.labelrow dt{color:var(--gold2);font-weight:700}
.labelrow dd{color:var(--sub)}
.kitgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:26px}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
.chips a,.chips span{border:1px solid var(--line);border-radius:999px;padding:5px 13px;font-size:13px;color:var(--sub);background:var(--card)}
.chips a:hover{color:var(--gold2);border-color:var(--gold);text-decoration:none}
.builtwith{margin-top:30px;border:1px solid var(--line);border-radius:16px;padding:22px;background:var(--card)}
.builtwith h3{font-size:20px;margin-bottom:6px}
.builtwith p{color:var(--sub);font-size:14.5px}
.skillgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:26px}
.skillcard{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:26px}
.skillcard h3{font-size:24px;margin-bottom:4px}
.skillcard .cat-note{color:var(--muted);font-size:14px;margin-bottom:16px}
.skillrow{border-top:1px solid var(--line);padding:12px 0}
.skillrow:first-of-type{border-top:none}
.skillrow b{color:var(--text);font-size:16px;margin-right:2px}
.skillrow p{color:var(--sub);font-size:14.5px;margin-top:3px}
.depth{display:inline-block;white-space:nowrap;font-size:11px;letter-spacing:.12em;text-transform:uppercase;font-weight:700;border-radius:999px;padding:3px 10px;margin-left:10px;vertical-align:2px}
.depth.proven{background:var(--gold);color:#0C1420}
.depth.working{border:1px solid var(--gold);color:var(--gold2)}
.toolgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:18px}
.toolcard{border:1px solid var(--line);border-radius:14px;padding:18px;background:var(--card)}
.toolcard b{font-family:Fraunces,serif;font-size:19px;display:block}
.toolcard p{color:var(--sub);font-size:14.5px;margin-top:4px}
.toolcard .proof{margin-top:10px;font-size:13.5px;color:var(--muted)}
.toolcard .proof a{font-weight:600}
.legend{display:flex;gap:22px;flex-wrap:wrap;margin:18px 0 6px;color:var(--sub);font-size:14.5px}
.proof{margin-top:26px;border:1.5px solid var(--gold);border-radius:16px;padding:24px;background:var(--card)}
.proof h3{font-size:22px;margin-bottom:6px}
.proof .proof-sub{color:var(--sub);font-size:14.5px;margin-bottom:14px}
.proof dl{display:grid;grid-template-columns:auto 1fr;gap:9px 18px;font-size:15px}
.proof dt{color:var(--gold2);font-weight:700}
.proof dd{color:var(--sub)}
@media(max-width:640px){.proof dl{grid-template-columns:1fr}.proof dt{margin-top:6px}}
.verifytable{display:grid;gap:0;border:1px solid var(--line);border-radius:16px;overflow:hidden}
.verifyrow{display:grid;grid-template-columns:1.1fr 2fr auto;gap:18px;padding:18px 20px;background:var(--card);border-top:1px solid var(--line);align-items:start}
.verifyrow:first-child{border-top:none}
.verifyrow b{font-family:Fraunces,serif;font-size:18px}
.verifyrow p{color:var(--sub);font-size:14.5px}
@media(max-width:820px){.verifyrow{grid-template-columns:1fr}}
.strength{font-size:11px;letter-spacing:.12em;text-transform:uppercase;font-weight:700;border-radius:999px;padding:4px 11px;white-space:nowrap}
.strength.strong{background:var(--gold);color:#0C1420}
.strength.medium{border:1px solid var(--gold);color:var(--gold2)}
.strength.weak{border:1px solid var(--muted);color:var(--muted)}
.decisions{display:grid;gap:18px}
.decision{border-top:2px solid var(--gold);padding-top:14px}
.decision b{font-family:Fraunces,serif;font-size:20px;display:block;margin-bottom:6px}
.decision p{color:var(--sub);font-size:15.5px}
`;

const JS = `
(function(){var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t;
document.addEventListener('click',function(e){if(e.target.id==='themeToggle'){var d=document.documentElement;var n=d.dataset.theme==='light'?'dark':'light';d.dataset.theme=n;localStorage.setItem('theme',n);}});
var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});},{threshold:.12});
document.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});
var f=document.getElementById('contactForm');
if(f){f.addEventListener('submit',function(e){e.preventDefault();var b=f.querySelector('button');b.disabled=true;b.textContent='Sending…';
fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(f)))})
.then(function(r){return r.json();}).then(function(j){var m=document.getElementById('formMsg');if(j.ok){f.reset();m.textContent='Thank you — your message is on its way. I reply personally, usually within one business day.';}else{m.textContent=j.error||'Something went wrong. Please email christian@skillzversity.com instead.';}b.disabled=false;b.textContent='Send message';})
.catch(function(){document.getElementById('formMsg').textContent='Something went wrong. Please email christian@skillzversity.com instead.';b.disabled=false;b.textContent='Send message';});});}
})();
`;

function head(title, desc, url, img) {
  return `<!DOCTYPE html><html lang="en" data-theme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${desc}">
<link rel="canonical" href="${SITE}${url}">
<meta property="og:type" content="website"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${SITE}${url}"><meta property="og:image" content="${SITE}${img || '/img/og.png'}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,650;1,9..144,550&family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/styles.css?v=20261223e"></head><body>`;
}
const HEADER = `<header><div class="wrap nav"><a class="brand" href="/"><img class="brand-photo" src="/img/chris-header.jpg?v=20261223e" alt="Izuchukwu Christian Ogbuju" width="42" height="42"> Izuchukwu Christian Ogbuju</a>
<nav><a href="/#work">Work</a><a href="/design/">UI/UX Design</a><a href="/skills/">Skills &amp; Tools</a><a href="/verify/">Verify</a><a href="/#services">Services</a><a href="/#process">Process</a><a href="/#about">About</a><a href="/#contact">Contact</a><button class="toggle" id="themeToggle" aria-label="Toggle colour theme">Theme</button></nav></div></header>`;
const FOOTER = `<footer><div class="wrap"><span>© 2026 Izuchukwu Christian Ogbuju · Toronto, Canada · <a href="https://skillzversity.com" rel="noopener">Powered by Skillzversity</a></span>
<nav><a href="https://www.facebook.com/IzuchukwuChristianAhamefuna" rel="noopener">Facebook</a><a href="/verify/">How to verify this work</a><a href="https://skillzversity.com" rel="noopener">Skillzversity</a><a href="mailto:christian@skillzversity.com">Email</a></nav></div></footer>
<script src="/site.js?v=20261223e"></script></body></html>`;

const cases = [
 {
  slug:'watchmans-diary', tag:'Church platform · Web app + official website', title:"The Watchman's Diary — WCCRM Canada",
  short:'One standard church management application that is also the church\u2019s official website: newcomer registration, missionary follow-up, pastor oversight — privacy-first by design.',
  img:'/img/wccrm-1440.png', live:'https://wccrm.skillzversity.com', liveLabel:'Visit the live site',
  problem:'The Watchman Catholic Charismatic Renewal Movement (Canada) had an ageing website and no system for the work that matters most after a service: making sure every newcomer is followed up, by name, with a record the pastor can trust. Paper notes get lost; memory fails; people fall through.',
  built:['A single application with two doors: the public official website (visit planning, services, sermons, events, giving) and a private workers\u2019 workspace at /app.','Newcomer and outreach-contact registration with consent captured explicitly, duplicate warnings, and a safeguarding review path for minors.','Missionary worklists with follow-up attempts, outcomes, next steps and handovers — every action attributed and auditable.','Pastor oversight: assignment queues, per-worker breakdowns, and reports whose every number opens its exact list — denominators always shown.','Privacy by architecture: assembly-scoped access, restricted pastoral notes, and no real member data entered before the church approves each step.'],
  result:'Live at wccrm.skillzversity.com in the church\u2019s Evergreen Elevated design, with the official logo installed and a 4-minute training video for workers and pastors. Production starts clean — zero people records — ready for the pastor\u2019s first accounts.',
  facts:[['Client','Watchman Catholic Charismatic Renewal Movement, Canada'],['Role','Product design + full build'],['Stack','Node.js, SQLite, server-rendered UI, role-based access'],['Status','Live (interim domain; cwccrm.ca cutover pending church DNS access)']],
  stack:[['Node.js','node'],['SQLite','sqlite'],['Role-based access','access'],['Server email','email'],['Playwright verification','playwright'],['Explainer video','video']],
  video:true
 },
 {
  slug:'heroes-schools', tag:'Education platform · Website + portal', title:'Heroes Schools — school management app',
  short:'A fees-and-results-first school platform for Heroes Schools, Isolo, Lagos: the school\u2019s public website and its management portal in one system.',
  img:'/img/heroes-1440.png', live:'https://demo.skillzversity.com/app', liveLabel:'Open the live demo',
  problem:'Nigerian private schools run on paper registers, WhatsApp fee reminders and end-of-term chaos. Heroes Schools needed one system where parents see fees and results, teachers record attendance and scores, and the proprietor sees the whole school — without buying five disconnected tools.',
  built:['One application that is both the school\u2019s website and its portal — parents, students, teachers and admin each get a role-scoped view.','Fees-and-results first: the money and the report card lead, because that is what proprietors and parents actually check.','Role-by-role explainer videos so staff learn their own screens, not a manual.','Built pilot-first for one school, with acceptance tests on the money-and-reporting wedge before any scale talk.'],
  result:'Live as the school\u2019s website + portal demo, with role-based dashboards and training videos produced for students, parents and teachers. Real accounts, fees and registers go live on the proprietor\u2019s go-ahead.',
  facts:[['Client','Heroes Schools, Isolo, Lagos (pilot school)'],['Role','Product design + full build'],['Approach','One pilot first; fees-and-results wedge'],['Status','Live demo; pilot go-live in progress']],
  stack:[['Custom web app','node'],['6-role access control','access'],['Paystack-ready fees','paystack'],['Print receipts & report cards','access'],['Explainer videos','video']]
 },
 {
  slug:'skillzversity', tag:'EdTech · Custom LMS + AI career tools', title:'Skillzversity — custom learning platform',
  short:'A custom learning management system replacing paid course software, with honest analytics and a free AI Resume Builder — built to sell careers, not courses.',
  img:'/img/skillzversity-1440.png', live:'https://skillzversity.com', liveLabel:'Visit Skillzversity',
  problem:'Skillzversity — my own online learning business — was renting its classroom from a course platform: recurring fees, limited control, and analytics that flattered instead of informing. Students were pausing mid-course and nobody could see exactly where they dropped off.',
  built:['A custom LMS owned outright: courses, quizzes with completion integrity (no course completes without every lesson and quiz item done), certificates, and cohort access controls.','Analytics Pro: enrolment, completion and dormancy measured from real lesson records — 320 students enrolled at activation, with the biggest leak (students who never finish lesson one) made visible and actionable.','A free AI Resume Builder for students, with an honest ATS score panel — tested against real resumes, improved only where the evidence supports it.','Payments live in multiple currencies (Stripe + Paystack), server-owned email, and a community admin answering students on Telegram.'],
  result:'The platform runs Skillzversity\u2019s teaching today: 320 enrolled students at Analytics Pro activation, verified completers keeping certificates, and paid checkout proven end-to-end. Every number on the dashboard traces to a real record.',
  facts:[['Client','Skillzversity (my company — CEO/co-founder)'],['Role','Product, engineering, growth'],['Stack','WordPress + custom LMS, Stripe, Paystack, Brevo/server mail'],['Status','Live and teaching']],
  stack:[['WordPress custom LMS','wordpress'],['Stripe','stripe'],['Paystack','paystack'],['First-party analytics','analytics'],['Telegram bot (Atlas)','telegram'],['Server mail + Brevo','email'],['Google & Meta Ads','ads']]
 },
 {
  slug:'emn', tag:'Nonprofit website · Audit → rebuild', title:'Evangelism Mobilization Network — website rebuild',
  short:'A full audit, cleanup and from-scratch rebuild of a Canadian nonprofit\u2019s website — with an owner dashboard so the ministry can run it without a developer.',
  img:'/img/emn-1440.png', live:'https://evangelismmobilizationnetwork.org', liveLabel:'Visit the live site',
  problem:'EMN\u2019s site scored 3.3/10 on my audit: two half-finished websites stitched together, template filler with fake contact details, dead links, stale events — and no safe way to accept donations or update content.',
  built:['A scored audit first (design, content, trust, usability, SEO, donation readiness), then a cleanup with redirects so no old link dies.','A from-scratch rebuild: navy-and-gold design system, the founder\u2019s photo in the hero as requested, sermon and event libraries, and plain, honest charity-status wording.','An owner dashboard: drag-and-drop media uploads, video-by-link (YouTube/Vimeo), events, and a messages inbox — built for a non-technical owner.','Donation readiness done properly: a zero-fee route for Canadian nonprofits researched and staged, with tax-receipt wording kept honest until CRA status is confirmed.'],
  result:'Re-scored 6.7/10 after the rebuild, with zero remaining fixable front-end defects at final verification. The site is live; online giving switches on the moment EMN confirms its bank and charity details.',
  facts:[['Client','Evangelism Mobilization Network, North York, ON'],['Role','Audit, design, rebuild, dashboard'],['Result','3.3/10 → 6.7/10 (independent re-score)'],['Status','Live; donations staged']],
  stack:[['WordPress custom theme','wordpress'],['Owner dashboard plugin','access'],['Video-by-link (oEmbed)','wordpress'],['SEO rebuild','seo'],['Scored site audit','audits']]
 },
 {
  slug:'voter-assistant', tag:'Civic tech · Prototype', title:'Voter Assistant — election verification prototype',
  short:'A privacy-first prototype helping Nigerian voters verify claims and result sheets themselves. Only INEC declares results — this tool helps citizens check, not guess.',
  img:'/img/voter-1440.png', live:'/work/voter-assistant/demo/', liveLabel:'Try the prototype',
  problem:'During Nigerian elections, cropped result screenshots and fake claims spread faster than corrections. Voters need a calm way to check a claim or a result sheet (EC8A) against arithmetic and official sources — without handing their personal data to anyone.',
  built:['A guided assistant (English/Pidgin toggle, large-text option) that walks a voter through checking a claim step by step.','An EC8A result-sheet checker: five arithmetic checks, including figures-versus-words, with a copyable summary.','A claim checker with known misinformation patterns and a four-step verification guide.','A polling-unit finder across 36 states + FCT with INEC links — sample data clearly labelled.','Privacy by design: the prototype collects nothing; photos stay in the browser. A zero-cost Messenger + AI photo-reading phase is built and tested behind it.'],
  result:'A working, testable prototype built at zero running cost — part of my mission to deploy AI expertise for a free and fair election, complementing forensic auditors by empowering voters in real time.',
  facts:[['Context','Personal civic-tech mission'],['Role','Concept, design, build'],['Principles','No voter database · source-linked · only INEC declares'],['Status','Prototype live for testing']],
  stack:[['Zero-cost static web app','node'],['EC8A checker logic','analytics'],['Gemini vision — phase 2, tested','gemini'],['Messenger adapter — tested','telegram']]
 },
 {
  slug:'elajuase', tag:'Art gallery · Recovery + rebuild', title:'Elajuase — studio art gallery',
  short:'A lost gallery, recovered and rebuilt to gallery standard: 16 originals with museum wall labels, signature-level lightbox views, and a Noir viewing room.',
  img:'/img/elajuase-1440.jpg', live:'https://elajuase.com', liveLabel:'Visit the gallery',
  problem:'Elajuase\u2019s original domain expired in May 2026; hosting was cancelled and the name was re-registered by a privacy-protected holder — the gallery\u2019s online home was gone. A working copy survived on my server, but it was quietly broken: dead shop and forms, template residue, no prices, no inquiry path.',
  built:['Recovery first: verified backups with SHA-256 hashes, then relaunch on elajuase.com with SSL, restored mailboxes (SPF/DKIM/DMARC) and repaired forms — test-delivered to the gallery inbox before launch.','A from-scratch visual rebuild in a custom theme: Atelier Light — warm bone walls, museum matting, Fraunces + Archivo — with a Gallery Noir viewing room and a lights-down focus mode.','The full catalogue structured: museum wall labels (artist, italic title, year, medium, dimensions in cm and inches, story), a magnification lightbox with Full / Detail / Lower-edge / signature-area views, artist filters, and per-artwork inquiry forms.','Honest catalogue repair: filename-recovered titles marked for confirmation, 6 low-resolution listings enhanced non-generatively (paintings unaltered) and flagged, missing fields shown as absence — never invented.'],
  result:'Live at elajuase.com: 16 works by 3 artists, home page loading in about 0.6s warm at go-live, 8 bloat plugins and the template theme removed (6 active plugins remain). Handover materials are prepared for the owner; pricing and season dates await her decisions.',
  facts:[['Client','Elajuase (Chigaza Hanum\u2019s studio gallery)'],['Role','Recovery, design, rebuild'],['Result','16 works live · 620ms warm home LCP · inquiries proven'],['Status','Live; owner handover pending']],
  stack:[['WordPress custom theme','wordpress'],['Lightbox magnification','design-systems'],['Non-generative image enhancement','video'],['Mail auth (SPF/DKIM/DMARC)','email'],['Inquiry forms','access']]
 },
 {
  slug:'strip-of-gaza', tag:'Art gallery · Recovery + rebuild', title:'Strip of Gaza — collection room',
  short:'37 works by seven painters, recovered from a cancelled hosting account and rebuilt as a calm collection room — with recovered titles, verified filters, and a quarantined backdoor.',
  img:'/img/stripofgaza-1440.jpg', live:'https://stripofgaza.com', liveLabel:'Visit the gallery',
  problem:'Strip of Gaza lost its domain and hosting the same way — and the surviving copy was worse: the site title was literally “Art Business – Art Business”, five paintings shared one placeholder title, all site mail was silently failing, and a June 2026 malware backdoor sat in the install.',
  built:['Recovery with safety first: the backdoor was quarantined during the audit, backups hash-verified, then relaunch on stripofgaza.com with SSL, restored mail and 301 redirects for every renamed legacy URL.','The same Atelier system as its sister gallery, tuned as a collection room: 37 works with recovered titles (Dialogue, Melody, Thinker, What Colour Is Love, Rat Race), artist/availability filters, a paginated hang, and the Noir viewing room.','Magnification lightbox with Full / Detail / Lower-edge views, museum wall labels in cm and inches, and per-artwork inquiry forms proven end-to-end.','Catalogue honesty: 8 low-resolution listings enhanced non-generatively and flagged, works appearing at both galleries flagged for an ownership decision, nothing invented to fill gaps.'],
  result:'Live at stripofgaza.com: 37 works by 7 artists, home LCP 540ms warm at go-live, 6 active plugins after removing 8 bloat plugins and the template theme. Owner handover is prepared; no sales or endorsement are claimed.',
  facts:[['Client','Strip of Gaza (Chigaza Hanum\u2019s collection)'],['Role','Recovery, design, rebuild'],['Result','37 works live · 540ms warm home LCP · filters verified'],['Status','Live; owner handover pending']],
  stack:[['WordPress custom theme','wordpress'],['Filters & pagination','access'],['Legacy 301 redirects','seo'],['Malware quarantine','audits'],['Inquiry forms','access']]
 }
];

function kitFor(c){ return kits.find(k=>k.caseSlug===c.slug); }
function chips(c){
 if(!c || !c.stack) return '';
 const toolAnchors = {playwright:'tool-playwright', paystack:'tool-paystack'};
 return `<div class="builtwith"><h3>Built with</h3><p>The skills and tools behind this product — each one links to the evidence on the <a href="/skills/">Skills &amp; Tools</a><a href="/verify/">Verify</a> page.</p><div class="chips">${c.stack.map(s=>`<a href="/skills/#${toolAnchors[s[1]] || s[1]}">${s[0]}</a>`).join('')}</div></div>`;
}

// Skills & Tools — evidence-based only. depth: 'proven' = running in a live product on this site; 'working' = built and tested, not yet live in production.
const skillCats = [
 { id:'marketing', name:'AI Digital Marketing', note:'Growth systems measured honestly, in USD, for a global audience.',
   skills:[
    ['Google Ads','ads','proven','4+ years running paid search for Skillzversity\u2019s courses and career tools — structured around cost-per-enrolment, not clicks.'],
    ['Meta Ads','ads','proven','4+ years across Facebook and Instagram, including the lead-generation system behind my 222,000-follower Page.'],
    ['Google Analytics','analytics','proven','Measurement setup and reading across Skillzversity and client sites — always reconciled against first-party records before any claim is made.'],
    ['Lead-generation systems','ads','proven','Twice-daily platform-native content, a /links hub, and keyword opt-ins (SKILL, ASK) feeding real funnels — built and running since December 2026.'],
    ['Email marketing & deliverability','email','proven','Own server mail with Brevo fallback: SPF/DKIM/DMARC, inbox-placement monitoring, and an installable webmail PWA I built for my own business.'],
    ['Social content systems','ads','proven','Repeatable content pipelines for Facebook, LinkedIn, Instagram, TikTok, X and YouTube — written natively per platform, scheduled, and measured.']
   ]},
 { id:'development', name:'App & Web Development', note:'Complete products — front end, back end, payments, email — owned end-to-end.',
   skills:[
    ['Node.js','node','proven','The Watchman\u2019s Diary, this portfolio, and the Voter Assistant phase-two service all run on Node — zero-dependency where it counts.'],
    ['WordPress — custom themes & plugins','wordpress','proven','Skillzversity\u2019s custom LMS, EMN\u2019s owner dashboard plugin, and both gallery themes are hand-built, not page-builder assemblies.'],
    ['Custom LMS builds','wordpress','proven','Courses, quizzes with completion integrity, certificates and cohort access — replacing rented course software outright.'],
    ['Role-based access & dashboards','access','proven','Six-role school portal, pastor oversight queues, owner dashboards a non-technical client can run — permissions enforced server-side.'],
    ['Payments — Stripe & Paystack','stripe','proven','Live multi-currency checkout proven end-to-end (charge → webhook → order → refund) on Skillzversity.'],
    ['Progressive Web Apps','pwa','proven','Skillzversity Mail: an installable webmail PWA with recovered sent history and phone-first design.'],
    ['Telegram bots','telegram','proven','Atlas, the course-grounded community admin answering students in Skillzversity\u2019s Training Hub — real jobs only, marketing approval-first.'],
    ['SQLite & data modelling','sqlite','proven','Watchman records, follow-up histories and reports whose every number opens its exact list — denominators always shown.'],
    ['Automation & scheduled systems','node','proven','Nightly backups, inbox-placement monitors, signal watchers and report pipelines running unattended on my own server.']
   ]},
 { id:'design', name:'Design (UI/UX)', note:'Design my clients judge on real screens before anything is built — see the kits.',
   skills:[
    ['Design systems','design-systems','proven','Seven shipped systems with exact tokens — palette, typography, components — each documented in a downloadable kit on this site.'],
    ['Design briefs & mockups for verdict','design-systems','proven','EMN\u2019s rebuild and the Watchman\u2019s three directions were rendered as real screens and approved before a line of production code.'],
    ['Responsive, phone-first interfaces','design-systems','proven','Every product verified at 360–1440px in both themes, on the exact screens the user will hold.'],
    ['Accessibility','design-systems','proven','WCAG AA contrast asserted in tests, large-text modes, 44px+ touch targets, captions on every video.']
   ]},
 { id:'data', name:'Data & Analytics', note:'Numbers that trace to real records — or they don\u2019t get published.',
   skills:[
    ['First-party analytics','analytics','proven','Analytics Pro measures enrolment, completion and dormancy from real lesson records — demographics never inferred.'],
    ['Honest reporting','analytics','proven','Denominators shown, flags reported separately from facts, universal claims checked record by record.'],
    ['Scored site audits','audits','proven','A six-axis audit method (design, content, trust, usability, SEO, donation readiness) — EMN went 3.3 → 6.7 under it.'],
    ['SEO','seo','proven','Rebuilds that keep every old link alive: redirect maps, sitemaps, structured data, and clean canonicals.']
   ]},
 { id:'ai', name:'AI Tools & Workflows', note:'AI described by what shipped — not by what was demoed.',
   skills:[
    ['AI assistants in production','telegram','proven','Atlas answers students from real course material on Telegram; AI career tools serve Skillzversity students daily.'],
    ['AI career tools','analytics','proven','A free Resume Builder with an honest ATS score panel — tested against real resumes, improved only where evidence supports it.'],
    ['AI vision for documents','gemini','working','EC8A result-sheet photo-reading with dual-read reconciliation — built and test-verified (44/44), awaiting go-live setup.'],
    ['AI video & voice production','video','proven','Screen-recorded explainer videos with cursor-synced narration, plus the Spot Am short-film series — captions and intelligibility verified.'],
    ['Agent-orchestrated builds','node','proven','Multi-agent build/verify pipelines: design, build, test and deploy coordinated with acceptance gates at every step.']
   ]}
];
const tools = [
 ['Google Ads','ads','Paid search for courses and career tools.','Skillzversity','/work/skillzversity/'],
 ['Meta Ads','ads','Facebook & Instagram campaigns and lead generation.','Skillzversity','/work/skillzversity/'],
 ['Google Analytics','analytics','Traffic and conversion measurement, reconciled with first-party data.','Skillzversity','/work/skillzversity/'],
 ['Node.js','node','Web applications and services — the Diary, this site, Voter phase two.',"The Watchman's Diary",'/work/watchmans-diary/'],
 ['WordPress','wordpress','Custom themes and plugins — LMS, dashboards, galleries.','EMN rebuild','/work/emn/'],
 ['Stripe','stripe','Live card checkout in CAD/EUR/GBP/USD.','Skillzversity','/work/skillzversity/'],
 ['Paystack','paystack','Naira checkout and school-fee collection readiness.','Skillzversity','/work/skillzversity/'],
 ['SQLite','sqlite','Records, follow-up histories and auditable reports.',"The Watchman's Diary",'/work/watchmans-diary/'],
 ['Telegram Bot API','telegram','Atlas, the community admin in the Training Hub.','Skillzversity','/work/skillzversity/'],
 ['Brevo + server mail','email','Transactional email with SPF/DKIM/DMARC and placement monitoring.','Skillzversity','/work/skillzversity/'],
 ['Gemini API','gemini','Vision reading of EC8A result sheets (phase two, test-verified).','Voter Assistant','/work/voter-assistant/'],
 ['Playwright','playwright','Browser verification: both themes, four widths, zero console errors.',"The Watchman's Diary",'/work/watchmans-diary/'],
 ['FFmpeg & video pipeline','video','Explainer videos and short films with burned-in captions.',"The Watchman's Diary",'/work/watchmans-diary/'],
 ['Linux VPS · WHM/cPanel','node','Hosting, backups, SSL and deployments for every product here.','All seven products','/'],
 ['Git & GitHub','node','Private mirrors and nightly syncs of production code.','Skillzversity','/work/skillzversity/'],
 ['Cloudflare','seo','DNS, TLS and caching in front of the server.','Skillzversity','/work/skillzversity/']
];
function depthBadge(d){ return d==='proven' ? '<span class="depth proven">Production-proven</span>' : '<span class="depth working">Working knowledge</span>'; }

// Proof of authorship — honest per-project verification. strength = public proof today.
const proofs = {
 'watchmans-diary': { strength:'medium', strengthLabel:'Medium public · strong in interview',
  check:'The live address itself: <b>wccrm.skillzversity.com</b> is a subdomain of my company domain, skillzversity.com. Only whoever controls that domain can put a site there. The church\u2019s own domain, cwccrm.ca, is theirs \u2014 cutover to it is pending their DNS access, and I claim no ownership of it.',
  milestones:'19 Dec 2026 \u2014 three design directions presented, Evergreen Elevated chosen and shipped live with the official logo; 20 Dec 2026 \u2014 worker/pastor training video (4:09, above) recorded on the real app; pre-service verification check passed.',
  interview:'A live admin walkthrough on fictional demo people, the dated test reports behind the build, and the deployment record.',
  status:'Live and clean (zero real member records) on the interim subdomain; cwccrm.ca still shows the church\u2019s older site until cutover, so check the address above, not the old domain. Pastor walkthrough, first pastor account and safeguarding-owner confirmation are still pending \u2014 I do not claim church adoption yet.' },
 'heroes-schools': { strength:'medium', strengthLabel:'Medium public · strong in interview',
  check:'The demo runs at <b>demo.skillzversity.com</b> \u2014 again, my company\u2019s domain, under my control; the root page there presents it as the \u201cHeroes Schools \u2014 Website + Parent Portal Demo, prepared for Heroes Schools\u201d. Open the app and use the role pages: website and portal in one system, as described.',
  milestones:'18 Dec 2026 \u2014 production app shipped live (six roles, fees-and-results wedge), internal QA scored 89/100; completion package sent to the proprietor the same day; role explainer videos produced 19\u201320 Dec 2026.',
  interview:'A role-by-role walkthrough (proprietor, teacher, parent, student) on sample data, the dated QA report, and the 46-screen UI/UX set in the kit.',
  status:'Pilot go-live in progress: real student lists, fees and accounts load on the proprietor\u2019s go-ahead for the January 2027 resumption. His reply is awaited \u2014 no school endorsement is claimed.' },
 'skillzversity': { strength:'strong', strengthLabel:'Strong',
  check:'This is my own company \u2014 and the domain says so itself: skillzversity.com/instructors names \u201cIzuchukwu Christian \u2014 Co-Founder, CEO & CTO\u201d, with a \u201cMeet the CEO and Co-Founder\u201d page beside it. The portfolio contact email (christian@skillzversity.com) is on the same domain. Try the free AI Resume Builder as a guest; no account needed to see the full outcome.',
  milestones:'15 Dec 2026 \u2014 custom LMS live, replacing rented course software; 17 Dec 2026 \u2014 Stripe Canada checkout connected and proven with a test purchase; 20 Dec 2026 \u2014 Analytics Pro and the free Resume Builder live.',
  interview:'Search Console ownership, Stripe and Paystack dashboards in the company\u2019s name, Analytics Pro on real (anonymised) records, and the private GitHub mirror\u2019s commit history.',
  status:'Live and teaching. Honestly: the first real Stripe sale is still ahead, so I claim systems built and running \u2014 not revenue traction.' },
 'emn': { strength:'weak', strengthLabel:'Weak public · medium in interview',
  check:'The rebuilt site is live on the ministry\u2019s own domain, evangelismmobilizationnetwork.org \u2014 and, plainly, it carries no builder credit line today. That is exactly the gap this page exists to close; a credit line needs the client\u2019s permission first.',
  milestones:'15 Dec 2026 \u2014 scored audit delivered (3.3/10); 16 Dec 2026 \u2014 from-scratch rebuild verified at 6.7/10 on my internal re-score; 20 Dec 2026 \u2014 migrated onto my server with SSL and mail authentication passing.',
  interview:'The dated audit and final client report (before/after findings, score journey), the owner-dashboard walkthrough, and the migration record.',
  status:'Live; client handover in progress and online giving staged until EMN confirms bank and charity details. No testimonial is claimed.' },
 'voter-assistant': { strength:'strong', strengthLabel:'Strong \u2014 credited in the product',
  check:'The prototype is hosted on this very domain and its footer carries the credit in the product itself: \u201cBuilt by Chris / Skillzversity as a public service.\u201d Open it and run the EC8A checker and claim checker yourself. Sample data is labelled in the interface; nothing you type is collected.',
  milestones:'15 Dec 2026 \u2014 prototype built, tested and delivered; the phase-two Messenger + AI photo-reading service behind it is built and test-verified (69/69 checks) at zero running cost.',
  interview:'The phase-two test run, the zero-cost deployment plan, and the Spot Am voter-education film (unpublished, awaiting my own release decision).',
  status:'A personal civic-tech mission, not a client commission. No INEC affiliation or endorsement is claimed \u2014 only INEC declares results. Phase two is built and tested, not live.' },
 'elajuase': { strength:'weak', strengthLabel:'Weak public · medium in interview',
  check:'Live at elajuase.com \u2014 a domain I bought on 20 Dec 2026 after the gallery\u2019s original .ca domain expired and passed to a privacy holder. The site carries no builder credit today; that needs the owner\u2019s agreement.',
  milestones:'14 Dec 2026 \u2014 surviving copy recovered from my server and audited; 20 Dec 2026 \u2014 relaunched on elajuase.com and rebuilt to the Atelier Light / Gallery Noir system (16 works, inquiry forms proven to the gallery inbox).',
  interview:'Recovered-vs-rebuilt screens in the UI/UX kit, the domain purchase record, and the deployment/rollback records.',
  status:'Live; owner handover in progress, prices on request. No owner endorsement or sales are claimed.' },
 'strip-of-gaza': { strength:'weak', strengthLabel:'Weak public · medium in interview',
  check:'Live at stripofgaza.com \u2014 likewise bought by me on 20 Dec 2026 after the original .ca domain was lost. No builder credit line on the site today, pending the owner\u2019s agreement.',
  milestones:'14 Dec 2026 \u2014 recovery audit (including quarantining a malware backdoor in the surviving copy); 20 Dec 2026 \u2014 relaunched and rebuilt: 37 works by 7 artists, recovered titles, filters and inquiry forms verified.',
  interview:'Before/after screens in the kit, the recovery report, domain purchase and deployment records.',
  status:'Live; owner handover in progress. No endorsement or sales claimed.' }
};
function proofBlock(c){
 const p = proofs[c.slug]; if(!p) return '';
 return `<div class="proof" id="proof"><h3>Proof \u2014 how you know I built this</h3>
 <p class="proof-sub">Public proof today: <span class="strength ${p.strength}">${p.strengthLabel}</span> &nbsp;Full method: <a href="/verify/">How to verify this work</a>.</p>
 <dl>
 <dt>Check it yourself</dt><dd>${p.check}</dd>
 <dt>Dated milestones</dt><dd>${p.milestones}</dd>
 <dt>In an interview I can show</dt><dd>${p.interview}</dd>
 <dt>Honest status</dt><dd>${p.status}</dd>
 </dl></div>`;
}
function verifyPage(){
 const rows = cases.map(c=>{ const p=proofs[c.slug]; return `<div class="verifyrow"><div><b><a href="/work/${c.slug}/#proof" style="color:var(--text)">${c.title.split('\u2014')[0].trim()}</a></b><p><a href="${c.live}" ${c.live.startsWith('http')?'rel="noopener" target="_blank"':''}>${c.live.replace('https://','')}</a></p></div><p>${p.check}</p><span class="strength ${p.strength}">${p.strengthLabel}</span></div>`; }).join('\n');
 return head('How to verify this work \u2014 Izuchukwu Christian Ogbuju',
 'Anyone can screenshot a website and claim it. Here is how an employer can verify that Izuchukwu Christian Ogbuju built the seven live products on this portfolio \u2014 public checks, interview proof, and honest gaps.',
 '/verify/', '/img/og.png') + HEADER + `
<main><section style="padding-top:56px"><div class="wrap">
<p class="crumbs"><a href="/">Home</a> \u00b7 Verify</p>
<p class="eyebrow">Proof before promises</p>
<h1 style="font-size:clamp(32px,5vw,52px);margin:14px 0 16px;max-width:22ch">How to verify I built this work</h1>
<p class="lede">A fair challenge was put to me: <i>anybody can copy a website, create the UI/UX screens, and claim the project \u2014 how would an employer know it was you?</i> This page is the answer, project by project, including the gaps. Screenshots prove nothing. Control, dates and records do.</p>

<h2 class="serif" style="font-size:clamp(26px,3.6vw,36px);margin:52px 0 14px">Four checks anyone can run in five minutes</h2>
<div class="process">
<div class="step reveal"><b>1 \u00b7 Click the live product</b><p>Every case study links to the running product, not a mockup. Use it: try the Resume Builder as a guest, run the Voter Assistant checkers, open the school portal pages.</p></div>
<div class="step reveal"><b>2 \u00b7 Read the address bar</b><p>Two products run on subdomains of my company domain (wccrm.skillzversity.com, demo.skillzversity.com) and one on this domain. Only whoever controls a domain can publish under it \u2014 a copier cannot fake that.</p></div>
<div class="step reveal"><b>3 \u00b7 Cross-check the trail</b><p>Each product has a UI/UX kit with the design system, rejected directions, before/afters and dated decisions \u2014 the working trail a screenshot claim does not have. Kits download as PDFs.</p></div>
<div class="step reveal"><b>4 \u00b7 Email me on the product domain</b><p>christian@skillzversity.com is on the same domain as Skillzversity, the Watchman app and the Heroes demo. A reply from that address is itself a control proof.</p></div>
</div>

<h2 class="serif" style="font-size:clamp(26px,3.6vw,36px);margin:52px 0 8px">Project by project \u2014 public proof today</h2>
<p class="lede" style="margin-bottom:24px">Rated honestly. <b style="color:var(--text)">Strong</b> = verifiable from public signals alone. <b style="color:var(--text)">Medium</b> = domain control or a try-it-yourself demo. <b style="color:var(--text)">Weak public</b> = a client site with no builder credit yet \u2014 verification rests on dated records and references, below. Each row opens that project\u2019s full Proof block.</p>
<div class="verifytable">${rows}</div>

<div class="cols" style="margin-top:52px">
<div><h3 class="serif" style="font-size:26px;margin-bottom:12px">What I can show in an interview</h3>
<ul class="tick">
<li>Admin dashboards on fictional or QA data \u2014 the Diary workspace, school role views, EMN owner dashboard. Never real member, student or customer data.</li>
<li>Ownership consoles: Google Search Console for skillzversity.com, Stripe and Paystack dashboards in the company\u2019s name.</li>
<li>The private GitHub mirror\u2019s commit history and dated deployment, QA and audit records for every build.</li>
<li>Domain purchase and server deployment records for the recovered galleries and this portfolio.</li>
</ul></div>
<div><h3 class="serif" style="font-size:26px;margin-bottom:12px">References \u2014 honestly</h3>
<p style="color:var(--sub)">Client handovers for EMN, Heroes Schools and the two galleries are in progress, and I will not put words in a client\u2019s mouth before they have approved the work. Ask me in an interview and I will connect you where the client has agreed; until then, treat those three as <b style="color:var(--text)">records-verified, reference pending</b> \u2014 which is why they are rated as they are above.</p>
<h3 class="serif" style="font-size:26px;margin:28px 0 12px">What I do not claim</h3>
<ul class="tick">
<li>No testimonials that have not been given; no client adoption still awaiting a reply.</li>
<li>No ownership of cwccrm.ca (the church\u2019s) or the galleries\u2019 lost .ca domains.</li>
<li>No revenue traction where the first real sale is still ahead; audit and QA scores are my internal scores, labelled as such.</li>
</ul></div>
</div>

<div class="hero-cta" style="margin-top:44px"><a class="btn" href="/#work">See the work</a><a class="btn ghost" href="/#contact">Ask me to prove one live</a></div>
</div></section></main>` + FOOTER;
}

function skillsSection(){
 const seen = new Set();
 return `<div class="skillgrid">${skillCats.map(cat=>`<article class="skillcard reveal" id="cat-${cat.id}"><h3>${cat.name}</h3><p class="cat-note">${cat.note}</p>${cat.skills.map(s=>{ const idAttr = seen.has(s[1]) ? '' : ` id="${s[1]}"`; seen.add(s[1]); return `<div class="skillrow"${idAttr}><b>${s[0]}</b>${depthBadge(s[2])}<p>${s[3]}</p></div>`; }).join('')}</article>`).join('\n')}</div>`;
}
function toolsGrid(){
 return `<div class="toolgrid">${tools.map(t=>`<div class="toolcard reveal" id="tool-${t[1]}"><b>${t[0]}</b><p>${t[2]}</p><p class="proof">Proven on: <a href="${t[4]}">${t[3]}</a></p></div>`).join('\n')}</div>`;
}
function skillsPage(){
 return head('Skills & Tools — Izuchukwu Christian Ogbuju',
 'Evidence-based skills and tools: AI digital marketing, app development, UI/UX design, analytics and AI workflows — each labelled production-proven or working knowledge, each tied to a live product.',
 '/skills/', '/img/og.png') + HEADER + `
<main><section style="padding-top:56px"><div class="wrap">
<p class="crumbs"><a href="/">Home</a> · Skills &amp; Tools</p>
<p class="eyebrow">No buzzwords — evidence</p>
<h1 style="font-size:clamp(32px,5vw,52px);margin:14px 0 16px;max-width:22ch">Skills &amp; tools, proven on live products</h1>
<p class="lede">Every skill below is labelled by the evidence behind it. <b style="color:var(--text)">Production-proven</b> means it is running in a live product on this site right now. <b style="color:var(--text)">Working knowledge</b> means built and test-verified, not yet live in production. Nothing here is claimed without a product behind it — click through and check.</p>
<div class="legend"><span><span class="depth proven">Production-proven</span> running live</span><span><span class="depth working">Working knowledge</span> built &amp; tested</span></div>
<div style="margin-top:34px">${skillsSection()}</div>
<h2 class="serif" style="font-size:clamp(26px,3.6vw,36px);margin:56px 0 8px">The toolbox</h2>
<p class="lede" style="margin-bottom:26px">Each tool, what I use it for, and the product that proves it.</p>
${toolsGrid()}
<p class="note" style="margin-top:30px">Design tooling, honestly: my mockups and design systems are built as interactive HTML/CSS artifacts my clients open and judge — the same medium the products ship in. The <a href="/design/">UI/UX kits</a> show the artifacts themselves.</p>
<div class="hero-cta" style="margin-top:36px"><a class="btn" href="/#contact">Start a project</a><a class="btn ghost" href="/#work">See the products</a></div>
</div></section></main>` + FOOTER;
}
function card(c){
 const k = kitFor(c);
 return `<article class="card reveal"><a class="shot" href="/work/${c.slug}/"><img src="${c.img}" alt="${c.title} — live screenshot" loading="lazy"></a>
 <div class="body"><span class="tag">${c.tag}</span><h3><a href="/work/${c.slug}/" style="color:var(--text)">${c.title}</a></h3><p>${c.short}</p>
 <div class="links"><a href="/work/${c.slug}/">Read the case study →</a>${k?`<a href="/design/${k.slug}/">UI/UX kit</a>`:''}<a href="${c.live}" ${c.live.startsWith('http')?'rel="noopener" target="_blank"':''}>${c.liveLabel}</a></div></div></article>`;
}
function kitCard(k){
 const c = cases.find(x=>x.slug===k.caseSlug);
 return `<article class="card reveal"><a class="shot" href="/design/${k.slug}/"><img src="/img/design/${k.slug}/${k.screens[0][0]}" alt="${k.screens[0][2]}" loading="lazy"></a>
 <div class="body"><span class="tag">${k.system}</span><h3><a href="/design/${k.slug}/" style="color:var(--text)">${k.name} — UI/UX kit</a></h3><p>${k.intro.split('.')[0]}.</p>
 <div class="links"><a href="/design/${k.slug}/">Open the kit →</a><a href="${k.pdf}" download>Download PDF</a>${c?`<a href="/work/${c.slug}/">Case study</a>`:''}</div></div></article>`;
}

const home = head('Izuchukwu Christian Ogbuju — AI products & growth systems that ship',
 'Portfolio of Izuchukwu Christian Ogbuju (Chris): AI digital marketing and app builder in Toronto. Live case studies — church platform, school app, custom LMS, nonprofit rebuild, civic tech.',
 '/', '/img/og.png') + HEADER + `
<main>
<section class="hero"><div class="wrap">
<p class="eyebrow">Toronto, Canada · AI marketing &amp; app builder</p>
<h1>I build AI-powered products and growth systems that <em>ship.</em></h1>
<p class="lede">I\u2019m Izuchukwu Christian Ogbuju — Chris. I lead Skillzversity and build complete products for churches, schools, nonprofits and my own company: the strategy, the design, the build, and the verification. Everything below is live. Click it. Try it. That\u2019s the portfolio.</p>
<div class="hero-cta"><a class="btn" href="#work">See the work</a><a class="btn ghost" href="/verify/">How to verify I built it</a><a class="btn ghost" href="#contact">Start a project</a></div>
<div class="stats">
<div class="stat"><b>7</b><span>live products below</span></div>
<div class="stat"><b>320</b><span>students on my LMS at activation</span></div>
<div class="stat"><b>3.3 → 6.7</b><span>EMN site audit score, before → after</span></div>
<div class="stat"><b>4+ yrs</b><span>Google &amp; Meta Ads</span></div>
</div></div></section>

<section id="work"><div class="wrap">
<div class="sec-head"><span class="no">01</span><h2>Selected work — live, not mockups</h2></div>
<p class="lede" style="margin-bottom:28px">Fair question: anyone can screenshot a website and claim it. So every case study below carries a <b style="color:var(--text)">Proof block</b> — what you can check yourself in five minutes, what I can show you in an interview, and what I honestly cannot claim yet. Start with <a href="/verify/">How to verify this work</a>.</p>
<div class="grid">${cases.map(card).join('\n')}</div>
</div></section>

<section id="design" style="border-top:1px solid var(--line)"><div class="wrap">
<div class="sec-head"><span class="no">02</span><h2>UI/UX design — the kits behind the products</h2></div>
<p class="lede" style="margin-bottom:30px">Every product above began as design work my clients judged before a line was built: systems, screens, before/afters and decisions in plain words. Each kit below opens the full design story — and downloads as a PDF.</p>
<div class="kitgrid">${kits.map(kitCard).join('\n')}</div>
</div></section>

<section id="services" style="border-top:1px solid var(--line)"><div class="wrap">
<div class="sec-head"><span class="no">03</span><h2>What I can build for you</h2></div>
<div class="svc">
<article class="card reveal"><div class="body"><span class="tag">Growth</span><h3>AI marketing systems</h3><p>Paid ads (Google &amp; Meta), analytics you can trust, and lead-generation systems that turn attention into booked calls and sales — measured honestly, in USD, for a global audience.</p></div></article>
<article class="card reveal"><div class="body"><span class="tag">Product</span><h3>Web applications &amp; automation</h3><p>Complete web apps with roles, dashboards, payments and reporting — church platforms, school portals, learning systems — plus the automations that remove weekly busywork.</p></div></article>
<article class="card reveal"><div class="body"><span class="tag">Websites</span><h3>Rebuilds with owner dashboards</h3><p>An audit with a score, a redesign with a point of view, and a dashboard your team can actually run — uploads, events, messages, donations — no developer on retainer for every change.</p></div></article>
</div></div></section>

<section id="process" style="border-top:1px solid var(--line)"><div class="wrap">
<div class="sec-head"><span class="no">04</span><h2>How I work</h2></div>
<div class="process">
<div class="step reveal"><b>Study</b><p>I study the real problem first — your users, your numbers, your current site scored honestly — before proposing anything.</p></div>
<div class="step reveal"><b>Design</b><p>You see the design before I build it. Real screens, real content, your verdict gates the build.</p></div>
<div class="step reveal"><b>Build</b><p>One complete product, built end-to-end — front end, back end, payments, email — not a pile of disconnected tools.</p></div>
<div class="step reveal"><b>Verify</b><p>I test what you will actually experience: phone in hand, both themes, real flows. Nothing is \u201cdone\u201d until it\u2019s proven.</p></div>
</div>
</div></section>

<section id="skills" style="border-top:1px solid var(--line)"><div class="wrap">
<div class="sec-head"><span class="no">05</span><h2>Skills &amp; tools — proven, not listed</h2></div>
<p class="lede" style="margin-bottom:10px">Every skill below is labelled by its evidence: <b style="color:var(--text)">production-proven</b> means it runs in a live product on this page; <b style="color:var(--text)">working knowledge</b> means built and test-verified. The full toolbox — each tool tied to the product that proves it — is on the <a href="/skills/">Skills &amp; Tools page</a>.</p>
<div class="legend"><span><span class="depth proven">Production-proven</span> running live</span><span><span class="depth working">Working knowledge</span> built &amp; tested</span></div>
<div style="margin-top:26px">${skillsSection()}</div>
<div class="hero-cta"><a class="btn" href="/skills/">Open the full toolbox</a></div>
</div></section>

<section id="about" style="border-top:1px solid var(--line)"><div class="wrap">
<div class="sec-head"><span class="no">06</span><h2>About Chris</h2></div>
<div class="about">
<img src="/img/chris.jpg?v=20261223e" alt="Izuchukwu Christian Ogbuju">
<div>
<p style="color:var(--sub);max-width:64ch">I\u2019m a computer scientist (BSc, National Open University of Nigeria) and AI digital marketer based in Toronto. I moved from Nigeria to Canada in 2023 and built Skillzversity — an online learning company that sells careers, not courses — while shipping products for churches, schools and nonprofits. My rule is simple: proof before promises. Every project on this page can be opened, clicked and tested right now.</p>
<dl class="kv" style="margin-top:22px">
<dt>Based in</dt><dd>Toronto, Ontario, Canada</dd>
<dt>Leads</dt><dd>Skillzversity — CEO / co-founder</dd>
<dt>Education</dt><dd>BSc Computer Science, NOUN</dd>
<dt>Focus</dt><dd>AI products, growth systems, honest analytics</dd>
</dl></div></div></div></section>

<section id="contact" style="border-top:1px solid var(--line)"><div class="wrap">
<div class="sec-head"><span class="no">07</span><h2>Start a project</h2></div>
<p class="lede" style="margin-bottom:26px">Tell me what you\u2019re building. I reply personally, usually within one business day — with honest odds and a clear next step, not a sales script.</p>
<form id="contactForm" method="post" action="/api/contact">
<label>Your name<input name="name" required autocomplete="name"></label>
<label>Email<input name="email" type="email" required autocomplete="email"></label>
<label>What do you need?<select name="type"><option>Web application</option><option>Website rebuild</option><option>AI marketing / ads</option><option>Automation</option><option>Something else</option></select></label>
<label>Budget range (USD)<select name="budget"><option>Under $1,000</option><option>$1,000 – $5,000</option><option>$5,000 – $15,000</option><option>$15,000+</option><option>Not sure yet</option></select></label>
<label>About the project<textarea name="message" rows="5" required></textarea></label>
<input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
<button class="btn" type="submit">Send message</button>
<p class="note" id="formMsg" role="status"></p>
<p class="note">Prefer email? <a href="mailto:christian@skillzversity.com">christian@skillzversity.com</a></p>
</form></div></section>
</main>` + FOOTER;

function casePage(c, i){
 const prev = cases[(i+cases.length-1)%cases.length], next = cases[(i+1)%cases.length];
 const videoBlock = c.video ? `<div style="margin-top:36px"><h3 class="serif" style="font-size:26px;margin-bottom:14px">Watch: how it works (4:09)</h3>
 <div class="frame"><video controls preload="none" poster="/img/watchman-video-poster.png"><source src="/media/watchmans-diary-explainer.mp4" type="video/mp4"></video></div>
 <p class="note" style="margin-top:10px">Training video for workers and pastors, recorded on the real app with fictional demo people only — no real member data.</p></div>` : '';
 return head(`${c.title} — Case study | Izuchukwu Christian Ogbuju`, c.short, `/work/${c.slug}/`, c.img) + HEADER + `
<main><section style="padding-top:56px"><div class="wrap">
<p class="crumbs"><a href="/">Home</a> · <a href="/#work">Work</a> · ${c.title.split('—')[0].trim()}</p>
<p class="eyebrow">${c.tag}</p>
<h1 style="font-size:clamp(32px,5vw,52px);margin:14px 0 16px;max-width:20ch">${c.title}</h1>
<p class="lede">${c.short}</p>
<div class="hero-cta"><a class="btn" href="${c.live}" ${c.live.startsWith('http')?'rel="noopener" target="_blank"':''}>${c.liveLabel}</a>${kitFor(c)?`<a class="btn ghost" href="/design/${kitFor(c).slug}/">See the UI/UX kit</a>`:''}<a class="btn ghost" href="/#contact">Build something like this</a></div>
<div class="frame" style="margin-top:38px"><div class="bar"><i></i><i></i><i></i><span>${c.live.replace('https://','')}</span></div><img src="${c.img}" alt="${c.title} — live screenshot"></div>
${videoBlock}
<div class="cols" style="margin-top:48px">
<div><h3 class="serif" style="font-size:26px;margin-bottom:12px">The problem</h3><p style="color:var(--sub)">${c.problem}</p>
<h3 class="serif" style="font-size:26px;margin:28px 0 12px">The result</h3><p class="result">${c.result}</p></div>
<div><h3 class="serif" style="font-size:26px;margin-bottom:12px">What I built</h3><ul class="tick">${c.built.map(b=>`<li>${b}</li>`).join('')}</ul>
<dl class="kv" style="margin-top:26px">${c.facts.map(f=>`<dt>${f[0]}</dt><dd>${f[1]}</dd>`).join('')}</dl></div>
</div>
${chips(c)}
${proofBlock(c)}
<nav style="display:flex;justify-content:space-between;gap:16px;margin-top:56px;border-top:1px solid var(--line);padding-top:24px;flex-wrap:wrap">
<a href="/work/${prev.slug}/">← ${prev.title.split('—')[0].trim()}</a><a href="/work/${next.slug}/">${next.title.split('—')[0].trim()} →</a></nav>
</div></section></main>` + FOOTER;
}

function designHub(){
 return head('UI/UX Design Kits — Izuchukwu Christian Ogbuju',
 'The design systems behind seven shipped products: palettes, typography, screens, before/afters and decisions — each kit downloadable as a PDF.',
 '/design/', '/img/og.png') + HEADER + `
<main><section style="padding-top:56px"><div class="wrap">
<p class="crumbs"><a href="/">Home</a> · UI/UX Design</p>
<p class="eyebrow">Design before build</p>
<h1 style="font-size:clamp(32px,5vw,52px);margin:14px 0 16px;max-width:22ch">The kits behind the products</h1>
<p class="lede">My clients judge real screens before I build. These kits open that design work: the system (palette, type, components), the screens at desktop and phone size, before/afters where they honestly exist, and the decisions in plain words. Concepts are labelled as concepts; shipped work is labelled shipped. Every kit downloads as a PDF.</p>
<div class="kitgrid" style="margin-top:38px">${kits.map(kitCard).join('\n')}</div>
</div></section></main>` + FOOTER;
}

function kitPage(k, i){
 const c = cases.find(x=>x.slug===k.caseSlug);
 const prev = kits[(i+kits.length-1)%kits.length], next = kits[(i+1)%kits.length];
 const swatches = k.palette.map(p=>`<div class="swatch"><i style="background:${p[1]}"></i><div><b>${p[0]}</b><span>${p[1]}</span></div></div>`).join('');
 const screens = k.screens.map(s=>{ const mob = /mobile|390|phone/i.test(s[0]+s[1]); return `<figure class="shotfig reveal"><div class="frame${mob?' phone':''}"><img src="/img/design/${k.slug}/${s[0]}" alt="${s[2]}" loading="lazy"></div><figcaption>${s[1]}</figcaption></figure>`; }).join('\n');
 const dirs = k.directions && k.directions.length ? `<h3 class="serif" style="font-size:26px;margin:44px 0 8px">Directions presented for the verdict</h3><p style="color:var(--sub);margin-bottom:18px">Three complete directions were rendered for the client to judge. One shipped; the others remain concepts, labelled as such.</p><div class="shots">${k.directions.map(d=>`<figure class="shotfig reveal"><div class="frame phone"><img src="/img/design/${k.slug}/${d[0]}" alt="${d[1]}" loading="lazy"></div><figcaption>${d[1]}</figcaption></figure>`).join('')}</div>` : '';
 const ba = k.beforeAfter && k.beforeAfter.length ? `<h3 class="serif" style="font-size:26px;margin:44px 0 14px">Before → after</h3><div class="ba"><figure><div class="frame"><img src="/img/design/${k.slug}/${k.beforeAfter[0]}" alt="${k.name} before" loading="lazy"></div><figcaption><b>Before.</b></figcaption></figure><figure><div class="frame"><img src="/img/design/${k.slug}/${k.beforeAfter[1]}" alt="${k.name} after" loading="lazy"></div><figcaption><b>After.</b></figcaption></figure></div><p style="color:var(--sub);margin-top:14px">${k.beforeAfter[2]}</p>` : '';
 return head(`${k.name} — UI/UX Kit | Izuchukwu Christian Ogbuju`, k.intro, `/design/${k.slug}/`, `/img/design/${k.slug}/${k.screens[0][0]}`) + HEADER + `
<main><section style="padding-top:56px"><div class="wrap">
<p class="crumbs"><a href="/">Home</a> · <a href="/design/">UI/UX Design</a> · ${k.name}</p>
<p class="eyebrow">${k.tag} · ${k.system}</p>
<h1 style="font-size:clamp(32px,5vw,52px);margin:14px 0 16px;max-width:22ch">${k.name} — UI/UX kit</h1>
<p class="lede">${k.intro}</p>
<div class="hero-cta"><a class="btn" href="${k.pdf}" download>${k.pdfLabel}</a>${c?`<a class="btn ghost" href="/work/${c.slug}/">Read the case study</a><a class="btn ghost" href="${c.live}" ${c.live.startsWith('http')?'rel="noopener" target="_blank"':''}>${c.liveLabel}</a>`:''}</div>

<h3 class="serif" style="font-size:26px;margin:48px 0 14px">Design system</h3>
<div class="swatches">${swatches}</div>
<p style="color:var(--sub);margin-top:18px"><b style="color:var(--text)">Typography.</b> ${k.type}</p>

<h3 class="serif" style="font-size:26px;margin:44px 0 14px">Key screens</h3>
<div class="shots">${screens}</div>
${dirs}
${ba}

<div class="cols" style="margin-top:48px">
<div><h3 class="serif" style="font-size:26px;margin-bottom:16px">Design decisions, in plain words</h3>
<div class="decisions">${k.decisions.map(d=>`<div class="decision reveal"><b>${d[0]}</b><p>${d[1]}</p></div>`).join('')}</div></div>
<div><h3 class="serif" style="font-size:26px;margin-bottom:16px">Honest labels</h3>
<dl class="labelrow">${k.labels.map(l=>`<dt>${l[0]}</dt><dd>${l[1]}</dd>`).join('')}</dl>
<div style="margin-top:28px"><a class="btn" href="${k.pdf}" download>${k.pdfLabel}</a></div></div>
</div>
${chips(c)}

<nav style="display:flex;justify-content:space-between;gap:16px;margin-top:56px;border-top:1px solid var(--line);padding-top:24px;flex-wrap:wrap">
<a href="/design/${prev.slug}/">← ${prev.name} kit</a><a href="/design/${next.slug}/">${next.name} kit →</a></nav>
</div></section></main>` + FOOTER;
}

fs.mkdirSync(PUB, {recursive:true});
fs.writeFileSync(path.join(PUB,'styles.css'), CSS);
fs.writeFileSync(path.join(PUB,'site.js'), JS);
fs.writeFileSync(path.join(PUB,'index.html'), home);
cases.forEach((c,i)=>{ const d=path.join(PUB,'work',c.slug); fs.mkdirSync(d,{recursive:true}); fs.writeFileSync(path.join(d,'index.html'), casePage(c,i)); });
{ const d=path.join(PUB,'design'); fs.mkdirSync(d,{recursive:true}); fs.writeFileSync(path.join(d,'index.html'), designHub()); }
{ const d=path.join(PUB,'verify'); fs.mkdirSync(d,{recursive:true}); fs.writeFileSync(path.join(d,'index.html'), verifyPage()); }
{ const d=path.join(PUB,'skills'); fs.mkdirSync(d,{recursive:true}); fs.writeFileSync(path.join(d,'index.html'), skillsPage()); }
kits.forEach((k,i)=>{ const d=path.join(PUB,'design',k.slug); fs.mkdirSync(d,{recursive:true}); fs.writeFileSync(path.join(d,'index.html'), kitPage(k,i)); });
const urls = ['/', '/design/', '/skills/', '/verify/', ...cases.map(c=>`/work/${c.slug}/`), ...kits.map(k=>`/design/${k.slug}/`)];
fs.writeFileSync(path.join(PUB,'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(u=>`<url><loc>${SITE}${u}</loc></url>`).join('')}</urlset>`);
fs.writeFileSync(path.join(PUB,'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
fs.writeFileSync(path.join(PUB,'favicon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#0C1420"/><circle cx="32" cy="32" r="24" fill="none" stroke="#C9A227" stroke-width="2.5"/><text x="32" y="41" font-family="Georgia,serif" font-size="22" fill="#D9A441" text-anchor="middle">IA</text></svg>`);
fs.writeFileSync(path.join(PUB,'404.html'), head('Page not found — Izuchukwu Christian Ogbuju','The page you requested does not exist.','/404.html')+HEADER+`<main><section><div class="wrap"><h1 style="font-size:44px;margin-bottom:14px">That page isn\u2019t here.</h1><p class="lede">The work is, though. <a href="/#work">See the live case studies →</a></p></div></section></main>`+FOOTER);
console.log('built', urls.length, 'pages');
