(function(){
'use strict';
var EX=Z.EX, C=window.CATALOG, root=document.getElementById('catalog'), items=[], n=0;
var DAYN=['Пн','Ср','Пт'];
function dose(e){
  var d = e.time ? e.time+' сек' : (e.reps ? e.reps[0]+'–'+e.reps[2]+' раз' : '8–12 раз');
  var each = e.each || (e.sided ? 'ногой' : '');
  return d+(each?' каждой '+each:'');
}
function li(a){ return a.map(function(h){return '<li>'+h+'</li>';}).join(''); }
var html='';
C.groups.forEach(function(g){
  html+='<section><h2>'+g.title+'</h2><div class="cat">';
  g.keys.forEach(function(k){
    var e=EX[k]; n++;
    var days=Z.DAYS.map(function(d,i){return d.ex.indexOf(k)>=0?DAYN[i]:null;}).filter(Boolean);
    html+='<article class="card"><div class="top"><span>Рис. '+n+' · '+(e.stars===2?'★★ посложнее':'★ лёгкое')+'</span>'+
      (days.length?'<span class="inday">в занятии: '+days.join(', ')+'</span>':'')+'</div><div class="in">'+
      '<h3>'+e.name+'</h3><div class="dose">Норма: '+dose(e)+'</div>'+
      '<div class="fig"><span class="cue"></span><svg viewBox="0 0 300 275" data-k="'+k+'" role="img" aria-label="'+e.name+'"></svg></div>'+
      (e.bandHow?'<div class="bandhow"><b>Как взять ленту: </b>'+e.bandHow+'</div>':'')+
      '<div class="cues"><div class="yes"><b>✔ Делать</b><ul>'+li(e.yes)+'</ul></div><div class="no"><b>✘ Не делать</b><ul>'+li(e.no)+'</ul></div></div>'+
      '</div></article>';
  });
  html+='</div></section>';
});
root.innerHTML=html;
[].forEach.call(root.querySelectorAll('svg[data-k]'),function(svg){
  var it={svg:svg,e:EX[svg.dataset.k],cue:svg.parentNode.querySelector('.cue'),vis:true,last:''};
  items.push(it); svg._it=it;
});
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){ es.forEach(function(x){ x.target._it.vis=x.isIntersecting; }); },{rootMargin:'100px'});
  items.forEach(function(it){ it.vis=false; io.observe(it.svg); });
}
function frame(now){
  items.forEach(function(it){
    if(!it.vis && it.drawn) return;
    var ph=(now/1000/(it.e.period||5))%1;
    it.svg.innerHTML=Z.draw(it.e,Z.tOf(ph),false,3); it.drawn=true;
    var c=(it.e.cue||['Усилие — ВЫДОХ','Возврат — ВДОХ'])[ph<.5?0:1];
    if(c!==it.last){ it.cue.textContent=c; it.last=c; }
  });
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
})();
