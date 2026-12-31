const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const read=p=>fs.readFileSync(p,'utf8')
vm.runInNewContext(read('calendar.js')+';'+read('camp.js')+';'+read('routing.js')+';'+read('conditions.js')+';'+read('travel.js')+';'+read('roads.js')+';'+read('builder.js')+';'+read('guide.js')+';'+read('data.js')+';'+read('app.js').split('\nrender()')[0]+`
assert.equal(routes.length,12)
{
 const t=defaults(3)
 t.date='2028-02-29';t.stay=[.5,.5,.5,1,0];t.days=countDays(t)
 assert.ok(validJournal(t))
 const original=total(t)
 t.gaps=movePlan(t,1,0);t.days=countDays(t)
 assert.equal(t.days,4)
 assert.equal(total(t),original-t.rate-t.food*t.adults)
 assert.equal(arrival(t,1),t.date)
 assert.equal(arrival(t,2),'2028-03-01')
 assert.equal(movePlan(t,2,0),null)
 assert.equal(movePlan(t,3,1),null)
 assert.equal(movePlan(t,0,-1),null)
 assert.ok(validJournal(t))
 assert.ok(!validJournal({...t,gaps:[0,-1,-1,0]}))
 const booking={name:'PRIVATE',kind:'Trail permit',status:'To book',date:'2028-03-02',park:'Zion',due:'2028-02-01',ref:'SECRET'}
 const stay={...booking,kind:'Hotel',date:t.date,nights:2,status:'Confirmed'}
 t.prep={items:[booking,stay,{...stay,date:'2028-03-01'},{...booking,status:'Cancelled'}]}
 assert.equal(clashes(t).length,2)
 assert.equal(deadlines(t).length,1)
 t.completed=t.date
 t.expenses=[{category:'Fuel',cents:5132,date:t.date,note:'PRIVATE'}]
 assert.equal(spent(t),5132)
 assert.ok(validJournal(JSON.parse(JSON.stringify(t))))
 assert.ok(!validJournal({...t,expenses:[{...t.expenses[0],cents:-5}]}))
 const cal=calendarData(t)
 assert.equal(cal.split('BEGIN:VEVENT').length-1,8)
 assert.equal(cal.split('BEGIN:VALARM').length-1,1)
 assert.ok(cal.includes('DTEND;VALUE=DATE:20280301'))
 assert.ok(!/SECRET|PRIVATE|Canyonlands/.test(cal))
 assert.ok(cal.split(String.fromCharCode(13,10)).every(s=>new TextEncoder().encode(s).length<=75))
 console.log('Shared dates, conflicts, deadlines, calendar privacy and expense records passed')
}
// 1.11 vehicle boundaries, equipment types, campground preferences and privacy
{
 const t=defaults(3)
 const rig={name:'PRIVATE',unit:300,total:600,width:94,height:136,axle:312,weight:50000,tow:'yes',power:'any',dump:'any',shell:'hard'}
 t.vehicle='Travel trailer';t.rigs={[t.vehicle]:rig}
 assert.ok(validRigs(t.rigs)&&validRigs(undefined))
 assert.ok(!validRigs({Motorhome:{...rig,width:-1}}))
 assert.ok(!validRigs({Motorhome:{...rig,name:'a'.repeat(53)}}))
 assert.equal(roadReview(t,'zion').alerts.length,0)
 for(const field of ['total','width','height','axle','weight']){
  rig[field]++
  assert.equal(roadReview(t,'zion').alerts.length,1,field)
  rig[field]--
 }
 assert.ok(roadReview(t,'meve').alerts.length)
 assert.ok(roadReview(t,'glac').alerts.length)
 assert.ok(roadReview(t,'deva').alerts.length)
 assert.ok(roadReview(t,'romo').alerts.length)
 const motor={...t,vehicle:'Motorhome',rigs:{Motorhome:{...rig,tow:'no',unit:429,total:0,axle:0}}}
 assert.equal(roadReview(motor,'zion').alerts.length,0)
 motor.rigs.Motorhome.unit++
 assert.ok(roadReview(motor,'zion').alerts.length)
 const site=k=>campSites.find(x=>x.code===k)
 assert.ok(siteReview(t,site('yose')).alerts.length)
 assert.ok(siteReview(t,site('jotr')).alerts.length)
 rig.unit=288
 assert.equal(siteReview(t,site('yose')).alerts.length,0)
 rig.power='full'
 assert.ok(siteReview(t,site('zion')).alerts.length)
 assert.equal(siteReview(t,site('deva')).alerts.length,0)
 rig.power='any';rig.dump='need'
 assert.ok(siteReview(t,site('cany')).alerts.length)
 rig.shell='soft'
 assert.ok(siteReview(t,site('yell')).alerts.length)
 assert.equal(petConflict(t,'chis'),'')
 t.dogs=2
 const listing={limits:{combined:45},power:'E',dump:'No'}
 assert.ok(listingReview(t,listing,'yes',1).alerts.includes('Your party exceeds the 1 dog limit'))
 assert.ok(listingReview(t,listing,'no',0).alerts.includes('Dogs are not permitted'))
 assert.ok(listingReview(t,listing,'yes',2).alerts.some(a=>a.includes('Overall length')))
 assert.ok(petConflict(t,'chis')&&petConflict(t,'drto'))
 assert.equal(petConflict(t,'crla'),'')
 t.adults=1
 assert.ok(petConflict(t,'crla'))
 rig.dump='any';rig.total++
 assert.match(accessSummary(t),/^1 stop /)
 t.stay[0]=0
 assert.ok(!accessSummary(t).includes('conflicts'))
 const cloned=makePlan(t,['Zion'],'Test',false)
 assert.equal(rigFor(cloned).total,601)
 assert.notEqual(rigFor(cloned),rig)
 assert.ok(validRigs(upgrade(JSON.parse(JSON.stringify(t))).rigs))
 assert.equal(campSites.length,31)
 for(const name of catalog){
  const k=parkGuide[name].code
  assert.ok(dogTip(k),name)
  assert.ok(Array.isArray(campIssues(t,name)))
 }
 for(const r of routes)assert.ok(r.stops.some(s=>site(s.code)),r.name)
 for(const c of campSites){
  assert.ok(utility[c.power]&&catalog.some(n=>parkGuide[n].code===c.code))
  assert.ok(npsAccess(c.code,c.page).startsWith('https://www.nps.gov/'))
 }
 const old=trip
 trip=t
 assert.ok(!itineraryText().includes('PRIVATE'))
 assert.ok(itineraryText().includes('Pets ·'))
 trip=old
}


assert.ok(validPoint(addressPoint({geometry:{coordinates:[-117.23,33.94]}})))
assert.equal(catalog.filter(n=>validPoint(roadPins[access(parkStop(n))])).length,56)
for(let i=0;i<12;i++){
 const t=defaults(i),round=drivePlan(t)
 t.oneWay=true;refreshDrive(t)
 const d=drivePlan(t)
 assert.equal(d.miles,round.miles-round.legs.at(-1).miles)
 assert.equal(d.miles,milesOf(t.segments))
 assert.equal(d.legs.length,selected(t).length)
 assert.ok(d.miles>=drivePlan(t,suggestStops(t)).miles)
}
const rt=defaults(3)
const regions=stateOutlines({transform:{scale:[1,1],translate:[-118,32]},arcs:[[[0,0],[2,0],[0,4],[-2,0],[0,-4]],[[2,0],[2,0],[0,4],[-2,0],[0,-4]]],objects:{states:{geometries:[{id:'06',type:'Polygon',arcs:[[0]]},{id:'04',type:'Polygon',arcs:[[-2]]}]}}})
assert.equal(stateAt([33,-117],regions),'CA')
assert.equal(stateAt([33,-115],regions),'AZ')
const raw={geometry:{coordinates:[[-117,33],[-115,33]]},legs:Array.from({length:6},()=>({distance:16093.44,duration:1200}))}
rt.road=routeResult(raw,rt,regions)
refreshDrive(rt)
assert.equal(rt.segments[0].miles,30)
assert.equal(rt.segments[1].state,'AZ')
assert.equal(drivePlan(rt).minutes,120)
assert.equal(fuel(rt).miles,60)
assert.ok(validRoadData(rt))
assert.equal(activeRoad(upgrade(JSON.parse(JSON.stringify(rt)))).miles,60)
assert.ok(!validRoadData({...rt,road:{...rt.road,path:[[99,0],[33,34]]}}))
assert.ok(!checkedRoad({...rt,home:'New city'}))
rt.stay[1]=0;refreshDrive(rt)
assert.ok(!rt.road&&drivePlan(rt).miles!==60)
rt.weekly=weeklyRates([{product:'EPMPU',duoarea:'R50',value:'4.25',period:'2027-01-04'},{product:'EPMPU',duoarea:'SCA',value:'4.55',period:'2027-01-04'}],2)
assert.equal(basePrice(rt,'CA'),4.55)
assert.equal(basePrice(rt,'NV'),4.25)
rt.first=5.8
assert.equal(fuel(rt).rows[0].price,5.8)
assert.equal(roadPoint([[32,-117],[34,-117]],.5)[0],33)
assert.ok(driveBreaks({hours:2},drivePlan(rt)).includes('overnight'))
const seasonal=defaults(3)
const copy=makePlan(seasonal,["Zion","Bryce Canyon"],"Copy",true)
assert.ok(copy.custom.auto&&drivePlan(copy).miles>0)
const flight={...seasonal,fly:true}
assert.equal(start(makePlan(flight,["Acadia"],"Fresh",false)),"Set starting point")
assert.equal(start(makePlan(flight,["Zion"],"Copy",true)),start(flight))
for(const name of catalog){
 const stop=parkStop(name)
 assert.ok(stop.coords.length===2&&stop.coords.every(Number.isFinite),name)
 const t=makePlan(seasonal,[name],"Solo",false)
 assert.ok(validRoute(t)&&needsMiles(t)&&selected(t).length===1)
 assert.ok(t.days>=1)
}
db.visits.Zion="visited"
assert.equal(matchesFor("Utah",true).length,4)
assert.equal(matchesFor("Alaska",false).length,8)
assert.equal(matchesFor("Hawaii",false).length,2)
db.visits={}
trip=makePlan(seasonal,["Acadia","Zion","Big Bend"],"A & B <test>",false)
trip.stay=[.5,1,4]
trip.id="test"
trip.segments=[{state:"ME",miles:50}]
const edited=makePlan(trip,["Big Bend","Acadia","Pinnacles"],"Changed",true)
assert.equal(edited.id,"test")
assert.equal(edited.stay.join(","),"4,0.5,1")
assert.equal(edited.days,6)
assert.ok(needsMiles(edited))
assert.equal(trip.segments[0].miles,50)
assert.ok(!validRoute({...trip,parks:["Zion","Zion"]}))
assert.ok(!validRoute({...trip,parks:["missing"]}))
assert.ok(validRoute(JSON.parse(JSON.stringify(trip))))
assert.ok(tripLabel(trip).includes("&lt;test&gt;"))
db.saved=[trip]
for(tab of [0,1])for(let fn of [plan,tripsPage,sidePanel,mapPage,explore,passport]){
 const h=fn()
 assert.ok(!/undefined|NaN|<test>/.test(h),fn.name)
 for(const [,handler] of h.matchAll(/onclick="([^"]*)"/g))new Function(handler)
}
trip=makePlan(seasonal,catalog,"All parks",false)
slide=60
assert.ok(itinerary().includes('Zion'))
db.saved=[];tab=0;slide=0;trip=seasonal

assert.equal(routes.flatMap(r=>r.stops).length,40)
assert.equal(catalog.length,64)
assert.equal(Object.keys(parkGuide).length,64)
assert.equal(tourStops.length,7)
for(const [w,h] of [[320,568],[390,844],[768,1024],[1440,900],[720,360]]){
 for(const y of [10,h/2-22,h-60]){
 const b={left:w-140,right:w-12,top:y,bottom:y+48}
 const cw=Math.min(w-24,354),p=coachPosition(w,h,b,cw,220)
 assert.ok(p.left>=0&&p.top>=0&&p.left+cw<=w&&p.top+p.height<=h)
 assert.ok(p.left+cw<=b.left||p.left>=b.right||p.top+p.height<=b.top||p.top>=b.bottom)
 }
}
assert.ok(explore().includes("routesLink"))
assert.ok(plan().includes("parkDays"))
tab=1
assert.ok(tripsPage().includes("outlineLink"))
tab=0
for(const [i,n] of catalog.entries()){
 const g=parkGuide[n],html=guideCard(i)
 assert.ok(g.tip&&g.region&&g.time&&/^[a-z]{4}$/.test(g.code),n)
 assert.ok(html.includes('https://www.nps.gov/'+g.code+'/index.htm'))
 assert.ok(html.includes('https://www.nps.gov/'+g.code+'/planyourvisit/index.htm'))
 assert.ok(!html.includes('undefined'))
 for(const r of routes)for(const stop of r.stops)if(stop.name===n)assert.equal(g.code,stop.code)
}
db.parkNotes={Zion:"<script>"}
assert.ok(guideCard(catalog.indexOf("Zion")).includes("&lt;script&gt;"))
db.parkNotes={}

assert.equal(new Set(collection.map(artwork)).size,64)
assert.equal(collection[6],"Acadia")
assert.equal(collection[63],"Yosemite")
assert.ok(collection.every(n=>!artwork(n).includes("undefined")))
for(let n=0;n<64;n+=6){slide=n;assert.equal((passport().match(/class="locked"/g)||[]).length,Math.min(6,64-n))}
const [first,second]=pinLayout([{x:280,y:120},{x:265,y:136}],358,400)
assert.ok(Math.abs(first.x-second.x)>=50||Math.abs(first.y-second.y)>=52)
slide=0
const sample={...defaults(0),days:10,mpg:10,tank:20,reserve:25,first:4,prices:{CA:4},segments:[{state:"CA",miles:1000}]}
assert.equal(total(sample),1790)
const leg=fuel({...sample,segments:[{state:"CA",miles:150},{state:"NV",miles:100}],prices:{NV:5}})
assert.equal(leg.cost,110)
assert.equal(leg.rows[1].at,150)
assert.equal(leg.rows[1].state,"NV")
assert.equal(fuel({...sample,segments:[{state:"CA",miles:150}]}).rows.length,1)
assert.equal(costs({...sample,days:1}).Overnights,0)
assert.equal(total({...sample,flights:30,fees:5}),1825)
assert.equal(upgrade({...sample,stay:null,miles:200,gas:5}).prices.FL,5)
trip=defaults(1)
trip.stay=[1,.5,2]
assert.equal(span(2),"Days 3–4")
trip.stay[2]=0
assert.equal(span(1),"Day 2 · Half day")
assert.ok(!mapPage().includes("Channel Islands"))
assert.equal(selected().length,2)
db.home="Moreno Valley, CA"
assert.equal(defaults(5).segments.map(x=>x.state).join(),"CA,NV,AZ,UT,CO,UT,AZ,NV,CA")
db.home=""
for(let i=0;i<12;i++){
 trip=defaults(i)
 assert.equal(trip.days,trip.stay.reduce((n,v)=>n+v,0)+trip.after)
 assert.ok(fuel(trip).cost>0)
 assert.ok(fuel({...trip,segments:corridor({...trip,fly:false})}).cost>0)
 routes[i].stops.forEach((s,j)=>{
   const html=parkPin(s,j)
   assert.ok(collection.includes(s.name),s.name)
   assert.ok(html.includes(artwork(s.name)))
   assert.ok(html.includes('class="pinOrder">'+(j+1)+'</span>'))
 })
 assert.ok(fs.existsSync(routes[i].img))
 for(tab of [0,1])for(let fn of [explore,mapPage,plan,tripsPage,passport]){
 let html=fn()
 assert.ok(!/undefined|NaN/.test(html))
 for(let [,handler] of html.matchAll(/onclick="([^"]*)"/g))new Function(handler)
 }
}
for(const [name,edges] of roadGraph){
 for(const e of edges){
  assert.ok(e.segments.every(s=>Object.hasOwn(rates,s.state)&&s.miles>0),name)
  assert.equal(roadPath(name,e.to).miles,roadPath(e.to,name).miles)
 }
}
for(const [k,v] of Object.entries(gateways)){
 assert.ok(roadGraph.has(k))
 assert.equal(gateway(v),k)
}
assert.equal(catalog.filter(n=>roadGraph.has(access(parkStop(n)))).length,56)
for(let i=0;i<12;i++){
 const t=defaults(i),d=drivePlan(t)
 assert.equal(d.legs.length,selected(t).length+1)
 assert.equal(d.miles,milesOf(d.legs))
 assert.equal(d.miles,milesOf(t.segments))
 assert.ok(d.minutes>0&&d.miles>=drivePlan(t,suggestStops(t)).miles)
}
db.home="Moreno Valley, CA"
const roadTrip=makePlan(defaults(3),["Zion","Arches","Bryce Canyon","Capitol Reef"],"Utah",false)
roadTrip.stay=[.5,2,1,1]
roadTrip.first=4.2
const better=makePlan(roadTrip,suggestStops(roadTrip).map(s=>s.name),"Shorter",true)
assert.ok(milesOf(better.segments)<milesOf(roadTrip.segments))
assert.equal(better.stay[better.parks.indexOf("Zion")],.5)
assert.equal(better.first,4.2)
assert.ok(costs(better).Fuel<costs(roadTrip).Fuel)
const west=makePlan(defaults(3),["Great Basin","Arches"],"West",false)
const refuel=fuel(west)
assert.ok(refuel.rows.some((x,i)=>i&&x.at-refuel.rows[i-1].at<refuel.range))
for(let i=0;i<refuel.rows.length;i++){
 const x=refuel.rows[i],until=refuel.rows[i+1]?.at??refuel.miles
 assert.ok(until>x.at&&until-x.at<=refuel.range)
 assert.ok(Math.abs(x.gallons*west.mpg-(until-x.at))<.001)
 assert.equal(x.price,rates[x.state][west.grade])
}
assert.equal(drivePlan({...west,home:"Unrecognized city"}),null)
assert.ok(needsMiles(makePlan(west,["Acadia","Virgin Islands"],"Island",false)))
west.stay[0]=0;refreshDrive(west)
assert.equal(drivePlan(west).legs.length,2)
assert.ok(milesOf(west.segments)<refuel.miles)
west.custom.miles=true;west.segments=[{state:"OR",miles:75}]
refreshDrive(west)
assert.equal(milesOf(west.segments),75)
assert.ok(west.custom.review&&!west.custom.auto)
assert.equal(upgrade(JSON.parse(JSON.stringify(west))).segments[0].miles,75)
db.home=""

db.visits={}
db.home="Moreno Valley, CA"
trip=defaults(3)
const dec=new Date(2026,11,29),draftBefore=JSON.stringify(trip)
assert.equal(picks(dec).map(x=>x.i).join(),"1,2,3")
assert.equal(picks(dec)[0].year,2027)
assert.equal(JSON.stringify(trip),draftBefore)
db.visits.Zion="visited"
assert.equal(rankTrips(dec).find(x=>x.i===3).fresh,4)
for(const s of routes[1].stops)db.visits[s.name]="visited"
assert.notEqual(picks(dec)[0].i,1)
db.discoveryBudget=1800
assert.ok(rankTrips(dec).some(x=>x.cost>0))
for(let m=0;m<12;m++){
 const a=picks(new Date(2027,m,23))
 assert.equal(new Set(a.map(x=>x.i)).size,3)
 assert.ok(a.every(x=>x.lead>=0&&Number.isFinite(x.score)))
}
trip.dogs=2
const p=readyData()
p.items.push({kind:"Campground",name:"Test campground",park:"Zion",date:"2027-04-02",due:"2027-03-01",nights:2,rate:42,ref:"SECRET",notes:"PRIVATE",status:"Confirmed"})
p.items.push({kind:"Entry reservation",name:"Day entry",park:"",date:"",due:"",ref:"SECRET",notes:"PRIVATE",status:"Requested"})
p.rig="PRIVATE"
p.extra.push("PRIVATE")
p.checks.x0=true
assert.ok(validPrep(p)&&validPrep(undefined)&&!validPrep({...p,items:[{}]}))
assert.equal(costs(trip).Overnights,84+(trip.days-3)*trip.rate)
assert.ok(tasks().some(x=>x.label.includes("pet rules")))
assert.ok(tasks().some(x=>x.label.includes("rig dimensions")))
assert.ok(itineraryText().includes("Test campground")&&itineraryText().includes("Day entry"))
assert.ok(!/PRIVATE|SECRET/.test(itineraryText()))
p.items[0].status="Cancelled"
assert.equal(stayBill(trip).nights,0)
p.items[0].status="Confirmed"
trip.stay[0]=0
assert.ok(!itineraryText().includes("Test campground")&&stayBill(trip).nights===0)
trip=upgrade(JSON.parse(JSON.stringify(trip)))
assert.ok(trip.prep.checks.x0)
assert.equal(items(defaults(3)).length,0)
assert.ok(explore().includes("Why this trip?"))

for(const name of catalog){
 const point=parkStop(name),meta=fieldData[point.code]
 assert.ok(meta&&climateNotes[meta.climate].length===4&&Number.isFinite(+meta.fee),name)
 assert.ok(visitIdeas(name,.5)&&visitIdeas(name,2).includes('Another day'),name)
 for(const date of ['2027-01-10','2027-06-21']){
  assert.ok(daylight(point.coords,date,meta.zone).every(v=>!v.includes('Invalid')),name)
 }
}
assert.match(daylight([37.2,-112.99],"2027-06-21","America/Denver")[0],/^6:\\d\\d AM/)
assert.equal(daylight([69,-154],"2027-06-21","America/Anchorage")[0],"Midnight sun")
assert.equal(daylight([69,-154],"2027-12-21","America/Anchorage")[0],"No sunrise")
assert.equal(bookingCheck('yose','2027-06-14'),'2026-12-15')
assert.equal(bookingCheck('yose','2027-06-15'),'2027-01-15')
assert.equal(bookingCheck('jotr','2028-08-31'),'2028-02-29')
assert.equal(bookingCheck('hale','2027-03-01'),'2026-12-31')
const ut=defaults(3),oldTotal=total(ut)
assert.equal(feeSummary(ut).separate,150)
assert.equal(feeSummary(ut).saving,70)
ut.entry={count:2,nonresident:0,mode:'annual'}
assert.equal(total(ut)-oldTotal,80)
ut.entry.mode='owned'
assert.equal(total(ut),oldTotal)
ut.entry.mode='single'
ut.stay[0]=0
assert.equal(entryCost(ut),115)
ut.date="2027-12-31";ut.before=1
assert.equal(arrival(ut,0),'2028-01-01')
assert.equal(feeSummary(defaults(4)).separate,70)
assert.equal(feeSummary(defaults(3),{count:2,nonresident:2}).separate,550)
assert.equal(feeSummary(defaults(3),{count:2,nonresident:2}).annual,250)
assert.equal(entryRate('glac','2027-02-01',1),25)
assert.equal(entryRate('romo','',1),30)
assert.equal(entryRate('romo','',2),35)
assert.ok(weatherHTML(null,null,'2027-04-01','America/Denver').includes('Alerts unavailable'))
const mockWeather=weatherHTML([{startTime:'2027-04-01T15:00:00',name:'Thursday',shortForecast:'Clear',temperature:61,temperatureUnit:'F'}],[{properties:{event:'<Test>'}}],'2027-04-01','America/Denver')
assert.ok(mockWeather.includes('61°F')&&mockWeather.includes('&lt;Test&gt;'))

`,{assert,fs,structuredClone,TextEncoder,console})
vm.runInNewContext(read('sw.js')+';for(let f of files)assert.ok(fs.existsSync(f),f)',{fs,assert,Request:function(f){return new String(f)},self:{addEventListener(){}}})
console.log('Vehicle profiles, park limits, campsites, pet guidance, road routes, one-way miles, regional prices, daylight, pass comparisons, weather, booking dates, recommendations, readiness, sharing privacy, driving plans, stop suggestions, refills, custom trips, 12 seasonal trips, 40 numbered park pins, 64 parks, budget, templates and offline assets passed')

