// Gaps follow selected stops in driving order. -1 joins two half days.
function timeline(t){
 let cursor=t.before
 const stays=t.stay.filter(Boolean)
 return stays.map((length,i)=>{
  const start=t.custom.short?Math.floor(i*t.days/stays.length):cursor+(t.gaps?.[i]||0)
  cursor=start+Math.ceil(length)
  return {start,end:cursor,length}
 })
}
function validGaps(t){
 if(t.gaps===undefined)return true
 const a=t.stay.filter(Boolean)
 return !t.custom.short&&Array.isArray(t.gaps)&&a.length===t.gaps.length&&t.gaps.every((g,i)=>
 Number.isInteger(g)&&g<=90&&(g>=0||g===-1&&a[i-1]===.5&&a[i]===.5&&t.gaps[i-1]!==-1))
}
function movePlan(t,i,offset){
 const rows=timeline(t),gaps=rows.map((_,j)=>t.gaps?.[j]||0)
 gaps[i]+=offset-rows[i].start
 return validGaps({...t,gaps})?gaps:null
}
const isDay=s=>typeof s==='string'&&/^\d{4}-\d\d-\d\d$/.test(s)&&Number.isFinite(Date.parse(s))&&shiftDate(s,0)===s
const deadlines=t=>items(t).map((x,i)=>({x,i})).filter(({x})=>included(x,t)&&x.status!=='Confirmed'&&isDay(x.due)).sort((a,b)=>a.x.due.localeCompare(b.x.due))
function clashes(t){
 const alerts=[],rows=timeline(t),parks=selected(t),stays=[]
 if(t.custom.short)alerts.push('Review visit lengths in Dates & parks before moving stops.')
 if(!isDay(t.date))return alerts
 const end=shiftDate(t.date,t.days)
 for(const x of items(t).filter(x=>included(x,t)&&isDay(x.date))){
  const name=x.name||x.kind,last=shiftDate(x.date,stayItem(x)?x.nights:1)
  if(x.date<t.date||last>end||stayItem(x)&&last===end)alerts.push(name+' falls outside the trip.')
  if(stayItem(x)){
   const other=stays.find(y=>y.date<last&&y.last>x.date)
   if(other)alerts.push(name+' overlaps '+other.name+'.')
   stays.push({date:x.date,last,name})
  }else if(x.park){
   const r=rows[parks.findIndex(s=>s.name===x.park)]
   if(r&&(x.date<shiftDate(t.date,r.start)||x.date>=shiftDate(t.date,r.end)))alerts.push(name+' is outside your '+x.park+' visit.')
  }
  if(x.status!=='Confirmed'&&isDay(x.due)&&x.due>x.date)alerts.push(name+' has a deadline after arrival.')
 }
 return alerts
}
function moveVisit(i,d){
 const gaps=movePlan(trip,i,d)
 if(!gaps){modal('Check visit order','<p>Keep the driving order. Only two half days can share a date.</p>'+primary('Choose a day','chooseDay('+i+')'));return}
 trip.gaps=gaps;trip.custom.time=true;trip.days=countDays(trip)
 keepPrep();agenda(d)
}
function chooseDay(i){
 const rows=timeline(trip),first=i?rows[i-1].end:trip.before
 const options=Array.from({length:92},(_,j)=>first+j-1).filter(d=>movePlan(trip,i,d))
 editor(selected()[i].name,'<small>Later stops move with this visit. Reservations stay on their original dates.</small>'+
 (options.includes(first-1)?B('Share '+dayText(trip,first,first)+' with '+esc(selected()[i-1].name),'moveVisit('+i+','+(first-1)+')','secondary'):'')+
 pick('day','Visit starts',options.map(d=>[d,dayText(trip,d+1,d+1)+(d<first?' · Share day':d===rows[i].start?' · Current':'')]),rows[i].start)+
 link('Back to calendar','agenda('+rows[i].start+')'),v=>moveVisit(i,+v.day),'Move visit')
}
function agenda(d=0){
 const t=trip,rows=timeline(t),parks=selected(t),alerts=clashes(t),due=deadlines(t)
 const week=Math.floor(d/7)*7,end=Math.min(t.days,week+7)
 const nav=(label,to)=>to<0||to>=t.days?'<span></span>':link(label,'agenda('+to+')')
 let html='<div class="kit">'+titleCost(t.days+' days · '+estimate(t),link('Dates & parks','schedule()'))+
 pair(B('Spending','spending()','secondary'),B(t.completed?'Reopen trip':'Finish trip','finishTrip()','secondary'))+
 (alerts.length?'<section role="alert"><b>Review dates</b>'+alerts.map(a=>'<small>'+esc(a)+'</small>').join('')+'</section>':'')+
 '<small>Tap a park or drag it to a day. Later stops shift with it. Two half days can share a date. Check drive time before combining stops.</small>'+
 '<div class="row">'+nav('‹ Earlier',week-7)+'<b>Days '+(week+1)+'–'+end+'</b>'+nav('Later ›',end)+'</div><div class="agenda">'
 for(let j=week;j<end;j++){
  let chips=''
  rows.forEach(({start,end,length},i)=>{
   if(start<=j&&j<end){
    const label=esc(parks[i].name)+(length===.5?' · ½ day':'')
    chips+=t.custom.short||start!==j?'<small>'+label+'</small>':B(label,'chooseDay('+i+')','secondary').replace('<button','<button draggable="true" data-visit="'+i+'"')
   }
  })
  html+='<div data-day="'+j+'"><b>'+dayText(t,j+1,j+1)+'</b><div>'+(chips||'<small>Travel / rest</small>')+
  items(t).filter(x=>included(x,t)&&isDay(t.date)&&x.date===shiftDate(t.date,j)).map(x=>'<small>'+esc(x.name||x.kind)+'</small>').join('')+'</div></div>'
 }
 modal('Trip calendar',html+'</div>'+line(2,'Booking reminders',due.length?due.length+' pending · '+dueText(due[0].x):'Add a deadline','reminderList()')+
 (isDay(t.date)||due.length||items(t).some(x=>included(x,t)&&isDay(x.date))?primary('Export calendar (.ics)','exportAgenda()'):B('Add departure to export','schedule()','secondary'))+
 '<small>Import into Google or Apple Calendar. Includes dated visits, bookings and pending deadlines. Check notification settings after import. Changes require a new export.</small></div>')
 const grid=document.querySelector('.agenda')
 grid.ondragstart=e=>e.dataTransfer.setData('text/plain',e.target.dataset.visit)
 grid.ondragover=e=>{e.preventDefault();grid.querySelector('.target')?.classList.remove('target');e.target.closest('[data-day]')?.classList.add('target')}
 grid.ondragend=()=>grid.querySelector('.target')?.classList.remove('target')
 grid.ondrop=e=>{
  e.preventDefault()
  const day=e.target.closest('[data-day]'),id=e.dataTransfer.getData('text/plain')
  if(day&&/^\d+$/.test(id)&&rows[+id]&&!t.custom.short)moveVisit(+id,+day.dataset.day)
 }
}
function reminderList(){
 const due=deadlines(trip)
 modal('Booking reminders','<div class="kit"><small>Set a booking deadline on a stay or reservation. Confirmed bookings drop off this list. Export to your calendar for alerts outside Parkbound.</small>'+
 due.map(({x,i})=>line(2,x.name||x.kind,dueText(x),'editRecord('+stayItem(x)+','+i+')')).join('')+
 pair(B('Stays','records(true)','secondary'),B('Reservations','records(false)','secondary'))+link('Trip calendar','agenda()')+'</div>')
}
function calendarData(t){
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Parkbound//Trip Planner//EN','CALSCALE:GREGORIAN']
 const stamp=new Date().toISOString().replace(/[-:]/g,'').split('.')[0]+'Z'
 function event(key,date,n,label,alarm=false){
  if(!isDay(date))return
  const clean=label.replace(/\\/g,'\\\\').replace(/[\r\n]+/g,'\\n').replace(/[,;]/g,'\\$&')
  lines.push('BEGIN:VEVENT','UID:'+encodeURIComponent(t.id||'draft-'+t.r+'-'+t.date)+'-'+key+'@parkbound','DTSTAMP:'+stamp,
  'DTSTART;VALUE=DATE:'+date.replaceAll('-',''),'DTEND;VALUE=DATE:'+shiftDate(date,n).replaceAll('-',''),'SUMMARY:'+clean)
  if(alarm)lines.push('BEGIN:VALARM','ACTION:DISPLAY','TRIGGER:-P1D','DESCRIPTION:Booking due tomorrow','END:VALARM')
  lines.push('END:VEVENT')
 }
 const rows=timeline(t)
 selected(t).forEach((s,i)=>event('park-'+s.code,arrival(t,i),rows[i].end-rows[i].start,s.name+(rows[i].length===.5?' (half day)':'')))
 items(t).forEach((x,i)=>{
  if(included(x,t))event('booking-'+i,x.date,stayItem(x)?x.nights:1,x.kind+(x.park?' · '+x.park:''))
 })
 deadlines(t).forEach(({x,i})=>event('due-'+i,x.due,1,'Book '+x.kind+(x.park?' · '+x.park:''),true))
 lines.push('END:VCALENDAR')
 const enc=new TextEncoder()
 return lines.map(line=>{
  let size=0,out=''
  for(const ch of line){
   const bytes=enc.encode(ch).length
   if(size+bytes>75){out+='\r\n ';size=1}
   out+=ch;size+=bytes
  }
  return out
 }).join('\r\n')+'\r\n'
}
function exportAgenda(){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([calendarData(trip)],{type:'text/calendar;charset=utf-8'}))
 a.download='Parkbound.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
