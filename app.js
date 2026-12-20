const TASKS=[
 ['🕌','صلاة الفجر في المسجد'],['🤲','المحافظة على الصلوات الأخرى'],['📖','قراءة القرآن والأذكار'],['🎓','4 ساعات دراسة جامعية'],['💻','ساعة برمجة وتطوير ويب'],['🏋️','الرياضة (في أيام التدريب)'],['👥','الالتزام بوقت النادي المحدد'],['📝','التحضير لليوم التالي'],['🌙','النوم الساعة 23:00']
];
const schedule=[
 ['الفجر','الصلاة في المسجد، الأذكار ثم العودة للنوم'],['08:00–08:30','استيقاظ وفطور واستعداد'],['08:30–10:30','الدراسة: فهم الدروس'],['10:30–11:00','استراحة بعيداً عن الهاتف'],['11:00–11:45','الرياضة المنزلية حسب اليوم'],['11:45–12:30','استحمام وراحة والصلاة حسب وقتها'],['12:30–14:30','الدراسة: تمارين وتطبيقات'],['14:30–15:30','غداء وراحة وصلاة الظهر حسب وقتها'],['15:30–16:30','البرمجة وتطوير الويب'],['العصر–المغرب','الصلاة والاستراحة أو النادي حسب اليوم'],['بعد المغرب','النادي أو العائلة أو وقت شخصي'],['بعد العشاء–22:00','مراجعة خفيفة وتحضير الغد'],['22:00–23:00','الابتعاد عن الشاشات والاستعداد للنوم'],['23:00','النوم']
];
const w1=[['السبت','حصر المواد + مادة 1','رياضة + Web'],['الأحد','مادة 1 + مادة 2','SESC'],['الإثنين','مادة 2 + مادة 3','رياضة + Web'],['الثلاثاء','مادة 3 + مادة 4','SESC'],['الأربعاء','مادة 4 + مادة 5','رياضة + Web'],['الخميس','مراجعة المواد 1–5','رياضة + SESC'],['الجمعة','اختبار ذاتي وتقييم','راحة + بحث مهني']];
const w2=[['السبت','استكمال أضعف مادتين','رياضة + Web'],['الأحد','مادة 1 + مادة 2','SESC'],['الإثنين','مادة 3 + مادة 4','رياضة + Web'],['الثلاثاء','مادة 5 + مادة 6','SESC'],['الأربعاء','تمارين شاملة','رياضة + Web'],['الخميس','اختبارات تجريبية','رياضة + SESC'],['الجمعة','تقييم شامل للعطلة','راحة + تخطيط']];
const workoutDays=new Set([0,2,4,5]); // السبت، الإثنين، الأربعاء، الخميس
let day=0;const KEY='winterReset14_v1';let data=JSON.parse(localStorage.getItem(KEY)||'{}');
const el=id=>document.getElementById(id);
function save(){localStorage.setItem(KEY,JSON.stringify(data));render()}
function key(){return 'd'+day}
function selected(i){return (data[key()]||[]).includes(i)}
function toggle(i,checked){let a=data[key()]||[];data[key()]=checked?[...new Set([...a,i])]:a.filter(x=>x!==i);save()}
function render(){
 el('dayLabel').textContent=`اليوم ${day+1} من 14`;
 el('dateTitle').textContent=day<7?'الأسبوع الأول · إعادة السيطرة':'الأسبوع الثاني · التثبيت والإنجاز';
 const list=el('tasks');list.innerHTML='';
 TASKS.forEach(([emoji,label],i)=>{const wrap=document.createElement('div');wrap.className='task'+(selected(i)?' done':'');wrap.innerHTML=`<input type="checkbox" id="t${i}" ${selected(i)?'checked':''}><span class="emoji">${emoji}</span><label for="t${i}">${label}</label>`;wrap.querySelector('input').addEventListener('change',e=>toggle(i,e.target.checked));list.append(wrap)});
 const n=(data[key()]||[]).length,p=Math.round(n/TASKS.length*100);el('count').textContent=`${n} / ${TASKS.length}`;el('percent').textContent=p+'%';el('dayProgress').style.width=p+'%';el('motivation').textContent=p===100?'أحسنت! أتممت مهام اليوم. 🌟':p>=50?'تقدم جيد، أكمل بهدوء.':'ابدأ بالأهم، واستمر بهدوء.';
 el('totalDone').textContent=Object.values(data).reduce((s,a)=>s+a.length,0);el('average').textContent=Math.round(Object.values(data).reduce((s,a)=>s+a.length,0)/(14*TASKS.length)*100)+'%';el('daysStarted').textContent=Array.from({length:14},(_,i)=>i).filter(i=>(data['d'+i]||[]).length>0).length;el('daysDone').textContent=Array.from({length:14},(_,i)=>i).filter(i=>(data['d'+i]||[]).length===TASKS.length).length;
 el('bars').innerHTML=Array.from({length:14},(_,i)=>{let v=(data['d'+i]||[]).length;return `<div class="barrow"><span>اليوم ${i+1}</span><div class="bartrack"><i style="width:${v/TASKS.length*100}%"></i></div><span>${v}/9</span></div>`}).join('');
}
el('prevDay').onclick=()=>{day=Math.max(0,day-1);render()};el('nextDay').onclick=()=>{day=Math.min(13,day+1);render()};
document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tab,.panel').forEach(x=>x.classList.remove('active'));b.classList.add('active');el(b.dataset.tab).classList.add('active');if(b.dataset.tab==='stats')render()});
el('schedule').innerHTML=schedule.map(([t,d])=>`<div class="slot"><time>${t}</time><div><b>${d}</b></div></div>`).join('');
function week(id,arr){el(id).innerHTML=arr.map(([d,a,b])=>`<div class="week-day"><b>${d}</b>${a}<br><span style="color:#9aa9bc">${b}</span></div>`).join('')}
week('weekOne',w1);week('weekTwo',w2);
el('reset').onclick=()=>{if(confirm('هل تريد حذف جميع بيانات التقدم والبدء من جديد؟')){data={};save()}};
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
render();