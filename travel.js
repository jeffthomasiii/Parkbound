// Explore uses local calendar days. The two June routes have different lead times.
const seasons=[[1,15],[2,15],[3,15],[4,15],[5,24],[6,6],[6,23],[7,24],[8,15],[9,7],[10,15],[11,7]]
function rankTrips(now=new Date()){
 const today=Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())
 const home=gateway(db.home),budget=db.discoveryBudget??(trip.custom.limit?trip.limit:null)
 return routes.map((r,i)=>{
  const [month,day]=seasons[i]
  let year=now.getFullYear(),when=Date.UTC(year,month-1,day)
  if(when<today)when=Date.UTC(++year,month-1,day)
  const lead=(when-today)/86400000
  const timing=Math.max(0,1-Math.max(60-lead,lead-90,0)/105)
  const fresh=r.stops.filter(s=>!db.visits[s.name]).length
  const candidate=defaults(i)
  const style=trip.party?trip.vehicle:''
  const fly=style==='Fly & drive'&&!!airports[i]
  candidate.fly=fly||(!style&&!db.home&&!!airports[i])
  for(const k of ['mpg','tank','reserve','grade','adults','food','rate','extra','prices','weekly'])candidate[k]=trip[k]
  refreshDrive(candidate)
  const drive=drivePlan(candidate)
  const distance=roadPath(home,access(r.stops[0]))?.miles
  const near=distance==null ? .5 : 1/(1+distance/600)
  const cost=drive&&!candidate.fly&&home&&budget!=null?total(candidate):null
  const fit=cost==null ? .5 : Math.min(1,budget/Math.max(cost,1))
  const boat=r.stops.some(s=>transferCodes.has(s.code))
  const vehicle=!style ? .5 : style==='Fly & drive'?(fly?1:0):
   /trailer|Motorhome/.test(style)?(boat ? .25 : 1):drive?1:.5
  const score=35*timing+25*fresh/r.stops.length+20*near+10*fit+10*vehicle
  return {i,score,lead,year,fresh,distance,cost,budget,style,boat,fly}
 }).sort((a,b)=>b.score-a.score||a.lead-b.lead||a.i-b.i)
}
function picks(now=new Date()){
 const ranked=rankTrips(now),first=ranked[0]
 const later=ranked.filter(x=>x.lead>first.lead)
 const others=[...later,...ranked.slice(1).filter(x=>x.lead<=first.lead)].slice(0,2)
 return [first,...others.sort((a,b)=>a.lead-b.lead)]
}
const freshText=n=>n?n+' new park'+(n===1?'':'s'):'All visited'
function explore(){
 const [best,...others]=picks(),i=best.i,r=routes[i]
 return '<div class="scene grow">'+pic(i)+'<span class="eyebrow">'+r.month+' · Featured road trip</span><h1>'+r.name+'</h1><div class="pickFacts">'+r.min+'–'+r.max+' days · '+(best.fresh===r.stops.length?freshText(best.fresh):r.stops.length+' parks · '+freshText(best.fresh))+'</div><div class="pickActions">'+primary('View trip '+icon(5),'detail('+i+')')+B('Why this trip?','whyTrip('+i+')','why')+'</div></div>'+
 title('Road trips',B('All 12 routes →','browse(0)','link routesLink'))+
 '<div class="duo">'+others.map(({i:j,fresh},k)=>{const a=routes[j];return B(pic(j)+'<span class="miniTag">'+(k?'Plan ahead':'Coming up')+'</span><h3>'+a.name+'</h3><small>'+a.month+' · '+a.min+'–'+a.max+' days</small><small class="fresh">'+freshText(fresh)+'</small>','detail('+j+')','scene')}).join('')+'</div>'+
 B(badge(0)+'<div>Park passport<small>'+count()+' of 64 parks visited</small></div>'+icon(6),'go(4)','passport optional')
}
function whyTrip(i){
 const a=rankTrips().find(x=>x.i===i),r=routes[i]
 const missing=r.stops.filter(s=>!db.visits[s.name]).map(s=>s.name)
 const factors=[
 ['Season · 35%',r.month+' '+a.year+' is about '+a.lead+' days away. We favor trips 60–90 days out.'],
 ['Passport · 25%',missing.length?'Still to visit — '+missing.join(', '):'You’ve visited every park on this route.'],
 ['Distance · 20%',a.distance==null?'Choose a supported home city for distance estimates.':'About '+a.distance.toLocaleString()+' road miles from '+gateways[gateway(db.home)]+' to '+r.stops[0].name+'.'],
 ['Budget · 10%',a.cost==null?(a.budget==null?'Set a spending target in Plan to compare trip costs.':a.fly?'Airfare is unknown, so the budget score is neutral.':'Set a supported home city to compare driving costs.'):money(a.cost)+' estimated against your '+money(a.budget)+' target, using your current rates and sample expenses.'],
 ['Travel style · 10%',!a.style?'Choose a travel mode in Plan to personalize this factor.':a.style+(a.style==='Fly & drive'?(a.fly?' · Airport route available':' · No preset airport'):/trailer|Motorhome/.test(a.style)?(a.boat?' · Includes a boat transfer':' · No boat transfer'):' · Driving itinerary')]]
 modal('Why this trip?', '<div class="kit"><h3>'+r.name+'</h3>'+factors.map(([n,v])=>'<section><b>'+n+'</b><small>'+esc(v)+'</small></section>').join('')+'<small>All 12 routes are compared on this device. Missing preferences receive neutral scores. Review access and prices before booking.</small>'+primary('View trip','detail('+i+')')+'</div>')
}


