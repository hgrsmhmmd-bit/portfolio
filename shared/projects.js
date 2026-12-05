/* Hager's company projects — one list used by the home page and the journey game.
   No dates on purpose (her choice). To add a project, copy one object.
   HSProjects.open('nahda' | 'spacetoon')  opens the popup on that company. */
(()=>{
const R={sb:{en:"Storyboard",ar:"Storyboard"},art:{en:"Articulate Storyline",ar:"Articulate Storyline"},
  lead:{en:"Team lead",ar:"قيادة الفريق"},id:{en:"Instructional design",ar:"تصميم تعليمي"},wb:{en:"Whiteboard stories",ar:"قصص Whiteboard"}};
const CO={
 nahda:{name:{en:"Nahdet Misr Publishing House",ar:"دار نهضة مصر للنشر"},logo:"logos/nahdet-misr.webp",
  role:{en:"Instructional Designer",ar:"مصممة تعليمية"},
  items:[
   {icon:"🏛️",t:{en:"Ministry of Education: textbooks go digital",ar:"الوزارة: تحويل المواد للديجيتال"},
    d:{en:"Turning the Ministry of Education's printed school subjects into digital learning, lesson by lesson.",ar:"تحويل مواد وزارة التربية والتعليم المطبوعة لمواد تعليمية ديجيتال، درس بدرس."},r:["sb","art"]},
   {icon:"🦉",t:{en:"Wise",ar:"مشروع وايز"},
    d:{en:"Storyboards and interactive lessons built in Articulate Storyline for the Wise project.",ar:"Storyboard ودروس تفاعلية على Articulate Storyline لمشروع وايز."},r:["sb","art"]},
   {icon:"📖",t:{en:"Rehlaty · Arabic",ar:"رحلتي · عربي"},
    d:{en:"Arabic-language learning for the Rehlaty (My Journey) series.",ar:"محتوى تعلّم اللغة العربية لسلسلة رحلتي."},r:["id"]},
   {icon:"➗",t:{en:"Rehlaty · Math",ar:"رحلتي · Math"},
    d:{en:"Maths learning for the Rehlaty (My Journey) series.",ar:"محتوى تعلّم الرياضيات لسلسلة رحلتي."},r:["id"]},
   {icon:"✏️",t:{en:"Arabic & Maths as whiteboard stories",ar:"العربي والرياضيات كقصص Whiteboard"},
    d:{en:"Turning Arabic and Maths lessons into whiteboard stories that explain step by step.",ar:"تحويل دروس اللغة العربية والرياضيات لقصص Whiteboard بتشرح خطوة بخطوة."},r:["wb"]},
   {icon:"🎓",t:{en:"Colleges of Excellence",ar:"كليات التميّز"},
    d:{en:"Storyboards and Articulate Storyline courses for the Colleges of Excellence projects.",ar:"Storyboard وكورسات على Articulate Storyline لمشاريع كليات التميّز."},r:["sb","art"]},
   {icon:"🛡️",t:{en:"UNICEF awareness games",ar:"ألعاب توعوية لليونيسف"},
    d:{en:"Educational awareness games for UNICEF: standing up to bullying, and using social media and mobile phones safely.",ar:"ألعاب تعليمية توعوية لليونيسف: ضد التنمر، وإزاي نستخدم السوشيال ميديا والموبايل بأمان."},r:["sb","art"]}
  ]},
 spacetoon:{name:{en:"Spacetoon Education",ar:"سبيستون للتعليم"},logo:"logos/spacetoon-education.webp",
  role:{en:"Senior E-Learning Specialist",ar:"Senior E-Learning Specialist · أخصائية تعلّم إلكتروني أولى"},
  items:[
   {icon:"🎵",t:{en:"Audio (Music): leading the Storyline team",ar:"مادة السمعي (موسيقى): قيادة فريق Storyline"},
    d:{en:"Leading the Articulate Storyline team that builds the interactive activities for the Audio (Music) subject.",ar:"بدير فريق Articulate Storyline اللي بيبني الأنشطة التفاعلية لمادة السمعي (الموسيقى)."},r:["lead","art"]},
   {icon:"📝",t:{en:"Audio (Music): storyboards",ar:"مادة السمعي (موسيقى): Storyboard"},
    d:{en:"Writing the educational storyboards for the Audio (Music) subject.",ar:"كتابة الـ Storyboard التعليمي لمادة السمعي (الموسيقى)."},r:["sb"]},
   {icon:"🎨",t:{en:"Visual and Performing subjects",ar:"مادتي البصري والأدائي"},
    d:{en:"Building interactive activities in Articulate Storyline for the Visual and Performing subjects.",ar:"تنفيذ أنشطة تفاعلية على Articulate Storyline لمادتي البصري والأدائي."},r:["art"]}
  ]}
};
const css=`
.hsp{border:0;padding:0;background:transparent;width:min(760px,94vw);max-height:92vh;color:#eef1f8;overflow:visible}
.hsp::backdrop{background:rgba(4,8,20,.82);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
.hsp .box{position:relative;max-height:88vh;overflow:auto;border-radius:20px;padding:26px clamp(16px,3vw,30px) 22px;
 background:radial-gradient(70% 40% at 50% 0%,#d4ab5726,transparent 70%),linear-gradient(180deg,#101b44,#0a1230);
 border:1.5px solid #d4ab57;box-shadow:inset 0 0 0 6px #0a1230,inset 0 0 0 7px #d4ab5755,0 40px 80px -30px #000}
.hsp .hd{display:flex;align-items:center;gap:14px;margin-bottom:6px}
.hsp .hd img{height:46px;width:auto;background:#fff;border-radius:10px;padding:4px 8px}
.hsp h3{margin:0;font:italic 400 clamp(24px,3.4vw,32px)/1.15 "Bodoni Moda",Georgia,serif;color:#f3e7c4}
.hsp[dir=rtl] h3{font:700 clamp(24px,3.4vw,32px)/1.35 "Aref Ruqaa",serif}
.hsp .role{margin:2px 0 0;color:#d4ab57;font-size:14px}
.hsp .x{position:absolute;top:14px;inset-inline-end:14px;width:38px;height:38px;border-radius:50%;border:1px solid #d4ab57;background:#0a1230;color:#d4ab57;font-size:16px;cursor:pointer}
.hsp .hd{padding-inline-end:46px}
.hsp ul{list-style:none;margin:18px 0 0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.hsp li{display:grid;grid-template-columns:auto 1fr;gap:4px 12px;align-items:start;padding:14px;border-radius:14px;background:#0b1430;border:1px solid #d4ab5740;
 animation:hspin .45s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(var(--i)*60ms)}
@keyframes hspin{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.hsp li .ic{grid-row:span 3;width:42px;height:42px;border-radius:50%;display:grid;place-items:center;font-size:20px;background:radial-gradient(circle at 35% 30%,#fff3c4,#d9a94a 60%,#8f6420);box-shadow:0 0 0 2px #6b4a14}
.hsp li b{font-size:16px;line-height:1.35;color:#fbf3dc}
.hsp li p{margin:0;font-size:14px;line-height:1.6;color:#c9d2e6}
.hsp li .r{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}
.hsp li .r span{font-size:11.5px;border:1px solid #d4ab5799;color:#f3d58e;border-radius:999px;padding:1px 10px}
@media (max-width:640px){.hsp ul{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.hsp li{animation:none}}
.hspbtn{display:inline-flex;align-items:center;gap:6px;margin-top:12px;font:inherit;font-size:13.5px;cursor:pointer;border-radius:999px;padding:7px 15px;border:1px solid #d4ab57;background:rgba(212,171,87,.1);color:#f3d58e}
.hspbtn:hover{background:rgba(212,171,87,.22)}`;
let dlg,openCo=null;
const lang=()=>(window.HS&&HS.lang)||document.documentElement.lang||"en";
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const st=document.createElement("style");st.textContent=css;(document.head||document.documentElement).appendChild(st);
function ensure(){if(dlg)return;
 dlg=document.createElement("dialog");dlg.className="hsp";dlg.setAttribute("aria-labelledby","hspT");document.body.appendChild(dlg);
 dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});dlg.addEventListener("close",()=>{openCo=null})}
