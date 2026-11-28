/* TrafficAI feature catalog + demo modules. Row format: name|description|reference|live(1=working demo) */
const CATS=[
 {t:"Traffic Intelligence & Prediction",d:"Collecting, analyzing and predicting traffic conditions with AI and historical data."},
 {t:"Navigation & Mapping",d:"Helping drivers and commuters understand road conditions, plan journeys and find alternatives."},
 {t:"Traffic Management & Optimization",d:"Improving traffic flow, managing intersections, optimizing signals and assisting administrators."},
 {t:"Community & Public Transportation",d:"User participation, incident reporting, public transport tracking and commuter assistance."}];
const DATA=[`AI Congestion Prediction|Predicts future traffic congestion levels.|INRIX, Google Maps|1
Historical Traffic Analysis|Analyzes recurring traffic patterns using historical data.|INRIX|1
Predictive ETA|Estimates arrival time based on current and predicted traffic.|Google Maps, TomTom|1
Traffic Volume Analysis|Measures the number of vehicles passing through roads and intersections.|INRIX|1
Traffic Density Estimation|Estimates the concentration of vehicles on a road.|INRIX, Google Maps|1
Weather-Based Prediction|Considers rain, flooding and weather conditions when predicting congestion.|MapQuest|1
Event-Based Prediction|Accounts for concerts, public gatherings and scheduled events.|INRIX|1
Traffic Pattern Recognition|Identifies recurring congestion periods and trends.|INRIX|1
Congestion Heatmap|Visualizes congestion using color-coded road indicators.|Google Maps, INRIX|1
Traffic Anomaly Detection|Detects unusual changes in traffic conditions.|INRIX|1
Traffic Flow Analysis|Evaluates how efficiently vehicles move through road networks.|INRIX|1
Traffic Performance Metrics|Measures average speed, congestion and travel delays.|INRIX|1`,
`Interactive Traffic Map|Displays roads and current traffic conditions on an interactive map.|Google Maps, Waze|1
Alternative Route Suggestions|Recommends alternative routes to avoid congestion.|Waze, TomTom|1
Predictive Route Planning|Suggests routes based on expected future traffic.|INRIX, Waze|1
Multi-Stop Routing|Allows users to plan journeys with multiple destinations.|HERE WeGo, MapQuest|1
Traffic Map Layers|Switch between traffic, incidents and road closures.|HERE WeGo, Google Maps|1
Satellite View|Displays aerial imagery of roads and surrounding areas.|Google Maps, Apple Maps|1
3D Intersection Visualization|Displays detailed three-dimensional representations of intersections.|Apple Maps|0
Lane-Level Traffic Information|Provides traffic conditions in individual lanes.|TomTom, Sygic|1
Road Closure Mapping|Displays roads that are temporarily or permanently inaccessible.|INRIX, Waze|1
Offline Map Support|Access downloaded maps without an internet connection.|HERE WeGo, Sygic|0
Dynamic Lane Guidance|Recommends which lane drivers should use.|TomTom, Apple Maps|1
Speed Limit Information|Displays speed limits and related road warnings.|TomTom, Sygic|1
Fuel-Efficient Route Recommendations|Suggests routes that may reduce fuel consumption.|Google Maps|1
Multi-Modal Navigation|Supports driving, walking and public transportation.|Google Maps, Citymapper|1`,
`Real-Time Traffic Dashboard|Gives administrators an overview of current traffic conditions.|INRIX|1
Intersection Monitoring|Monitors traffic conditions at selected intersections.|INRIX|1
Adaptive Signal Timing|Adjusts recommended traffic-light durations according to demand.|Traffic engineering concept|1
Dynamic Green-Light Allocation|Gives more green time to approaches with higher demand.|Traffic engineering concept|1
Intersection Queue Monitoring|Measures the number of vehicles waiting at signals.|Traffic engineering concept|1
Signal Cycle Optimization|Determines efficient signal cycle durations.|Traffic engineering concept|1
Emergency Vehicle Priority|Prioritizes emergency vehicles at selected intersections.|Traffic engineering concept|1
Pedestrian Signal Optimization|Considers pedestrian demand when adjusting signal timings.|Traffic engineering concept|0
Multi-Intersection Coordination|Coordinates signals across connected intersections.|Traffic engineering concept|0
Signal Performance Analysis|Evaluates the efficiency of existing signal configurations.|Traffic engineering concept|1
Before-and-After Simulation|Compares traffic before and after signal optimization.|Traffic simulation concept|1
Traffic Flow Efficiency Score|Measures improvements in vehicle movement and traffic flow.|Traffic engineering concept|1
CCTV Integration|Integrates available road camera feeds for monitoring.|INRIX|0
Computer Vision Vehicle Detection|Uses camera footage to identify and count vehicles.|Advanced traffic intelligence concept|0
Traffic Analytics Reports|Generates reports about traffic patterns and system performance.|INRIX|1
Congestion History Charts|Displays historical congestion trends through charts.|INRIX|1
Incident Management Panel|Lets administrators review and manage reported incidents.|Waze|1
Traffic Signal Management|Lets authorized administrators review signal configurations.|Traffic engineering concept|1
System Alerts|Notifies administrators about critical traffic conditions.|INRIX|1
Data Export|Exports traffic information to CSV or PDF files.|Traffic management concept|1
Role-Based Access|Separates administrator and public-user permissions.|System management concept|1
Traffic Digital Twin|Virtual intersection for testing traffic scenarios.|Advanced traffic simulation concept|0`,
`User Traffic Reports|Lets users submit current road conditions.|Waze|1
Accident Reporting|Lets users report road accidents.|Waze|1
Road Hazard Reporting|Lets users report potholes, debris and obstacles.|Waze|1
Flood Reporting|Lets users report flooded roads.|Waze concept|1
Road Construction Reporting|Lets users report ongoing road construction.|Waze|1
Broken Traffic Light Reporting|Lets users report malfunctioning signals.|Community reporting concept|1
Report Verification|Lets administrators verify submitted reports.|Community reporting concept|1
Incident Notifications|Notifies about nearby accidents, hazards and disruptions.|Waze, TomTom|1
Community Report Map|Displays user-submitted reports on a map.|Waze|1
Dashcam Evidence Submission|Lets users submit footage of road incidents.|Sygic|0
Live Public Transport Tracking|Shows current locations of buses and other public utility vehicles.|Moovit, Citymapper|0
Bus/Jeepney ETA|Estimates arrival time of public transportation vehicles.|Moovit|0
Public Transport Route Database|Displays available public transportation routes.|Moovit, Citymapper|0
Transit Disruption Alerts|Notifies commuters about delays and disruptions.|Moovit, Citymapper|0
Transport Mode Comparison|Compares estimated travel times across transport methods.|Citymapper|0
Passenger Density Monitoring|Estimates how crowded public transport vehicles are.|Citymapper|0
Saved Transit Routes|Lets commuters save frequently used routes.|Moovit, Citymapper|1
Commuter Notifications|Notifies users about relevant changes to their journeys.|Moovit, Citymapper|0
Live Trip Sharing|Lets users share journey progress and estimated arrival.|Citymapper|1
Nearby Places and Services|Displays nearby establishments and useful locations.|Google Maps, MapQuest|0`];

