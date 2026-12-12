const inbox='AbdulAbdi@protonmail.com';
const field=(label,type='text',wide=false)=>'<label class="'+(wide?'wide':'')+'">'+label+'<input required name="'+label+'" type="'+type+'" maxlength="200"></label>';
for(const invite of [false,true]){
 const form=document.createElement('form');
 const topic=invite?'Event invitation':'Website message';
 form.innerHTML=field('Full name')+field('Email','email')+(invite?field('Event name')+field('Host or organization')+field('Event date','date')+field('Time and time zone')+field('Venue or online meeting link','text',true):field('Subject','text',true))+
 '<label class="wide">'+(invite?'Event details and requested role':'Message')+'<textarea name="Message" rows="5" maxlength="5000" required></textarea></label><p>Please omit confidential information.'+(invite?' Attendance requires a separate confirmation.':'')+'</p><button class="btn wide">'+(invite?'Send Invitation':'Send Message')+' <span>→</span></button><output role="status"></output>';
 document.querySelector('#forms').append(form);
 form.onsubmit=async event=>{
 event.preventDefault();
 const button=form.querySelector('button'), status=form.querySelector('output');
 if(button.disabled)return;
 const data=Object.fromEntries(new FormData(form));
 if(Object.values(data).some(v=>!v.trim())){status.textContent='Please complete each field.';return}
 button.disabled=true;status.textContent='Sending…';
 try{
 const res=await fetch('https://formsubmit.co/ajax/'+inbox,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({...data,email:data.Email,_subject:topic+' | Abdul Abdi',_template:'table'}),signal:AbortSignal.timeout(20000)});
 const result=await res.json();
 if(!res.ok||String(result.success)!=='true'||/activat|verify/i.test(result.message||''))throw Error();
 status.textContent='Thank you. Your '+(invite?'invitation':'message')+' was submitted.';form.reset();
 }catch{
 status.textContent='Submission could not be confirmed. ';
 const a=document.createElement('a');a.href='mailto:'+inbox+'?subject='+encodeURIComponent(topic)+'&body='+encodeURIComponent(Object.entries(data).map(([k,v])=>k+': '+v).join('\n'));a.textContent='Send directly by email';status.append(a);
 }finally{button.disabled=false}
 };
}
function show(){
 const hash=location.hash||'#home',invite=hash==='#invite';
 document.forms[0].hidden=invite;document.forms[1].hidden=!invite;
 document.getElementById('title').textContent=invite?'Invite Me':'Contact Me';
 document.querySelectorAll('nav a,.tabs a').forEach(a=>a.hash===hash&&!a.classList.contains('brand')?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 if(invite||hash==='#contact')document.querySelector('#reach').scrollIntoView();
 if(hash==='#home')scrollTo(0,0)
}
onhashchange=show;show();
document.querySelectorAll('a[href^="#"]').forEach(a=>a.onclick=e=>{if(location.hash===a.hash&&a.hash!=='#about'){e.preventDefault();show()}});

const toggle=document.querySelector('#toggle');
const nav=toggle.closest('nav');
const openMenu=()=>toggle.getAttribute('aria-expanded')==='true';
function closeMenu(){toggle.setAttribute('aria-expanded','false')}
toggle.addEventListener('click',()=>toggle.setAttribute('aria-expanded',String(!openMenu())));
document.addEventListener('click',event=>{
 if(!nav.contains(event.target)||event.target.closest('a'))closeMenu();
});
document.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&openMenu()){closeMenu();toggle.focus()}
});
document.addEventListener('focusin',event=>{if(!nav.contains(event.target))closeMenu()});
matchMedia('(max-width:800px)').addEventListener('change',closeMenu);
