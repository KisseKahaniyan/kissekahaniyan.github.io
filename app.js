(function(){
  var body=document.body, btn=document.getElementById('lang');
  function setLang(l){ body.classList.toggle('hi', l==='hi'); document.documentElement.lang=l; btn.textContent=(l==='hi'?'English':'हिन्दी'); try{localStorage.setItem('lang',l)}catch(e){} }
  var saved='en'; try{saved=localStorage.getItem('lang')||'en'}catch(e){}
  setLang(saved); btn.addEventListener('click',function(){ setLang(body.classList.contains('hi')?'en':'hi'); });

  var grid=document.getElementById('sampleGrid');
  (window.SAMPLES||[]).forEach(function(s){
    var c=document.createElement('div'); c.className='card sample';
    var media = s.kind==='youtube'
      ? '<div class="media"><iframe src="https://www.youtube-nocookie.com/embed/'+s.id+'" title="'+s.title_en+'" loading="lazy" allowfullscreen></iframe></div>'
      : '<div class="media"><div class="soon"><b>&#9654;</b><span lang-en>Coming soon</span><span lang-hi>जल्द आ रहा है</span></div></div>';
    var yt = s.kind==='youtube' ? '<a href="https://www.youtube.com/shorts/'+s.id+'" target="_blank" rel="noopener"><span lang-en>Watch on YouTube</span><span lang-hi>यूट्यूब पर देखिए</span></a> &nbsp;&middot;&nbsp; ' : '';
    var link = yt + (s.insta ? '<a href="'+s.insta+'" target="_blank" rel="noopener"><span lang-en>Watch on Instagram</span><span lang-hi>इंस्टाग्राम पर देखिए</span></a>' : '');
    c.innerHTML = media+'<div class="meta"><div class="tag"><span lang-en>'+s.tag_en+'</span><span lang-hi>'+s.tag_hi+'</span></div><div class="t"><span lang-en>'+s.title_en+'</span><span lang-hi>'+s.title_hi+'</span></div>'+link+'</div>';
    grid.appendChild(c);
  });

  var f=document.getElementById('f'), out=document.getElementById('out'), th=document.getElementById('thanks');
  function show(kind,en,hi){ out.className='msg '+kind; out.innerHTML='<span lang-en>'+en+'</span><span lang-hi>'+hi+'</span>'; }
  function validContact(v){ v=v.trim(); return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || v.replace(/[^0-9]/g,'').length>=10; }
  function newRef(){ var s=Date.now().toString(36).slice(-3)+Math.random().toString(36).slice(2,5); return 'KK-'+s.toUpperCase(); }
  f.addEventListener('submit',function(e){
    e.preventDefault();
    if(f._gotcha && f._gotcha.value) return;
    var v=function(id){return document.getElementById(id).value.trim();};
    if(!v('name')||!(v('handle')||v('yt'))){ show('err','Please fill in your name and at least one of Instagram or YouTube.','कृपया अपना नाम और इंस्टाग्राम या यूट्यूब, कम से कम एक, भरिए।'); return; }
    if(!validContact(v('contact'))){ show('err','Please give a valid email or a WhatsApp number (10 digits or more) so we can reply.','जवाब देने के लिए सही ईमेल या व्हाट्सऐप नंबर (10 अंक या ज़्यादा) दीजिए।'); return; }
    if(!document.getElementById('consent').checked){ show('err','Please tick the consent box.','कृपया सहमति पर टिक कीजिए।'); return; }
    var ep=(window.SITE||{}).formEndpoint;
    if(!ep){ show('err','The form is not connected yet. Please come back soon.','फ़ॉर्म अभी जुड़ा नहीं है।'); return; }
    var ref=newRef(), name=v('name');
    var fd=new FormData(f), want=[]; f.querySelectorAll('input[name=want]:checked').forEach(function(x){want.push(x.value)});
    fd.delete('want'); fd.append('want',want.join(', ')); fd.append('request_no',ref);
    var sub='KisseKahaniyan request '+ref+' - '+name; fd.append('_subject',sub); fd.append('subject',sub); fd.append('from_name','KisseKahaniyan website'); if((window.SITE||{}).accessKey) fd.append('access_key', window.SITE.accessKey);
    var btn=f.querySelector('button[type=submit]'); btn.disabled=true; show('ok','Sending...','भेज रहे हैं...');
    fetch(ep,{method:'POST',body:fd,headers:{'Accept':'application/json'}}).then(function(r){
      btn.disabled=false;
      if(r.ok){
        try{ localStorage.setItem('kk_ref',ref); }catch(e){}
        f.reset(); f.hidden=true; out.className='msg';
        th.querySelectorAll('.tn').forEach(function(n){n.textContent=name;});
        document.getElementById('refno').textContent=ref; document.getElementById('trackLink').href='track.html?ref='+ref;
        th.hidden=false; th.scrollIntoView({behavior:'smooth',block:'center'}); th.focus();
      } else { show('err','Something went wrong, your request was NOT sent. Please try again in a moment, or message us on Instagram.','कुछ गड़बड़ हुई, आपकी रिक्वेस्ट नहीं गई। थोड़ी देर में फिर कोशिश कीजिए या इंस्टाग्राम पर मैसेज कीजिए।'); }
    }).catch(function(){ btn.disabled=false; show('err','Could not send, your request was NOT sent. Please check your connection and try again.','भेज नहीं सके, आपकी रिक्वेस्ट नहीं गई। इंटरनेट देखकर फिर कोशिश कीजिए।'); });
  });
})();

document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-way]');if(!a)return;var r=document.querySelector('input[name=way][value="'+a.getAttribute('data-way')+'"]');if(r)r.checked=true;});
