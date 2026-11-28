/* First-visit welcome tour (Bootstrap modal). Re-open it from the profile menu: "Take a tour". */
(function(){
  var KEY='trafficai-welcomed';
  var STEPS=[
    ['bi-speedometer2','Welcome to TrafficAI','This dashboard is a quick overview. Each card is a small preview, and the button on a card opens the full page with more detail.'],
    ['bi-layout-sidebar','Use the sidebar','Traffic Overview, Predictions, Signal Status, Simulation, Reports and Settings each have their own page. All features lists everything the demo can do.'],
    ['bi-gear','Settings and roles','In Settings, change your name, units and alert level, then press Save settings. Switch between Administrator and Public view to see how permissions change.'],
    ['bi-chat-dots','Ask the assistant','The green chat button in the corner can predict congestion, check signals, file a report or open a page. It is a rule-based helper, and all data is sample data.']
  ];
  var i=0,modal,root;
  function build(){
    root=document.createElement('div');root.className='modal fade';root.tabIndex=-1;
    root.setAttribute('aria-labelledby','tourTitle');root.setAttribute('aria-hidden','true');
    root.innerHTML='<div class="modal-dialog modal-dialog-centered"><div class="modal-content">'+
      '<div class="modal-header border-0 pb-0"><span class="small text-muted" id="tourStep"></span><button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Skip tour"></button></div>'+
      '<div class="modal-body text-center px-4 pb-2"><div class="display-5 text-brand mb-2"><i id="tourIcon" aria-hidden="true"></i></div><h2 class="h4 fw-bold" id="tourTitle"></h2><p class="mb-0" id="tourText"></p></div>'+
      '<div class="modal-footer border-0 justify-content-between"><button type="button" class="btn btn-outline-brand" id="tourBack">Back</button><div class="d-flex gap-1" id="tourDots" aria-hidden="true"></div><button type="button" class="btn btn-brand" id="tourNext">Next</button></div>'+
      '</div></div>';
    document.body.appendChild(root);
    root.querySelector('#tourBack').onclick=function(){if(i>0){i--;draw();}};
    root.querySelector('#tourNext').onclick=function(){if(i<STEPS.length-1){i++;draw();}else{modal.hide();}};
    root.addEventListener('hidden.bs.modal',function(){try{localStorage.setItem(KEY,'1');}catch(e){}});
    modal=new bootstrap.Modal(root);
  }
  function draw(){
    var s=STEPS[i];
    root.querySelector('#tourIcon').className='bi '+s[0];
    root.querySelector('#tourTitle').textContent=s[1];
    root.querySelector('#tourText').textContent=s[2];
    root.querySelector('#tourStep').textContent='Step '+(i+1)+' of '+STEPS.length;
    root.querySelector('#tourBack').style.visibility=i===0?'hidden':'visible';
    root.querySelector('#tourNext').textContent=i===STEPS.length-1?'Start exploring':'Next';
    root.querySelector('#tourDots').innerHTML=STEPS.map(function(_,k){return '<span style="width:8px;height:8px;border-radius:50%;display:inline-block;background:'+(k===i?'var(--green)':'var(--line)')+'"></span>';}).join('');
  }
  function start(){if(!root)build();i=0;draw();modal.show();}
  function seen(){try{return localStorage.getItem(KEY)==='1';}catch(e){return true;}}
  function check(){if(location.hash==='#tour'){history.replaceState(null,'',location.pathname+location.search);start();}}
  check();window.addEventListener('hashchange',check);
  if(!seen())start();
})();
