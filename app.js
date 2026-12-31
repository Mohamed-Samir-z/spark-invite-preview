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