const lodgingTypes=['Campground','RV park','Hotel','Cabin','Other stay']
const reservationTypes=['Entry reservation','Trail permit','Camping permit','Ferry','Shuttle','Tour','Other booking']
const stages=['To book','Requested','Confirmed','Cancelled']
const items=(t=trip)=>t.prep?.items||[]
const stayItem=x=>lodgingTypes.includes(x.kind)
const included=(x,t=trip)=>x.status!=='Cancelled'&&(!x.park||selected(t).some(s=>s.name===x.park))
function stayBill(t){
 const stays=items(t).filter(x=>stayItem(x)&&included(x,t))
 const nights=stays.reduce((n,x)=>n+x.nights,0)
 const open=Math.max(0,t.days-1-nights)
 const cost=stays.reduce((n,x)=>n+x.rate*x.nights,0)+open*t.rate
 return {nights,open,cost:Math.round(cost),over:nights>t.days-1}
}
function readyData(){return trip.prep??={items:[],checks:{},extra:[],rig:''}}
function keepPrep(){
 trip.dirty=true
 const ok=persist()
 render()
 if(!ok)notify('Storage full. Export a backup before leaving.')
}
const choices=list=>list.map(v=>[v,v])
const inputField=(name,label,value='',type='text',len=100)=>'<label>'+label+'<input name="'+name+'" type="'+type+'" maxlength="'+len+'" value="'+esc(value||'')+'"></label>'
const backReady=()=>B('Back to trip readiness','readiness()','secondary')
const rigTrip=()=>/trailer|Motorhome/.test(trip.vehicle)
const baseTasks=['Pack clothing and footwear','Pack food and water','Save maps for offline use','Review weather and road access','Check entry times and permits','Confirm overnight stays','Check vehicle and fuel']
function tasks(){
 const defaults=[...baseTasks]
 if(rigTrip())defaults.push('Compare rig dimensions with road limits','Check campsite length and hookups')
 if(trip.dogs)defaults.push('Review pet rules for each park','Arrange pet care and pack supplies')
 if(selected().some(s=>transferCodes.has(s.code)))defaults.push('Confirm boat or flight transfers')
 return defaults.map((label,i)=>({label,key:'b'+(baseTasks.includes(label)?i:label)})).concat((trip.prep?.extra||[]).map((label,i)=>({label,key:'x'+i})))
}
function taskCount(){const list=tasks();return list.filter(x=>trip.prep?.checks[x.key]).length+' of '+list.length+' packed or checked'}
function readiness(){
 const b=stayBill(trip),pending=items().filter(x=>included(x)&&x.status!=='Confirmed').length
 modal('Trip readiness','<div class="kit"><b>'+tripLabel(trip)+'</b><div class="stack">'+
 line(8,'Park conditions','Alerts, fees, daylight & activities','conditionsHub()')+
 line(3,'Campgrounds & lodging',b.nights+' of '+nightsText(trip.days-1)+' · '+money(b.cost),'records(true)')+
 line(2,'Reservations & permits',pending+(pending===1?' booking needs attention':' bookings need attention'),'records(false)')+
 line(9,'RV & pet planning',trip.vehicle+' · '+trip.dogs+' dogs','accessGuide()')+
 line(0,'Packing & departure',taskCount(),'checklist()')+
 line(1,'Print & share','Preview your travel itinerary','shareView()')+'</div>'+
 '<small>Changes stay in this draft. Save to keep them in My Trips.</small>'+primary(trip.id?'Update trip':'Save trip','saveTrip()')+'</div>')
}
function recordLabel(x){
 const timing=x.date?fmt(x.date):'Date TBD'
 return (!included(x)&&x.status!=='Cancelled'?'Stop skipped · ':'')+x.status+' · '+(x.park||'Trip')+' · '+timing+(stayItem(x)?' · '+nightsText(x.nights)+' · '+money(x.rate*x.nights):'')+(dueText(x)?' · '+dueText(x):'')
}
function records(stay){
 const b=stayBill(trip)
 const rows=items().map((x,i)=>({x,i})).filter(({x})=>stayItem(x)===stay).sort((a,b)=>(a.x.due||a.x.date||'z').localeCompare(b.x.due||b.x.date||'z'))
 modal(stay?'Campgrounds & lodging':'Reservations & permits','<div class="kit">'+
 (stay?'<section>'+titleCost('Overnight estimate',money(b.cost))+'<small>'+nightsText(b.nights)+' entered · '+b.open+' at '+money(trip.rate)+' fallback rate. '+(b.over?'Check for extra or overlapping nights. ':'')+'Cancelled and skipped stops are excluded.</small></section>':'<small>Track booking dates and deadlines here. Book with the provider and enter fees under Budget. Reminders are shown in the app only.</small>')+
 primary(stay?'Add stay':'Add reservation','editRecord('+stay+')')+
 (rows.length?'<div class="stack">'+rows.map(({x,i})=>line(stay?3:2,x.name||x.kind,recordLabel(x),'editRecord('+stay+','+i+')')).join('')+'</div>':'')+
 B('Park planning links','accessGuide()','link')+backReady()+'</div>')
}
function editRecord(stay,i=-1,prefill={}){
 const x=items()[i]||prefill,parks=[...new Set([...selected().map(s=>s.name),x.park].filter(Boolean))]
 const f=editor((i<0?'Add ':'Edit ')+(stay?'stay':'reservation'),
 pick('kind','Type',choices(stay?lodgingTypes:reservationTypes),x.kind)+
 inputField('name',stay?'Property or site':'Booking name',x.name)+
 pick('park','Park',[['','Entire trip'],...choices(parks)],x.park)+pick('status','Status',choices(stages),x.status)+
 inputField('date',stay?'Check-in date':'Visit date',x.date,'date')+
 (stay?pair(num('nights','Nights',x.nights??1,1,365,1),num('rate','Nightly cost ($)',x.rate??trip.rate,0,1000000)):'')+
 inputField('due','Booking deadline',x.due,'date')+inputField('ref','Private confirmation number',x.ref)+inputField('notes','Private notes',x.notes,'text',400)+
 '<small>Confirmation numbers and private notes stay out of the shared itinerary. Local backups include them.</small>'+
 (i>=0?B('Remove record','dropRecord('+i+','+stay+')','danger'):'')+B('Cancel','records('+stay+')','link'),v=>{
  if(stay){v.nights=+v.nights;v.rate=+v.rate}
  const a=readyData().items
  if(i<0)a.push(v);else a[i]=v
  keepPrep();records(stay)
 },'Save record')
 f.elements.name.placeholder=stay?'Campground or hotel':'Permit or reservation'
}
function dropRecord(i,stay){if(confirm('Remove this record from your trip?')){readyData().items.splice(i,1);keepPrep();records(stay)}}
function accessGuide(){
 modal('RV & pet planning','<div class="kit">'+
 '<section><b>'+esc(trip.vehicle)+' · '+trip.dogs+' dogs</b><small>'+esc(trip.prep?.rig||'Record your rig length, height, site and hookup needs.')+'</small>'+B('Edit rig details','rigEdit()','link')+'</section>'+
 '<small>Compare your full vehicle and trailer dimensions with road, tunnel and campsite limits. Check where dogs are allowed, including trails, shuttles and overnight areas. Plan alternate care for restricted activities.</small>'+
 selected().map(s=>{
  const pet=petTips[parkGuide[s.name].code]
  const root='https://www.nps.gov/'+parkGuide[s.name].code+'/planyourvisit/'
  return '<section><b>'+s.name+'</b><small>'+esc(parkGuide[s.name].tip)+'</small><small><strong>Pets · </strong>'+esc(pet||'Check permitted areas, leash rules and transport restrictions before making plans.')+'</small><div class="parkLinks">'+outside(root+'index.htm','NPS planning')+(pet?outside(root+'pets.htm','NPS pet rules'):outside('https://www.nps.gov/subjects/pets/index.htm','NPS pet guide'))+'</div></section>'
 }).join('')+'<small>Use the park planning page for camping, vehicle limits and current access. Pet notes cover companion animals. Service animal rules differ.</small>'+backReady()+'</div>')
}
function rigEdit(){editor('Rig details',inputField('rig','Length, clearance, site and utility needs',trip.prep?.rig,'text',300),v=>{readyData().rig=v.rig;keepPrep();accessGuide()})}
function checklist(){
 const checks=trip.prep?.checks||{}
 modal('Packing & departure','<div class="kit"><b id="progressText">'+taskCount()+'</b><form id="addTask">'+pair('<input required aria-label="New task" placeholder="Add a task" maxlength="85" name="task">','<button class="secondary">Add task</button>')+'</form><div class="checks">'+
 tasks().map(({label,key},i)=>'<div><label><input type="checkbox" onchange="tick('+i+',this.checked)" '+(checks[key]?'checked':'')+'><span>'+esc(label)+'</span></label>'+(key[0]==='x'?B('Remove','removeTask('+key.slice(1)+')','link'):'')+'</div>').join('')+'</div>'+backReady()+'</div>')
 $('addTask').onsubmit=e=>{e.preventDefault();const label=e.target.elements.task.value.trim();if(label){readyData().extra.push(label);keepPrep();checklist()}}
}
function tick(i,v){readyData().checks[tasks()[i].key]=v;keepPrep();$('progressText').textContent=taskCount()}
function removeTask(i){
 const p=readyData()
 p.extra.splice(i,1)
 for(let j=i;j<p.extra.length;j++)p.checks['x'+j]=!!p.checks['x'+(j+1)]
 delete p.checks['x'+p.extra.length];keepPrep();checklist()
}

