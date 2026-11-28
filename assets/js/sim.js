(function(){
  const cv=document.getElementById('sim'),g=cv.getContext('2d'),W=520,C=W/2;
  const out=document.getElementById('waiting'),btns=document.querySelectorAll('.sim-mode button');
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let mode='adaptive',q={N:3,S:3,E:3,W:3},phase='NS',pt=0,yel=0,next=null,clock=0,acc={N:0,S:0,E:0,W:0};
  const ph=document.getElementById('phase'),af=document.getElementById('avgFixed'),at=document.getElementById('avgAdaptive'),avg={fixed:{s:0,t:0},adaptive:{s:0,t:0}};
  const YEL=2,MIN=5,MAX=16,FIX=10;
  let em=null,emT=0;const emBtn=document.getElementById('emBtn'),emDir=document.getElementById('emDir'),emOut=document.getElementById('emStatus'),DN={N:'north',S:'south',E:'east',W:'west'};
  function demand(){return Math.floor(clock/20)%2===0?{E:.55,W:.55,N:.12,S:.12}:{N:.55,S:.55,E:.12,W:.12};}
  function step(dt){
    clock+=dt;pt+=dt;const d=demand();
    for(const k in q){acc[k]+=d[k]*dt;while(acc[k]>=1){acc[k]--;q[k]++;}}
    if(yel>0){yel-=dt;if(yel<=0){phase=next;pt=0;}}
    else{
      const own=phase==='NS'?q.N+q.S:q.E+q.W,oth=phase==='NS'?q.E+q.W:q.N+q.S;
      const emNeeds=em&&!phase.includes(em.dir),emHold=em&&phase.includes(em.dir);
      if(emHold){emT+=dt;if(emT>=5){em=null;emT=0;if(emOut)emOut.textContent='Emergency vehicle has passed. Normal timing resumed.';}}
      const sw=emNeeds?pt>=2:emHold?false:mode==='fixed'?pt>=FIX:(pt>=MIN&&(own===0||pt>=MAX)&&oth>0)||(pt>=MIN&&oth>own*2.5);
      if(sw){yel=YEL;next=phase==='NS'?'EW':'NS';}
      else{const rate=1.4;const ks=phase==='NS'?['N','S']:['E','W'];
        ks.forEach(k=>{acc['_'+k]=(acc['_'+k]||0)+rate*dt;while(acc['_'+k]>=1){acc['_'+k]--;if(q[k]>0)q[k]--;}});}
    }
    const n=q.N+q.S+q.E+q.W;out.textContent=n;
    const a=avg[mode];a.s+=n*dt;a.t+=dt;
    if(ph)ph.textContent=yel>0?'Changing':(phase==='NS'?'North\u2013south':'East\u2013west');
    ['N','S','E','W'].forEach(k=>{const e=document.getElementById('q'+k);if(e)e.textContent=q[k];});
    const sc=document.getElementById('score');if(sc)sc.textContent=(avg.fixed.t>5&&avg.adaptive.t>5&&avg.fixed.s>0)?Math.round((1-(avg.adaptive.s/avg.adaptive.t)/(avg.fixed.s/avg.fixed.t))*100)+'%':'Run both plans';
    if(af&&at){af.textContent=avg.fixed.t?(avg.fixed.s/avg.fixed.t).toFixed(1):'\u2013';at.textContent=avg.adaptive.t?(avg.adaptive.s/avg.adaptive.t).toFixed(1):'\u2013';}
  }
  function car(x,y,w,h,late){g.fillStyle=late?'#f2b600':'#e9eeeb';g.beginPath();g.roundRect(x,y,w,h,3);g.fill();}
  function sig(x,y,k){const on=yel>0?(phase.includes(k)?'y':'r'):(phase.includes(k)?'g':'r');
    g.fillStyle=on==='g'?'#2e9e62':on==='y'?'#f2b600':'#d8433b';g.beginPath();g.arc(x,y,9,0,7);g.fill();}
  function draw(){
    g.clearRect(0,0,W,W);g.fillStyle='#2a3034';g.fillRect(C-56,0,112,W);g.fillRect(0,C-56,W,112);
    g.strokeStyle='#f2b600';g.lineWidth=3;g.setLineDash([16,12]);
    g.beginPath();g.moveTo(C,0);g.lineTo(C,C-56);g.moveTo(C,C+56);g.lineTo(C,W);g.moveTo(0,C);g.lineTo(C-56,C);g.moveTo(C+56,C);g.lineTo(W,C);g.stroke();g.setLineDash([]);
    g.fillStyle='#fff';g.fillRect(C-56,C-62,56,4);g.fillRect(C,C+58,56,4);g.fillRect(C-62,C,4,56);g.fillRect(C+58,C-56,4,56);
    for(let i=0;i<Math.min(q.N,12);i++)car(C-40,C-84-i*20,24,16,i>8);
    for(let i=0;i<Math.min(q.S,12);i++)car(C+16,C+68+i*20,24,16,i>8);
    for(let i=0;i<Math.min(q.E,12);i++)car(C+68+i*26,C-40,22,24,i>8);
    for(let i=0;i<Math.min(q.W,12);i++)car(C-90-i*26,C+16,22,24,i>8);
    if(em){const e=em.dir,p=e==='N'?[C-40,C-84,24,16]:e==='S'?[C+16,C+68,24,16]:e==='E'?[C+68,C-40,22,24]:[C-90,C+16,22,24];g.fillStyle=(Math.floor(clock*3)%2)?'#d8433b':'#3b6fd8';g.beginPath();g.roundRect(p[0],p[1],p[2],p[3],3);g.fill();g.fillStyle='#fff';g.font='bold 10px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('EV',p[0]+p[2]/2,p[1]+p[3]/2);}
    sig(C-70,C-70,'NS');sig(C+70,C+70,'NS');sig(C+70,C-70,'EW');sig(C-70,C+70,'EW');
  }
  let last=0;
  function loop(t){const dt=Math.min((t-last)/1000||0,.1);last=t;step(dt);draw();requestAnimationFrame(loop);}
  if(emBtn)emBtn.addEventListener('click',()=>{if(em)return;em={dir:emDir.value};emT=0;if(emOut)emOut.textContent='Emergency vehicle approaching from the '+DN[em.dir]+'. Signals are clearing the way.';});
  btns.forEach(b=>b.addEventListener('click',()=>{mode=b.dataset.mode;btns.forEach(x=>x.setAttribute('aria-pressed',x===b));}));
  if(still){for(let i=0;i<300;i++)step(.1);draw();btns.forEach(b=>b.addEventListener('click',()=>{for(let i=0;i<300;i++)step(.1);draw();}));}
  else requestAnimationFrame(loop);
})();
