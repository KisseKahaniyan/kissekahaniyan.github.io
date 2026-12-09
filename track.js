(function(){
  var body=document.body, btn=document.getElementById('lang');
  function setLang(l){ body.classList.toggle('hi',l==='hi'); document.documentElement.lang=l; btn.textContent=(l==='hi'?'English':'हिन्दी'); try{localStorage.setItem('lang',l)}catch(e){} }
  var s='en'; try{s=localStorage.getItem('lang')||'en'}catch(e){} setLang(s);
  btn.addEventListener('click',function(){ setLang(body.classList.contains('hi')?'en':'hi'); });
  var STEPS=[['received','Received','मिल गई'],['reviewing','Reviewing','जाँच जारी'],['proposal','Proposal sent','प्रस्ताव भेजा'],['agreed','Agreed','सहमति हुई'],['live','Live','लाइव']];
  var ref=document.getElementById('ref'), res=document.getElementById('res');
  var q=new URLSearchParams(location.search).get('ref'); try{ q=q||localStorage.getItem('kk_ref'); }catch(e){}
  function esc(t){ return String(t||'').replace(/[&<>]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c];}); }
  function look(r){
    r=(r||'').trim().toUpperCase(); if(!r) return;
    fetch('status.json?t='+Date.now()).then(function(x){return x.json();}).then(function(d){
      var e=d[r]; res.hidden=false;
      if(!e){ res.innerHTML='<b>'+esc(r)+'</b><p><span lang-en>Not on the list yet. If you applied in the last day, check again tomorrow. Otherwise message us on Instagram with this number.</span><span lang-hi>अभी सूची में नहीं है। अगर आपने आज ही आवेदन किया है तो कल देखिए। नहीं तो इस नंबर के साथ इंस्टाग्राम पर मैसेज कीजिए।</span></p>'; return; }
      if(e.status==='closed'){ res.innerHTML='<b>'+esc(r)+'</b><p><span lang-en>We have chosen not to go ahead this time. You are welcome to apply again in a month. Thank you for your interest.</span><span lang-hi>इस बार हमने आगे न बढ़ने का फ़ैसला किया है। आप एक महीने बाद फिर आवेदन कर सकते हैं। रुचि के लिए धन्यवाद।</span></p>'; return; }
      var idx=STEPS.findIndex(function(x){return x[0]===e.status;}), h='<b>'+esc(r)+'</b><div class="steps">';
      STEPS.forEach(function(st,i){ h+='<span class="'+(i<idx?'done':i===idx?'now':'')+'"><span lang-en>'+st[1]+'</span><span lang-hi>'+st[2]+'</span></span>'; });
      h+='</div>'; if(e.updated) h+='<p><span lang-en>Updated</span><span lang-hi>अपडेट</span>: '+esc(e.updated)+'</p>';
      if(e.golive) h+='<p><b><span lang-en>Planned go-live</span><span lang-hi>लाइव होने की तारीख़</span>: '+esc(e.golive)+'</b></p>';
      if(e.note_en||e.note_hi) h+='<p><span lang-en>'+esc(e.note_en||e.note_hi)+'</span><span lang-hi>'+esc(e.note_hi||e.note_en)+'</span></p>';
      res.innerHTML=h;
    }).catch(function(){ res.hidden=false; res.textContent='Could not load. Please try again.'; });
  }
  document.getElementById('tf').addEventListener('submit',function(e){ e.preventDefault(); look(ref.value); });
  if(q){ ref.value=q; look(q); }
})();