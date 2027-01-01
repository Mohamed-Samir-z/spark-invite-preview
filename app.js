/* ===== Spark Invite — مكتبة التصميمات ===== */
var IMG = {
  couple: 'couple.avif', hall: 'hall.avif', hands: 'hands.avif',
  table: 'table.avif', arch: 'arch.avif', door: 'door.avif', hero: 'hero.avif'
};

/* تصميمات دفعة ١ — مجموعة «اجمد اشكال» */
var DES = [
  { id:'kalamat', nm:'كلمة شرف', cat:'اجمد اشكال', price:500, lay:'frame', cov:'seal', body:'cards',
    p:{bg:'#0c0a08', ink:'#f2e8d2', ac:'#c9a44c', sf:'rgba(201,164,76,.09)', line:'rgba(201,164,76,.28)'},
    fd:"'Aref Ruqaa',serif", fb:"'Noto Kufi Arabic',sans-serif", img:'couple',
    tag:'دعوة فرح', note:'أسود وذهبي وبرواز مؤرّخ' },

  { id:'wisteria', nm:'تحت الوستارية', cat:'اجمد اشكال', price:500, lay:'arch', cov:'curtain', body:'cards',
    p:{bg:'#1d1522', ink:'#f3e6f0', ac:'#c7aede', sf:'rgba(199,174,222,.1)', line:'rgba(199,174,222,.26)'},
    fd:"'Aref Ruqaa',serif", fb:"'Noto Kufi Arabic',sans-serif", img:'couple',
    tag:'دعوة فرح', note:'قوس خشب وستارية بنفسجي' },

  { id:'khettat', nm:'خطة العمر', cat:'اجمد اشكال', price:500, lay:'ticket', cov:'envelope', body:'stubs',
    p:{bg:'#0a0d11', ink:'#e8dfc8', ac:'#d6b25e', sf:'rgba(214,178,94,.08)', line:'rgba(214,178,94,.24)'},
    fd:"'Reem Kufi',sans-serif", fb:"'IBM Plex Sans Arabic',sans-serif", img:'hands',
    tag:'دعوة فرح', note:'هلال وتذكرة بخطوط تقطيع' },

  { id:'ward', nm:'ورد مجفّف', cat:'اجمد اشكال', price:300, lay:'paper', cov:'petals', body:'letters',
    p:{bg:'#f7f0e2', ink:'#4a3a28', ac:'#a9762f', sf:'rgba(169,118,47,.07)', line:'rgba(120,90,50,.22)'},
    fd:"'Aref Ruqaa',serif", fb:"'Noto Kufi Arabic',sans-serif", img:'table',
    tag:'دعوة فرح', note:'ورق مخطوط وزهور مجففة' },

  { id:'mashrabiya', nm:'مشربية', cat:'اجمد اشكال', price:300, lay:'window', cov:'shutter', body:'cards',
    p:{bg:'#1c1208', ink:'#f0dcb6', ac:'#e0b26e', sf:'rgba(224,178,110,.1)', line:'rgba(224,178,110,.26)'},
    fd:"'Aref Ruqaa',serif", fb:"'Noto Kufi Arabic',sans-serif", img:'arch',
    tag:'دعوة فرح', note:'نافذة مشربية وصورة من وراها' },

  { id:'nour', nm:'ليلة الفرح والنور', cat:'اجمد اشكال', price:300, lay:'mosaic', cov:'lantern', body:'cards',
    p:{bg:'#05061a', ink:'#fdf3d4', ac:'#e0b556', sf:'rgba(224,181,86,.1)', line:'rgba(224,181,86,.26)'},
    fd:"'Aref Ruqaa',serif", fb:"'Noto Kufi Arabic',sans-serif", img:'hall',
    tag:'دعوة فرح', note:'قوس فسيفساء وفوانيس بتتحرك' },

  { id:'bahr', nm:'فرح تحت البحر', cat:'اجمد اشكال', price:300, lay:'sea', cov:'bubbles', body:'cards',
    p:{bg:'#021a20', ink:'#e6fbfe', ac:'#4fb3c4', sf:'rgba(79,179,196,.12)', line:'rgba(79,179,196,.28)'},
    fd:"'IBM Plex Sans Arabic',sans-serif", fb:"'IBM Plex Sans Arabic',sans-serif", img:'couple',
    tag:'دعوة فرح', note:'عالم تحت البحر بفقاعات' },

  { id:'retro', nm:'تفاعل خاص جداً', cat:'اجمد اشكال', price:300, lay:'poster', cov:'iris', body:'cards',
    p:{bg:'#2a1409', ink:'#f7d9a8', ac:'#f0a24a', sf:'rgba(240,162,74,.12)', line:'rgba(240,162,74,.3)'},
    fd:"'Reem Kufi',sans-serif", fb:"'IBM Plex Sans Arabic',sans-serif", img:'hall',
    tag:'دعوة فرح', note:'بوستر ريترو برتقالي بحروف كبيرة' },

  { id:'saher', nm:'ليلة سحرية', cat:'اجمد اشكال', price:300, lay:'gilt', cov:'veil', body:'cards',
    p:{bg:'#050403', ink:'#f5ead0', ac:'#c8a860', sf:'rgba(200,168,96,.09)', line:'rgba(200,168,96,.26)'},
    fd:"'Aref Ruqaa',serif", fb:"'Noto Kufi Arabic',sans-serif", img:'couple',
    tag:'دعوة فرح', note:'برواز ذهبي مزخرف وضوء مسرحي' },

  { id:'moghamra', nm:'كتاب مغامراتنا', cat:'اجمد اشكال', price:500, lay:'book', cov:'page', body:'chapters',
    p:{bg:'#e6d3ac', ink:'#4a2f1c', ac:'#c0563c', sf:'rgba(192,86,60,.08)', line:'rgba(90,58,34,.24)'},
    fd:"'Aref Ruqaa',serif", fb:"'Noto Kufi Arabic',sans-serif", img:'hero',
    tag:'دعوة فرح', note:'كتاب مخيط وبالونات وصفحة بتتقلب' }
];

