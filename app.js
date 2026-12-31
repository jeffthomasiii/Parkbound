const $=s=>document.getElementById(s),names=['Explore','Map','Plan','My Trips','More'],parks=['Zion','Bryce Canyon','Capitol Reef','Arches','Canyonlands','Joshua Tree'],days=['Days 1–2','Day 3','Days 4–5','Days 6–7','Day 8'],paths=['M2 19 9 6l4 7 3-5 6 11z M7 10l2 2 2-2','M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17M15 5v17','M3 5h18v16H3z M3 10h18M7 3v4M17 3v4M8 15h3','M3 7h18v14H3zM8 7V3h8v4M7 11v6M17 11v6','M4 12h1m6 0h1m6 0h1','M5 12h14m-6-6 6 6-6 6','M9 6l6 6-6 6','M12 22S4 14 4 9a8 8 0 1 1 16 0q0 5-8 13M9 9a3 3 0 1 0 6 0 3 3 0 1 0-6 0','M12 2a10 10 0 1 0 .01 0M12 6v6l4 2','M2 17V6q0-2 3-2h9q4 0 4 5v8h-6M2 17h4m12 0h4M6 17a3 3 0 1 0 6 0 3 3 0 1 0-6 0M6 8h6v3H6z','M3 21a9 8 0 0 1 18 0M8 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0','M3 5h18v15H3zM3 9h18M7 15h4','M4 13l5 5L20 6']
const icon=i=>'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(i==4?4:1.8)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[i]+'"/></svg>'
const other='Acadia|American Samoa|Big Bend|Congaree|Cuyahoga Valley|Denali|Gates of the Arctic|Gateway Arch|Glacier Bay|Haleakalā|Hawaiʻi Volcanoes|Hot Springs|Indiana Dunes|Isle Royale|Katmai|Kenai Fjords|Kobuk Valley|Lake Clark|Mammoth Cave|Pinnacles|Voyageurs|Wrangell–St. Elias|Virgin Islands'.split('|')
const catalog=[...new Set([...routes.flatMap(r=>r.stops.map(s=>s.name)),...other,'Great Basin'])].sort()
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const money=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0})
const key='parkbound.v1',fmt=d=>new Date(d+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})
let db={theme:'sage',visits:{},saved:[],home:'',draft:null}
try{Object.assign(db,JSON.parse(localStorage.getItem(key))||{})}catch{}
let page=0,tab=0,idx=0,slide=0,timer,active=0
// AAA statewide averages, USD/gal, Dec 26 2026. Regular, mid-grade, premium, diesel.
const rates={"AL":[3.025,3.521,3.946,4.694],"AK":[3.832,4.078,4.311,5.358],"AZ":[3.492,3.854,4.186,5.017],"AR":[2.891,3.401,3.743,4.442],"CA":[5.172,5.391,5.598,6.735],"CO":[3.123,3.525,3.858,4.4],"CT":[3.469,4.189,4.604,5.591],"DE":[3.139,3.81,4.089,5.276],"DC":[3.789,4.396,4.903,5.945],"FL":[3.285,3.762,4.093,4.959],"GA":[2.831,3.29,3.721,4.466],"HI":[5.509,5.772,6.027,7.127],"ID":[3.134,3.418,3.695,4.771],"IL":[3.5,4.107,4.674,4.923],"IN":[3.342,3.942,4.461,5.043],"IA":[2.801,3.191,3.703,4.296],"KS":[2.941,3.295,3.677,4.236],"KY":[2.988,3.556,3.983,4.627],"LA":[3.003,3.507,3.915,4.604],"ME":[3.355,3.874,4.37,5.422],"MD":[3.218,3.837,4.142,5.275],"MA":[3.373,4.049,4.471,5.424],"MI":[3.498,4.143,4.739,4.964],"MN":[3.062,3.572,4.091,4.598],"MS":[3.045,3.514,3.924,4.554],"MO":[2.921,3.31,3.647,4.323],"MT":[3.279,3.577,3.94,4.45],"NE":[3.028,3.352,3.798,4.332],"NV":[4.231,4.521,4.859,5.7],"NH":[3.325,3.905,4.371,5.313],"NJ":[3.393,4.021,4.32,5.182],"NM":[3.255,3.723,4.054,4.558],"NY":[3.58,4.139,4.546,5.725],"NC":[3.155,3.621,4.021,4.753],"ND":[3.033,3.428,3.766,4.538],"OH":[2.825,3.366,3.901,4.683],"OK":[2.851,3.297,3.599,4.068],"OR":[3.728,3.957,4.271,5.468],"PA":[3.598,4.098,4.48,5.725],"RI":[3.328,4.053,4.456,5.276],"SC":[3.05,3.521,3.918,4.472],"SD":[3.028,3.29,3.856,4.324],"TN":[2.949,3.414,3.833,4.663],"TX":[2.926,3.437,3.818,4.337],"UT":[3.088,3.354,3.612,4.721],"VT":[3.541,4.173,4.609,5.28],"VA":[3.266,3.777,4.175,5.361],"WA":[4.098,4.371,4.626,5.886],"WV":[3.212,3.623,4.065,5.331],"WI":[2.958,3.576,4.088,4.629],"WY":[3.222,3.503,3.808,4.75]}
const grades=['Regular','Mid-grade','Premium','Diesel']
const median=grades.map((_,i)=>Object.entries(rates).filter(([s])=>s!=='DC').map(([,v])=>v[i]).sort((a,b)=>a-b).slice(24,26).reduce((a,b)=>(a+b)/2))
const airports=['Miami','','','','','Denver','Rapid City','Seattle','','Kalispell','Washington Dulles','El Paso']
// Planning corridors. Each string covers a leg ending at a park or the return gateway.
const drives=[
 ['CA175 AZ390 NM375 TX880 LA275 MS78 AL66 FL655','FL24','FL140','FL815 AL66 MS78 LA275 TX880 NM375 AZ390 CA175'],
 ['CA90','CA265','CA295','CA130'],
 ['CA175 AZ275','AZ120','AZ250','AZ220','AZ240 CA155'],
 ['CA190 NV125 AZ29 UT42','UT85','UT115','UT145','UT30','UT325 AZ29 NV125 CA190'],
 ['CA245','CA32','CA140','CA345'],
 ['CA190 NV125 AZ29 UT352 CO325','CO285','CO210','CO140','CO115 UT352 AZ29 NV125 CA190'],
 ['CA190 NV125 AZ29 UT450 WY440 SD170','SD95','SD205 ND35','ND35 SD115 WY440 UT450 AZ29 NV125 CA190'],
 ['CA670 OR310 WA175','WA190','WA205','WA250 OR310 CA670'],
 ['CA565','CA175 OR80','OR115 CA55','CA760'],
 ['CA190 NV125 AZ29 UT400 ID195 MT360','MT390','MT2 WY100','WY30 ID165 UT400 AZ29 NV125 CA190'],
 ['CA175 AZ360 NM375 TX175 OK330 AR280 TN455 VA320','VA100 WV160','WV110 VA80 TN140','TN300 AR280 OK330 TX175 NM375 AZ360 CA175'],
 ['CA175 AZ390 NM195','NM180','NM25 TX12','TX105 NM170 AZ390 CA175']
]
const flyLegs=[['FL40','FL160'],null,null,null,null,['CO80','CO20'],['SD75','ND35'],['WA95','WA125'],null,['MT30','WY20'],['VA60','TN35'],['TX20 NM80','TX105']]
function corridor(t){
 if(isBuilt(t))return manualMiles(t)
 const legs=drives[t.r].slice(),pair=flyLegs[t.r]
 if(pair&&t.fly){legs[0]=pair[0];legs[legs.length-1]=pair[1]}
 return legs.join(' ').split(' ').reduce((a,s)=>{
  const state=s.slice(0,2),miles=+s.slice(2)
  if(a.at(-1)?.state===state)a.at(-1).miles+=miles
  else a.push({state,miles})
  return a
 },[])
}
const milesOf=rows=>rows.reduce((n,x)=>n+x.miles,0)
function allocation(r,d){
 const n=routes[r].stops.length,b=Math.max(n,d-1)
 return routes[r].stops.map((_,i)=>Math.floor((i+1)*b/n)-Math.floor(i*b/n))
}
function defaults(r){
 const days=Math.round((routes[r].max+routes[r].min)/2),fly=!!airports[r]&&!db.home
 const t={r,id:'',date:'',days,adults:2,dogs:0,vehicle:fly?'Fly & drive':'Travel trailer',limit:2500,mpg:11,rate:60,food:30,extra:250,fees:0,flights:0,notes:'',home:db.home,fly,grade:2,tank:26,reserve:25,prices:{},stay:allocation(r,days),before:0,after:1,custom:{},segments:corridor({r,fly})}
 refreshDrive(t);return t
}
function upgrade(t){
 if(t.stay){if(!t.custom.miles&&(!t.custom.legacy||t.custom.auto))refreshDrive(t);else t.custom.auto=false;return t}
 const base=defaults(t.r),state=base.segments[0].state
 const sample=!t.id&&t.miles===1000&&t.gas===4.5
 const plan={...base,...t,party:t.adults!==2||t.dogs!==0||t.vehicle!=='Travel trailer',car:t.mpg!==11,
   custom:{legacy:!!t.id,limit:t.limit!==2500,daily:t.rate!==60||t.food!==30||t.extra!==250},
   stay:allocation(t.r,t.days),after:t.days>routes[t.r].stops.length?1:0}
 if(!sample){
  plan.segments=[{state,miles:t.miles}]
  plan.prices[state]=t.gas
  plan.custom.miles=true
  plan.custom.review=true
  plan.custom.oldRate=true
 }
 if(t.days<plan.stay.length)plan.custom.short=true
 return plan
}
function fuel(t){
 const miles=milesOf(t.segments),range=Math.max(1,Math.floor(t.mpg*t.tank*(1-t.reserve/100)+1e-8))
 const drive=t.custom?.auto?drivePlan(t):null
 const towns=drive?.miles===miles?drive.towns:[]
 let cost=0,at=0,end=0,rows=[]
 for(const leg of t.segments){
  end+=leg.miles
  while(at<end-1e-7){
   const price=(at===0?t.first:null)??t.prices[leg.state]??basePrice(t,leg.state)
   const limit=Math.min(at+range,miles)
   const town=limit<miles&&towns.findLast(v=>v.at<=limit&&v.at>=limit-Math.min(25,range*.2))
   const next=town?town.at:limit
   const gallons=(next-at)/t.mpg
   rows.push({at,state:leg.state,gallons,price})
   cost+=price*gallons
   at=next
  }
 }
 return {miles,range,cost,rows}
}
const costs=t=>({Fuel:Math.round(fuel(t).cost),Overnights:stayBill(t).cost,Food:Math.round(t.days*t.adults*t.food),'Flights, fees & other':Math.round(t.extra+t.flights+t.fees+entryCost(t))})
const total=t=>Object.values(costs(t)).reduce((a,b)=>a+b,0)
function selected(t=trip){return routeFor(t).stops.filter((_,i)=>t.stay[i]>0)}
const start=t=>t.fly?airports[t.r]+' airport':t.home||(isBuilt(t)?'Set starting point':'Inland Empire, CA')
function choose(i,n=2,fresh=false,ready=false){
 if(fresh||trip.r!==i){
  if(!ready)return leaveDraft(()=>choose(i,n,fresh,true))
  const t=defaults(i)
  for(const k of ['adults','dogs','vehicle','mpg','tank','grade','reserve','first','party','car'])if(trip[k]!==undefined)t[k]=trip[k]
  if(!trip.custom.oldRate)t.prices={...trip.prices}
  if(trip.rigs)t.rigs=structuredClone(trip.rigs)
  if(trip.weekly)t.weekly=structuredClone(trip.weekly)
  if(t.party||t.home){t.fly=!!airports[i]&&t.vehicle==='Fly & drive';t.segments=corridor(t)}
  else t.vehicle=defaults(i).vehicle
  if(!t.party)t.vehicle=t.fly?'Fly & drive':'Travel trailer'
  if(!t.fly&&t.vehicle==='Fly & drive')t.vehicle='Car & hotel'
  refreshDrive(t)
  if(start(t)!==start(trip)||t.segments[0].state!==trip.segments[0].state)delete t.first
  trip=t
 }
 idx=0;persist();go(n)
}
function done(changed=true){if(changed){trip.dirty=true;slide=0}idx=0;persist();closeBox();render()}
function dayText(t,a,b){
 if(!t.date)return a===b?'Day '+a:'Days '+a+'–'+b
 const label=n=>{let d=new Date(t.date+'T12:00:00');d.setDate(d.getDate()+n-1);return d.toLocaleDateString('en-US',{month:'short',day:'numeric'})}
 return label(a)+(a===b?'':' – '+label(b))
}
function span(i){
 const stays=trip.stay.filter(Boolean)
 if(trip.custom.short)return dayText(trip,1+Math.floor(i*trip.days/stays.length),1+Math.floor(i*trip.days/stays.length))
 const a=timeline(trip)[i].start
 return dayText(trip,1+Math.floor(a),Math.ceil(a+stays[i]))+(stays[i]===.5?' · Half day':'')
}
function plan(){
 const t=trip,r=routeFor(t),left=t.limit-total(t),seen=r.stops.filter(s=>db.visits[s.name]).length
 const label=t.custom.limit?'Your budget':t.custom.legacy?'Prior budget':'Sample budget'
 const amount=estimate(t)+(needsMiles(t)?'':' estimate')
 const budget=line(11,label+' · '+money(t.limit),estimate(t)+' · '+money(Math.abs(left))+(left<0?' over':' left'),'budgetLimit()')+
 line(9,needsMiles(t)?'Fuel · Add mileage':'Fuel · '+money(costs(t).Fuel),(t.custom.review?'Review miles':milesOf(t.segments)+' mi')+' · '+grades[t.grade]+' · Top-offs','fuelMenu()')+
 line(3,'Overnights · '+money(costs(t).Overnights),stayBill(t).nights?nightsText(stayBill(t).nights)+' entered · '+stayBill(t).open+' at base rate':(t.days-1)+' nights × '+money(t.rate)+' · '+(t.custom.daily?'Edited':'Sample'),'daily()')+
 line(10,'Food · '+money(costs(t).Food),money(t.food)+' per person daily · '+(t.custom.daily?'Edited':'Sample'),'daily()')+
 line(11,'Flights, fees & other · '+money(costs(t)['Flights, fees & other']),(t.fly&&!t.flights?'Add airfare · ':'')+amount,'daily()')
 const prefs=line(7,start(t).length>34?start(t).slice(0,32)+'…':start(t),t.fly?'Suggested airport · Switch to home':t.home?(t.road?'Road route selected':gateway(t.home)?'Your starting point':'Find road routes'):isBuilt(t)?'City or arrival airport':'Suggested starting point','originEdit()')+
 line(2,(t.date?fmt(t.date):t.custom.time?'Your plan':'Suggested')+' · '+t.days+' days',isBuilt(t)?'Edit dates & days per park':'Parkbound suggests '+r.min+'–'+r.max+' days','schedule()')+
 line(10,t.adults+' travelers · '+t.dogs+' dogs',(t.party?'Your party':t.custom.legacy?'Previous':'Sample')+' · '+t.vehicle,'partyEdit()')+
 line(11,label+' · '+money(t.limit),amount+' · Edit costs','switchTab(1)')+
 line(1,'Route & parks · '+selected().length+' of '+r.stops.length,(seen?seen+' visited · Keep or skip':isBuilt(t)?'Your stops':'Suggested stops')+(t.custom.auto?' · '+milesOf(t.segments)+' mi':' · Drive plan'),'manageStops()',' parkDays')
 return title('Plan a trip',link('New trip +','newTrip()'))+routeSelect()+tabs(['Preferences','Budget'])+group(tab?budget:prefs)+
 '<div class="actions">'+B('Itinerary','go(3,1)','secondary')+primary(t.id?'Update trip':'Save trip','saveTrip()')+'</div>'
}
const num=(key,label,v,min=0,max=1000000,step='0.01')=>'<label>'+label+'<input type="number" inputmode="decimal" required name="'+key+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+v+'"></label>'
const pick=(key,label,opts,v)=>'<label>'+label+'<select name="'+key+'">'+opts.map(([id,name])=>'<option value="'+esc(id)+'" '+(id===v?'selected':'')+'>'+esc(name)+'</option>').join('')+'</select></label>'
const pair=(a,b)=>'<div class="pair">'+a+b+'</div>'
function editor(name,html,apply,button='Apply changes'){
 modal(name,'<form id="adjust">'+html+'<button class="primary">'+button+'</button></form>')
 $('modal').scrollTop=0
 $('adjust').onsubmit=e=>{e.preventDefault();apply(Object.fromEntries(new FormData(e.target)))}
 return $('adjust')
}
function manageStops(){
 modal('Route & parks','<div class="stack">'+line(8,'Park conditions','Weather, closures, passes & activities','conditionsHub()')+
 line(9,'RV, camping & pets',accessSummary(trip),'accessGuide()')+
 line(3,'Trip readiness','Stays, permits, packing & sharing','readiness()')+
 line(9,'Driving plan',drivePlan(trip)?driveSummary(drivePlan(trip))+' · Check order':'Check driving access','driveView()')+
 line(2,'Days & dates','Set time per park or skip visited parks','schedule()')+
 line(1,isBuilt(trip)?'Edit stops':'Customize a copy','Add, remove or reorder parks','builder(true)')+
 line(0,'View map','Review stops in order','go(1)')+
 (isBuilt(trip)?'':line(7,'Route info',routeFor(trip).name,'detail('+trip.r+')'))+'</div>')
}
function schedule(){
 const t=trip,r=routeFor(t),seen=r.stops.some(s=>db.visits[s.name])
 const opts=[[0,'Skip'],[.5,'Half day'],[1,'1 day'],...Array.from({length:89},(_,i)=>[i+2,(i+2)+' days'])]
 const f=editor('Dates & parks','<small>'+(isBuilt(t)?'Choose a duration for each park.':'Parkbound suggests '+r.min+'–'+r.max+' days.')+' A half-day visit leaves the rest of that day for travel.</small><label>Departure date<input name="date" type="date" value="'+esc(t.date)+'"></label>'+
 (seen?pair(B('Keep visited','setSeen(true)','secondary'),B('Skip visited','setSeen(false)','secondary')):'')+
 r.stops.map((s,i)=>pick('p'+i,s.name+(db.visits[s.name]?' ✓ Visited':''),opts,t.stay[i])).join('')+
 pair(num('before','Days before',t.before,0,90,1),num('after','Days after',t.after,0,90,1))+
 '<small>Use extra days for travel or rest. Skipping parks updates automatic mileage. Check manual miles after edits.</small><b id="duration"></b>'+B('Restore suggested days','setSeen(null)','link'),v=>{
 const stay=r.stops.map((_,i)=>+v['p'+i])
 if(!stay.some(Boolean))return
 const changed=stay.some((x,i)=>!!x!==!!t.stay[i])
 if(t.gaps&&stay.some((x,i)=>x!==t.stay[i])){
  if(t.gaps.some(Boolean)&&!confirm('Changing visit lengths resets shared days and gaps. Continue?'))return
  delete t.gaps
 }
 Object.assign(t,{stay,before:+v.before,after:+v.after,date:v.date,days:countDays({...t,stay,before:+v.before,after:+v.after})})
 t.custom.time=true;t.custom.short=false
 if(changed)refreshDrive(t)
 done()
 if(changed)notify(t.custom.auto?'Drive and budget updated':'Review your driving plan')
 })
 f.oninput=()=>{
 const d=r.stops.reduce((a,_,i)=>a+Math.ceil(+f.elements['p'+i].value),0),n=Math.ceil(d)+(t.gaps&&t.stay.every((x,i)=>x===+f.elements['p'+i].value)?t.gaps.reduce((a,b)=>a+b,0):0)+ +f.elements.before.value+ +f.elements.after.value
 $('duration').textContent=d?n+' days · '+(n-1)+' nights · '+estimate({...t,days:n})+' estimate':'Keep at least one park'
 f.querySelector('.primary').disabled=!d
 }
 f.oninput()
}
function setSeen(keep){
 const f=$('adjust'),base=isBuilt(trip)?{stay:trip.parks.map(parkDays),after:0}:defaults(trip.r)
 routeFor(trip).stops.forEach((s,i)=>{
 const box=f.elements['p'+i]
 if(keep===null)box.value=base.stay[i]
 else if(db.visits[s.name])box.value=keep?(+box.value||trip.stay[i]||base.stay[i]):0
 })
 if(keep===null){f.elements.before.value=0;f.elements.after.value=base.after}
 f.oninput()
}
function originEdit(){
 const t=trip
 const options=[['','Other address or city'],...Object.keys(gateways).sort((a,b)=>gateways[a].localeCompare(gateways[b])).map(k=>[k,gateways[k]])]
 const form=editor('Starting point',pick('city','Driving gateway',options,gateway(t.home))+
 '<label>Starting address or city<input name="home" maxlength="70" value="'+esc(t.home)+'" placeholder="Moreno Valley, CA"></label>'+
 (airports[t.r]?pick('fly','Start driving from',[[0,'Home'],[1,airports[t.r]+' airport']],+t.fly):'')+
 '<small>Choose the closest gateway for offline estimates. Search other addresses under Find road routes. Changing origin resets the starting fuel price.</small>',v=>{
 const home=v.home.trim(),fly=v.fly==='1',changed=home!==t.home||fly!==t.fly
 t.home=db.home=home;t.fly=fly
 if(isBuilt(t))t.fly=false;else if(fly)t.vehicle='Fly & drive';else if(t.vehicle==='Fly & drive')t.vehicle='Car & hotel'
 if(changed){
  delete t.first;delete t.endCity;delete t.originPin
  if(t.custom.oldRate){t.prices={};t.custom.oldRate=false}
  if(t.custom.miles&&drivePlan(t)&&confirm('Replace manual miles with the new origin estimate?'))t.custom.miles=false
  refreshDrive(t)
 }
 done();if(changed){if(t.custom.miles)segmentsEdit();else driveView()}
 })
 const fields=form.elements
 fields.city.onchange=()=>{fields.home.value=gateways[fields.city.value]||'';if(fields.fly)fields.fly.value='0'}
 fields.home.oninput=()=>{fields.city.value=gateway(fields.home.value);if(fields.fly)fields.fly.value='0'}
}
function partyEdit(back=false){
 const t=trip
 editor('Travel party',pair(num('adults','Travelers',t.adults,1,30,1),num('dogs','Dogs',t.dogs,0,10,1))+pick('vehicle','Travel mode',['Travel trailer','Car & hotel','Fly & drive','Tent camping','Motorhome'].map(x=>[x,x]),t.vehicle)+'<small>Party and vehicle carry over to new trips. Choose the driving origin separately under Starting point.</small>',v=>{
 Object.assign(t,{adults:+v.adults,dogs:+v.dogs,vehicle:v.vehicle,party:true});done();if(back)accessGuide()
 })
}
function budgetLimit(){
 editor('Spending target',num('limit','Trip budget ($)',trip.limit)+'<small>$2,500 is a sample. Your last edited spending target also guides Explore. Your estimate comes from the costs in Budget.</small>',v=>{trip.limit=+v.limit;db.discoveryBudget=trip.limit;trip.custom.limit=true;done()})
}
function daily(){
 const t=trip
 editor('Trip expenses','<small>Sample rates are $60 per night, $30 per traveler daily and $250 for extras. Enter flight and fee totals separately.</small>'+
 pair(num('rate','Per night ($)',t.rate),num('food','Food / person / day ($)',t.food))+
 pair(num('flights','Flights ($)',t.flights),num('fees','Manual fees ($)',t.fees))+num('extra','Other expenses ($)',t.extra)+
 '<small>Automatic park entry · '+money(entryCost(t))+' in addition to manual fees. Review passes in Route & parks → Park conditions.</small>'+
 '<small>Stays entered in Trip readiness replace the base rate for those nights.</small>'+
 '<small>'+t.days+' days · '+(t.days-1)+' nights · '+t.adults+' travelers</small>',v=>{
 for(const k of Object.keys(v))t[k]=+v[k]
 t.custom.daily=true;done()
 })
}
const dollars=v=>'$'+v.toFixed(3)
function fuelMenu(){
 if(needsMiles(trip))return driveView()
 const t=trip,f=fuel(t)
 modal('Fuel estimate',titleCost(f.miles.toLocaleString()+' miles · '+(f.miles/t.mpg).toFixed(1)+' gal',money(f.cost))+
 '<p><small>'+esc(start(t))+' · '+(t.custom.oldRate?'Previous mileage and single price · Review both':t.custom.review?'Check route mileage':t.custom.miles?'Manual miles':t.custom.auto?'Estimated drive · '+driveTime(drivePlan(t).minutes):'Suggested corridor miles')+'</small></p>'+
 '<div class="stack">'+line(1,'Driving plan','Leg times & recommended order','driveView()')+
 line(9,'Vehicle & starting price',(t.car?'Edited':'Sample')+' · '+grades[t.grade]+' · '+t.mpg+' MPG · '+t.tank+' gal','engine()')+
 line(1,'Miles by state',t.segments.map(x=>x.state).join(' → '),'segmentsEdit()')+
 line(11,'Weekly fuel prices',t.weekly?'EIA · '+esc(t.weekly.date):'Optional EIA update','fuelUpdates()')+
 line(11,'State fuel prices','50-state median '+dollars(median[t.grade])+'/gal','priceEdit()')+
 line(7,'Top-off plan',Math.max(0,f.rows.length-1)+' refills · Up to '+Math.floor(f.range)+' mi','refills()')+'</div>'+
 '<small id="weeklyStatus">'+(t.weekly?'EIA averages where available · '+esc(t.weekly.date)+' · Manual prices take priority.':'')+'</small><p><small>AAA state averages from Dec 26, 2026. These are offline planning estimates. <a target="_blank" rel="noopener" href="https://gasprices.aaa.com/state-gas-price-averages/">Check prices ↗</a></small></p>'+primary('Done','closeBox()'))
 $('modal').scrollTop=0;autoPrices(t)
}
function fuelDone(){done();fuelMenu()}
function engine(){
 const t=trip,s=t.segments[0].state
 const f=editor('Vehicle & fuel',pick('grade','Fuel type',grades.map((n,i)=>[i,n]),t.grade)+
 pair(num('mpg','Actual MPG',t.mpg,1,200),num('tank','Tank (gal)',t.tank,1,500))+
 num('reserve','Reserve at top-off (%)',t.reserve,5,75,1)+
 num('first',s+' starting price ($/gal)',t.first??t.prices[s]??basePrice(t,s),0,100,.001)+
 '<small id="market"></small><small>Sample vehicle uses 11 MPG, 26 gallons and 25% reserve. Switching grades resets price overrides.</small>',v=>{
 if(+v.mpg* +v.tank*(1-v.reserve/100)<1){$('market').textContent='Choose a usable range of at least one mile.';return}
 if(+v.grade!==t.grade){t.prices={};delete t.weekly}
 Object.assign(t,{grade:+v.grade,mpg:+v.mpg,tank:+v.tank,reserve:+v.reserve,car:true})
 if(+v.first===(t.prices[s]??basePrice(t,s)))delete t.first
 else t.first=+v.first
 fuelDone()
 })
 const market=()=>{const i=+f.elements.grade.value;$('market').textContent=s+' average '+dollars(rates[s][i])+' · 50-state median '+dollars(median[i])+' per gallon'}
 f.elements.grade.onchange=()=>{f.elements.first.value=rates[s][+f.elements.grade.value];market()};market()
}
function priceEdit(){
 const t=trip
 editor(grades[t.grade]+' prices','<small>USD per gallon · Each state applies wherever you refill. A custom starting price takes priority at mile zero.</small>'+
 [...new Set(t.segments.map(x=>x.state))].map(s=>num(s,s+' · '+(t.weekly?.prices[s]?'EIA ':'AAA ')+dollars(basePrice(t,s)),t.prices[s]??basePrice(t,s),0,100,.001)).join(''),v=>{
 for(const s of Object.keys(v)){if(+v[s]===basePrice(t,s))delete t.prices[s];else t.prices[s]=+v[s]}
 fuelDone()
 })
}
function drivingLink(t){
 if(isBuilt(t)&&(!t.home||selected(t).length>3||selected(t).some(s=>s.transfer)))return '<small>Check each leg separately in the itinerary. Include only road miles here.</small>'
 const stops=selected(t).map(s=>s.to)
 const end=t.oneWay?stops.pop():gateways[endpoints(t)[1]]|| (t.fly?['Miami','','','','','Montrose','Dickinson','Seattle','','Jackson WY','Knoxville','El Paso'][t.r]+' airport':start(t))
 const query=new URLSearchParams({api:1,travelmode:'driving',origin:start(t),destination:end,waypoints:stops.join('|')})
 return '<a target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?'+esc(query)+'">Check drive in Google Maps ↗</a>'
}
function segmentsEdit(rows=trip.segments){
 const t=trip,opts=Object.keys(rates).map(s=>[s,s])
 const f=editor('Miles by state','<small>'+esc(start(t))+' → '+selected().map(s=>s.name).join(' → ')+(t.oneWay?'':' → '+esc(gateways[endpoints(t)[1]]||'Home'))+'</small>'+
 '<small>Enter road miles by state in travel order, including any return. Use 0 to remove a segment. Manual miles override automatic calculations. Add ferry or flight costs separately.</small>'+drivingLink(t)+
 rows.map(({state,miles},i)=>pair(pick('s'+i,'State '+(i+1),opts,state),num('m'+i,'Miles '+(i+1),miles,0,9999,1))).join('')+
 '<b id="mileCount"></b>'+pair(B('Add state','addSegment()','secondary'),B('Cancel','closeBox()','link')),v=>{
 const list=readSegments().filter(x=>x.miles)
 if(!list.length)return
 if(list[0].state!==t.segments[0].state)delete t.first
 delete t.road;t.segments=list;t.custom.auto=false;t.custom.miles=true;t.custom.review=false;t.custom.oldRate=false;fuelDone()
 })
 f.oninput=()=>{let n=milesOf(readSegments());$('mileCount').textContent=n+' total miles';f.querySelector('.primary').disabled=!n||n>30000}
 f.oninput()
}
function readSegments(){
 const f=$('adjust')
 return [...f.querySelectorAll('select')].map((s,i)=>({state:s.value,miles:+f.elements['m'+i].value}))
}
function addSegment(){
 const rows=readSegments()
 segmentsEdit([...rows,{state:rows.at(-1).state,miles:0}]);$('adjust').elements['s'+rows.length].focus()
}
function refills(){
 const f=fuel(trip),drive=trip.custom.auto?drivePlan(trip):null
 modal('Top-off plan','<small>Start full. Nearby towns can move a target earlier. Allow '+trip.reserve+'% in reserve. Verify stations and availability before leaving. Each target shows cumulative trip miles. Station searches send a nearby route point to OpenStreetMap via Overpass. Verify detours.</small>'+
 '<p>'+f.miles+' mi · '+money(f.cost)+' in fuel used</p>'+
 f.rows.map((x,i)=>'<div class="receipt">'+titleCost((i?'By mile '+Math.floor(x.at):'Start')+' · '+x.state,money(x.price*x.gallons))+fuelLeg(x.at,drive)+'<small>'+x.gallons.toFixed(2)+' gal used × '+dollars(x.price)+'/gal</small>'+(i?stationButton(drive,x.at):'')+'</div>').join('')+
 '<p><small>Costs cover only fuel burned before the next target or arrival. Filling the tank may cost more at the pump.</small></p>'+B('Back to fuel','fuelMenu()','secondary'))
 $('modal').scrollTop=0
}
function outline(){
 const t=trip,d=t.custom.auto?drivePlan(t):null
 modal('Your itinerary',line(2,'Trip calendar','Schedule, spending & export','agenda()')+line(9,'Driving plan',t.custom.auto?driveSummary(drivePlan(t)):'Review stops & mileage','driveView()')+'<small>'+esc(start(t))+' · '+t.days+' days · '+estimate(t)+' estimated</small>'+
 (t.before?'<p>'+dayText(t,1,t.before)+' · Travel / rest</p>':'')+
 selected().map((s,i)=>'<p><b>'+span(i)+' · '+s.name+'</b>'+(d?'<small>Drive from '+esc(d.legs[i].from)+' · '+driveSummary(d.legs[i])+'</small>':'')+'<small>'+s.tip+'</small>'+(noteFor(s.name)?'<small class="memo">My note · '+esc(noteFor(s.name))+'</small>':'')+'</p>').join('')+
 (d&&!t.oneWay?'<p><b>Finish · '+esc(d.legs.at(-1).to)+'</b><small>'+driveSummary(d.legs.at(-1))+'</small></p>':'')+
 (t.after?'<p>'+dayText(t,t.days-t.after+1,t.days)+' · Travel / rest</p>':'')+
 (t.notes?'<p>'+esc(t.notes)+'</p>':'')+primary('Edit days & parks','schedule()'))
}
function visit(i){
 const n=catalog[i],date=db.visits[n],today=new Date().toLocaleDateString('sv-SE')
 editor(n,'<div class="visitArt">'+artwork(n)+'</div><label>Visit date (optional)<input name="date" type="date" max="'+today+'" value="'+esc(date&&date!=='visited'?date:'')+'"></label><small>Leave blank for a past visit if you don’t remember the date. Your trip stays unchanged until you choose Skip visited.</small>'+
 (date?B('Remove visit','delete db.visits[catalog['+i+']];done(false)','danger'):''),v=>{db.visits[n]=v.date||'visited';done(false)},date?'Save visit':'Mark as visited')
}
function edit(k){
 if(k===0)return originEdit()
 if(k===1)return partyEdit()
 editor('Trip notes','<label>Notes<input name="notes" maxlength="500" value="'+esc(trip.notes)+'"></label>',v=>{trip.notes=v.notes;done()})
}

