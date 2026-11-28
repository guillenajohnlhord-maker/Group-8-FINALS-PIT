/* TrafficAI Assistant: a small RULE-BASED helper (keyword intents + the site's own sample data).
   It is not a trained or generative AI model. Actions always ask for confirmation first. */
(function(){
const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}};
const PAGES=[['dashboard','dashboard','Dashboard'],['traffic-overview','overview|traffic overview','Traffic Overview'],['predictions','prediction','Predictions'],['signals','signal status|signals','Signal Status'],['simulation','simulation|simulate','Simulation'],['features','features','All features'],['reports','report|incident','Reports'],['settings','setting','Settings']];
const SIGKEY=[['main','Main St & Ring Rd'],['bay','Bay Rd & Pier St'],['center','Center Ave & Jet Rd'],['mill','Mill Rd & Care Rd']];
const TYPES=[[/traffic light|signal (is )?(broken|out)/,'Broken traffic light'],[/jam|congest|standstill/,'Traffic jam'],[/accident|crash|collision/,'Accident'],[/flood/,'Flooded road'],[/construction|roadwork|road work/,'Road construction'],[/hazard|pothole|debris/,'Road hazard']];
let pending=null,msgs=[];
try{msgs=JSON.parse(sessionStorage.getItem('trafficai-chat')||'[]')}catch(e){}
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
const fab=el('button','asst-fab');fab.type='button';fab.innerHTML='<i class="bi bi-chat-dots-fill"></i>';fab.setAttribute('aria-label','Open TrafficAI assistant');fab.setAttribute('aria-expanded','false');
const panel=el('div','asst-panel');panel.setAttribute('role','dialog');panel.setAttribute('aria-label','TrafficAI assistant');
const head=el('div','asst-head');head.append(el('span','', 'TrafficAI Assistant'),el('span','badge','Rule-based demo'));
const close=el('button');close.type='button';close.innerHTML='<i class="bi bi-x-lg"></i>';close.setAttribute('aria-label','Close assistant');head.append(close);
const log=el('div','asst-log');log.setAttribute('role','log');log.setAttribute('aria-live','polite');
const chips=el('div','asst-chips');
const form=el('form','asst-form');const inp=el('input');inp.type='text';inp.placeholder='Ask about traffic, signals, reports...';inp.setAttribute('aria-label','Message');inp.maxLength=200;
const send=el('button');send.type='submit';send.innerHTML='<i class="bi bi-send-fill"></i>';send.setAttribute('aria-label','Send');form.append(inp,send);
panel.append(head,log,chips,form);document.body.append(fab,panel);

function store(){try{sessionStorage.setItem('trafficai-chat',JSON.stringify(msgs.slice(-30)))}catch(e){}}
function say(text,who,keep){const m=el('div','asst-msg '+who,text);log.append(m);log.scrollTop=log.scrollHeight;if(keep!==false){msgs.push({w:who,t:text});store()}return m}
function setChips(list){chips.innerHTML='';list.forEach(([label,fn,cls])=>{const b=el('button','asst-chip'+(cls?' '+cls:''),label);b.type='button';b.onclick=fn;chips.append(b)})}
const START=[['Traffic at 5pm?',()=>ask('How is traffic at 5pm?')],['Best time to travel',()=>ask('Best time to travel?')],['Which intersection is busiest?',()=>ask('Which intersection is busiest?')],['What can you do?',()=>ask('help')]];
function open(){panel.classList.add('open');fab.setAttribute('aria-expanded','true');if(!log.children.length){if(msgs.length)msgs.forEach(m=>say(m.t,m.w,false));else say("Hi! I'm a small rule-based helper for this demo. I can predict congestion, check signals and reports, file a report, change your settings, and take you to any page. What do you need?",'bot')}setChips(START);inp.focus()}
function shut(){panel.classList.remove('open');fab.setAttribute('aria-expanded','false');fab.focus()}
fab.onclick=()=>panel.classList.contains('open')?shut():open();close.onclick=shut;
panel.addEventListener('keydown',e=>{if(e.key==='Escape')shut()});
form.addEventListener('submit',e=>{e.preventDefault();const t=inp.value.trim();if(!t)return;inp.value='';ask(t)});