function itineraryText(){
 const t=trip,d=t.custom.auto?drivePlan(t):null
 const lines=['PARKBOUND',routeFor(t).name,(t.date?fmt(t.date):'Flexible departure')+' · '+t.days+' days · '+t.adults+' travelers · '+t.dogs+' dogs',t.vehicle]
 if(t.entry&&t.entry.mode!=='manual')lines.push('Entrance allowance · '+money(entryCost(t)))
 if(d)lines.push('Estimated driving · '+driveSummary(d))
 if(!needsMiles(t))lines.push('Estimated fuel · '+money(fuel(t).cost)+' · '+grades[t.grade]+' · '+t.mpg+' MPG')
 lines.push('Trip estimate · '+estimate(t),'')
 if(t.before)lines.push(dayText(t,1,t.before)+' · Travel / rest')
 selected().forEach((s,i)=>{
  lines.push(span(i)+' · '+s.name)
  if(d)lines.push('Drive from '+d.legs[i].from+' · '+driveSummary(d.legs[i]))
  lines.push('https://www.nps.gov/'+parkGuide[s.name].code+'/','')
 })
 if(d&&!t.oneWay)lines.push('Finish in '+d.legs.at(-1).to+' · '+driveSummary(d.legs.at(-1)))
 if(t.after)lines.push(dayText(t,t.days-t.after+1,t.days)+' · Travel / rest')
 const booked=items().filter(x=>included(x))
 if(booked.length)lines.push('','STAYS & BOOKINGS',...booked.map(x=>(x.name||x.kind)+' · '+recordLabel(x)))
 lines.push('','Estimates only. Verify routes, reservations and park access before traveling.')
 return lines.join('\n')
}
function shareView(){
 modal('Print & share','<div class="kit"><small>Review dates, locations and costs before sharing. Private notes, confirmation numbers and packing lists are omitted.</small><div class="actions">'+B('Print / PDF','printPlan()','secondary')+primary('Share itinerary','sharePlan()')+'</div>'+B('Download text','downloadPlan()','link')+'<pre id="travelSheet">'+esc(itineraryText())+'</pre>'+backReady()+'</div>')
}
function downloadPlan(){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([itineraryText()],{type:'text/plain;charset=utf-8'}))
 a.download='Parkbound-itinerary.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
