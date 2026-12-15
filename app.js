document.documentElement.classList.add('js');
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
function h(t,p={},...k){const e=document.createElement(t);for(const[a,v]of Object.entries(p)){if(a==='class')e.className=v;else if(a.startsWith('on'))e.addEventListener(a.slice(2),v);else if(v!==false&&v!=null)e.setAttribute(a,v)}k.flat().forEach(c=>e.append(c instanceof Node?c:document.createTextNode(c??'')));return e}
const fd=d=>d?new Date(d+'T00:00:00').toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'}):'-';
const today=()=>new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Jakarta'});
const status=o=>(!o.closed&&o.deadline>=today())?{k:'buka',t:'✓ Pendaftaran Buka'}:{k:'tutup',t:'✕ Pendaftaran Ditutup'};
const SEEDS={o:SEED_O,a:SEED_A};
const Store={get(k){let r=null;try{r=localStorage.getItem('adaaku_'+k)}catch(e){}
if(r!==null){try{return JSON.parse(r)}catch(e){}}const s=structuredClone(SEEDS[k]);this.set(k,s);return s},
set(k,v){try{localStorage.setItem('adaaku_'+k,JSON.stringify(v));return true}catch(e){return false}}};
const isAdmin=()=>{try{return sessionStorage.getItem('adaaku_admin')==='1'}catch(e){return false}};
const pubO=()=>Store.get('o').filter(o=>o.status==='terbit'),pubA=()=>Store.get('a').filter(a=>a.status==='terbit');
const byNew=(a,b)=>b.created.localeCompare(a.created);
const BM='<svg viewBox="0 0 16 22" width="14" height="19" aria-hidden="true"><path d="M2 1h12v20l-6-5-6 5z" fill="#D87355"/></svg>';
const logo=()=>{const a=h('a',{class:'logo',href:'index.html'});a.innerHTML=BM;a.append('Ada Aku');return a};
const NAV=[['Lomba','peluang.html?type=lomba'],['Beasiswa','peluang.html?type=beasiswa'],['Artikel','artikel.html']];
function layout(){const nav=h('nav',{id:'nv','aria-label':'Navigasi utama'},NAV.map(([t,u])=>h('a',{href:u},t)),h('a',{class:'btn',href:'peluang.html'},'Jelajahi Peluang'));
const mb=h('button',{class:'mb','aria-expanded':'false','aria-controls':'nv',onclick:()=>mb.setAttribute('aria-expanded',nav.classList.toggle('open'))},'Menu');
$('#h').replaceChildren(h('div',{class:'wrap bar'},logo(),mb,nav));
$('#f').replaceChildren(h('div',{class:'wrap g'},h('div',{},logo(),h('p',{},'Cari lomba dan beasiswa dalam satu tempat.')),
h('div',{},h('strong',{},'Jelajah'),...NAV.map(([t,u])=>h('p',{},h('a',{href:u},t)))),
h('div',{},h('strong',{},'Kontak'),h('p',{},'[Alamat kontak akan ditambahkan]'),h('p',{},h('a',{href:'admin.html'},'Admin (demo)')))),
h('p',{class:'wrap'},'© 2026 Ada Aku. Semua hak dilindungi.'))}
layout();
function card(o){const s=status(o);return h('article',{class:'card rv'},h('div',{class:'row'},h('span',{class:'chip '+o.type},o.type==='lomba'?'Lomba':'Beasiswa'),h('span',{class:'chip '+s.k},s.t),o.fictional&&h('span',{class:'chip fk'},'Contoh Data')),
h('h3',{},o.title),h('p',{class:'mut'},o.organizer),h('p',{class:'sm'},'Jenjang: '+o.levels.join(', ')),h('p',{class:'sm'},'Deadline: '+fd(o.deadline)),h('a',{class:'lnk',href:'detail.html?id='+encodeURIComponent(o.id)},'Lihat Detail →'))}
function artCard(a){return h('article',{class:'card rv'},h('img',{src:a.image||'assets/art.svg',alt:a.alt||'',loading:'lazy'}),h('p',{class:'sm mut'},fd(a.date)),h('h3',{},a.title),h('p',{},a.excerpt),h('a',{class:'lnk',href:'artikel.html?id='+encodeURIComponent(a.id)},'Baca Artikel →'))}
const paras=t=>String(t||'').split(/\n\n+/).map(x=>h('p',{},x));
function reveal(){const io='IntersectionObserver'in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1}):null;$$('.rv').forEach(e=>io?io.observe(e):e.classList.add('in'))}