const pad2=h=>String(h).padStart(2,'0')+':00',now=()=>new Date().getHours();
function parseHour(t){let m=t.match(/\b(\d{1,2})(?::(\d{2}))?\s*(am|pm)\b/);if(m){let h=+m[1]%12;if(m[3]==='pm')h+=12;return h}
 m=t.match(/\b([01]?\d|2[0-3]):[0-5]\d\b/);if(m)return +m[1];if(/\bnoon\b/.test(t))return 12;if(/midnight/.test(t))return 0;if(/\bnow\b|right now|currently/.test(t))return now();
 if(/morning/.test(t))return 8;if(/afternoon/.test(t))return 15;if(/evening/.test(t))return 18;if(/tonight|\bnight\b/.test(t))return 22;
 m=t.match(/\bat (\d{1,2})\b/);if(m&&+m[1]>=13&&+m[1]<=23)return +m[1];return null}
const pr=t=>predictAll(/rain|wet|storm/.test(t)?1:0,/event|concert|game|match/.test(t)?1:0);
const lv=v=>lvl(v)[0].toLowerCase();

function confirm(text,run,done){pending=run;say(text,'bot');setChips([['Yes, do it',()=>{const r=pending;pending=null;say('Yes','me');r&&say(r(),'bot');setChips(START)},'yes'],['No',()=>{pending=null;say('No','me');say('Okay, cancelled. Nothing was changed.','bot');setChips(START)}]])}
function goto(page,label){const b=el('button','asst-chip','Open '+label);b.type='button';b.onclick=()=>{location.href=(location.pathname.includes('/pages/')?'':'pages/')+page+'.html'};chips.innerHTML='';chips.append(b)}