/* Catalog cards + search */
DATA.forEach((blk,i)=>{document.getElementById('grid'+i).innerHTML=blk.split('\n').map(r=>{const [n,d,f,l]=r.split('|');
 return `<div class="fcard"><span class="chip ${l==='1'?'live':'plan'}">${l==='1'?'Live demo':'Planned'}</span><h3>${n}</h3><p>${d}</p><small>Reference: ${f}</small></div>`}).join('');
 document.getElementById('count'+i).textContent=blk.split('\n').length+' features, '+blk.split('\n').filter(r=>r.endsWith('|1')).length+' with a live demo';});
document.getElementById('q').addEventListener('input',e=>{const v=e.target.value.toLowerCase();
 document.querySelectorAll('.fcard').forEach(c=>c.hidden=!c.textContent.toLowerCase().includes(v));});

/* Category 1: prediction, weather/event inputs, history bars, heatmap (sample data) */
var PRED=[],HOUR=0;const role=()=>document.getElementById('role').value;
const base=[8,6,5,5,8,18,38,72,85,60,45,42,48,45,44,52,70,88,92,68,45,30,20,12];
const lvl=v=>v>=70?['High','h']:v>=40?['Moderate','m']:['Low','l'];
function predict(){const rain=+document.getElementById('rain').checked,ev=+document.getElementById('event').checked,h=+document.getElementById('hour').value;
 const p=base.map((v,i)=>Math.min(100,Math.round(v*(1+rain*.18)+(ev&&i>=17&&i<=21?18:0))));PRED=p;HOUR=h;
 document.getElementById('bars').innerHTML=p.map((v,i)=>`<div class="bar ${lvl(v)[1]}${i===h?' now':''}" style="height:${Math.max(v,4)}%" title="${i}:00 ${v}"><span>${i%3?'':i}</span></div>`).join('');
 document.getElementById('predOut').textContent=`${String(h).padStart(2,'0')}:00 predicted congestion: ${p[h]}/100 (${lvl(p[h])[0]})`;
 const roads=[['Main St',1],['Ring Rd',1.1],['Harbor Ave',.8],['Mill Rd',.6],['Hill St',.9],['Park Ave',.7]];
 document.getElementById('heat').innerHTML=roads.map(([n,f])=>{const v=Math.min(100,Math.round(p[h]*f));return `<div class="tile ${lvl(v)[1]}"><b>${n}</b>${lvl(v)[0]} (${v})</div>`}).join('');if(window.mapReady){route();drawStats();}}