var DATA = {
  g: 'محمد', b: 'نور',
  date: '2027-06-12T19:00:00',
  arDate: '١٢ يونيو ٢٠٢٧',
  day: 'السبت',
  time: '٧ مساءً',
  venue: 'قاعة الأندلس — مدينة نصر، القاهرة',
  mapUrl: 'https://maps.google.com/?q=Al-Andalus+Hall+Nasr+City+Cairo',
  verse: 'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً',
  verseRef: 'الروم ٢١',
  prog: [['٧:٠٠ م','استقبال الضيوف'],['٨:٠٠ م','الزفة والدخول'],['٩:٠٠ م','العشاء'],['١١:٠٠ م','الحلويات والصور']],
  thanks: [['أحمد سامي','مبروك يا محمد، ربنا يسعدكم'],['سارة فؤاد','ألف مبروك يا نور ❤'],['خالد ومريم','فرح سعيد يا رب']]
};

function pad(n){ return n < 10 ? '0' + n : '' + n; }

function renderCover(d){
  var p = d.p, img = IMG[d.img] || IMG.couple;
  var nm = '<div class="nm">' + DATA.g + '<i>و</i>' + DATA.b + '</div>';
  var dt = '<div class="dt">' + DATA.day + ' — ' + DATA.arDate + '<br>' + DATA.time + '</div>';
  switch(d.lay){
    case 'frame': return '<div class="cv cv-frame">' +
      '<div class="brz"><img src="' + img + '" alt=""></div>' +
      '<div class="cap"><span class="tag">' + d.tag + '</span>' + nm + dt + '</div>' +
      '<div class="strip"><div><b>التاريخ</b>' + DATA.arDate + '</div><div><b>المكان</b>قاعة الأندلس</div><div><b>الدعوة</b>دعوة فرح</div></div>' +
      '</div>';
    case 'arch': return '<div class="cv cv-arch">' +
      '<div class="archwrap"><div class="wist l">' + wistDots(9) + '</div><div class="wist r">' + wistDots(9) + '</div>' +
      '<div class="arch"><img src="' + img + '" alt=""></div></div>' +
      '<div class="cap"><div class="ey">بسم الله الرحمن الرحيم</div>' + nm + '<div class="sprig"></div>' + dt + '</div></div>';
    case 'ticket': return '<div class="cv cv-ticket">' +
      '<div class="tk"><span class="num">Nº 00' + (d.price === 500 ? '2' : '7') + '</span>' +
      '<div class="moon"><img src="' + img + '" alt=""></div>' +
      '<div class="tear"></div><div class="cap" style="text-align:center;padding-bottom:14px">' + nm + dt + '</div>' +
      '<div class="stubs"><div><b>الوقت</b>' + DATA.time + '</div><div><b>اليوم</b>' + DATA.day + '</div><div><b>الدخول</b>٧:٠٠ م</div></div>' +
      '<span class="hole l"></span><span class="hole r"></span></div></div>';
    case 'paper': return '<div class="cv cv-paper">' + driedFlowers('tl') + driedFlowers('br') +
      '<div class="snap"><img src="' + img + '" alt=""><span></span></div>' +
      '<div class="ey">بسم الله الرحمن الرحيم</div>' + nm + '<div class="rule"></div>' + dt +
      '<p style="margin-top:14px;font-size:11.5px;opacity:.75;font-family:\'Aref Ruqaa\',serif">يسعدنا حضوركم</p></div>';
    case 'window': return '<div class="cv cv-win">' +
      '<div class="behind"><img src="' + img + '" alt=""></div><div class="lat"></div>' +
      '<div class="brass">✦</div>' +
      '<div class="plaque">' + nm + dt + '</div></div>';
    case 'mosaic': return '<div class="cv cv-mos">' +
      '<div class="stars"></div>' +
      '<div class="lan l1"><i></i></div><div class="lan l2"><i></i></div><div class="lan l3"><i></i></div>' +
      '<div class="mosarch"><img src="' + img + '" alt=""></div>' +
      '<div class="cap"><div class="ey">ليلة الفرح والنور</div>' + nm + dt + '</div></div>';
    case 'sea': return '<div class="cv cv-sea">' + bubbles() +
      '<div class="med"><img src="' + img + '" alt=""></div>' +
      '<div class="cap"><div class="ey">دعوة فرح</div>' + nm + dt + '</div><div class="coral"></div></div>';
    case 'poster': return '<div class="cv cv-post">' +
      '<div class="sun"></div><div class="mts"></div><div class="horizon"></div><div class="halo"></div>' +
      '<span class="stamp">فرح ٢٠٢٧</span>' +
      '<div class="typo"><div class="big">أجمل<br>يوم</div></div>' +
      '<div class="ribbon">' + nm + dt + '</div></div>';
    case 'gilt': return '<div class="cv cv-gilt"><div class="spot"></div>' +
      '<div class="gf"><img src="' + img + '" alt=""></div>' +
      '<div class="cap"><div class="orn">✦</div>' + nm + '<div class="orn">✦</div>' + dt + '</div></div>';
    case 'book': return '<div class="cv cv-book"><div class="stitch"></div>' +
      '<div class="lab"><div class="ball">' + balloonDots() + '</div>' +
      '<div class="snap"><img src="' + img + '" alt=""></div>' + nm +
      '<div class="ey" style="margin-top:10px">كتاب مغامراتنا</div>' + dt + '</div></div>';
  }
  return '<div class="cv">' + nm + '</div>';
}

