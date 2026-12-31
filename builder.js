// Approximate map points only. Source: https://en.wikipedia.org/wiki/List_of_national_parks_of_the_United_States
const extraLocations={
 "Acadia": [
  44.35,
  -68.21
 ],
 "American Samoa": [
  -14.25,
  -170.68
 ],
 "Big Bend": [
  29.25,
  -103.25
 ],
 "Congaree": [
  33.78,
  -80.78
 ],
 "Cuyahoga Valley": [
  41.24,
  -81.55
 ],
 "Denali": [
  63.33,
  -150.5
 ],
 "Gates of the Arctic": [
  67.78,
  -153.3
 ],
 "Gateway Arch": [
  38.63,
  -90.19
 ],
 "Glacier Bay": [
  58.5,
  -137
 ],
 "Great Basin": [
  38.98,
  -114.3
 ],
 "Haleakalā": [
  20.72,
  -156.17
 ],
 "Hawaiʻi Volcanoes": [
  19.38,
  -155.2
 ],
 "Hot Springs": [
  34.51,
  -93.05
 ],
 "Indiana Dunes": [
  41.6533,
  -87.0524
 ],
 "Isle Royale": [
  48.1,
  -88.55
 ],
 "Katmai": [
  58.5,
  -155
 ],
 "Kenai Fjords": [
  59.92,
  -149.65
 ],
 "Kobuk Valley": [
  67.55,
  -159.28
 ],
 "Lake Clark": [
  60.97,
  -153.42
 ],
 "Mammoth Cave": [
  37.18,
  -86.1
 ],
 "Pinnacles": [
  36.48,
  -121.16
 ],
 "Virgin Islands": [
  18.33,
  -64.73
 ],
 "Voyageurs": [
  48.5,
  -92.88
 ],
 "Wrangell–St. Elias": [
  61,
  -142
 ]
}
const transferCodes=new Set('npsa gaar glba isro katm kova lacl viis drto chis'.split(' '))
const isBuilt=t=>t.r===-1
function parkStop(name){
 const source=routes.flatMap(r=>r.stops).find(s=>s.name===name)
 const {tip,code}=parkGuide[name]
 return {name,tip,code,coords:source?.coords||extraLocations[name],to:source?.to||name+' National Park, '+parkGuide[name].region,transfer:transferCodes.has(code)}
}
function routeFor(t){
 if(!isBuilt(t))return routes[t.r]
 return {name:t.title,month:'Custom trip',stops:t.parks.map(parkStop)}
}
function validRoute(t){
 if(!isBuilt(t))return !!routes[t.r]
 return typeof t.title==='string'&&t.title.trim().length>0&&t.title.length<=48&&Array.isArray(t.parks)&&
 t.parks.length>0&&t.parks.length<=catalog.length&&new Set(t.parks).size===t.parks.length&&
 t.parks.every(n=>catalog.includes(n))&&Array.isArray(t.stay)&&t.fly===false
}
const needsMiles=t=>!milesOf(t.segments)
const estimate=t=>money(total(t))+(needsMiles(t)?' excl. fuel':'')
const parkDays=n=>Math.max(1,parseInt(parkGuide[n].time,10)||1)
const countDays=t=>(t.gaps||[]).reduce((a,b)=>a+b,0)+t.before+t.after+t.stay.reduce((sum,n)=>sum+Math.ceil(n),0)
function manualMiles(t){
 const first=parkGuide[t.parks[0]].region.split(/,| &/)[0]
 const state=({Alaska:'AK',Maine:'ME',Arizona:'AZ',California:'CA',Colorado:'CO',Florida:'FL',Utah:'UT',Nevada:'NV',Washington:'WA',Oregon:'OR',Texas:'TX','New Mexico':'NM',Wyoming:'WY',Montana:'MT',Tennessee:'TN',Virginia:'VA','West Virginia':'WV','South Dakota':'SD','North Dakota':'ND',Hawaiʻi:'HI',Arkansas:'AR',Missouri:'MO',Kentucky:'KY',Minnesota:'MN',Ohio:'OH',Indiana:'IN','South Carolina':'SC'})[first]
 return [{state:state||'CA',miles:0}]
}
function makePlan(source,names,title,editing){
 const base=editing?structuredClone(source):defaults(1)
 if(!editing){
  for(const k of ['adults','dogs','vehicle','mpg','tank','grade','reserve','party','car'])if(source[k]!=null)base[k]=source[k]
  if(!source.custom.oldRate)base.prices={...source.prices}
  if(source.rigs)base.rigs=structuredClone(source.rigs)
  if(source.weekly)base.weekly=structuredClone(source.weekly)
  base.after=0
 }
 const old=routeFor(source).stops.map(s=>s.name)
 const changed=!editing||names.join('|')!==old.join('|')
 const stay=names.map(n=>editing&&old.includes(n)?(source.stay[old.indexOf(n)]||parkDays(n)):parkDays(n))
 if(!stay.some(Boolean))stay[0]=parkDays(names[0])
 Object.assign(base,{r:-1,parks:names.slice(),title,fly:false,stay})
 if(!isBuilt(source))base.id=''
 if(editing&&!isBuilt(source)&&!source.fly&&!source.home)base.home=gateways.IE
 if(editing&&!isBuilt(source)&&source.fly){base.home=start(source);base.endCity=departures[source.r]}
 if(changed){
  base.segments=manualMiles(base)
  delete base.first
  Object.assign(base.custom,{review:true,miles:false,short:false,oldRate:false})
 }
 if(changed||!isBuilt(source)&&!base.custom.miles)refreshDrive(base)
 if(editing&&source.first!=null&&endpoints(source)[0]===endpoints(base)[0]&&base.segments[0].state===source.segments[0].state)base.first=source.first
 if(changed||stay.some((v,i)=>v!==source.stay[i]))delete base.gaps
 base.days=countDays(base)
 return base
}
function newTrip(){
 modal('New trip','<div class="stack">'+
 line(0,'Suggested trips','Choose one of 12 seasonal routes','seasonalMenu()')+
 line(1,'Build your own','Choose from all 64 parks','builder()')+
 line(7,'Explore unvisited parks',(catalog.length-count())+' remaining in your passport','builder(false,true)')+
 (isBuilt(trip)?'':line(2,'Customize a copy',routeFor(trip).name,'builder(true)'))+'</div>')
}
function seasonalMenu(){
 modal('Suggested trips','<div class="stack">'+routes.map((r,i)=>line('<img class="patch" alt="" src="'+r.img+'">',r.name,r.month+' · '+r.min+'–'+r.max+' days','choose('+i+',2,true)')).join('')+'</div>')
}
let basket
function builder(edit=false,unvisited=false){
 const copy=edit&&!isBuilt(trip)
 basket={edit,unvisited,order:false,names:edit?selected().map(s=>s.name):[],query:'',title:edit?routeFor(trip).name:''}
 modal(copy?'Customize a copy':edit?'Edit stops':unvisited?'Unvisited parks':'Build your own',
 '<div class="builder"><label>Trip name<input id="tripTitle" maxlength="48" placeholder="My park trip" value="'+esc(basket.title)+'"></label>'+
 '<div id="buildTabs" class="tabs">'+B('Choose parks','buildTab(false)')+B('Stop order','buildTab(true)')+'</div>'+
 '<div id="finder"><input aria-label="Park or state" id="buildSearch" type="search" placeholder="Search parks or states" oninput="basket.query=this.value;drawParks()">'+
 '<div class="row">'+B('All parks','unseenOnly(false)','link')+B('Unvisited','unseenOnly(true)','link')+B('Add matches','addMatches()','link')+'</div></div>'+
 '<small id="orderHint">Use the arrows to change the visit order. Half days and notes stay with each park.</small>'+
 '<div id="buildList"></div><div class="row buildEnd"><b aria-live="polite" id="buildCount"></b>'+primary('Review order','buildContinue()')+'</div></div>')
 buildTab(false)
}
function buildTab(order){
 basket.order=order
 $('finder').hidden=order
 $('orderHint').hidden=!order
 document.querySelectorAll('#buildTabs button').forEach((b,i)=>b.classList.toggle('active',!!i===order))
 $('buildList').scrollTop=0
 drawParks()
}
function unseenOnly(value){basket.unvisited=value;drawParks()}
function matchesFor(q,unvisited){
 const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036fʻ’']/g,'').trim().toLowerCase()
 return catalog.filter(n=>(!unvisited||!db.visits[n])&&norm(n+' '+parkGuide[n].region).includes(norm(q)))
}
function addMatches(){
 const names=matchesFor(basket.query,basket.unvisited)
 basket.names=[...new Set([...basket.names,...names])]
 drawParks()
}
function togglePick(i){
 const name=catalog[i],list=basket.names,j=list.indexOf(name)
 if(j<0)list.push(name)
 else list.splice(j,1)
 drawParks()
}
function movePick(i,delta){
 const a=basket.names
 if(i+delta<0||i+delta>=a.length)return
 a.splice(i+delta,0,a.splice(i,1)[0])
 drawParks()
 const item=$('buildList').children[i+delta]
 item.scrollIntoView({block:'nearest'})
 item.querySelector('button:not(:disabled)').focus({preventScroll:true})
}
function drawParks(){
 const {order,names,query,unvisited}=basket,box=$('buildList')
 const list=order?names:matchesFor(query,unvisited)
 const scroll=box.scrollTop
 document.querySelectorAll('#finder button').forEach((b,i)=>{
 if(i<2)b.setAttribute('aria-pressed',!!i===unvisited)
 else b.disabled=!list.some(n=>!names.includes(n))
 })
 box.innerHTML=list.map((n,i)=>{
 const j=names.indexOf(n),index=catalog.indexOf(n)
 const info='<span class="buildName">'+n+'<small>'+parkGuide[n].region+(db.visits[n]?' · Visited':'')+'</small></span>'
 if(!order)return '<button class="pick" aria-pressed="'+(j>=0)+'" onclick="togglePick('+index+')">'+artwork(n)+info+'<span class="num">'+(j<0?'+':j+1)+'</span></button>'
 const arrow=(label,character,delta,blocked)=>'<button aria-label="'+label+' '+n+'" '+(blocked?'disabled':'')+' onclick="movePick('+i+','+delta+')">'+character+'</button>'
 return '<div class="ordered"><b>'+(i+1)+'</b>'+info+arrow('Move up','↑',-1,!i)+arrow('Move down','↓',1,i===names.length-1)+'<button aria-label="Remove '+n+'" onclick="togglePick('+index+')">×</button></div>'
 }).join('')||'<p>'+(order?'Choose at least one park.':unvisited&&count()===64?'You’ve visited every park! Choose All parks to revisit a favorite.':'No matches. Try a different search or filter.')+'</p>'
 box.scrollTop=scroll
 $('buildCount').textContent=names.length+(names.length===1?' park':' parks')
 const next=document.querySelector('.buildEnd button')
 next.disabled=!names.length
 next.textContent=order?(basket.edit?'Apply stops':'Create plan'):'Review order'
}
function buildContinue(){
 if(!basket.order)return buildTab(true)
 const {edit,names}=basket
 if(!names.length)return
 const title=$('tripTitle').value.trim()||(names[0]+(names.length>1?' & more':'')).slice(0,48)
 const t=makePlan(trip,names,title,edit)
 if(edit&&isBuilt(trip)&&trip.custom.miles&&!t.custom.miles&&!confirm('Changing the stops clears the old mileage. Continue?'))return
 const apply=()=>{trip=t;trip.dirty=true;idx=0;persist();go(2)}
 if(!edit||!isBuilt(trip))leaveDraft(apply)
 else apply()
}
let pendingSwitch
function leaveDraft(next){
 if(!trip.dirty)return next()
 pendingSwitch=next
 modal('Keep your changes?', '<p>Save changes to <b>'+tripLabel(trip)+'</b> before switching trips?</p>'+
 primary('Save and continue','resolveSwitch(true)')+
 '<div class="actions">'+B('Stay here','closeBox()','secondary')+B('Discard changes','resolveSwitch(false)','danger')+'</div>')
}
function resolveSwitch(save){
 if(save&&!storeTrip())return
 const next=pendingSwitch
 pendingSwitch=null
 next()
}
function storeTrip(){
 const previous=db.saved,id=trip.id
 if(!id)trip.id=String(Date.now())
 trip.dirty=false
 db.saved=[structuredClone(trip),...previous.filter(t=>t.id!==trip.id)]
 if(persist())return true
 trip.dirty=true;trip.id=id;db.saved=previous
 return false
}
function tripArt(t){
 return isBuilt(t)?'<span class="tripBadge">'+artwork(selected(t)[0].name)+'</span>':pic(t.r)
}
function tripLabel(t){return esc(routeFor(t).name)}