const hs=document.getElementById('hour');for(let i=0;i<24;i++)hs.add(new Option(String(i).padStart(2,'0')+':00',i));
hs.value=new Date().getHours();['hour','rain','event'].forEach(id=>document.getElementById(id).addEventListener('change',predict));predict();

/* Category 4: community reports with admin verification (stored in this browser only) */
let R=[];try{R=JSON.parse(localStorage.getItem('trafficai-reports')||'[]')}catch(e){}
const save=()=>{try{localStorage.setItem('trafficai-reports',JSON.stringify(R))}catch(e){}};
function showReports(){const ul=document.getElementById('reports');ul.innerHTML='';
 R.forEach((r,i)=>{const li=document.createElement('li');li.className='report';
  const t=document.createElement('span');t.textContent=`${r.type} at ${r.where} (${r.time})`;
  const b=document.createElement('button');b.className='btn btn-sm '+(r.ok?'btn-brand':'btn-outline-brand');b.textContent=r.ok?'Verified':'Verify (admin)';
  b.disabled=role()!=='admin';b.title=b.disabled?'Administrators only':'';b.onclick=()=>{r.ok=!r.ok;save();showReports();if(window.mapReady)drawMap()};li.append(t,b);ul.append(li)});
 if(!R.length)ul.innerHTML='<li class="report text-muted">No reports yet.</li>';}
document.getElementById('rform').addEventListener('submit',e=>{e.preventDefault();
 const w=document.getElementById('rwhere').value.trim()||'Unspecified location',ty=document.getElementById('rtype').value;
 R.unshift({type:ty,where:w,node:nodeOf(w),time:new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}),ok:false});save();showReports();if(window.mapReady)drawMap();
 document.getElementById('notice').textContent=`Notification: ${ty} reported at ${w}.`;e.target.reset();});
showReports();