async function sharePlan(){
 const text=itineraryText()
 try{
  if(navigator.share)return await navigator.share({title:'Parkbound itinerary',text})
  await navigator.clipboard.writeText(text)
  $('modal').querySelector('.primary').textContent='Copied to clipboard'
 }catch(e){if(e.name!=='AbortError')downloadPlan()}
}
function printPlan(){
 document.getElementById('paperTrip')?.remove()
 const sheet=document.createElement('article')
 sheet.id='paperTrip'
 const [brand,name,...lines]=itineraryText().split('\n')
 const heading=document.createElement('h1')
 heading.textContent=name
 sheet.append(brand,heading)
 for(const block of lines.join('\n').split('\n\n')){
  const part=document.createElement('section')
  const [head,...rest]=block.split('\n')
  const b=document.createElement('b')
  b.textContent=head;part.append(b,'\n'+rest.join('\n'));sheet.append(part)
 }
 document.body.append(sheet)
 const clean=()=>sheet.remove()
 window.addEventListener('afterprint',clean,{once:true})
 window.print()
}
function validPrep(p){
 if(p==null)return true
 const str=x=>typeof x==='string'&&x.length<=500
 return Array.isArray(p.items)&&Array.isArray(p.extra)&&p.extra.every(str)&&str(p.rig)&&p.checks&&typeof p.checks==='object'&&Object.values(p.checks).every(x=>typeof x==='boolean')&&
 p.items.every(x=>x&&[x.name,x.park,x.date,x.due,x.notes,x.ref].every(str)&&(!x.park||catalog.includes(x.park))&&stages.includes(x.status)&&
 (reservationTypes.includes(x.kind)||stayItem(x)&&Number.isInteger(x.nights)&&x.nights>0&&x.nights<=365&&Number.isFinite(x.rate)&&x.rate>=0&&x.rate<=1000000))
}