function wistDots(n){ var s = ''; for (var i = 0; i < n; i++){ s += '<i style="top:' + (i * 26 + (i % 3) * 7) + 'px;right:' + (i % 4) * 16 + 'px"></i>'; } return s; }
function balloonDots(){ var c = ['#c0563c','#e0b556','#4f8f7a','#c77b9a','#6d8fc0'], s = '';
  for (var i = 0; i < 5; i++){ s += '<i style="background:' + c[i] + ';top:' + (i * 15) + 'px;right:' + (i % 3) * 18 + 'px"></i>'; } return s; }
function driedFlowers(pos){ return '<svg class="flw ' + pos + '" viewBox="0 0 130 170" fill="none">' +
  '<path d="M10 160 C40 120 60 80 70 20" stroke="#b9a17a" stroke-width="1.2"/>' +
  '<path d="M30 140 C60 120 80 90 96 46" stroke="#b9a17a" stroke-width="1"/>' +
  '<g fill="#c9b48e"><circle cx="70" cy="22" r="7"/><circle cx="96" cy="44" r="6"/><circle cx="40" cy="118" r="5"/><circle cx="62" cy="88" r="5.5"/><circle cx="24" cy="146" r="4.5"/><circle cx="82" cy="66" r="4"/></g>' +
  '<g fill="#a89372" opacity=".85"><ellipse cx="52" cy="104" rx="7" ry="3.6" transform="rotate(-32 52 104)"/><ellipse cx="78" cy="34" rx="6" ry="3" transform="rotate(28 78 34)"/><ellipse cx="34" cy="130" rx="6" ry="3" transform="rotate(-20 34 130)"/></g></svg>'; }