/* Navigation & Mapping, network analytics, roles, saved routes (sample road network) */
var N={Harbor:[60,60],Market:[200,60],Central:[340,60],Terminal:[540,60],Campus:[60,190],Park:[200,190],Plaza:[340,190],Stadium:[540,190],Clinic:[130,310],Airport:[440,310]};
var E=[['Harbor','Market','Bay Rd',50,2,.8],['Market','Central','Main St',50,3,1.1],['Central','Terminal','Ring Rd',60,2,.9],['Campus','Park','Mill Rd',40,2,.6],['Park','Plaza','Park Ave',50,2,.9],['Plaza','Stadium','Arena Way',50,3,1],['Clinic','Airport','Hill St',60,2,.5],['Harbor','Campus','Pier St',40,2,.7],['Market','Park','Cross St',50,2,1],['Central','Plaza','Center Ave',50,3,1.2],['Terminal','Stadium','East Rd',60,2,.8],['Campus','Clinic','Care Rd',40,2,.5],['Plaza','Airport','Jet Rd',60,3,.9],['Park','Clinic','Link Rd',40,2,.6]];
var closed={},cur=0,routes=[],spike=-1,last={st:[],m:'drive'};
const G=id=>document.getElementById(id),names=Object.keys(N);
const km=e=>Math.hypot(N[e[0]][0]-N[e[1]][0],N[e[0]][1]-N[e[1]][1])/60;
const cg=i=>Math.min(1,(PRED[HOUR]||0)/100*E[i][5]);
const spd=i=>E[i][3]*(1-.7*cg(i));
const tmin=(i,m)=>{const d=km(E[i]);return m==='walk'?d/5*60:m==='transit'?d/(Math.min(E[i][3],35)*(1-.4*cg(i)))*60+1.5:d/spd(i)*60};
const cost=(i,m)=>closed[i]&&m!=='walk'?1e9:m==='fuel'?km(E[i])*(1+.9*cg(i)):tmin(i,m);
function path(a,b,m,pen){const dist={},prev={},done={};names.forEach(n=>dist[n]=1e9);dist[a]=0;
 for(let k=0;k<names.length;k++){let u=null;names.forEach(n=>{if(!done[n]&&(u===null||dist[n]<dist[u]))u=n});if(u===null||dist[u]>=1e9)break;done[u]=1;
  E.forEach((e,i)=>{if(e[0]!==u&&e[1]!==u)return;const v=e[0]===u?e[1]:e[0],w=cost(i,m)*(pen[i]||1);if(w<1e9&&dist[u]+w<dist[v]){dist[v]=dist[u]+w;prev[v]=[u,i]}})}
 if(dist[b]>=1e9)return null;const es=[];let c=b;while(c!==a){es.unshift(prev[c][1]);c=prev[c][0]}return es}
function plan(st,m,pen){let all=[];for(let i=0;i<st.length-1;i++){const p=path(st[i],st[i+1],m,pen);if(!p)return null;all=all.concat(p)}return all}
function route(){const m=G('mode').value,st=[G('from').value,G('via1').value,G('via2').value,G('to').value].filter(Boolean);routes=[];const pen={};
 for(let k=0;k<3;k++){const es=plan(st,m,pen);if(!es||routes.some(r=>r.join()===es.join()))break;routes.push(es);es.forEach(i=>pen[i]=(pen[i]||1)*1.8)}
 cur=0;last={st,m};renderRoutes();drawMap()}
function rstats(es,m){let t=0,d=0,f=0;es.forEach(i=>{t+=tmin(i,m==='fuel'?'drive':m);d+=km(E[i]);f+=km(E[i])*(1+.9*cg(i))});return{t:Math.round(t),d:d.toFixed(1),f:(f*.08).toFixed(2)}}
function renderRoutes(){const box=G('routes');box.innerHTML='';
 if(!routes.length){box.innerHTML='<p class="text-danger mb-2">No route found. A road closure may block the way.</p>';return}
 routes.forEach((es,k)=>{const s=rstats(es,last.m),h=HOUR*60+s.t,eta=String(Math.floor(h/60)%24).padStart(2,'0')+':'+String(h%60).padStart(2,'0');
  let c=last.st[0];const seq=[c];es.forEach(i=>{c=E[i][0]===c?E[i][1]:E[i][0];seq.push(c)});
  const b=document.createElement('button');b.type='button';b.className='routebtn'+(k===cur?' on':'');
  b.textContent=`${k?'Alternative '+k:'Best route'}: ${s.t} min, ${s.d} km, about ${s.f} L fuel, arrive ${eta}`;
  const sm=document.createElement('small');sm.textContent=seq.join(' > ');b.append(document.createElement('br'),sm);
  b.onclick=()=>{cur=k;renderRoutes();drawMap()};box.append(b)})}
