const $ = s => document.querySelector(s);
document.querySelectorAll('.tab').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.tab,.panel').forEach(x => x.classList.remove('active'));
  btn.classList.add('active'); $('#'+btn.dataset.tab).classList.add('active');
}));
let tasks = JSON.parse(localStorage.getItem('me1085_tasks') || '[]');
function renderTasks(){ $('#task-list').innerHTML=''; tasks.forEach((t,i)=>{const li=document.createElement('li');li.textContent=t+' ';const b=document.createElement('button');b.textContent='حذف';b.type='button';b.addEventListener('click',()=>{tasks.splice(i,1);saveTasks()});li.appendChild(b);$('#task-list').appendChild(li);});}
function saveTasks(){localStorage.setItem('me1085_tasks',JSON.stringify(tasks));renderTasks();}
$('#task-form').addEventListener('submit',e=>{e.preventDefault();const v=$('#task-input').value.trim();if(v){tasks.push(v);$('#task-input').value='';saveTasks();}});
renderTasks();
$('#note-input').value=localStorage.getItem('me1085_note')||'';
$('#save-note').addEventListener('click',()=>{localStorage.setItem('me1085_note',$('#note-input').value);$('#note-status').textContent='یادداشت روی این دستگاه ذخیره شد.';});
$('#chat-form').addEventListener('submit',e=>{e.preventDefault();const v=$('#chat-input').value.trim();if(!v)return;const p=document.createElement('p');p.className='user';p.textContent='شما: '+v;$('#chat-log').appendChild(p);const r=document.createElement('p');r.className='bot';r.textContent='پیامت ثبت شد. اتصال به هوش مصنوعی در نسخه بعدی اضافه می‌شود.';$('#chat-log').appendChild(r);$('#chat-input').value='';$('#chat-log').scrollTop=$('#chat-log').scrollHeight;});
