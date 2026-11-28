/* TrafficAI shared sample data and helpers (illustrative only, not real measurements) */
const BASE=[8,6,5,5,8,18,38,72,85,60,45,42,48,45,44,52,70,88,92,68,45,30,20,12];
const lvl=v=>v>=70?['High','h']:v>=40?['Moderate','m']:['Low','l'];
const pad=h=>String(h).padStart(2,'0')+':00';
const $=id=>document.getElementById(id);
const ROADS=[['Bay Rd',50,2,.8],['Main St',50,3,1.1],['Ring Rd',60,2,.9],['Mill Rd',40,2,.6],['Park Ave',50,2,.9],['Arena Way',50,3,1],['Hill St',60,2,.5],['Center Ave',50,3,1.2]];
function predictAll(rain,ev){return BASE.map((v,i)=>Math.min(100,Math.round(v*(1+rain*.18)+(ev&&i>=17&&i<=21?18:0))));}
function roadRow(r,c){const dens=Math.round(c*r[2]*45)+2,spd=Math.round(r[1]*(1-.7*c)),vol=Math.round(dens*spd/10)*10,delay=Math.round(3600/spd-3600/r[1]);return{name:r[0],limit:r[1],lanes:r[2],dens,spd,vol,delay};}
function fillHours(sel){for(let i=0;i<24;i++)sel.add(new Option(pad(i),i));sel.value=new Date().getHours();}
function getRole(){try{return localStorage.getItem('trafficai-role')||'admin'}catch(e){return 'admin'}}
function getPrefs(){try{return JSON.parse(localStorage.getItem('trafficai-prefs')||'{}')}catch(e){return {}}}
function getReports(){try{return JSON.parse(localStorage.getItem('trafficai-reports')||'[]')}catch(e){return []}}

/* Settings that apply across the site (saved by the Settings page) */
const useMph=()=>getPrefs().units==='mph';
const unitS=()=>useMph()?'mph':'km/h',distU=()=>useMph()?'mi':'km',spdU=v=>Math.round(useMph()?v*0.621371:v),dk=()=>useMph()?1.609344:1;
const refreshSec=()=>({'1 second':1,'5 seconds':5,'30 seconds':30}[getPrefs().refresh]||1);
function applyProfile(){const n=(getPrefs().name||'').trim()||'Administrator',a=$('userName'),r=$('userRole');
 if(a)a.textContent=n;if(r)r.textContent=getRole()==='admin'?'Admin':'Public';}
function showAlert(v,h){const b=$('alertBox');if(!b)return;const a=getPrefs().alerts||'Moderate and above',min=a==='High only'?70:a==='Off'?101:40;
 b.innerHTML='';if(v<min){b.className='d-none';return}
 b.className='alert alert-'+(v>=70?'danger':'warning')+' d-flex align-items-center gap-2';
 const i=document.createElement('i');i.className='bi bi-exclamation-triangle-fill';const s=document.createElement('span');
 s.textContent=`Congestion alert: ${pad(h)} is predicted ${lvl(v)[0].toLowerCase()} (${v}/100).`;b.append(i,s);}
applyProfile();


/* Intersection model shared by Signals page and Dashboard alerts (simple illustrative model) */
const SIGDEF=[{n:'Main St & Ring Rd',plan:'Adaptive',cycle:40,d:18},{n:'Bay Rd & Pier St',plan:'Fixed',cycle:60,d:26},{n:'Center Ave & Jet Rd',plan:'Adaptive',cycle:45,d:34},{n:'Mill Rd & Care Rd',plan:'Fixed',cycle:50,d:9}];
function getSig(){try{const s=JSON.parse(localStorage.getItem('trafficai-signals')||'null');if(Array.isArray(s)&&s.length===SIGDEF.length)return SIGDEF.map((d,i)=>({...d,plan:s[i].plan,cycle:s[i].cycle}))}catch(e){}return SIGDEF.map(d=>({...d}))}
const sigQ=s=>+(s.d*(s.cycle/60)*.45*(s.plan==='Adaptive'?.65:1)).toFixed(1);
const sigBase=s=>+(s.d*.45).toFixed(1);
const sigStatus=q=>q<5?['Normal','success']:q<9?['Busy','warning']:['Congested','danger'];
function hourRanges(a){if(!a.length)return '';const o=[];let s=a[0],p=a[0];for(let i=1;i<=a.length;i++){if(a[i]!==p+1){o.push(s===p?pad(p):pad(s)+' to '+pad(p+1));s=a[i]}p=a[i]}return o.join(', ')}
