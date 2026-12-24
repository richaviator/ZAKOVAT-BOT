// ZAKOVAT PLUS yangilanishi
(()=>{
const PT=5,T=15;
const li=s=>s.split(",").map(x=>x.split("="));
const set=(w)=>{const A=li(w).map(x=>x[1]);return li(w).map(([q,a])=>({q,a,P:A}))};
SUBJ[1].d=pairs("reluctant:istamaydigan,abundant:mo‘l,scarce:kamyob,achieve:erishmoq,deny:inkor qilmoq,admit:tan olmoq,improve:yaxshilamoq,destroy:vayron qilmoq,borrow:qarz olmoq,lend:qarz bermoq,ancient:qadimiy,brave:jasur,coward:qo‘rqoq,greedy:ochko‘z,generous:saxiy,humble:kamtar,arrogant:takabbur,curious:qiziquvchan,eager:ishtiyoqmand,obstacle:to‘siq,environment:atrof-muhit,knowledge:bilim,wisdom:donolik,justice:adolat,freedom:erkinlik,poverty:qashshoqlik,wealth:boylik,harvest:hosil,drought:qurg‘oqchilik,flood:toshqin,earthquake:zilzila,witness:guvoh,opponent:raqib,ally:ittifoqchi,treaty:shartnoma,debt:qarzdorlik,profit:foyda,loss:zarar,require:talab qilmoq,refuse:rad etmoq,persuade:ko‘ndirmoq,forgive:kechirmoq,blame:ayblamoq,praise:maqtamoq,hide:yashirmoq,reveal:oshkor qilmoq,increase:ko‘paymoq,decrease:kamaymoq,survive:omon qolmoq,invent:ixtiro qilmoq",["o‘zbekcha?","inglizcha?"]);
SUBJ[3].d=pairs("достижение:yutuq,препятствие:to‘siq,знание:bilim,мудрость:donolik,справедливость:adolat,свобода:erkinlik,бедность:qashshoqlik,богатство:boylik,урожай:hosil,засуха:qurg‘oqchilik,наводнение:toshqin,землетрясение:zilzila,свидетель:guvoh,соперник:raqib,союзник:ittifoqchi,договор:shartnoma,долг:qarz,прибыль:foyda,убыток:zarar,щедрый:saxiy,жадный:ochko‘z,скромный:kamtar,высокомерный:takabbur,любопытный:qiziquvchan,храбрый:jasur,трусливый:qo‘rqoq,древний:qadimiy,редкий:kamyob,обильный:mo‘l,требовать:talab qilmoq,отказываться:rad etmoq,убеждать:ko‘ndirmoq,прощать:kechirmoq,обвинять:ayblamoq,хвалить:maqtamoq,скрывать:yashirmoq,раскрывать:oshkor qilmoq,выживать:omon qolmoq,изобретать:ixtiro qilmoq,отрицать:inkor qilmoq,разрушать:vayron qilmoq,улучшать:yaxshilamoq,доверие:ishonch,совесть:vijdon,терпение:sabr,наследие:meros",["o‘zbekcha?","ruscha?"]);
SUBJ[4]={k:"world",n:"Jahon tarixi",e:"🌍",d:set("Konstantinopol olingan yil=1453,Kolumb Amerikaga yetgan yil=1492,Fransuz inqilobi boshlangan yil=1789,Birinchi jahon urushi boshlangan yil=1914,Ikkinchi jahon urushi tugagan yil=1945,G‘arbiy Rim imperiyasi qulagan yil=476,Vaterloo jangi yili=1815,Buyuk Xartiya imzolangan yil=1215,AQSh mustaqilligi e’lon qilingan yil=1776,Rossiyada krepostnoylik bekor qilingan yil=1861,Berlin devori qulagan yil=1989,SSSR parchalangan yil=1991,Odam kosmosga uchgan yil=1961,Odam Oyga qadam qo‘ygan yil=1969,Vestfaliya tinchligi yili=1648,Lyuter 95 tezisni e’lon qilgan yil=1517,Talas jangi yili=751,Chingizxon vafot etgan yil=1227,Bag‘dodni mo‘g‘ullar egallagan yil=1258").concat(set("Iskandar Zulqarnaynning ustozi=Aristotel,Rimning birinchi imperatori=Avgust,Korsikada tug‘ilgan fransuz imperatori=Napoleon,Dunyo aylanma ekspeditsiyasini boshlagan dengizchi=Magellan,Hindistonga dengiz yo‘lini ochgan sayyoh=Vasko da Gama,Yevropada kitob bosishni ixtiro qilgan=Gutenberg,Konstantinopolni olgan sulton=Mehmed II,AQShning birinchi prezidenti=Vashington,AQShda qullikni bekor qilgan prezident=Linkoln,To‘maris mag‘lub etgan fors shohi=Kir II"))};
const R=(a,b)=>a+Math.floor(Math.random()*(b-a));
let s=7;const r=(a,b)=>a+(s=(s*48271)%2147483647)%(b-a);
SUBJ[0].d=Array.from({length:100},(_,i)=>{let q,a,x,y;
 if(i%4==0){x=r(13,90);y=r(12,50);q=x+" × "+y;a=x*y}
 else if(i%4==1){x=r(12,40);y=r(11,30);const z=r(50,400);q=x+" × "+y+" − "+z;a=x*y-z}
 else if(i%4==2){x=r(31,99);q=x+"²";a=x*x}
 else{y=r(13,40);x=r(14,70);q=x*y+" ÷ "+y;a=x}
 return{q:q+" = ?",a:String(a),P:[a+10,a-10,a+2,a-2,a+20].map(String)}});
SUBJ.push({k:"korean",n:"Koreys tili",e:"🇰🇷",d:set("안녕하세요=salom,감사합니다=rahmat,죄송합니다=kechirasiz,네=ha,아니요=yo‘q,물=suv,밥=ovqat,집=uy,학교=maktab,학생=o‘quvchi,선생님=o‘qituvchi,친구=do‘st,가족=oila,어머니=ona,아버지=ota,책=kitob,연필=qalam,책상=parta,의자=stul,문=eshik,창문=deraza,시간=vaqt,오늘=bugun,내일=ertaga,어제=kecha,아침=tong,저녁=kechqurun,밤=tun,해=quyosh,달=oy,별=yulduz,하늘=osmon,바다=dengiz,산=tog‘,강=daryo,나무=daraxt,꽃=gul,개=it,고양이=mushuk,새=qush,물고기=baliq,사과=olma,빵=non,우유=sut,고기=go‘sht,돈=pul,시장=bozor,병원=shifoxona,은행=bank,자동차=mashina,기차=poyezd,비행기=samolyot,길=yo‘l,도시=shahar,나라=mamlakat,사람=odam,이름=ism,일=ish,사랑=muhabbat,행복=baxt,크다=katta,작다=kichik,좋다=yaxshi,나쁘다=yomon,많다=ko‘p,적다=kam,덥다=issiq,춥다=sovuq,가다=bormoq,오다=kelmoq,먹다=yemoq,마시다=ichmoq,자다=uxlamoq,보다=ko‘rmoq,듣다=eshitmoq,말하다=gapirmoq,읽다=o‘qimoq,쓰다=yozmoq")});
if(S.v!==2){S.v=2;S.seen={};save()}
let AC;
const ding=ok=>{try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.resume();(ok?[880,1320,1760]:[220,160]).forEach((f,i)=>{const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+i*.11;o.frequency.value=f;g.gain.setValueAtTime(.25,t);g.gain.exponentialRampToValueAtTime(.001,t+.5);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+.5)})}catch(e){}};
const party=()=>{const box=document.createElement("div");box.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:20";box.innerHTML='<div style="position:absolute;top:35%;width:100%;text-align:center;font-size:56px;font-weight:900;color:#ffc83d">+5 ⭐</div>';document.body.appendChild(box);for(let i=0;i<36;i++){const p=document.createElement("i");p.textContent=["✨","🎉","⭐"][i%3];p.style.cssText="position:absolute;left:50%;top:45%";box.appendChild(p);if(p.animate)p.animate([{opacity:1},{transform:`translate(${R(-180,180)}px,${R(-250,250)}px) rotate(360deg)`,opacity:0}],{duration:900,fill:"forwards"})}setTimeout(()=>box.remove(),950)};
quiz=function(si){
 const sub=SUBJ[si],all=sub.d;
 const pick=sh(all.map((_,i)=>i).filter(i=>!(S.seen[sub.k]||[]).includes(i))).slice(0,10);
 if(!pick.length){app.innerHTML='<div class="c"><h2>Barcha savollar tugadi! 🏆</h2><button class="bt" id="h">Bosh sahifa</button></div>';$("#h").onclick=home;return}
 let n=0,ok=0,tmr;
 const step=()=>{
  if(n>=pick.length){S.total+=ok*PT;save();push();
   app.innerHTML=`<div class="c"><div class="big">+${ok*PT}</div><p>${ok}/${pick.length} to‘g‘ri</p></div><button class="bt" id="l">🏆 Reyting</button><button class="bt" id="h">Bosh sahifa</button>`;
   $("#l").onclick=board;$("#h").onclick=home;return}
  const idx=pick[n],q=all[idx],opts=sh([q.a,...sh(q.P.filter(x=>x!==q.a)).slice(0,3)]);
  app.innerHTML=`<div class="hd"><button class="bk" id="b">← ${sub.n}</button><span>⏱ <b id="s">${T}</b> · ${n+1}/${pick.length}</span></div><div class="q">${esc(q.q)}</div><div id="o"></div>`;
  let done=false,left=T;
  const fin=(btn)=>{if(done)return;done=true;clearInterval(tmr);
   const c=!!btn&&btn.textContent===q.a;
   document.querySelectorAll(".o").forEach(x=>{x.disabled=true;if(x.textContent===q.a)x.classList.add("ok")});
   ding(c);S.seen[sub.k]=(S.seen[sub.k]||[]).concat(idx);
   if(c){ok++;S.week+=PT;party();push()}else if(btn)btn.classList.add("no");
   save();tmr=setTimeout(()=>{n++;step()},1100)};
  opts.forEach(t=>{const b=document.createElement("button");b.className="o";b.textContent=t;b.onclick=()=>fin(b);$("#o").appendChild(b)});
  $("#b").onclick=()=>{clearInterval(tmr);clearTimeout(tmr);home()};
  tmr=setInterval(()=>{left--;$("#s").textContent=left;if(left<=0)fin(null)},1000);
 };step();
};
home();
})();