const petTips={
 jotr:'Keep pet outings near roads, picnic areas or campgrounds. Check the 100-foot limit before choosing a walk.',
 deva:'Plan leashed walks in developed areas. Arrange pet care for trail hikes.',
 chis:'Pets cannot visit the islands. Arrange mainland care before booking the crossing.',
 zion:'Plan for the Pa’rus Trail with a leashed dog. Pets cannot ride the park shuttle.',
 brca:'Stick to permitted paved areas. Pets cannot ride the shuttle or visit unpaved overlooks.',
 care:'Check the short list of permitted areas before choosing a walk. Backcountry trips require pet care.',
 arch:'Arrange pet care for hikes. The trail restriction also covers pets in carriers.',
 cany:'Pets cannot join hikes, even in a carrier. Check road restrictions before backcountry drives.',
 yell:'Plan separate pet care for boardwalks, hiking trails and thermal areas.'
}
const nightsText=n=>n+(n===1?' night':' nights')
function dueText(x){
 if(!x.due||!included(x)||x.status==='Confirmed')return ''
 const now=new Date(),due=new Date(x.due+'T00:00:00')
 now.setHours(0,0,0,0)
 return due<now?'Overdue · '+fmt(x.due):+due===+now?'Due today':'Due '+fmt(x.due)
}

