const $=s=>document.querySelector(s);
document.querySelectorAll('.tab').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.tab,.panel').forEach(x=>x.classList.remove('active'));btn.classList.add('active');$('#'+btn.dataset.tab).classList.add('active');}));
let tasks=JSON.parse(localStorage.getItem('me1085_tasks')||'[]');
function renderTasks(){$('#task-list').innerHTML='';tasks.forEach((t,i)=>{const li=document.createElement('li');li.textContent=t+' ';const b=document.createElement('button');b.textContent='حذف';b.type='button';b.addEventListener('click',()=>{tasks.splice(i,1);saveTasks()});li.appendChild(b);$('#task-list').appendChild(li);});}
function saveTasks(){localStorage.setItem('me1085_tasks',JSON.stringify(tasks));renderTasks();}
$('#task-form').addEventListener('submit',e=>{e.preventDefault();const v=$('#task-input').value.trim();if(v){tasks.push(v);$('#task-input').value='';saveTasks();}});
renderTasks();
$('#note-input').value=localStorage.getItem('me1085_note')||'';
$('#save-note').addEventListener('click',()=>{localStorage.setItem('me1085_note',$('#note-input').value);$('#note-status').textContent='یادداشت روی این دستگاه ذخیره شد.';});
function replyTo(message){
 const m=message.trim().toLowerCase();
 const addMatch=message.match(/^(?:یک کار جدید|افزودن کار|کار جدید)\s*[:：]?\s*(.+)$/);
 if(addMatch){const task=addMatch[1].trim();if(task){tasks.push(task);saveTasks();return 'انجام شد؛ این کار را به فهرستت اضافه کردم: '+task;} }
 if(/چه کارهایی دارم|نمایش کارها|فهرست کارها|کارهای من/.test(m)){return tasks.length?'کارهای ثبت‌شده تو:\n'+tasks.map((t,i)=>(i+1)+'. '+t).join('\n'):'فعلاً کاری ثبت نکرده‌ای.';}
 if(/سلام|درود|hello/.test(m))return 'سلام! خوشحالم که از ME1085 استفاده می‌کنی. می‌توانی از من بخواهی کاری به فهرستت اضافه کنم یا کارهایت را نشان بدهم.';
 if(/ساعت|زمان/.test(m))return 'زمان فعلی گوشی: '+new Date().toLocaleTimeString('fa-IR');
 if(/تاریخ|امروز/.test(m))return 'تاریخ امروز دستگاه: '+new Date().toLocaleDateString('fa-IR');
 if(/کمک|راهنما/.test(m))return 'فعلاً این فرمان‌ها را می‌شناسم:\n• سلام\n• چه کارهایی دارم؟\n• یک کار جدید: مطالعه پایتون\n• ساعت چنده؟\n• امروز چندمه؟';
 return 'پیامت را دریافت کردم. در نسخه آزمایشی هنوز مدل زبانی واقعی متصل نیستم؛ فعلاً می‌توانم کارها را ثبت و فهرست کنم و تاریخ و ساعت گوشی را بگویم. برای راهنما بنویس «کمک».';
}
function addChat(text,cls){const p=document.createElement('p');p.className=cls;p.textContent=text;$('#chat-log').appendChild(p);$('#chat-log').scrollTop=$('#chat-log').scrollHeight;}
$('#chat-form').addEventListener('submit',e=>{e.preventDefault();const v=$('#chat-input').value.trim();if(!v)return;addChat('شما: '+v,'user');addChat('ME1085: '+replyTo(v),'bot');$('#chat-input').value='';});
