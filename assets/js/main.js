
(function(){
  var b=document.querySelector('[data-burger]'), d=document.querySelector('[data-drawer]');
  if(b&&d){
    function set(open){
      d.classList.toggle('is-open',open);
      b.setAttribute('aria-expanded',open?'true':'false');
      document.body.style.overflow=open?'hidden':'';
      if(open){var f=d.querySelector('a'); if(f)f.focus();}
    }
    b.addEventListener('click',function(){set(!d.classList.contains('is-open'));});
    d.addEventListener('click',function(e){if(e.target===d)set(false);});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false);});
  }

  var root=document.getElementById('calc');
  if(!root) return;
  var st={type:'trench',L:20,W:0.6,H:1.2};
  var out=root.querySelector('[data-sum]'), lines=root.querySelector('[data-lines]'), sub=root.querySelector('[data-sub]');
  function fmt(n,d){return n.toLocaleString('ru-RU',{minimumFractionDigits:d||0,maximumFractionDigits:d||0});}

  function calc(){
    var V=st.L*st.W*st.H;
    if(st.type==='pond'){
      var topL=st.L+2*st.H, topW=st.W+2*st.H;
      V=(st.H/3)*(st.L*st.W+topL*topW+Math.sqrt(st.L*st.W*topL*topW));
    }
    out.textContent=fmt(V,1)+' м³';
    if(sub){sub.textContent=(st.type==='pond')
      ? 'с откосами 1:1, зеркало '+fmt(st.L,1)+' × '+fmt(st.W,1)+' м'
      : 'дно '+fmt(st.L,1)+' × '+fmt(st.W,1)+' м, глубина '+fmt(st.H,2)+' м';}
    var rows=[['Длина',fmt(st.L,1)+' м'],['Ширина',fmt(st.W,2)+' м'],['Глубина',fmt(st.H,2)+' м'],
              ['Площадь',fmt(st.L*st.W,1)+' м²'],['Грунт',fmt(V,1)+' м³']];
    if(lines) lines.innerHTML=rows.map(function(r){return '<div><span>'+r[0]+'</span><b>'+r[1]+'</b></div>';}).join('');
  }

  Array.prototype.forEach.call(root.querySelectorAll('input[type=range]'),function(s){
    s.addEventListener('input',function(){st[s.getAttribute('data-k')]=parseFloat(s.value);calc();});
  });
  Array.prototype.forEach.call(root.querySelectorAll('.bz-chip'),function(c){
    c.addEventListener('click',function(){
      Array.prototype.forEach.call(root.querySelectorAll('.bz-chip'),function(x){x.setAttribute('aria-pressed','false');});
      c.setAttribute('aria-pressed','true');
      st.type=c.getAttribute('data-type')||st.type;
      calc();
    });
  });
  calc();

  var copy=root.querySelector('[data-copy]');
  if(copy){
    copy.addEventListener('click',function(){
      var t='Здравствуйте! Нужен мини-экскаватор в Пинске.\n'
        +'Работа: '+(st.type==='trench'?'траншея':st.type==='pit'?'котлован':'пруд')+'\n'
        +'Размеры: '+fmt(st.L,1)+' × '+fmt(st.W,2)+' м, глубина '+fmt(st.H,2)+' м\n'
        +'Объём: '+out.textContent;
      var done=function(){copy.textContent='Скопировано';setTimeout(function(){copy.textContent='Скопировать расчёт';},1800);};
      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(done,done);}
      else{var ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();
        try{document.execCommand('copy');}catch(e){}document.body.removeChild(ta);done();}
    });
  }
})();
