// Izuchukwu.ca portfolio server — Node stdlib only.
const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const PORT = process.env.PORT || 8791;
const PUB = path.join(__dirname, '..', 'public');
const DATA = path.join(__dirname, '..', 'data');
fs.mkdirSync(DATA, { recursive: true });
const STORE = path.join(DATA, 'messages.jsonl');
const TO = process.env.CONTACT_TO || 'christian@skillzversity.com';

const MIME = {'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.svg':'image/svg+xml','.mp4':'video/mp4','.xml':'application/xml','.txt':'text/plain','.ico':'image/x-icon','.json':'application/json','.webmanifest':'application/manifest+json','.pdf':'application/pdf'};

const hits = new Map();
function rateOk(ip){ const now=Date.now(); const arr=(hits.get(ip)||[]).filter(t=>now-t<600000); if(arr.length>=5) return false; arr.push(now); hits.set(ip,arr); return true; }

function sendMail(m){
  const body = `From: Izuchukwu.ca Portfolio <portfolio@izuchukwu.ca>\r\nTo: ${TO}\r\nReply-To: ${m.email}\r\nSubject: New project enquiry — ${m.type} (${m.budget})\r\nContent-Type: text/plain; charset=utf-8\r\n\r\nName: ${m.name}\r\nEmail: ${m.email}\r\nProject type: ${m.type}\r\nBudget: ${m.budget}\r\n\r\n${m.message}\r\n`;
  const p = spawn('/usr/sbin/sendmail', ['-t','-oi']);
  p.on('error', e=>console.error('sendmail error', e.message));
  p.stdin.end(body);
}

const server = http.createServer((req,res)=>{
  const host = (req.headers.host||'').toLowerCase();
  if (host.startsWith('www.')){ res.statusCode=301; res.setHeader('Location', 'https://izuchukwu.ca'+req.url); res.end(); return; }
  const u = new URL(req.url, 'http://x');
  const ip = (req.headers['x-forwarded-for']||req.socket.remoteAddress||'').split(',')[0].trim();
  if (req.method==='POST' && u.pathname==='/api/contact'){
    let raw=''; req.on('data',c=>{raw+=c; if(raw.length>20000) req.destroy();});
    req.on('end',()=>{
      let m={}; try{ m = req.headers['content-type']&&req.headers['content-type'].includes('json') ? JSON.parse(raw) : Object.fromEntries(new URLSearchParams(raw)); }catch(e){}
      const clean = s=>String(s||'').replace(/[\r\n<>]/g,' ').slice(0,2000).trim();
      m = {name:clean(m.name), email:clean(m.email), type:clean(m.type), budget:clean(m.budget), message:String(m.message||'').slice(0,5000).trim(), website:m.website};
      res.setHeader('Content-Type','application/json');
      if (m.website){ res.end(JSON.stringify({ok:true})); return; } // honeypot
      if (!m.name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m.email) || !m.message){ res.statusCode=400; res.end(JSON.stringify({ok:false,error:'Please add your name, a valid email, and a short message.'})); return; }
      if (!rateOk(ip)){ res.statusCode=429; res.end(JSON.stringify({ok:false,error:'Too many messages just now — please email christian@skillzversity.com directly.'})); return; }
      const rec = {...m, at:new Date().toISOString(), ip}; delete rec.website;
      fs.appendFileSync(STORE, JSON.stringify(rec)+'\n');
      try{ sendMail(rec); }catch(e){ console.error(e); }
      res.end(JSON.stringify({ok:true}));
    });
    return;
  }
  if (req.method!=='GET' && req.method!=='HEAD'){ res.statusCode=405; res.end('Method not allowed'); return; }
  let p = decodeURIComponent(u.pathname);
  if (p.endsWith('/')) p += 'index.html';
  const file = path.normalize(path.join(PUB, p));
  if (!file.startsWith(PUB)){ res.statusCode=403; res.end('Forbidden'); return; }
  fs.stat(file,(err,st)=>{
    if (err || !st.isFile()){
      // try directory index
      const idx = path.join(file,'index.html');
      if (fs.existsSync(idx)){ serve(idx); return; }
      res.statusCode=404; res.setHeader('Content-Type','text/html; charset=utf-8');
      const nf = path.join(PUB,'404.html'); res.end(fs.existsSync(nf)?fs.readFileSync(nf):'Not found'); return;
    }
    serve(file);
  });
  function serve(f){
    const ext = path.extname(f).toLowerCase();
    const st = fs.statSync(f);
    res.setHeader('Content-Type', MIME[ext]||'application/octet-stream');
    res.setHeader('X-Content-Type-Options','nosniff');
    res.setHeader('Referrer-Policy','strict-origin-when-cross-origin');
    if (ext==='.mp4'){
      const range = req.headers.range;
      if (range){ const m=/bytes=(\d*)-(\d*)/.exec(range); let s=m[1]?parseInt(m[1]):0, e=m[2]?parseInt(m[2]):st.size-1;
        res.statusCode=206; res.setHeader('Content-Range',`bytes ${s}-${e}/${st.size}`); res.setHeader('Accept-Ranges','bytes'); res.setHeader('Content-Length',e-s+1);
        if(req.method==='HEAD'){res.end();return;} fs.createReadStream(f,{start:s,end:e}).pipe(res); return; }
      res.setHeader('Accept-Ranges','bytes');
    }
    res.setHeader('Content-Length', st.size);
    res.setHeader('Cache-Control', ext==='.html' ? 'no-cache' : 'public, max-age=604800');
    if (req.method==='HEAD'){ res.end(); return; }
    fs.createReadStream(f).pipe(res);
  }
});
server.listen(PORT,'127.0.0.1',()=>console.log('izuchukwu.ca listening on',PORT));