// Replay standalone startup, stale layout viewport and Android bar transitions.
{
 const listeners={},props={},env={bottom:0}
 const window={innerWidth:385,innerHeight:798,screen:{height:825},visualViewport:{scale:1,height:798},
  addEventListener:(event,fn)=>listeners[event]=fn,matchMedia:()=>env}
 window.visualViewport.addEventListener=(event,fn)=>listeners.visual=fn
 env.matches=true
 const context={window,navigator:{userAgent:'Android'},document:{addEventListener:window.addEventListener},
  requestAnimationFrame:f=>f(),cancelAnimationFrame:()=>{},getComputedStyle:()=>({getPropertyValue:()=>env.bottom+'px'}),
  $:()=>({style:{setProperty:(k,v)=>props[k]=v}})}
 vm.runInNewContext(read('app.js').split('\nrender()\n')[1].split('if(!accepted())')[0],context)
 assert.equal(props['--bar-guard'],'56px')
 window.visualViewport.height=742
 listeners.visual()
 assert.equal(props['--visible-height'],'742px')
 assert.equal(props['--bar-guard'],'0px')
 window.visualViewport.height=798
 env.bottom=48
 listeners.pageshow()
 assert.equal(props['--bar-guard'],'0px')
 env.bottom=0
 listeners.visibilitychange()
 assert.equal(props['--bar-guard'],'56px')
 env.matches=false
 listeners.resize()
 assert.equal(props['--bar-guard'],'0px')
 assert.ok(!read('index.html').includes('viewport-fit=cover'))
 console.log('Android refresh, restored viewport and bottom inset checks passed')
}