function bubbles(){ var s = '', a = [[8,18,1],[22,12,2],[38,20,1],[54,10,3],[68,16,2],[82,22,1],[92,14,2]];
  a.forEach(function(b, i){ s += '<span class="bub" style="left:' + b[0] + '%;width:' + (8 + b[1]) + 'px;height:' + (8 + b[1]) + 'px;bottom:-40px;animation-duration:' + (7 + i) + 's;animation-delay:' + (i * 0.9) + 's"></span>'; }); return s; }

function renderBody(d){
  var rows = DATA.prog.map(function(r){ return '<div class="row"><span>' + r[1] + '</span><span class="tm">' + r[0] + '</span></div>'; }).join('');
  var mom = ['couple','hall','hands','table'].map(function(k){ return '<img src="' + IMG[k] + '" alt="">'; }).join('');
  var thanks = DATA.thanks.map(function(t){ return '<div class="gift" style="display:block"><b>' + t[0] + '</b><span style="opacity:.8">' + t[1] + '</span></div>'; }).join('');
  return '' +
    '<div class="sec"><h4>الآية</h4><p style="font-family:\'Aref Ruqaa\',serif;font-size:14.5px;line-height:2.3">' + DATA.verse + '</p>' +
      '<p style="font-size:10.5px;opacity:.55;margin-top:8px">' + DATA.verseRef + '</p></div>' +
    '<div class="sec"><h4>الوقت الباقي</h4><div class="cd" id="cd"><div><b>—</b><span>يوم</span></div><div><b>—</b><span>ساعة</span></div><div><b>—</b><span>دقيقة</span></div><div><b>—</b><span>ثانية</span></div></div></div>' +
    '<div class="sec"><h4>لحظات مميزة</h4><div class="mom">' + mom + '</div></div>' +
    '<div class="sec"><h4>برنامج اليوم</h4>' + rows + '</div>' +
    '<div class="sec"><h4>المكان</h4><div class="map"><span class="pin">◉</span><b>' + DATA.venue + '</b>' +
      '<a class="btn" href="' + DATA.mapUrl + '" target="_blank" rel="noopener">افتح في الخرائط</a></div></div>' +
    '<div class="sec"><h4>تأكيد الحضور</h4><p>يسعدنا نعرف لو هتيجي، اضغط تحت وأكد معانا.</p><button class="btn">أكد حضورك</button></div>' +
    '<div class="sec"><h4>المباركات</h4>' + thanks + '</div>' +
    '<div class="ft"><b>' + DATA.g + ' و' + DATA.b + '</b>' + DATA.arDate + '</div>';
}

function renderInvite(d){
  var p = d.p;
  var st = '--bg:' + p.bg + ';--ink:' + p.ink + ';--ac:' + p.ac + ';--sf:' + p.sf + ';--line:' + p.line + ';--fd:' + d.fd + ';--fb:' + d.fb;
  return '<div class="inv sk-' + d.body + '" style="' + st + '">' + renderCover(d) + renderBody(d) + '</div>';
}