let trip=db.draft?upgrade(db.draft):defaults(3)
db.saved=db.saved.map(upgrade)
function notify(s){$('toast').textContent=s;clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',2700)}
function persist(){db.draft=trip;try{localStorage.setItem(key,JSON.stringify(db));return true}catch{notify('Storage unavailable. Export a backup.');return false}}
const B=(s,fn,c='')=>'<button type="button" class="'+c+'" onclick="'+fn+'">'+s+'</button>'
const primary=(s,f)=>B(s,f,'primary'),link=(s,f)=>B(s,f,'link'),pic=i=>'<img alt="" src="'+routes[i].img+'">',badge=i=>'<img class="patch" alt="" src="badge'+i+'.webp">'
const title=(s,b='')=>'<div class="row"><h2>'+s+'</h2>'+b+'</div>',group=s=>'<div class="stack grow">'+s+'</div>',tabs=arr=>'<div class="tabs">'+arr.map((n,i)=>B(n,'switchTab('+i+')',tab===i?'active':'')).join('')+'</div>'
const line=(i,a,b,fn,extra='')=>B((typeof i==='number'?icon(i):i)+'<div>'+esc(a)+'<small>'+esc(b)+'</small></div>'+icon(6),fn,'line'+extra)
const count=()=>Object.keys(db.visits).length
function modal(name,html){
 const d=$('modal')
 d.setAttribute('aria-label',name)
 d.scrollTop=0
 $('modal').innerHTML=title(name,B('✕',"closeBox()").replace('<button','<button aria-label="Close"'))+html;if(!d.open)d.showModal();d.querySelector('button').focus({preventScroll:true})}
function closeBox(){$('modal').close()}
function go(n,t=0){closeBox();page=n;tab=t;slide=0;render()}
function switchTab(i){tab=i;slide=0;render()}
function routeSelect(){
 return '<select aria-label="Seasonal route" onchange="const value=this.value;this.value=trip.r;if(value===&quot;new&quot;)newTrip();else if(+value>=0)choose(+value,page)">'+
 (isBuilt(trip)?'<option value="-1" selected>Custom · '+tripLabel(trip)+'</option>':'')+
 '<option value="new">＋ Build a trip</option>'+routes.map((r,i)=>'<option value="'+i+'" '+(i===trip.r?'selected':'')+'>'+r.month+' · '+r.name+'</option>').join('')+'</select>'
}
function browse(k){modal('Seasonal trips','<div class="stack">'+routes.slice(k,k+4).map((r,i)=>line('<img class="patch" src="'+r.img+'" alt="">',r.name,r.month+' • '+r.min+'–'+r.max+' days','detail('+(k+i)+')')).join('')+'</div><div class="actions">'+B('Previous','browse('+(k+8)%12+')','secondary')+B((k/4+1)+' / 3 · Next','browse('+(k+4)%12+')','secondary')+'</div>')}
function detail(i){let r=routes[i];modal(r.name,'<p class="eyebrow">'+'Parkbound suggestion · '+r.month+' • '+r.min+'–'+r.max+' days</p><b>'+r.stops.map(s=>s.name).join(' → ')+'</b><p>'+r.gateway+'</p><p>'+r.tip+'</p><div class="actions">'+B('See map','choose('+i+',1)','secondary')+primary('Plan trip','choose('+i+')')+'</div>')}
function titleCost(n,v){return '<div class="row"><b>'+n+'</b>'+v+'</div>'}
function saveTrip(){if(storeTrip()){notify('Trip saved on this device');go(3)}}
function loadTrip(i){const next=structuredClone(db.saved[i]);leaveDraft(()=>{trip=next;idx=0;persist();go(3,1)})}
function removeTrip(){db.saved=db.saved.filter(t=>t.id!==trip.id);trip.id='';persist();go(3)}
function itinerary(){
 const list=selected(),many=list.length>5,offset=many?slide:0
 return group(list.slice(offset,offset+5).map((s,j)=>line('<span class="num">'+(offset+j+1)+'</span>',s.name,span(offset+j),'parkInfo('+(offset+j)+')')).join('')+
 line(3,'Trip readiness','Stays, permits, packing & sharing','readiness()')+line(2,'Trip calendar',deadlines(trip).length?deadlines(trip).length+' reminders · Spending':'Schedule, spending & export','agenda()')+line(3,'Trip notes',trip.notes?'View or edit notes':'Add notes','edit(4)'))+(many?pager(list.length,5):'')
}
function tripsPage(){
let r=routeFor(trip),t=trip,active=db.saved.filter(s=>!s.completed),ls=active.slice(slide,slide+4)
return title('My Trips',tab?link('Edit trip','go(2)'):link('History','tripHistory()')+link('New trip +','newTrip()'))+tabs(['Saved','Itinerary'])+(tab?'<div class="row"><b class="tripHeading">'+tripLabel(t)+'</b>'+B('Outline','outline()','link outlineLink')+'</div>'+itinerary()+'<div class="actions">'+B('View map','go(1)','secondary')+primary(t.id?'Update trip':'Save trip','saveTrip()')+'</div>':ls.length?group(ls.map((s,i)=>line(isBuilt(s)?tripArt(s):'<img class="patch" src="'+routes[s.r].img+'" alt="">',routeFor(s).name,(s.date?fmt(s.date):'Flexible')+' · '+s.days+' days · '+estimate(s),'loadTrip('+db.saved.indexOf(s)+')')).join(''))+(active.length>4?pager(active.length,4):'')+(t.id&&!t.completed?B('Remove selected · '+tripLabel(t),"modal('Remove saved trip?',primary('Remove from device','removeTrip()'))",'danger'):''):'<div class="scene grow">'+tripArt(t)+'<h1>'+(db.saved.length?'Plan your next trip':'Save your first trip')+'</h1>'+tripLabel(t)+primary('Continue planning','go(2)')+'</div>')
}

function parkInfo(i){idx=i;render();let s=selected()[i],prev=selected()[i-1],origin=prev?(prev.transfer?'':prev.to):(isBuilt(trip)?trip.home:start(trip))
let dir='https://www.google.com/maps/dir/?api=1&travelmode=driving&destination='+encodeURIComponent(s.to)+(origin?'&origin='+encodeURIComponent(origin):'')
modal(s.name,'<b>'+span(i)+' · '+s.to+'</b><p>'+s.tip+'</p><small>'+(isBuilt(trip)?(s.transfer?'Check boat or air transfers with the park.':'Approximate map pin. Verify the entrance and access before driving.'):'Guide estimate · '+s.time+'. Based on the original itinerary, not live directions.')+'</small><div class="actions">'+(s.transfer?outside('https://www.nps.gov/'+s.code+'/planyourvisit/index.htm','Access'):outside(dir,'Directions'))+'<a target="_blank" rel="noopener" href="https://www.nps.gov/'+s.code+'/index.htm">NPS website ↗</a></div>'+line(8,'Park conditions','Alerts, forecast, fees & daylight','parkDay('+catalog.indexOf(s.name)+')')+line(9,'RV, camping & pets','Road limits, stays & dog access','campPark('+catalog.indexOf(s.name)+')')+B('Park guide & passport','profile('+catalog.indexOf(s.name)+')','full secondary'))}
let atlas,observer
function disposeMap(){
  observer?.disconnect()
  atlas?.remove()
  atlas=null
}
function mapPage(){
 const r={stops:selected()}
 return title('Trip route',link('Itinerary →','go(3,1)'))+routeSelect()+
 '<div class="mapBody grow"><section class="stopList"><h3>Route stops</h3>'+
 r.stops.map((s,i)=>line('<span class="num">'+(i+1)+'</span>',s.name,span(i),'focusStop('+i+',true)')).join('')+
 '<small>'+(activeRoad(trip)?'Solid line shows estimated driving. Ferry transfers are separate.':'Dashed lines show visit order. Choose Drive for road routes.')+'</small></section>'+
 '<div class="mapFrame"><div id="atlas" aria-label="Interactive map of route stops"></div>'+B('Fit trip','fitTrip()','fit')+B('Drive','driveView()','fit roadControl')+'<div id="missing" hidden>Map offline. Reconnect to load roads. '+link('Retry','render()')+'</div></div></div>'+
 '<div class="row panel currentStop">'+B('←','focusStop(idx-1,true)','secondary')+'<div id="selectedStop"></div>'+B('→','focusStop(idx+1,true)','secondary')+'</div>'+primary('Park details & directions','parkInfo(idx)')
}
function fitTrip(){
 const stops=selected()
 atlas.fitBounds(stops.map(s=>s.coords).concat(activeRoad(trip)?.path||[]),{paddingTopLeft:[46,86],paddingBottomRight:[56,52],maxZoom:11,animate:false})
}
function focusStop(i,zoom=false){
 const stops=selected()
 idx=(i+stops.length)%stops.length
 const s=stops[idx]
 $('selectedStop').innerHTML='<small>Stop '+(idx+1)+' of '+stops.length+' · '+span(idx)+'</small><h3>'+s.name+'</h3>'
 document.querySelectorAll('.stopList .line').forEach((e,j)=>e.classList.toggle('chosen',idx===j))
 if(!atlas)return
 atlas.pins.forEach((p,j)=>{
   p.setZIndexOffset(j===idx?1000:0)
   p.getElement()?.classList.toggle('chosen',j===idx)
   p.getElement()?.setAttribute('aria-pressed',String(j===idx))
 })
 if(zoom)atlas.setView(s.coords,Math.max(9,atlas.getZoom()),{animate:false})
}
function parkPin(stop,i){
 return '<span class="pinFace">'+artwork(stop.name)+'</span><span class="pinOrder">'+(i+1)+'</span>'
}
// Place artwork beside tight groups. The short stem ends at the true park coordinate.
function pinLayout(points,w,h){
 const placed=[]
 const options=[[0,-34],[32,-32],[-32,-32],[0,34],[-34,0],[34,0],[-40,34],[40,34],[-57,0],[57,0],[-52,-26],[52,-26],[0,58]]
 for(let {x,y} of points){
   let best,score=Infinity
   for(let [dx,dy] of options){
     const a=x+dx,b=y+dy
     let cost=placed.reduce((n,p)=>n+Math.max(0,57-Math.abs(a-p.x))*Math.max(0,60-Math.abs(b-p.y)),0)
     if(a<26||a>w-30||b<30||b>h-45)cost+=5000
     if((a<116&&b<84)||(a>w-80&&b>h-135))cost+=450
     if(cost<score){score=cost;best={x:a,y:b,dx,dy}}
   }
   placed.push(best)
 }
 return placed
}
function positionPins(m){
 const size=m.getSize()
 const points=m.pins.map(pin=>m.latLngToContainerPoint(pin.getLatLng()))
 const positions=pinLayout(points,size.x,size.y)
 positions.forEach(({dx,dy},i)=>{
   const el=m.pins[i].getElement()
   el.style.marginLeft=(dx-23)+'px'
   el.style.marginTop=(dy-26)+'px'
   el.style.setProperty('--reach',Math.hypot(dx,dy)+'px')
   el.style.setProperty('--angle',Math.atan2(-dy,-dx)+'rad')
 })
}
function initMap(){
 const stops=selected()
 if(!window.L){$('missing').hidden=false;focusStop(idx);return}
 const m=atlas=L.map('atlas',{zoomSnap:0.25,attributionControl:true,zoomControl:false,minZoom:2,maxZoom:18})
 m.attributionControl.setPrefix(false)
 L.control.zoom({position:'bottomright'}).addTo(m)
 fitTrip()
 const layer=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© <a target="_blank" rel="noopener" href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'})
 layer.on('load',()=>{if(atlas===m)$('missing').hidden=!!$('atlas').querySelector('.leaflet-tile-loaded[data-ok]')})
 layer.on('tileload',e=>{e.tile.dataset.ok='1';if(m===atlas)$('missing').hidden=true})
 layer.on('tileerror',()=>{if(atlas===m&&!$('atlas').querySelector('[data-ok]'))$('missing').hidden=false})
 layer.addTo(m)
 const route=activeRoad(trip)
 if(route){
  L.polyline(route.path,{color:'#fff',weight:7,interactive:false}).addTo(m)
  L.polyline(route.path,{color:'#af461b',weight:4,interactive:false}).addTo(m)
  L.circleMarker(route.path[0],{radius:7,color:'white',fillColor:'#184e43',fillOpacity:1}).addTo(m).bindPopup('Start')
 }else L.polyline(stops.map(s=>s.coords),{color:'#184e43',weight:4,dashArray:'7 8',interactive:false}).addTo(m)
 m.pins=stops.map((s,i)=>L.marker(s.coords,{title:(i+1)+'. '+s.name,icon:L.divIcon({className:'parkPin',html:parkPin(s,i),iconSize:[46,52]})})
 .addTo(m).on('click',()=>focusStop(i,true)))
 m.pins.forEach((p,i)=>{const el=p.getElement();el.setAttribute('role','button');el.setAttribute('aria-label','Stop '+(i+1)+', '+stops[i].name)})
 m.on('moveend zoomend resize',()=>positionPins(m))
 positionPins(m)
 focusStop(idx)
 observer=new ResizeObserver(()=>{if(m===atlas){m.invalidateSize();fitTrip()}})
 observer.observe($('atlas'))
}
function pager(n,step){let end=Math.ceil(n/step);return '<div class="row">'+B('← Previous','slide='+(slide?slide-step:(end-1)*step)+';render()','link')+'<small>'+(1+slide/step)+' / '+end+'</small>'+B('Next →','slide='+(slide+step>=n?0:slide+step)+';render()','link')+'</div>'}
const collection=[...parks,...catalog.filter(p=>!parks.includes(p))]
function artwork(n){
 const j=collection.indexOf(n)-6
 if(j<0)return badge(j+6)
 return '<span class="embroidered" style="background-image:url(patches'+Math.floor(j/12)+'.webp);background-position:'+((j%4)*100/3)+'% '+(Math.floor(j%12/4)*50)+'%"></span>'
}
function passport(){
 const controls=title('More',link('Find a park','searchPark()'))+tabs(['Passport','Settings'])
 if(tab)return controls+group(line(7,'Starting point',db.home||'Set your home city','edit(0)')+line(10,'Travel party',trip.vehicle,'edit(1)')+line(4,'Appearance',db.theme==='sage'?'Sage · Switch to light':'Light · Switch to Sage','theme()')+line(3,'Local data','Export or restore a backup','backup()')+line(1,'About Parkbound','Tour · Terms · Offline access','about()'))
 return controls+'<div>'+titleCost('Park passport',count()+' of 64')+'<progress max="64" value="'+count()+'"></progress></div><div class="tiles grow">'+collection.slice(slide,slide+6).map(n=>B(artwork(n)+'<span>'+n+(db.visits[n]?' ✓':'')+'</span>','profile('+catalog.indexOf(n)+')',db.visits[n]?'earned':'locked')).join('')+'</div><small class="optional">Tap a patch for park details, notes and visits.</small>'+pager(64,6)
}
function sidePanel(){
 const t=trip,r={...routeFor(t),stops:selected()}
 if(page===4)return '<aside class="summary"><div class="scene">'+tripArt(t)+'<span class="eyebrow">Park passport</span><h2>'+count()+' of 64 visited</h2></div>'+title('Travel preferences')+'<p>'+esc(db.home||'Choose a starting city')+'<br>'+esc(t.vehicle)+'</p>'+B('Plan a trip','go(2)','secondary')+'</aside>'
 return '<aside class="summary"><div class="scene">'+tripArt(t)+'<span class="eyebrow">'+r.month+' · '+r.stops.length+' parks</span><h2>'+tripLabel(t)+'</h2></div>'+title('Estimated cost',estimate(t))+Object.entries(costs(t)).map(([n,v])=>'<div class="breakdown">'+titleCost(n,money(v))+'<progress value="'+v+'" max="'+Math.max(total(t),1)+'"></progress></div>').join('')+link('Review route →','go(1)')+'</aside>'
}
function theme(){db.theme=db.theme==='sage'?'light':'sage';persist();render()}
function backup(){modal('Local data','<p>Backups include your starting address, road routes, notes, trips, visits, expenses and private booking details. Keep the backup private. Restoring replaces your current records.</p>'+B('Export backup','exportData()','primary full')+'<p><label>Restore from backup<input type="file" accept=".json" onchange="restore(this.files[0])"></label></p>')}
function exportData(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(db)],{type:'application/json'}));a.download='Parkbound-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
async function restore(f){if(!f)return;try{let b=JSON.parse(await f.text()),valid=t=>t&&(!t.entry||(['manual','single','annual','owned'].includes(t.entry.mode)&&[t.entry.count,t.entry.nonresident].every(n=>Number.isInteger(n)&&n>=0)&&t.entry.nonresident<=t.entry.count))&&validJournal(t)&&validRigs(t.rigs)&&validRoadData(t)&&validPrep(t.prep)&&Number.isInteger(t.r)&&validRoute(t)&&Object.keys({r:0,id:"",date:"",days:0,adults:0,dogs:0,vehicle:"",limit:0,mpg:0,rate:0,food:0,extra:0,notes:""}).every(k=>typeof t[k]===typeof defaults(0)[k]&&(typeof t[k]!=='number'||Number.isFinite(t[k])&&t[k]>=0&&t[k]<=1000000))&&t.mpg>=1&&t.days>=1&&(!t.stay?Number.isFinite(t.gas)&&Number.isFinite(t.miles)&&t.miles>=0&&t.miles<=30000:(
 Array.isArray(t.stay)&&t.stay.length===routeFor(t).stops.length&&t.stay.some(Boolean)&&t.stay.every(n=>Number.isFinite(n)&&n>=0&&n<=90)&&
 [t.before,t.after,t.tank,t.grade,t.reserve,t.fees,t.flights,t.first??0].every(n=>Number.isFinite(n)&&n>=0&&n<=1000000)&&
 t.tank>=1&&t.reserve<=75&&Number.isInteger(t.grade)&&t.grade<4&&typeof t.home==='string'&&t.custom&&typeof t.custom==='object'&&
 t.prices&&Object.values(t.prices).every(n=>Number.isFinite(n)&&n>=0&&n<=100)&&
 Array.isArray(t.segments)&&t.segments.length&&t.segments.every(x=>Object.hasOwn(rates,x.state)&&typeof x.state==='string'&&Number.isFinite(x.miles)&&x.miles>=0)&&milesOf(t.segments)<=30000))
if((b.discoveryBudget!=null&&(!Number.isFinite(b.discoveryBudget)||b.discoveryBudget<0))||!valid(b.draft)||!Array.isArray(b.saved)||!b.saved.every(valid)||typeof b.home!=='string'||!['light','sage'].includes(b.theme)||!Object.entries(b.visits).every(([p,d])=>catalog.includes(p)&&typeof d==='string'))throw Error()
if(confirm('Replace existing trips and visits with this backup?')){db=b;trip=upgrade(b.draft);db.saved=db.saved.map(upgrade);idx=0;persist();go(4)}}catch{alert('Select a valid Parkbound backup.')}}
function render(){
disposeMap()
document.body.className=db.theme==='light'?'light':''
document.querySelector('meta[name="theme-color"]').content=db.theme==='light'?'#f6f8f3':'#35483e'
$('root').innerHTML='<header>'+B('<img src="icon192.png" alt="">Parkbound','go(0)','brand')+'<div>'+B(icon(7),'searchPark()','find')+B(db.theme==='sage'?'☀':'☾','theme()','theme')+'</div></header><main class="'+(['explore','mapView','planner','journey','account'][page]+(page===2||page===3||page===4&&tab?' workspace':''))+'">'+[explore,mapPage,plan,tripsPage,passport][page]()+(page===2||page===3||page===4&&tab?sidePanel():'')+'</main><nav>'+names.map((n,i)=>B(icon(i)+n,'go('+i+')',i===page?'active':'')).join('')+'</nav>'
if(page===1)initMap()
document.querySelector('.find').setAttribute('aria-label','Find park in passport');document.querySelector('.theme').setAttribute('aria-label','Change theme')
}
render()
// Android can briefly report a system-bar-sized excess on standalone reload.
function fitAppWindow(){
 const root=$('root'),view=window.visualViewport
 const installed=window.matchMedia('(display-mode: standalone)')
 const android=/Android/i.test(navigator.userAgent)
 function measure(){
  if(view&&view.scale>1.01)return
  const height=Math.floor(Math.min(window.innerHeight,view?.height||window.innerHeight))
  if(height<=0)return
  const bottom=parseFloat(getComputedStyle(root).getPropertyValue('--system-bottom'))||0
  const gap=window.screen.height-height
  const unprotected=android&&installed.matches&&height>window.innerWidth&&
   !bottom&&gap>=-1&&gap<44
  root.style.setProperty('--visible-height',height+'px')
  root.style.setProperty('--bar-guard',unprotected?'56px':'0px')
 }
 let frame
 function schedule(){
  cancelAnimationFrame(frame)
  frame=requestAnimationFrame(measure)
 }
 measure()
 for(const event of ['resize','pageshow','orientationchange','focus'])window.addEventListener(event,schedule)
 document.addEventListener('visibilitychange',schedule)
 view?.addEventListener('resize',schedule)
 installed.addEventListener?.('change',schedule)
}
fitAppWindow()
if(!accepted())terms()
if('serviceWorker' in navigator){let controlled=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(controlled&&!$('modal').open)location.reload()})}
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>notify('Offline storage unavailable'))