function drawMap(){if(!window.mapReady)return;const L=id=>G(id).checked,rs=routes[cur]||[];let s='';
 if(L('lSat'))s+='<image href="../assets/images/placeholder-map.svg" width="600" height="360" preserveAspectRatio="xMidYMid slice" opacity=".6"/>';
 E.forEach((e,i)=>{const a=N[e[0]],b=N[e[1]],c=cg(i),col=L('lTraf')?(c>=.7?'#d8433b':c>=.4?'#f2b600':'#2e9e62'):'#8a9690',mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,p=`x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"`,cl=L('lClose')&&closed[i];
  s+=`<line ${p} stroke="#fff" stroke-width="${10+e[4]*2}" stroke-linecap="round"/>`;
  if(rs.includes(i))s+=`<line ${p} stroke="#0f4c3a" stroke-width="${9+e[4]}" stroke-linecap="round"/>`;
  s+=`<line ${p} stroke="${col}" stroke-width="${3+e[4]}" stroke-linecap="round"${cl?' stroke-dasharray="3 6" opacity=".5"':''}/>`;
  if(L('lSpeed'))s+=`<text x="${mx}" y="${my-9}" font-size="11" text-anchor="middle" font-weight="700" fill="#1a1e21">${e[3]}</text>`;
  if(cl)s+=`<text x="${mx}" y="${my+6}" font-size="18" text-anchor="middle" font-weight="800" fill="#d8433b">&#10005;</text>`;
  s+=`<line ${p} data-i="${i}" stroke="transparent" stroke-width="24" style="cursor:pointer"/>`});
 names.forEach(n=>{const[x,y]=N[n];s+=`<circle cx="${x}" cy="${y}" r="7" fill="#1a1e21"/><text x="${x}" y="${y-12}" font-size="12" text-anchor="middle" font-weight="700" fill="#1a1e21" stroke="#fff" stroke-width="3" paint-order="stroke">${n}</text>`});
 if(L('lInc'))R.filter(r=>!r.resolved).forEach(r=>{const[x,y]=N[r.node]||N.Harbor;s+=`<text x="${x+14}" y="${y+24}" font-size="20" fill="${r.ok?'#0f4c3a':'#d8433b'}">&#9888;<title>${r.type} (${r.ok?'verified':'unverified'})</title></text>`});
 G('map').innerHTML=s}
G('map').addEventListener('click',ev=>{const t=ev.target.dataset.i;if(t===undefined)return;const i=+t,e=E[i],c=cg(i);
 if(G('closeMode').checked){if(role()!=='admin'){G('info').textContent='Only administrators can close or reopen roads.';return}closed[i]=!closed[i];route()}
 const lanes=[...Array(e[4])].map((_,k)=>Math.min(100,Math.round(c*100*(.75+.25*k/((e[4]-1)||1))))),best=lanes.indexOf(Math.min(...lanes));
 G('info').textContent=`${e[2]} (${e[0]} to ${e[1]}): limit ${e[3]} km/h, ${e[4]} lanes${closed[i]?', CLOSED':''}. Lane congestion: ${lanes.map((v,k)=>`lane ${k+1} ${v}%`).join(', ')}. Recommended: lane ${best+1}.`});
const ranges=a=>{const o=[];let s=a[0],p=a[0];for(let i=1;i<=a.length;i++){if(a[i]!==p+1){o.push(s===p?p+':00':s+':00 to '+(p+1)+':00');s=a[i]}p=a[i]}return o.join(', ')};
function drawStats(){let sp=0,lim=0,dl=0,rows='';const csv=[['Road','Limit km/h','Volume veh/h','Density veh/km','Speed km/h','Delay s/km','Status']];
 E.forEach((e,i)=>{const c=cg(i),dens=Math.round(c*e[4]*45)+2,v=Math.round(spd(i)),vol=Math.round(dens*v/10)*10,delay=Math.round(3600/v-3600/e[3]),obs=Math.round(dens*(spike===i?1.7:1)),an=obs>dens*1.4;
  sp+=v;lim+=e[3];dl+=delay;csv.push([e[2],e[3],vol,obs,v,delay,an?'Anomaly':'Normal']);
  rows+=`<tr class="${an?'table-danger':''}"><td>${e[2]}</td><td>${e[3]}</td><td>${vol}</td><td>${obs}</td><td>${v}</td><td>${delay}</td><td>${an?'Anomaly: density '+obs+' vs expected '+dens:'Normal'}</td></tr>`});
 G('stats').innerHTML=rows;window.CSV=csv;
 G('metrics').textContent=`Average speed ${Math.round(sp/E.length)} km/h, average delay ${Math.round(dl/E.length)} s/km, flow efficiency ${Math.round(sp/lim*100)}% of free-flow speed.`;
 const pk=[];base.forEach((v,i)=>{if(v>=70)pk.push(i)});G('patterns').textContent='Recurring peaks: '+(pk.length?ranges(pk):'none')+' (hours where the typical congestion index is 70 or more).'}
