const P=document.body.dataset.page,qs=new URLSearchParams(location.search),main=$('#main');
const missing=m=>main.replaceChildren(h('div',{class:'wrap sec'},h('div',{class:'empty'},h('h1',{},'Halaman tidak ditemukan'),h('p',{},m),h('a',{class:'btn',href:'peluang.html'},'Lihat Semua Peluang'))));
if(P==='home'){let cat='';const sl=$('#sl'),sa=$('#sa');
const draw=()=>{const r=pubO().filter(o=>!cat||o.type===cat).sort(byNew).slice(0,6);sl.replaceChildren(...(r.length?r.map(card):[h('p',{class:'empty'},'Belum ada peluang di kategori ini.')]));sa.href='peluang.html'+(cat?'?type='+cat:'');reveal()};
$$('[data-cat]').forEach(b=>b.addEventListener('click',()=>{cat=b.dataset.cat;$$('[data-cat]').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()}));draw();
const f=pubO().filter(o=>status(o).k==='buka').sort(byNew)[0];if(f){$('#fc').replaceChildren(h('span',{class:'chip '+f.type},f.type==='lomba'?'Lomba':'Beasiswa'),h('h3',{},f.title),h('p',{class:'sm'},'Deadline: '+fd(f.deadline)),h('a',{class:'lnk',href:'detail.html?id='+f.id},'Lihat Detail →'))}else $('#fc').hidden=true;
const ar=pubA().sort((a,b)=>b.date.localeCompare(a.date)).slice(0,3);$('#bl').replaceChildren(...ar.map(artCard));reveal()}
if(P==='dir'){const f=$('#f2');for(const[k,v]of qs)if(f.elements[k])f.elements[k].value=v;
const sync=()=>{const t=f.elements.type.value;$$('[data-g]').forEach(g=>{const off=g.dataset.g!==t;g.classList.toggle('hid',off);$$('select',g).forEach(s=>s.disabled=off)})};sync();
f.addEventListener('change',()=>{sync();f.requestSubmit()});
const g=k=>(qs.get(k)||'').trim(),q=g('q').toLowerCase();
let r=pubO().filter(o=>(!q||[o.title,o.organizer,o.category,o.type].join(' ').toLowerCase().includes(q))&&(!g('type')||o.type===g('type'))&&(!g('level')||o.levels.includes(g('level')))&&(!g('status')||status(o).k===g('status'))&&(!g('fee')||o.fee===g('fee'))&&(!g('format')||o.format===g('format'))&&(!g('funding')||o.funding===g('funding')));
r.sort(g('sort')==='terbaru'?byNew:(a,b)=>(status(a).k===status(b).k?0:status(a).k==='buka'?-1:1)||a.deadline.localeCompare(b.deadline));
$('#cnt').textContent=r.length+' peluang ditemukan';$('#res').replaceChildren(...(r.length?r.map(card):[h('div',{class:'empty'},h('p',{},'Belum ada peluang yang cocok dengan filtermu.'),h('a',{class:'btn',href:'peluang.html'},'Reset Filter'))]));reveal()}
if(P==='det'){const o=Store.get('o').find(x=>x.id===qs.get('id'));
if(!o||(o.status!=='terbit'&&!isAdmin()))missing('Peluang yang kamu cari tidak ada atau belum diterbitkan.');else{const s=status(o),L=o.type==='lomba';document.title=o.title+' — Ada Aku';
const rows=[['Penyelenggara',o.organizer],['Kategori',o.category],['Jenjang',o.levels.join(', ')],['Deadline',fd(o.deadline)+' (WIB)'],...(L?[['Format',o.format],['Biaya',o.fee],['Hadiah / manfaat',o.benefits]]:[['Pendanaan',o.funding],['Mencakup',o.covers],['Manfaat',o.benefits]]),['Terakhir dicek',o.checked?fd(o.checked):'Belum dicantumkan']];
let cta;if(o.fictional)cta=h('p',{class:'note'},'Ini data contoh, jadi tidak ada tautan pendaftaran.');else if(s.k==='buka'&&/^https?:\/\//i.test(o.url))cta=h('a',{class:'btn',href:o.url,target:'_blank',rel:'noopener noreferrer'},'Buka Pendaftaran Resmi');else cta=h('span',{class:'btn',role:'text','aria-disabled':'true'},'Pendaftaran Ditutup');
main.replaceChildren(h('div',{class:'wrap sec'},h('a',{href:'peluang.html'},'← Kembali ke daftar'),h('div',{class:'row'},h('span',{class:'chip '+o.type},L?'Lomba':'Beasiswa'),h('span',{class:'chip '+s.k},s.t),o.fictional&&h('span',{class:'chip fk'},'Contoh Data'),o.status!=='terbit'&&h('span',{class:'chip fk'},'Draf (pratinjau admin)')),h('h1',{},o.title),h('dl',{},rows.flatMap(([a,b])=>[h('dt',{},a),h('dd',{},b||'-')])),h('h2',{},'Deskripsi'),h('p',{},o.desc),h('h2',{},'Persyaratan'),h('p',{class:'pre'},o.req),cta))}}
if(P==='art'){const all=Store.get('a').filter(a=>a.status==='terbit'||isAdmin()),id=qs.get('id');
if(id){const a=all.find(x=>x.id===id);if(!a)missing('Artikel yang kamu cari tidak tersedia.');else main.replaceChildren(h('article',{class:'wrap sec'},h('a',{href:'artikel.html'},'← Semua artikel'),h('h1',{},a.title),h('p',{class:'mut'},fd(a.date)),h('img',{src:a.image||'assets/art.svg',alt:a.alt||'',style:'max-width:640px;border-radius:12px'}),...paras(a.body)))}
else{$('#al').replaceChildren(...all.sort((a,b)=>b.date.localeCompare(a.date)).map(artCard));reveal()}}
if(P==='admin')adminApp();
/* ---------- Admin (demo) ---------- */
const OF=[['title','Judul','text',1],['type','Tipe','select',1,[['lomba','Lomba'],['beasiswa','Beasiswa']]],['organizer','Penyelenggara','text',1],['category','Kategori','text',1],['levels','Jenjang','checks',1,['D3','S1']],['desc','Deskripsi','area',1],['req','Persyaratan','area',1],['benefits','Hadiah / Manfaat','area'],['fee','Biaya','select',0,[['Gratis','Gratis'],['Berbayar','Berbayar']],'lomba'],['format','Format','select',0,[['Online','Online'],['Offline','Offline'],['Hybrid','Hybrid']],'lomba'],['funding','Jenis pendanaan','select',0,[['Biaya Kuliah','Biaya Kuliah'],['Biaya Hidup','Biaya Hidup'],['Keduanya','Keduanya']],'beasiswa'],['covers','Cakupan beasiswa','text',0,0,'beasiswa'],['deadline','Deadline','date',1],['url','URL pendaftaran resmi','text'],['checked','Tanggal cek sumber','date'],['status','Status publikasi','select',1,[['draf','Draf'],['terbit','Terbit']]],['closed','Tutup pendaftaran manual','check'],['fictional','Tandai sebagai Contoh Data','check']];
const AF=[['title','Judul','text',1],['excerpt','Ringkasan','area',1],['body','Isi artikel','area',1],['image','Gambar (path/URL)','text'],['alt','Teks alternatif gambar','text'],['date','Tanggal terbit','date',1],['status','Status publikasi','select',1,[['draf','Draf'],['terbit','Terbit']]]];
const CF={o:{n:'Peluang',spec:OF,cols:[['title','Judul'],['type','Tipe'],['deadline','Deadline']],view:i=>'detail.html?id='+i},a:{n:'Artikel',spec:AF,cols:[['title','Judul'],['date','Tanggal']],view:i=>'artikel.html?id='+i}};
const validD=d=>/^\d{4}-\d{2}-\d{2}$/.test(d)&&!isNaN(new Date(d+'T00:00:00'));
function adminApp(){const root=$('#ar');
const loginView=()=>{const msg=h('p',{class:'er',role:'alert'}),pw=h('input',{id:'pw',type:'password',autocomplete:'off',required:true});
root.replaceChildren(h('div',{class:'wrap sec',style:'max-width:460px'},h('h1',{},'Masuk Admin (Demo)'),h('p',{class:'note'},'Login ini hanya demo dan tidak aman untuk produksi. Kredensial: admin / adaaku123'),
h('form',{class:'af',onsubmit:e=>{e.preventDefault();if($('#us').value.trim()==='admin'&&pw.value==='adaaku123'){try{sessionStorage.setItem('adaaku_admin','1')}catch(x){}dash('home')}else msg.textContent='Username atau password salah.'}},
h('div',{},h('label',{for:'us'},'Username'),h('input',{id:'us',required:true,autocomplete:'off'})),h('div',{},h('label',{for:'pw'},'Password'),pw),
h('button',{type:'button',class:'btn o',onclick:e=>{pw.type=pw.type==='password'?'text':'password';e.target.textContent=pw.type==='password'?'Tampilkan password':'Sembunyikan password'}},'Tampilkan password'),msg,h('button',{class:'btn'},'Masuk'))))};
const dash=(tab,note)=>{if(!isAdmin())return loginView();const O=Store.get('o'),A=Store.get('a');
const nb=(t,l)=>h('button',{class:'btn'+(tab===t?'':' o'),onclick:()=>dash(t)},l);
const top=h('div',{class:'wrap sec'},h('div',{class:'row'},nb('home','Ringkasan'),nb('o','Kelola Peluang'),nb('a','Kelola Artikel'),h('button',{class:'btn o',onclick:()=>{try{sessionStorage.removeItem('adaaku_admin')}catch(x){}loginView()}},'Keluar')),
h('p',{class:'note',style:'margin-top:12px'},'Demo: data tersimpan di localStorage, hanya terlihat di browser dan origin ini. Lewat file:// data contoh tetap ditampilkan. Gunakan server statis untuk melihat data bersama antar halaman.'),h('p',{id:'msg',role:'status',class:note&&note.e?'er':'ok'},note?note.t:''));
if(tab==='home'){const c=[['Lomba',O.filter(o=>o.type==='lomba').length],['Beasiswa',O.filter(o=>o.type==='beasiswa').length],['Pendaftaran Aktif',O.filter(o=>o.status==='terbit'&&status(o).k==='buka').length],['Artikel',A.length]];top.append(h('div',{class:'g',style:'margin-top:20px'},c.map(([l,n])=>h('div',{class:'box'},h('h2',{},String(n)),h('p',{class:'mut'},l)))))}
else{const C=CF[tab],list=tab==='o'?O:A,save=(l,t)=>Store.set(tab,l)?dash(tab,{t}):dash(tab,{t:'Gagal menyimpan: penyimpanan browser tidak tersedia.',e:1});
const rows=list.map(it=>h('tr',{},C.cols.map(([k])=>h('td',{},k==='deadline'||k==='date'?fd(it[k]):it[k])),h('td',{},(it.status==='terbit'?'Terbit':'Draf')+(tab==='o'?(status(it).k==='buka'?' · Buka':' · Tutup'):'')),
h('td',{},h('a',{class:'btn o',href:C.view(it.id),target:'_blank'},'Lihat'),h('button',{class:'btn o',onclick:()=>dash(tab,null,it)},'Edit'),tab==='o'&&h('button',{class:'btn o',onclick:()=>{it.closed=!it.closed;save(list,it.closed?'Pendaftaran ditutup.':'Pendaftaran dibuka kembali.')}},it.closed?'Buka':'Tutup'),
h('button',{class:'btn o',onclick:()=>{if(confirm('Hapus "'+it.title+'"?'))save(list.filter(x=>x!==it),'Data berhasil dihapus.')}},'Hapus'))));
top.append(h('h2',{style:'margin-top:24px'},'Kelola '+C.n),h('button',{class:'btn',onclick:()=>dash(tab,null,{})},'Tambah baru'),h('div',{class:'tw',style:'margin-top:12px'},h('table',{},h('thead',{},h('tr',{},C.cols.map(c=>h('th',{},c[1])),h('th',{},'Status'),h('th',{},'Aksi'))),h('tbody',{},rows))));
const it=arguments[2];if(it){const nw=!it.id,f=h('form',{class:'af',novalidate:1}),msg=h('p',{class:'er',role:'alert'});
C.spec.forEach(([n,l,t,req,opt,g])=>{const v=it[n],id='f_'+n;let el;
if(t==='select')el=h('select',{id,name:n},opt.map(([a,b])=>h('option',{value:a,selected:v===a},b)));
else if(t==='area')el=h('textarea',{id,name:n,rows:4},v||'');
else if(t==='checks')el=h('div',{class:'ck'},opt.map(x=>h('label',{},h('input',{type:'checkbox',name:n,value:x,checked:(v||[]).includes(x)}),x)));
else if(t==='check')return f.append(h('label',{class:'ck'},h('input',{type:'checkbox',name:n,checked:!!v}),l));
else el=h('input',{id,name:n,type:t==='date'?'date':'text',value:v||(n==='date'&&nw?today():'')});
const w=h('div',{'data-g':g},h('label',{for:id},l+(req?' *':'')),el);f.append(w)});
const tg=()=>{if(tab==='o')$$('[data-g]',f).forEach(w=>w.classList.toggle('hid',!!w.dataset.g&&w.dataset.g!==f.elements.type.value))};tg();f.addEventListener('change',tg);
f.addEventListener('submit',e=>{e.preventDefault();const v={};C.spec.forEach(([n,,t])=>{v[n]=t==='checks'?$$('[name="'+n+'"]:checked',f).map(x=>x.value):t==='check'?f.elements[n].checked:f.elements[n].value.trim()});
const er=[];C.spec.forEach(([n,l,t,req,,g])=>{if(req&&(!v[n]||(t==='checks'&&!v[n].length)))er.push(l+' wajib diisi.')});
if(tab==='o'){if(v.deadline&&!validD(v.deadline))er.push('Deadline tidak valid.');if(v.checked&&!validD(v.checked))er.push('Tanggal cek tidak valid.');if(v.url&&!/^https?:\/\/\S+$/i.test(v.url))er.push('URL harus diawali http:// atau https://.')}else if(v.date&&!validD(v.date))er.push('Tanggal tidak valid.');
if(er.length){msg.textContent=er.join(' ');return}
if(nw){Object.assign(it,{id:tab+Date.now(),created:today()});list.unshift(it)}Object.assign(it,v);if(tab==='a'&&!it.image)it.image='assets/art.svg';save(list,'Data berhasil disimpan.')});
f.append(msg,h('div',{class:'row'},h('button',{class:'btn'},'Simpan'),h('button',{type:'button',class:'btn o',onclick:()=>dash(tab)},'Batal')));top.append(h('h2',{style:'margin-top:24px'},nw?'Tambah baru':'Edit data'),f)}}
root.replaceChildren(top)};
dash('home')}