function render(k){const l=lang()==="ar"?"ar":"en",c=CO[k];dlg.dir=l==="ar"?"rtl":"ltr";
 dlg.innerHTML=`<div class="box"><button class="x" type="button" aria-label="${l==="ar"?"إغلاق":"Close"}">✕</button>
  <div class="hd"><img src="${c.logo}" alt=""><div><h3 id="hspT">${esc(c.name[l])}</h3><p class="role">${esc(c.role[l])}</p></div></div>
  <ul>${c.items.map((p,i)=>`<li style="--i:${i}"><span class="ic" aria-hidden="true">${p.icon}</span><b>${esc(p.t[l])}</b><p>${esc(p.d[l])}</p>
   <span class="r">${p.r.map(x=>`<span>${esc(R[x][l])}</span>`).join("")}</span></li>`).join("")}</ul></div>`;
 dlg.querySelector(".x").onclick=()=>dlg.close()}
window.HSProjects={data:CO,
 open(k){ensure();openCo=k;render(k);if(!dlg.open)dlg.showModal()},
 isOpen(){return !!(dlg&&dlg.open)},
 label(){return lang()==="ar"?"📜 شوف المشاريع":"📜 See the projects"}};
addEventListener("hslang",()=>{if(dlg&&dlg.open&&openCo)render(openCo)});
})();
