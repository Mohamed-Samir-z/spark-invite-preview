/* Spark Invite — مخزن محلي + توست (كانوا مستخدمين في الدعوة والكارت ولوحة العروسين ومكانوش معرّفين) */
(function(){
  if(!window.SparkStore){
    window.SparkStore = {
      k: 'spark.invite.v1',
      get: function(){ try{ var v=JSON.parse(localStorage.getItem(this.k)||'{}'); return (v&&typeof v==='object')?v:{}; }catch(e){ return {}; } },
      set: function(v){ try{ localStorage.setItem(this.k, JSON.stringify(v||{})); }catch(e){} return v; }
    };
  }
  if(!window.SparkToast){
    window.SparkToast = function(msg){
      try{
        var t=document.getElementById('spark-toast');
        if(!t){
          t=document.createElement('div'); t.id='spark-toast';
          t.style.cssText='position:fixed;left:50%;bottom:96px;transform:translateX(-50%);background:#1b1712;color:#fff;padding:10px 16px;border-radius:999px;font:600 13px/1.5 system-ui,-apple-system,sans-serif;z-index:9999;opacity:0;transition:opacity .2s;pointer-events:none;max-width:80vw;text-align:center';
          document.body.appendChild(t);
        }
        t.textContent=String(msg||''); t.style.opacity='1';
        clearTimeout(window.__sparkToastT);
        window.__sparkToastT=setTimeout(function(){ t.style.opacity='0'; }, 2400);
      }catch(e){}
    };
  }
})();