/* ===== opener ===== */
function renderOpener(d){
  var img = IMG[d.img] || IMG.couple, inner = '';
  var tip = '<div class="tip"><b>افتح الدعوة</b><span class="go">اضغط للفتح</span></div>';
  if (d.cov === 'curtain') inner = '<div class="cur l"></div><div class="cur r"></div>';
  else if (d.cov === 'envelope') inner = '<div class="flap"></div>';
  else if (d.cov === 'shutter') inner = '<div class="shut"><i></i><i></i><i></i><i></i><i></i><i></i></div>';
  else if (d.cov === 'iris') inner = '<div class="iris"></div>';
  else if (d.cov === 'page') inner = '<div class="page"></div>';
  else if (d.cov === 'veil') inner = '<div class="veil"></div>';
  else if (d.cov === 'seal') inner = '<div class="seal">✦</div>';
  else if (d.cov === 'petals'){ inner = ''; for (var i = 0; i < 14; i++){ inner += '<span class="petal" style="left:' + (i * 7 + 4) + '%;top:0;animation-delay:' + (i * 0.35) + 's"></span>'; } }
  else if (d.cov === 'lantern') inner = '';
  else if (d.cov === 'bubbles') inner = '';
  if (d.cov === 'door') inner = '<div class="pnl l" style="left:0;background-image:url(' + img + ')"></div><div class="pnl r" style="right:0;background-image:url(' + img + ')"></div>';
  return '<div class="op" id="op" data-cov="' + d.cov + '">' +
    '<div class="art" style="background-image:url(' + img + ')"></div>' + inner + tip + '</div>';
}

function mountOpener(){
  var op = document.getElementById('op'); if (!op) return;
  var open = function(){ op.classList.add('go'); setTimeout(function(){ op.style.transition = 'opacity .5s'; op.style.opacity = '0'; setTimeout(function(){ op.remove(); }, 520); }, 780); };
  op.addEventListener('click', open);
  setTimeout(open, 2600);
}

/* ===== countdown ===== */
function tick(){
  var el = document.getElementById('cd'); if (!el) return;
  var t = new Date(DATA.date).getTime() - Date.now(); if (t < 0) t = 0;
  var dd = Math.floor(t / 864e5), hh = Math.floor(t % 864e5 / 36e5), mm = Math.floor(t % 36e5 / 6e4), ss = Math.floor(t % 6e4 / 1e3);
  var b = el.querySelectorAll('b');
  b[0].textContent = dd; b[1].textContent = pad(hh); b[2].textContent = pad(mm); b[3].textContent = pad(ss);
}

/* ===== catalogue ===== */
function renderCat(){
  var cats = ['الكل','اجمد اشكال','كلاسيك','مصري','رسوم متحركة','سينما','عيد ميلاد'];
  var chips = cats.map(function(c, i){ return '<button class="chip' + (i === 0 ? ' on' : '') + '" data-c="' + c + '">' + c + '</button>'; }).join('');
  var cards = DES.map(function(d){
    return '<div class="card" data-h="?d=' + d.id + '"><div class="thumb"><span class="badge">' + d.cat + '</span>' +
      '<div class="stage">' + renderInvite(d) + '</div></div>' +
      '<div class="meta"><b>' + d.nm + '</b><span>' + d.note + '</span><div class="pr">' + d.price + ' ج.م · شوف الدعوة</div></div></div>';
  }).join('');
  document.getElementById('app').innerHTML =
    '<div class="cat"><h1>مكتبة التصميمات</h1>' +
    '<p class="sub">' + DES.length + ' تصميم — كل تصميم لوحة كاملة بفكرتها وأنيميشن غلافها الخاص.</p>' +
    '<div class="chips">' + chips + '</div><div class="grid" id="grid">' + cards + '</div></div>';
  document.querySelectorAll('#grid > .card').forEach(function(c){
    c.addEventListener('click', function(){ location.href = c.dataset.h; });
  });
  document.querySelectorAll('.chip').forEach(function(b){
    b.addEventListener('click', function(){
      document.querySelectorAll('.chip').forEach(function(x){ x.classList.remove('on'); });
      b.classList.add('on');
      var c = b.dataset.c;
      document.querySelectorAll('.card').forEach(function(card, i){
        card.style.display = (c === 'الكل' || DES[i].cat === c) ? '' : 'none';
      });
    });
  });
}

(function(){
  var host = document.getElementById('app');
  if (!host) return;                       /* الصفحة دي مش معرض تصميمات */
  var id = new URLSearchParams(location.search).get('d');
  if (!id){ renderCat(); return; }
  var d = DES.filter(function(x){ return x.id === id; })[0] || DES[0];
  host.innerHTML = renderInvite(d) + renderOpener(d);
  mountOpener(); tick(); setInterval(tick, 1000);
})();