const categories=['Fuel','Overnights','Food','Flights, fees & other']
const formatCents=cents=>(cents/100).toLocaleString('en-US',{style:'currency',currency:'USD'})
const spent=(t,category)=>(t.expenses||[]).reduce((sum,x)=>sum+(!category||category===x.category?x.cents:0),0)
function validJournal(t){
 return (!t.completed||isDay(t.completed))&&validGaps(t)&&(!t.gaps||t.days===countDays(t))&&
 (t.expenses===undefined||Array.isArray(t.expenses)&&t.expenses.every(x=>x&&categories.includes(x.category)&&Number.isInteger(x.cents)&&x.cents>0&&x.cents<=100000000&&isDay(x.date)&&typeof x.note==='string'&&x.note.length<=100))
}
function spending(){
 const plan=costs(trip),actual=spent(trip),diff=Math.round(total(trip)*100)-actual
 modal('Trip spending','<div class="kit"><section>'+titleCost('Logged',formatCents(actual))+'<small>'+estimate(trip)+' planned · '+formatCents(Math.abs(diff))+(diff<0?' above':' below')+' estimate</small></section>'+
 primary('Add expense','expense()')+'<section>'+categories.map(c=>titleCost(c,formatCents(spent(trip,c)))+'<small>'+money(plan[c])+' planned</small>').join('')+'</section>'+
 (trip.expenses||[]).map((x,i)=>line(11,x.category+' · '+formatCents(x.cents),fmt(x.date)+(x.note?' · '+x.note:''),'expense('+i+')')).join('')+
 link('Trip calendar','agenda()')+'</div>')
}
const journalToday=()=>new Date().toLocaleDateString('sv-SE')
function expense(i=-1){
 const x=trip.expenses?.[i]
 editor(x?'Edit expense':'Add expense',pick('category','Category',choices(categories),x?.category||'Fuel')+
 num('amount','Amount ($)',x?x.cents/100:'',.01)+inputField('date','Paid on',x?.date||journalToday(),'date').replace('<input','<input required')+
 inputField('note','Private note',x?.note)+(x?B('Delete expense','deleteExpense('+i+')','danger'):'')+link('Cancel','spending()'),v=>{
  const list=trip.expenses??=[]
  list[x?i:list.length]={category:v.category,cents:Math.round(+v.amount*100),date:v.date,note:v.note}
  keepPrep();spending()
 },'Record expense')
}
function deleteExpense(i){
 if(confirm('Delete this expense?')){trip.expenses.splice(i,1);keepPrep();spending()}
}
function finishTrip(){
 const old=trip.completed
 if(!confirm(old?'Return this trip to active planning?':'Save this trip in history? Passport visits remain unchanged.'))return
 trip.completed=old?'':journalToday()
 if(!storeTrip()){trip.completed=old;return}
 go(3)
 if(trip.completed)tripHistory()
}
function tripHistory(){
 const list=db.saved.map((t,i)=>({t,i})).filter(({t})=>t.completed).sort((a,b)=>b.t.completed.localeCompare(a.t.completed))
 modal('Trip history','<div class="kit">'+(list.length?list.map(({t,i})=>line(3,routeFor(t).name,'Completed '+fmt(t.completed)+' · '+formatCents(spent(t))+' logged','loadTrip('+i+')')).join(''):'<small>Open an itinerary and choose Trip calendar, then Finish trip.</small>')+'</div>')
}
