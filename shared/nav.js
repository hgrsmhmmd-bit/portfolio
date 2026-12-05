/* Hager Sameh — shared bits for every page:
   1) quick navigation bar (bottom of the screen)   2) AR/EN language switch
   3) the "princess" fonts                           4) the magic-wand cursor (always on top)
   Include on every page:  <script src="shared/nav.js"></script>
   - Two languages in HTML:  <span data-l="en">Hello</span><span data-l="ar">أهلًا</span>
   - In JS: HS.lang ('en'|'ar'), HS.t({en:'..',ar:'..'}), listen with addEventListener('hslang', e=>...)
   - <body data-nav="compact"> shows only a round menu button at the top (used by the game page). */
(function(){
  var KEY='hs-lang';
  var here=(location.pathname.split('/').pop()||'index.html').toLowerCase();
  var base=(document.currentScript&&document.currentScript.getAttribute('data-base'))||'';
  /* Every new visit starts in English (her choice). A switch to Arabic is kept
     only while the visitor moves between pages in the same visit. */
  function get(){try{var v=sessionStorage.getItem(KEY);if(v==='ar'||v==='en')return v}catch(e){}
    return 'en'}
  var HS=window.HS={lang:get(),t:function(o){return o?(o[HS.lang]!=null?o[HS.lang]:o.en):''}};
  HS.setLang=function(l){HS.lang=l;try{sessionStorage.setItem(KEY,l)}catch(e){}apply();
    window.dispatchEvent(new CustomEvent('hslang',{detail:l}))};
  function apply(){var r=document.documentElement;r.lang=HS.lang;r.dir=HS.lang==='ar'?'rtl':'ltr';
    var b=document.getElementById('hsLang');if(b){b.textContent=HS.lang==='ar'?'EN':'ع';
      b.setAttribute('aria-label',HS.lang==='ar'?'Switch to English':'التحويل للعربي')}
    document.querySelectorAll('[data-ph-en]').forEach(function(el){el.placeholder=el.getAttribute('data-ph-'+HS.lang)||''});}
  apply();

  /* ---------- fonts: a fairy-tale pair for each language ---------- */
  var fl=document.createElement('link');fl.rel='stylesheet';
  fl.href='https://fonts.googleapis.com/css2?family=Aref+Ruqaa:wght@400;700&family=El+Messiri:wght@400;500;600;700&family=Lora:ital,wght@0,400;0,500;0,600;1,400&family=Bodoni+Moda:ital,opsz,wght@1,6..96,400;1,6..96,600&family=Cinzel:wght@500;700&display=swap';
  document.head.appendChild(fl);

  var css=`
:root{--display:"Bodoni Moda",Didot,Georgia,serif;--body:"Lora",Georgia,serif;--ar:"El Messiri","Readex Pro",Tahoma,sans-serif;
  --ar-display:"Aref Ruqaa","El Messiri",serif;--f-body:"Lora",Georgia,serif;--f-display:"El Messiri",Georgia,serif}
html[lang=ar]{--f-body:"El Messiri",Tahoma,sans-serif}
html[lang=ar] body{font-family:var(--ar)!important}
html:not([lang=ar]) body{font-family:var(--body)}
/* Arabic titles in Ruqaa calligraphy */
html[lang=ar] h1,html[lang=ar] .name,html[lang=ar] .lead,html[lang=ar] .role,html[lang=ar] .catname,html[lang=ar] .bhead h2,
html[lang=ar] .letter h2,html[lang=ar] .story h3,html[lang=ar] .cover-in h2,html[lang=ar] .panel h1,html[lang=ar] .libcard h3,
html[lang=ar] .hall h1,html[lang=ar] .tv-bar h3,html[lang=ar] footer .name,html[lang=ar] .tool h3,html[lang=ar] .card h3.t{
  font-family:var(--ar-display)!important;font-style:normal!important;font-weight:700!important;letter-spacing:0!important}
html[lang=ar] .lead{font-weight:400!important}
html[lang=ar] [data-l=en],html:not([lang=ar]) [data-l=ar]{display:none!important}

/* ---------- bottom navigation ---------- */
.hsnav{position:fixed;z-index:90;bottom:calc(14px + env(safe-area-inset-bottom,0px));left:50%;transform:translateX(-50%);
  display:flex;align-items:center;gap:4px;padding:5px;border-radius:999px;
  background:rgba(6,11,26,.78);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);
  border:1px solid rgba(212,171,87,.5);box-shadow:0 14px 40px -10px #000d;
  font-family:var(--body);max-width:calc(100vw - 24px)}
html[lang=ar] .hsnav{font-family:var(--ar)}
.hsnav a,.hsnav button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:7px;
  padding:9px 15px;border-radius:999px;color:#d3dbec;font-size:14px;line-height:1;white-space:nowrap;transition:background .25s,color .25s}
.hsnav a:hover,.hsnav button:hover{background:rgba(212,171,87,.14);color:#fff}
.hsnav a:focus-visible,.hsnav button:focus-visible{outline:2px solid #d4ab57;outline-offset:2px}
.hsnav a.on{background:#d4ab57;color:#0b1430;font-weight:600}
.hsnav svg{width:17px;height:17px;flex:none}
.hsnav .home{font-family:"Cinzel",Georgia,serif;font-weight:700;letter-spacing:.08em;color:#d4ab57;padding:9px 12px}
.hsnav .lang{border:1px solid rgba(212,171,87,.5);color:#d4ab57;font-weight:600;min-width:38px;justify-content:center;font-family:"El Messiri",serif}
.hsnav .sep{width:1px;height:20px;background:rgba(212,171,87,.3);margin:0 2px}
@media (max-width:720px){
  .hsnav{bottom:0;left:0;right:0;transform:none;justify-content:space-between;gap:0;border-radius:18px 18px 0 0;border-bottom:0;
    padding:6px max(6px,env(safe-area-inset-right,0px)) calc(6px + env(safe-area-inset-bottom,0px)) max(6px,env(safe-area-inset-left,0px));max-width:none}
  .hsnav a,.hsnav button{flex-direction:column;gap:4px;padding:8px 4px;font-size:11px;border-radius:14px;flex:1;justify-content:center;min-width:0}
  .hsnav .home{font-size:14px;flex:0 0 auto;padding:8px 8px}
  .hsnav .lang{flex:0 0 auto;padding:8px 10px;font-size:13px;align-self:center}
  .hsnav .sep{display:none}
  .hsnav span{max-width:100%;overflow:hidden;text-overflow:ellipsis}
}
body:not([data-nav=compact]){padding-bottom:calc(92px + env(safe-area-inset-bottom,0px))!important}

/* compact mode (game page): a round menu button at the top */
.hsnav.compact{top:calc(10px + env(safe-area-inset-top,0px));bottom:auto;left:auto;right:max(12px,env(safe-area-inset-right,0px));transform:none;padding:0;border-radius:50%;background:none;border:0;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none}
html[lang=ar] .hsnav.compact{right:auto;left:max(12px,env(safe-area-inset-left,0px))}
@media (max-width:720px){.hsnav.compact{left:auto;right:max(12px,env(safe-area-inset-right,0px));border-radius:50%;padding:0}html[lang=ar] .hsnav.compact{right:auto;left:max(12px,env(safe-area-inset-left,0px))}}
.hsmenu-btn{all:unset;cursor:pointer;width:42px;height:42px;border-radius:50%;display:grid;place-items:center;
  background:rgba(6,11,26,.8);border:1px solid #d4ab57;color:#d4ab57;box-shadow:0 6px 18px -6px #000c}
.hsmenu-btn svg{width:20px;height:20px}
.hssheet{position:fixed;z-index:95;inset:0;background:rgba(3,6,15,.6);display:flex;justify-content:flex-end;align-items:flex-start;
  padding:calc(64px + env(safe-area-inset-top,0px)) max(12px,env(safe-area-inset-right,0px)) 12px}
.hssheet[hidden]{display:none}
html[lang=ar] .hssheet{justify-content:flex-start;padding-left:max(12px,env(safe-area-inset-left,0px))}
.hssheet nav{display:grid;gap:4px;padding:8px;border-radius:20px;background:#0b1430;border:1px solid rgba(212,171,87,.5);min-width:210px;box-shadow:0 20px 50px -10px #000}
.hssheet a,.hssheet button{all:unset;cursor:pointer;display:flex;gap:10px;align-items:center;padding:12px 14px;border-radius:12px;color:#e9eef7;font-size:16px}
.hssheet a:hover,.hssheet button:hover{background:rgba(212,171,87,.14)}
.hssheet a.on{color:#d4ab57}
.hssheet svg{width:18px;height:18px}

/* ---------- magic wand cursor: always the top-most thing ---------- */
html.wand-on,html.wand-on *{cursor:none!important}
.hswand{position:fixed;left:0;top:0;width:110px;height:auto;z-index:2147483646;pointer-events:none;opacity:0;
  transform-origin:75px 37px;transition:opacity .3s;will-change:transform;filter:drop-shadow(0 0 10px rgba(160,220,255,.35))}
html.wand-on .hswand{opacity:1}
.hswand.cast{filter:drop-shadow(0 0 18px rgba(255,246,224,.85))}
.hsspark{position:fixed;left:0;top:0;z-index:2147483645;pointer-events:none;width:10px;height:10px;margin:-5px 0 0 -5px;
  background:#fff6e0;clip-path:polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%);animation:hsspark .9s ease-out forwards}
.hsspark.b{background:#9fd8ff}.hsspark.p{background:#c9b8ff}
@keyframes hsspark{to{opacity:0;transform:translate(var(--dx),var(--dy)) scale(.2) rotate(90deg)}}
`;
  var I={
    about:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
    projects:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 4h4v16H4zM10 4h4v16h-4z"/><path d="M16.5 5.2l3.8-1 3.7 15.5-3.8 1z" transform="translate(-2 0)"/></svg>',
    templates:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 4.6L18.5 9l-4.7 1.4L12 15l-1.8-4.6L5.5 9l4.7-1.4z"/><path d="M18 15l.8 2.2L21 18l-2.2.8L18 21l-.8-2.2L15 18l2.2-.8z"/></svg>',
    contact:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/></svg>',
    menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>'
  };
  var LINKS=[
    ['about.html','about','About me','مين أنا'],
    ['library.html','projects','Projects','مشروعاتي'],
    ['templates.html','templates','Templates','قوالب'],
    ['contact.html','contact','Contact','تواصل معايا']
  ];
  function link(l){return '<a href="'+base+l[0]+'" class="'+(here===l[0]?'on':'')+'"'+(here===l[0]?' aria-current="page"':'')+'>'+I[l[1]]+
    '<span data-l="en">'+l[2]+'</span><span data-l="ar">'+l[3]+'</span></a>'}

  function wand(){
    var w=document.createElement('img');w.className='hswand';w.src=base+'wand.webp';w.alt='';w.width=110;w.height=122;
    document.body.appendChild(w);
    var root=document.documentElement,calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
    var HX=75,HY=37,x=-200,y=-200,px=x,tilt=0,last=0,alive=0;
    addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;
      root.classList.add('wand-on');x=e.clientX;y=e.clientY;var t=performance.now();
      if(!calm&&t-last>28&&alive<45){last=t;spark(x,y)}},{passive:true});
    document.addEventListener('mouseleave',function(){root.classList.remove('wand-on')});
    addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;w.classList.add('cast');if(!calm)for(var i=0;i<10;i++)spark(x,y,true)});
    addEventListener('pointerup',function(){w.classList.remove('cast')});
    function spark(sx,sy,burst){var s=document.createElement('i');alive++;s.className='hsspark '+['','b','p'][Math.random()*3|0];
      var a=Math.random()*Math.PI*2,r=(burst?40:14)+Math.random()*(burst?40:22);
      s.style.left=sx+'px';s.style.top=sy+'px';s.style.setProperty('--dx',Math.cos(a)*r+'px');s.style.setProperty('--dy',Math.sin(a)*r+(burst?0:16)+'px');
      var k=.5+Math.random()*.9;s.style.width=s.style.height=10*k+'px';document.body.appendChild(s);
      s.addEventListener('animationend',function(){s.remove();alive--})}
    (function loop(){var v=x-px;px=x;tilt+=((Math.max(-18,Math.min(18,v*.8)))-tilt)*.15;
      w.style.transform='translate('+(x-HX)+'px,'+(y-HY)+'px) rotate('+(calm?0:tilt)+'deg)';requestAnimationFrame(loop)})();
  }

  function build(){
    var st=document.createElement('style');st.textContent=css;document.body.appendChild(st);
    var compact=document.body.getAttribute('data-nav')==='compact';
    var n=document.createElement('div');n.className='hsnav'+(compact?' compact':'');n.setAttribute('role','navigation');n.setAttribute('aria-label','Site');
    if(compact){
      n.innerHTML='<button class="hsmenu-btn" id="hsMenuBtn" aria-label="Menu" aria-expanded="false">'+I.menu+'</button>';
      var sh=document.createElement('div');sh.className='hssheet';sh.hidden=true;
      sh.innerHTML='<nav><a href="'+base+'index.html"><b style="font-family:Cinzel,serif;color:#d4ab57">HS</b><span data-l="en">Home</span><span data-l="ar">الرئيسية</span></a>'+
        LINKS.map(link).join('')+'<button id="hsLang" class="lang"></button></nav>';
      document.body.appendChild(sh);
      n.querySelector('#hsMenuBtn').onclick=function(){sh.hidden=!sh.hidden;this.setAttribute('aria-expanded',String(!sh.hidden))};
      sh.addEventListener('click',function(e){if(e.target===sh)sh.hidden=true});
    }else{
      n.innerHTML='<a class="home" href="'+base+'index.html" aria-label="Home">HS</a><span class="sep"></span>'+
        LINKS.map(link).join('')+'<span class="sep"></span><button class="lang" id="hsLang"></button>';
    }
    document.body.appendChild(n);
    document.getElementById('hsLang').onclick=function(){HS.setLang(HS.lang==='ar'?'en':'ar')};
    wand();apply();
  }
  if(document.body)build();else document.addEventListener('DOMContentLoaded',build);
})();
