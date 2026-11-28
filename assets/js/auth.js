/* Adds a show/hide (eye) button to every password field */
document.querySelectorAll('input[type="password"]').forEach(function(inp){
  var grp=inp.closest('.input-group');
  if(!grp){grp=document.createElement('div');grp.className='input-group';inp.parentNode.insertBefore(grp,inp);grp.appendChild(inp);}
  var btn=document.createElement('button');
  btn.type='button';btn.className='btn pw-toggle';
  btn.setAttribute('aria-label','Show password');btn.setAttribute('aria-pressed','false');
  btn.innerHTML='<i class="bi bi-eye" aria-hidden="true"></i>';
  btn.addEventListener('click',function(){
    var show=inp.type==='password';
    inp.type=show?'text':'password';
    btn.setAttribute('aria-pressed',show?'true':'false');
    btn.setAttribute('aria-label',show?'Hide password':'Show password');
    btn.firstChild.className=show?'bi bi-eye-slash':'bi bi-eye';
    inp.focus();
  });
  grp.appendChild(btn);
});
