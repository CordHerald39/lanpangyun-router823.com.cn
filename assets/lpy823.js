
(function(){
  var overlay=document.getElementById('popup-overlay');
  if(!overlay){return;}
  document.documentElement.classList.add('lpy823-noscroll');
  document.body.classList.add('lpy823-noscroll');
  function close(){
    if(overlay.parentNode){overlay.parentNode.removeChild(overlay);}
    document.documentElement.classList.remove('lpy823-noscroll');
    document.body.classList.remove('lpy823-noscroll');
  }
  var btn=overlay.querySelector('.popup-close');
  if(btn){btn.addEventListener('click',close);}
  overlay.addEventListener('click',function(e){if(e.target===overlay){close();}});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){close();}});
  var img=overlay.querySelector('.popup-image');
  if(img){
    img.addEventListener('error',function(){
      /* 本地图片缺失时用内联 SVG 兜底，避免弹窗出现破图 */
      img.onerror=null;
      img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="300" viewBox="0 0 1200 300">'+
        '<rect width="1200" height="300" fill="#0b2749"/><circle cx="1010" cy="60" r="150" fill="#1f6feb" opacity="0.28"/>'+
        '<text x="56" y="118" fill="#ffffff" font-size="54" font-family="Microsoft YaHei,PingFang SC,sans-serif" font-weight="700">蓝胖云 专线加速</text>'+
        '<text x="56" y="176" fill="#c6dbfb" font-size="26" font-family="Microsoft YaHei,PingFang SC,sans-serif">IEPL 专线 · Clash 订阅 · 晚高峰实测可用</text></svg>'
      );
    });
  }
})();


(function(){
  var links=[].slice.call(document.querySelectorAll('.lpy823-toc__list a'));
  if(!links.length||!('IntersectionObserver' in window)){return;}
  var map={};
  links.forEach(function(a){
    var h=a.getAttribute('href')||'';
    var id=h.replace('#','');
    var el=id&&document.getElementById(id);
    if(el){map[id]=a;}
  });
  var obs=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(!en.isIntersecting){return;}
      links.forEach(function(a){a.style.background='';a.style.color='';});
      var a=map[en.target.id];
      if(a){a.style.background='#e8f1fb';a.style.color='#123a6b';}
    });
  },{rootMargin:'-12% 0px -70% 0px'});
  Object.keys(map).forEach(function(id){obs.observe(document.getElementById(id));});
})();
