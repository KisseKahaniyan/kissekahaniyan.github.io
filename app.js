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

  var f=document.getElementById('f'), out=document.getElementById('out');
  function show(kind,en,hi){ out.className='msg '+kind; out.innerHTML='<span lang-en>'+en+'</span><span lang-hi>'+hi+'</span>'; }
  f.addEventListener('submit',function(e){
    e.preventDefault();
    if(f._gotcha && f._gotcha.value) return;
    var need=['name','cat','contact'], ok=need.every(function(id){ return document.getElementById(id).value.trim(); }) && (document.getElementById('handle').value.trim()||document.getElementById('yt').value.trim()) && f.querySelector('input[name=way]:checked') && document.getElementById('consent').checked;
    if(!ok){ show('err','Please fill in your name, an Instagram or YouTube profile, what you do, a way to reach you, pick how you would like to work with us, and tick the consent box.','कृपया नाम, इंस्टाग्राम या यूट्यूब प्रोफ़ाइल, आप क्या करते हैं और संपर्क भरिए, जुड़ने का तरीक़ा चुनिए और सहमति पर टिक कीजिए।'); return; }
    var ep=(window.SITE||{}).formEndpoint;
    if(!ep){ show('err','The form is not connected yet. Please come back soon.','फ़ॉर्म अभी जुड़ा नहीं है। कृपया थोड़ी देर बाद आइए।'); return; }
    var fd=new FormData(f), want=[]; f.querySelectorAll('input[name=want]:checked').forEach(function(x){want.push(x.value)});
    fd.delete('want'); fd.append('want',want.join(', ')); fd.append('_subject','KisseKahaniyan collaboration request'); fd.append('subject','KisseKahaniyan collaboration request'); fd.append('from_name','KisseKahaniyan website'); if((window.SITE||{}).accessKey) fd.append('access_key', window.SITE.accessKey);
    fetch(ep,{method:'POST',body:fd,headers:{'Accept':'application/json'}}).then(function(r){
      if(r.ok){ f.reset(); show('ok','Thank you. We have your request and will reply on the contact you gave.','धन्यवाद। आपकी रिक्वेस्ट मिल गई है। हम आपके दिए संपर्क पर जवाब देंगे।'); }
      else { show('err','Something went wrong. Please try again in a moment.','कुछ गड़बड़ हुई। कृपया थोड़ी देर में फिर कोशिश कीजिए।'); }
    }).catch(function(){ show('err','Could not send. Please check your connection and try again.','भेज नहीं सके। कृपया इंटरनेट देखकर फिर कोशिश कीजिए।'); });
  });
})();

document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-way]');if(!a)return;var r=document.querySelector('input[name=way][value="'+a.getAttribute('data-way')+'"]');if(r)r.checked=true;});
