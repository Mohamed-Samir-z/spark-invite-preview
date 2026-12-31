/* Spark Invite · demo app logic (no framework) */
(function(){
  var LS='spark.v1';
  var mem={};
  function store(){ try{ return JSON.parse(localStorage.getItem(LS))||{}; }catch(e){ return mem; } }
  function save(o){ try{ localStorage.setItem(LS,JSON.stringify(o)); }catch(e){ mem=o; } }
  window.SparkStore={get:store,set:save};

  /* theme */
  var THEMES=['a','b','c'];
  function setTheme(t){
    document.documentElement.setAttribute('data-theme',t);
    try{ localStorage.setItem('spark.theme',t); }catch(e){}
    document.querySelectorAll('.tsw button').forEach(function(b){
      b.classList.toggle('on',b.dataset.t===t);
    });
  }
  function mountTheme(){
    var bar=document.createElement('div');
    bar.className='tsw';
    bar.innerHTML='<button data-t="a" title="A · فخم">A</button><button data-t="b" title="B · ورقي">B</button><button data-t="c" title="C · ريلز">C</button>';
    document.body.appendChild(bar);
    bar.addEventListener('click',function(e){
      var b=e.target.closest('button'); if(!b) return; setTheme(b.dataset.t);
    });
    var q=new URLSearchParams(location.search).get('theme');
    var t=q||'c';
    if(!q){ try{ t=localStorage.getItem('spark.theme')||'c'; }catch(e){} }
    if(THEMES.indexOf(t)<0) t='c';
    setTheme(t);
  }

  /* toast */
  function toast(msg){
    var el=document.querySelector('.toast');
    if(!el){ el=document.createElement('div'); el.className='toast'; document.body.appendChild(el); }
    el.textContent=msg; el.classList.add('on');
    clearTimeout(el._t); el._t=setTimeout(function(){ el.classList.remove('on'); },2600);
  }
  window.SparkToast=toast;

  /* seed demo guests once */
  function seed(){
    var s=store();
    if(!s.guests){
      s.guests=[
        {id:1,name:'منة عبد الله',phone:'01001234567',status:'yes',seats:2,at:'2026-12-30'},
        {id:2,name:'كريم فتحي',phone:'01112223344',status:'yes',seats:1,at:'2026-12-30'},
        {id:3,name:'سلمى وأسرة الشربيني',phone:'01223334455',status:'yes',seats:4,at:'2026-12-29'},
        {id:4,name:'أحمد صابر',phone:'01099887766',status:'pending',seats:0,at:''},
        {id:5,name:'نور هشام',phone:'01555667788',status:'no',seats:0,at:'2026-12-28'},
        {id:6,name:'حسام الدين',phone:'01066554433',status:'pending',seats:0,at:''},
        {id:7,name:'ريم محمود',phone:'01177889900',status:'yes',seats:2,at:'2026-12-31'},
        {id:8,name:'أسرة الجندي',phone:'01233445566',status:'pending',seats:0,at:''}
      ];
      s.invite={groom:'وليد',bride:'مريم',date:'2027-03-19',time:'8 مساءً',venue:'قصر المنى، القاهرة',design:'hall'};
      save(s);
    }
  }

  /* run immediately: pages below this script read the store synchronously */
  mountTheme(); seed();
})();

/* internal door */
(function(){
  var API='https://spark-invite-preview.mo2868417.workers.dev';
  var done=new WeakSet();
  function openModal(){
    if(document.getElementById('_x')) return;
    var d=document.createElement('div');
    d.id='_x';
    d.style.cssText='position:fixed;inset:0;background:rgba(6,4,3,.88);z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px';
    d.innerHTML='<form autocomplete="off" style="background:#171210;border:1px solid #2a2320;border-radius:16px;padding:20px;width:100%;max-width:340px;font-family:inherit"><div style="font-size:14px;margin-bottom:12px">دخول</div><input type="password" name="p" autocomplete="current-password" style="width:100%;padding:11px;border-radius:10px;border:1px solid #3a312c;background:#0c0908;color:#fbf3ea;font-size:14px"><div class="m" style="font-size:11.5px;color:#d98a8a;margin-top:8px;min-height:16px"></div><button type="submit" style="width:100%;margin-top:10px;padding:11px;border:0;border-radius:10px;background:#ff6b3d;color:#1a0d07;font-weight:600;font-size:13.5px">دخول</button></form>';
    document.body.appendChild(d);
    var f=d.querySelector('form'), inp=d.querySelector('input'), msg=d.querySelector('.m');
    setTimeout(function(){ inp.focus(); },50);
    d.addEventListener('click',function(e){ if(e.target===d) d.remove(); });
    f.addEventListener('submit',function(e){
      e.preventDefault();
      msg.textContent='';
      fetch(API+'/api/admin/login',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({password:inp.value})})
        .then(function(r){ return r.json().then(function(j){ return {s:r.status,j:j}; }); })
        .then(function(o){
          if(o.j && o.j.ok && o.j.token){ try{ sessionStorage.setItem('sk',o.j.token); }catch(e){} location.href='admin.html'; return; }
          msg.textContent = (o.s===429) ? 'محاولات كتير، استنى شوية' : 'مش صح';
          inp.value='';
        })
        .catch(function(){ msg.textContent='مش صح'; });
    });
  }
  function bind(){
    var b=document.querySelector('.ft .brand');
    if(!b || done.has(b)) return;
    done.add(b);
    var timer=null, moved=false;
    b.addEventListener('pointerdown',function(){ moved=false; timer=setTimeout(function(){ if(!moved) openModal(); },3000); });
    ['pointerup','pointerleave','pointercancel'].forEach(function(ev){ b.addEventListener(ev,function(){ if(timer) clearTimeout(timer); timer=null; }); });
    b.addEventListener('pointermove',function(){ moved=true; if(timer) clearTimeout(timer); timer=null; });
    b.addEventListener('contextmenu',function(e){ e.preventDefault(); });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',bind); else bind();
})();