G('spk').onclick=()=>{spike=spike<0?Math.floor(Math.random()*E.length):-1;G('spk').textContent=spike<0?'Simulate unusual traffic':'Clear unusual traffic';drawStats()};
G('exp').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([CSV.map(r=>r.join(',')).join('\n')],{type:'text/csv'}));a.download='trafficai-network-analytics.csv';a.click()};
function nodeOf(w){const l=w.toLowerCase();return names.find(n=>l.includes(n.toLowerCase()))||names[R.length%names.length]}
let S=[];try{S=JSON.parse(localStorage.getItem('trafficai-saved')||'[]')}catch(e){}
const saveS=()=>{try{localStorage.setItem('trafficai-saved',JSON.stringify(S))}catch(e){}};
function showSaved(){const ul=G('saved');ul.innerHTML='';
 S.forEach((s,i)=>{const li=document.createElement('li');li.className='report';const t=document.createElement('span');t.textContent=s.label;const w=document.createElement('span');
  const o=document.createElement('button');o.className='btn btn-sm btn-brand me-2';o.textContent='Open';o.onclick=()=>{G('from').value=s.st[0];G('to').value=s.st[s.st.length-1];G('via1').value=s.st.length>2?s.st[1]:'';G('via2').value=s.st.length>3?s.st[2]:'';G('mode').value=s.m;route();G('p1').click()};
  const x=document.createElement('button');x.className='btn btn-sm btn-outline-brand';x.textContent='Remove';x.onclick=()=>{S.splice(i,1);saveS();showSaved()};w.append(o,x);li.append(t,w);ul.append(li)});
 if(!S.length)ul.innerHTML='<li class="report text-muted">No saved routes yet.</li>'}
G('saveR').onclick=()=>{if(!routes.length)return;const s=rstats(routes[cur],last.m);S.unshift({st:last.st,m:last.m,label:`${last.st.join(' > ')} (${G('mode').selectedOptions[0].text}), ${s.t} min`});S=S.slice(0,8);saveS();showSaved();G('info').textContent='Route saved. See the Community & Public Transportation tab.'};
G('shareR').onclick=async()=>{if(!routes.length)return;const s=rstats(routes[cur],last.m),txt=`TrafficAI trip: ${last.st.join(' > ')}, ${s.t} min, ${s.d} km.`;
 try{if(navigator.share)await navigator.share({title:'TrafficAI trip',text:txt});else{await navigator.clipboard.writeText(txt);G('info').textContent='Trip summary copied: '+txt}}catch(e){G('info').textContent=txt}};
G('rform').addEventListener('submit',()=>{const r=R[0];try{if('Notification' in window){const n=()=>new Notification('TrafficAI',{body:`${r.type} reported near ${r.node}.`});if(Notification.permission==='granted')n();else if(Notification.permission!=='denied')Notification.requestPermission().then(p=>p==='granted'&&n())}}catch(e){}});
const opt=(el,list,none)=>{if(none)el.add(new Option('None',''));list.forEach(n=>el.add(new Option(n,n)))};
opt(G('from'),names);opt(G('to'),names);opt(G('via1'),names,1);opt(G('via2'),names,1);G('from').value='Harbor';G('to').value='Airport';
const dep=G('dep');for(let i=0;i<24;i++)dep.add(new Option(String(i).padStart(2,'0')+':00',i));
dep.value=hs.value;dep.onchange=()=>{hs.value=dep.value;predict()};hs.addEventListener('change',()=>dep.value=hs.value);
['from','to','via1','via2','mode'].forEach(id=>G(id).addEventListener('change',route));['lTraf','lInc','lClose','lSpeed','lSat'].forEach(id=>G(id).addEventListener('change',drawMap));
const roleUI=()=>{G('exp').disabled=role()!=='admin';G('exp').title=role()==='admin'?'':'Administrators only';showReports()};
G('role').addEventListener('change',roleUI);window.mapReady=true;roleUI();showSaved();predict();