function ask(raw){
 say(raw,'me');setChips(START);const t=raw.toLowerCase();
 if(pending&&/^(yes|y|ok|okay|sure|do it|confirm)\b/.test(t)){const r=pending;pending=null;say(r(),'bot');setChips(START);return}
 if(pending&&/^(no|n|cancel|nope)\b/.test(t)){pending=null;say('Okay, cancelled. Nothing was changed.','bot');setChips(START);return}
 pending=null;
 // actions first
 let m;
 if(/\breport\b|\bi (see|saw)\b|\bthere('s| is) (a|an)\b/.test(t)&&TYPES.some(x=>x[0].test(t))){
  const ty=TYPES.find(x=>x[0].test(t))[1];const pm=raw.match(/\b(?:at|near|on|along)\s+(.+?)[.!?]*$/i);const where=(pm?pm[1]:'Unspecified location').slice(0,60);
  return confirm(`File this report? ${ty} at ${where}.`,()=>{const R=getReports();R.unshift({type:ty,where,time:new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}),ok:false});LS('trafficai-reports',JSON.stringify(R));return 'Report filed. It is unverified until an administrator checks it on the Reports page.'})}
 if(/\b(set|switch|change|make|use)\b/.test(t)&&/\b(adaptive|fixed)\b/.test(t)&&SIGKEY.some(k=>t.includes(k[0]))){
  if(getRole()!=='admin')return say('Only administrators can change signal plans. You are in the Public view (change it in Settings).','bot');
  const idx=SIGKEY.findIndex(k=>t.includes(k[0])),plan=/adaptive/.test(t)?'Adaptive':'Fixed',cm=t.match(/(\d{2,3})\s*(s|sec|seconds)\b/);
  const cyc=cm?Math.max(30,Math.min(120,+cm[1])):null;
  return confirm(`Set ${SIGKEY[idx][1]} to the ${plan} plan${cyc?' with a '+cyc+' s cycle':''}?`,()=>{const cur=getSig();cur[idx].plan=plan;if(cyc)cur[idx].cycle=cyc;LS('trafficai-signals',JSON.stringify(cur.map(s=>({plan:s.plan,cycle:s.cycle}))));return `Done. New estimated average queue there: ${sigQ(cur[idx])}. Reload Signal Status to see it.`})}
 if((m=t.match(/(?:call me|my name is|change (?:my )?(?:display )?name to|set (?:my )?name to)\s+(.{1,30})$/))){
  const n=raw.slice(raw.toLowerCase().lastIndexOf(m[1])).trim().replace(/[.!]+$/,'');
  return confirm(`Change your display name to "${n}"?`,()=>{const P=getPrefs();P.name=n;LS('trafficai-prefs',JSON.stringify(P));applyProfile();return 'Done. Your name is updated.'})}
 if(/\bmph\b|miles per hour|\bkm\/?h\b|kilomet|units/.test(t)&&/(use|switch|change|set|show|to|in)\b/.test(t)){
  const u=/mph|miles/.test(t)?'mph':'kmh';return confirm(`Switch speed units to ${u==='mph'?'mph':'km/h'}?`,()=>{const P=getPrefs();P.units=u;LS('trafficai-prefs',JSON.stringify(P));return 'Done. Speeds on Traffic Overview now use '+(u==='mph'?'mph':'km/h')+' (reload that page to see it).'})}
 if(/\balerts?\b/.test(t)&&/(set|change|only|off|turn|disable|moderate|high)/.test(t)){
  const a=/off|disable|turn off|no alert/.test(t)?'Off':/high/.test(t)?'High only':'Moderate and above';return confirm(`Set the congestion alert level to "${a}"?`,()=>{const P=getPrefs();P.alerts=a;LS('trafficai-prefs',JSON.stringify(P));return 'Done. Alerts now use "'+a+'".'})}
 if(/(switch|change|view|set)\b.*\b(public|admin)/.test(t)){const r=/public/.test(t)?'public':'admin';return confirm(`Switch to the ${r==='admin'?'Administrator':'Public user'} view?`,()=>{LS('trafficai-role',r);applyProfile();return 'Done. Role is now '+(r==='admin'?'Administrator':'Public')+'. Reload the page for all controls to update.'})}
 // navigation
 if(/^(please |can you |could you )?(go to|open|take me|show me|navigate|bring me)\b|\b(go to|take me to)\b/.test(t)){const p=PAGES.find(p=>new RegExp(p[1]).test(t));if(p){say(`Sure, here is ${p[2]}.`,'bot');return goto(p[0],p[2])}}
 // questions
 if(/best time|when should|when (is|are) .*(calm|quiet|least)|least (traffic|busy)|calmest|avoid (the )?(traffic|rush)/.test(t)){
  const p=pr(t),idx=p.map((v,i)=>[v,i]).filter(x=>x[1]>=5&&x[1]<=22).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).slice(0,3);
  say(`Calmest daytime hours (05:00 to 22:00): ${idx.map(x=>pad2(x[1])+' ('+x[0]+'/100)').join(', ')}.`,'bot');return setChips(START)}
 if(/peak|rush|busiest (hour|time)|worst time|when is it (busy|bad)/.test(t)){
  const p=pr(t),mx=Math.max(...p),hrs=p.map((v,i)=>v===mx?i:-1).filter(i=>i>=0);
  say(`The busiest hour is ${hrs.map(pad2).join(', ')} (${mx}/100). High congestion (70+) is expected ${hourRanges(p.map((v,i)=>v>=70?i:-1).filter(i=>i>=0))}.`,'bot');return setChips(START)}
 if(/intersection|signal|queue|junction/.test(t)&&!/what (is|are)|explain|how does/.test(t)){
  const S=getSig().map(s=>({...s,q:sigQ(s)})).sort((a,b)=>b.q-a.q);
  if(/busiest|worst|most|congested/.test(t))say(`${S[0].n} is the busiest: average queue about ${S[0].q} (${sigStatus(S[0].q)[0]}) on the ${S[0].plan} plan.`,'bot');
  else say(S.map(s=>`${s.n}: ${s.plan}, ${s.cycle} s, queue ${s.q} (${sigStatus(s.q)[0]})`).join('\n'),'bot');
  return goto('signals','Signal Status')}
 if(/report|incident/.test(t)&&/(how many|status|open|count|any|list|pending)/.test(t)){
  const R=getReports(),o=R.filter(r=>!r.resolved).length;say(`There are ${R.length} reports in this browser: ${o} open, ${R.filter(r=>r.ok).length} verified, ${R.filter(r=>r.resolved).length} resolved.`+(R[0]?` Latest: ${R[0].type} at ${R[0].where}.`:''),'bot');return goto('reports','Reports')}
 if(/adaptive|fixed timing|fixed plan/.test(t)&&/(what|explain|difference|how)/.test(t)){say('Fixed timing gives each direction the same green time. Adaptive timing gives green to the direction with the longer queue (between 5 and 16 seconds), so it wastes less green on empty roads.','bot');return goto('simulation','Simulation')}
 if(/emergency|ambulance/.test(t)){say('Emergency vehicle priority: when an emergency vehicle approaches, the signals switch to give it green, hold it for about 5 seconds, then go back to the normal plan. Try it on the Simulation page.','bot');return goto('simulation','Simulation')}
 if(/congestion (index|level|score)|how (is|are) .*(calculated|predicted)|how does (the )?predict/.test(t)){say('The congestion index runs from 0 to 100 (Low under 40, Moderate 40 to 69, High 70+). It starts from a typical daily pattern, adds about 18% for heavy rain and 18 points for an evening event, and is scaled per road.','bot');return goto('predictions','Predictions')}
 if(/what (can|do) you|\bhelp\b|capabilit|what are you|who are you/.test(t)){say("I'm a small rule-based assistant, not a trained AI model. I can:\n- predict congestion (\"traffic at 5pm with rain?\")\n- find the best or busiest time\n- check intersections and reports\n- file a report (\"report an accident at Main St\")\n- change settings (\"use mph\", \"call me Sam\", \"alerts high only\")\n- take you to a page (\"open simulation\")\nAnything that changes something asks you to confirm first.",'bot');return setChips(START)}
 if(/\b(traffic|congestion|busy|jam|crowded)\b|how (is|are|will)|predict|forecast/.test(t)){
  const h=parseHour(t);if(h===null&&/\bat \d{1,2}\b/.test(t)){say('Do you mean AM or PM? Try "5pm" or "17:00".','bot');return}
  const hh=h===null?now():h,p=pr(t),v=p[hh],mods=[/rain|wet|storm/.test(t)?'heavy rain':'',/event|concert|game|match/.test(t)?'an evening event':''].filter(Boolean);
  let s=`At ${pad2(hh)}${h===null?' (now)':''} I predict ${lv(v)} congestion (${v}/100)${mods.length?' with '+mods.join(' and '):''}.`;
  const better=p.map((x,i)=>[x,i]).filter(x=>x[1]>hh&&x[1]<=Math.min(23,hh+4)&&x[0]<v-10).sort((a,b)=>a[0]-b[0])[0];
  if(better&&v>=40)s+=` Leaving around ${pad2(better[1])} would be calmer (${better[0]}/100).`;
  say(s+' (Sample model, not live data.)','bot');return goto('predictions','Predictions')}
 say("I'm not sure about that one. Try asking about traffic at a time, the best time to travel, signals, reports, or say \"help\".",'bot');setChips(START);
}
window.TrafficAssistant={ask};
})();
