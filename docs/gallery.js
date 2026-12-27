"use strict";
const one=s=>document.querySelector(s);
const list=s=>Array.from(document.querySelectorAll(s));
const slider=one('#slider'), video=one('#movie');
const selectors=list('.tabs button'), times=list('.chapters button');
const translations=list('[data-en]'), images=list('[data-alt]');
translations.forEach(e=>e.dataset.zh=e.textContent);
images.forEach(e=>e.dataset.orig=e.alt);
let english=false, mode=0;
const changes=[
  ['open','closed',['回转平台与红臂','Galleries and service arms'],['退回塔侧','Parked'],['向中心合拢','Closed'],['拖动白线，对比 SWING 2 的两个端点。','Drag the line to compare the two SWING 2 positions.']],
  ['parked','forward',['蓝白活动塔','Mobile service tower'],['退至远端','Parked'],['靠近工位','At the pad'],['同机位游戏截图。TOWER 2 会带动桥架和四盏工作灯。','Same viewpoint in KSP. TOWER 2 carries the bridge and four lights.']],
  ['day','night',['山谷的昼与夜','The valley after sunset'],['白天','Day'],['夜间','Night'],['实尺 Sol 中的同一视角。46 盏场灯随日照切换。','One view in real-scale Sol. The 46 site lights respond to daylight.']]
];
function compare(){
 const [a,b,head,l,r,note]=changes[mode],i=Number(english);
 selectors.forEach((e,k)=>e.setAttribute('aria-pressed',k===mode));
 one('#left').src='media/'+a+'.jpg';
 one('#right').src='media/'+b+'.jpg';
 one('#full').href=one('#left').getAttribute('src');
 one('#cmpHead').textContent=head[i];
 one('#leftLabel').textContent=l[i];
 one('#rightLabel').textContent=r[i];
 one('#compareNote').textContent=note[i];
 slider.setAttribute('aria-label',head[i]+' · '+l[i]+' / '+r[i]);
 one('.compare').style.setProperty('--x',slider.value+'%');
}
function lang(){
 document.documentElement.lang=english?'en':'zh-CN';
 one('#lang').lang=english?'zh-CN':'en';
 one('#lang').textContent=english?'中文':'English';
 translations.forEach(e=>e.textContent=english?e.dataset.en:e.dataset.zh);
 images.forEach(e=>e.alt=english?e.dataset.alt:e.dataset.orig);
 compare();
}
one('#lang').addEventListener('click',()=>{english=!english;lang()});
selectors.forEach((b,i)=>b.addEventListener('click',()=>{mode=i;slider.value=51;compare()}));
slider.addEventListener('input',()=>one('.compare').style.setProperty('--x',slider.value+'%'));
function active(){
 const at=video.currentTime;
 times.forEach((b,i)=>b.setAttribute('aria-pressed',at>=Number(b.dataset.t)&&(!times[i+1]||at<Number(times[i+1].dataset.t))));
}
times.forEach(b=>b.addEventListener('click',()=>{
 const jump=()=>{video.currentTime=Number(b.dataset.t);active();video.play().catch(()=>{});};
 if(video.readyState>0)jump();else{video.addEventListener('loadedmetadata',jump,{once:true});video.load();}
}));
video.addEventListener('timeupdate',active);
if(new URLSearchParams(location.search).get('lang')==='en'||!navigator.language.toLowerCase().startsWith('zh')&&new URLSearchParams(location.search).get('lang')!=='zh')english=true;
lang();active();

const galleries=[list('.detail'),list('.kk-open')], viewer=one('#viewer');
let shots=galleries[0];
let chosen=0;
function showShot(id){
 chosen=(id+shots.length)%shots.length;
 const shot=shots[chosen];
 const full=one('#enlarged');
 full.src=shot.dataset.full || shot.querySelector('img').src;
 full.alt=shot.dataset.full ? shot.querySelector('.label').textContent+' · KK Base Manager' : shot.querySelector('img').alt;
 one('#title').textContent=shot.querySelector('.tag').textContent+' · '+shot.querySelector('.label').textContent;
 if(!viewer.open)viewer.showModal();
}
galleries.forEach(group=>group.forEach((el,k)=>el.addEventListener('click',()=>{shots=group;showShot(k)})));
one('#prev').addEventListener('click',()=>showShot(chosen-1));
one('#next').addEventListener('click',()=>showShot(chosen+1));
one('#dismiss').addEventListener('click',()=>viewer.close());
viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close()});
viewer.addEventListener('keydown',e=>{
 if(e.key==='ArrowRight')showShot(chosen+1);
 if(e.key==='ArrowLeft')showShot(chosen-1);
});
