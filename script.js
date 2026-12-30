/* Zwe Yaung Ni portfolio: interactions */
// 3D tilt on frames and cards
document.querySelectorAll('.tiltable,.tilt').forEach(function(el){
  var max=el.classList.contains('tilt')?7:12;
  el.addEventListener('mousemove',function(e){var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    el.style.transform='rotateY('+(x*max*2)+'deg) rotateX('+(-y*max*2)+'deg) translateZ(10px)'});
  el.addEventListener('mouseleave',function(){el.style.transform=''});
});
// hero parallax rig + glow follow
var rig=document.getElementById('rig'),glow=document.getElementById('glow');
window.addEventListener('mousemove',function(e){
  var x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
  rig.style.transform='rotateY('+(x*14)+'deg) rotateX('+(-y*10)+'deg)';
  glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px';
});
// lightbox
var lb=document.getElementById('lb');
document.querySelectorAll('[data-lb]').forEach(function(a){a.addEventListener('click',function(){lb.querySelector('img').src=a.querySelector('img').src;lb.classList.add('on')})});
lb.addEventListener('click',function(){lb.classList.remove('on')});
document.addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('on')});
// rising embers
(function(){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  var c=document.getElementById('embers'),g=c.getContext('2d'),W,H,P=[];
  function rs(){W=c.width=innerWidth;H=c.height=innerHeight}rs();addEventListener('resize',rs);
  function mk(){return{x:Math.random()*W,y:H+10,r:Math.random()*2.2+.4,v:Math.random()*.8+.3,d:Math.random()*2*Math.PI,g:Math.random()<.35}}
  for(var i=0;i<70;i++){var p=mk();p.y=Math.random()*H;P.push(p)}
  (function t(){g.clearRect(0,0,W,H);
    P.forEach(function(p,i){p.y-=p.v;p.d+=.02;p.x+=Math.sin(p.d)*.5;
      g.beginPath();g.arc(p.x,p.y,p.r,0,7);g.fillStyle=p.g?'rgba(243,220,154,.7)':'rgba(220,40,50,.75)';g.shadowBlur=10;g.shadowColor=p.g?'#d9b25f':'#b3121f';g.fill();
      if(p.y<-10)P[i]=mk()});
    requestAnimationFrame(t)})();
})();
