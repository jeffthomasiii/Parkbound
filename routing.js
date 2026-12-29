// Optional road estimates. Only explicit searches contact routing services.
const airportPins={MIA:[25.795,-80.278],DEN:[39.85,-104.674],MON:[38.51,-107.895],RAP:[44.038,-103.06],DIC:[46.798,-102.798],SEA:[47.444,-122.302],KAL:[48.306,-114.254],JAC:[43.607,-110.738],IAD:[38.953,-77.447],KNO:[35.806,-83.989],ELP:[31.798,-106.396]}
// Road access approximations, separate from the park badge locations.
const roadPins={
 deva:[36.462,-116.867],chis:[34.244,-119.264],drto:[24.561,-81.8],jotr:[34.012,-116.168],bisc:[25.462,-80.335],ever:[25.382,-80.609],
 sagu:[32.18,-110.736],chir:[32.006,-109.356],pefo:[34.815,-109.866],grca:[36.059,-112.109],
 zion:[37.2,-112.987],brca:[37.64,-112.169],care:[38.291,-111.262],arch:[38.616,-109.62],cany:[38.46,-109.82],
 sequ:[36.565,-118.773],seki:[36.74,-118.963],yose:[37.748,-119.587],romo:[40.356,-105.583],
 grsa:[37.728,-105.512],meve:[37.337,-108.411],blca:[38.555,-107.687],badl:[43.75,-101.941],wica:[43.556,-103.477],
 thro:[46.914,-103.525],olym:[48.1,-123.426],mora:[46.786,-121.736],noca:[48.476,-121.075],lavo:[40.437,-121.534],
 crla:[42.914,-122.143],redw:[41.363,-124.023],glac:[48.525,-113.989],yell:[44.656,-111.089],grte:[43.751,-110.722],
 shen:[38.905,-78.199],neri:[38.07,-81.076],grsm:[35.685,-83.536],whsa:[32.779,-106.172],cave:[32.176,-104.444],gumo:[31.977,-104.753],
 acad:[44.41,-68.247],bibe:[29.328,-103.206],cong:[33.83,-80.823],cuva:[41.262,-81.56],dena:[63.731,-148.919],
 jeff:[38.625,-90.188],hale:[20.768,-156.243],havo:[19.43,-155.257],hosp:[34.514,-93.053],indu:[41.634,-87.1],
 kefj:[60.188,-149.63],maca:[37.187,-86.101],pinn:[36.493,-121.147],voya:[48.585,-93.159],wrst:[62.02,-145.36],grba:[39.006,-114.22]
}
const roadKey=t=>JSON.stringify([start(t),t.fly,t.endCity,t.oneWay,selected(t).map(s=>s.name)])
const validPoint=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)&&Math.abs(p[0])<=90&&Math.abs(p[1])<=180
const roadMode=t=>t.oneWay?'One way':endpoints(t)[0]!==endpoints(t)[1]?'Airport transfer':'Round trip'
const accessLabel=s=>({chis:'Ventura ferry',drto:'Key West ferry'}[s.code]||s.name)
function checkedRoad(t){
 const r=t.road
 if(!r||r.key!==roadKey(t)||typeof r.checked!=='string'||!Number.isInteger(r.miles)||r.miles<1||r.miles>30000||!Array.isArray(r.legs)||r.legs.length!==selected(t).length+(t.oneWay?0:1))return null
 if(!r.legs.every(l=>l&&Number.isInteger(l.miles)&&l.miles>=0&&Number.isInteger(l.minutes)&&l.minutes>=0&&l.minutes<=60000)||milesOf(r.legs)!==r.miles)return null
 if(!Array.isArray(r.path)||r.path.length<2||!r.path.every(validPoint)||!Array.isArray(r.segments)||!r.segments.length||!r.segments.every(x=>typeof x.state==='string'&&Object.hasOwn(rates,x.state)&&Number.isInteger(x.miles)&&x.miles>0)||milesOf(r.segments)!==r.miles)return null
 const labels=['Start',...selected(t).map(accessLabel),t.fly||t.endCity?gateways[endpoints(t)[1]]:'Return']
 let at=0,minutes=0
 const legs=r.legs.map(({miles,minutes:time},i)=>{
  const leg={from:labels[i],to:labels[i+1],at,miles,minutes:time,via:[]}
  at+=miles;minutes+=time;return leg
 })
 return {...r,legs,minutes,towns:[]}
}
function activeRoad(t){return t.custom.auto&&t.road?checkedRoad(t):null}
function drivingOptions(){
 const t=trip
 editor('Drive preferences',pick('one','Finish driving',[[0,t.fly||t.endCity?'Continue to '+gateways[endpoints(t)[1]]:'Return to start'],[1,'End at last park']],+!!t.oneWay)+
 num('hours','Maximum driving hours per day',t.hours||6,1,12,.5)+
 '<small>Check each drive for possible overnight stops. Suggestions leave your itinerary and bookings unchanged. A change of destination clears the downloaded road route.</small>',v=>{
  if(!!t.oneWay!==(v.one==='1')){
   t.oneWay=v.one==='1';refreshDrive(t)
  }
  t.hours=+v.hours;done();driveView()
 })
}
function roadTools(t){
 return '<section><b>'+roadMode(t)+' · '+(t.hours||6)+' h/day</b>'+B('Edit drive preferences','drivingOptions()','secondary')+primary('Find road routes','roadLookup()')+'</section>'+rigWarning(t)
}
const placeSearch=(p,q)=>outside('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q+' near '+p.join(',')),q)
function driveBreaks(t,d){
 const cap=(t.hours||6)*60
 const stops=d.legs.flatMap(l=>{
  const n=Math.ceil(l.minutes/cap),items=[]
  for(let i=1;i<n;i++){
   const mile=l.at+Math.round(l.miles*i/n)
   const town=d.towns.filter(x=>x.at>l.at&&x.at<l.at+l.miles&&Math.abs(x.at-mile)<35).sort((a,b)=>Math.abs(a.at-mile)-Math.abs(b.at-mile))[0]
   const p=d.path&&roadPoint(d.path,mile/d.miles)
   items.push('<small>'+esc(l.from)+' → '+esc(l.to)+' · Trip mile '+mile+' · '+driveTime(Math.round(l.minutes/n))+' per day'+(p?' · '+placeSearch(p,'Lodging')+' · '+placeSearch(p,'Campgrounds'):town?' · Near '+esc(town.name):' · Check nearby lodging')+'</small>')
  }
  return items
 })
 return stops.length?'<section><b>'+stops.length+' suggested overnight stop'+(stops.length===1?'':'s')+'</b>'+stops.join('')+'<small>Even splits on long legs. Allow extra time for breaks and sightseeing. Review dates before booking.</small>'+B('Edit travel days','schedule()','secondary')+'</section>':'<small>Each leg fits your daily limit. Check combined driving if visiting multiple stops in one day.</small>'
}
function roadView(t,d){
 modal('Driving plan','<div class="drive"><b>'+driveSummary(d)+' · '+money(fuel(t).cost)+' fuel</b><small>OSRM · '+esc(d.checked)+' · Car routing only. Check entrances, seasonal closures and trailer restrictions. '+(d.fallback?'Estimated state split. Check miles by state.':'Approximate state crossings.')+'</small>'+
 primary('View route on map','go(1)')+roadTools(t)+driveBreaks(t,d)+
 d.legs.map(l=>'<div class="receipt"><b>'+esc(l.from)+' → '+esc(l.to)+'</b><small>'+driveSummary(l)+'</small></div>').join('')+
 B('Fuel & top-offs','fuelMenu()','secondary')+B('Change starting point','originEdit()','secondary')+B('Use offline estimates','forgetRoad()','link')+'</div>')
}
function forgetRoad(){
 if(!confirm('Remove the road route? Unsupported cities will need manual mileage.'))return
 delete trip.road;refreshDrive(trip);done();driveView()
}
const distanceOnMap=(a,b)=>Math.hypot(b[0]-a[0],(b[1]-a[1])*Math.cos((a[0]+b[0])*Math.PI/360))
const pathLengths=new WeakMap()
function roadPoint(path,f){
 let lengths=pathLengths.get(path)
 if(!lengths){
  lengths=[0]
  for(let i=1;i<path.length;i++)lengths.push(lengths.at(-1)+distanceOnMap(path[i-1],path[i]))
  pathLengths.set(path,lengths)
 }
 const target=lengths.at(-1)*Math.min(1,Math.max(0,f))
 let a=0,b=path.length-1
 while(b-a>1){const mid=(a+b)>>1;if(lengths[mid]<target)a=mid;else b=mid}
 const k=(target-lengths[a])/(lengths[b]-lengths[a]||1)
 return path[a].map((x,i)=>+(x+(path[b][i]-x)*k).toFixed(5))
}
// Decode US Census boundaries from us-atlas. Classify a sample per mile.
const fipsCodes='- AL AK - AZ AR CA - CO CT DE DC FL GA - HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA - RI SC SD TN TX UT VT VA WA WV WI WY'.split(' ')
let outlines
function stateOutlines(topology){
 const {scale,translate}=topology.transform
 const arcs=topology.arcs.map(arc=>{
  let x=0,y=0
  return arc.map(([dx,dy])=>[(y+=dy)*scale[1]+translate[1],(x+=dx)*scale[0]+translate[0]])
 })
 return topology.objects.states.geometries.flatMap(g=>{
  const state=fipsCodes[+g.id]
  if(!state||state==='-')return []
  return (g.type==='Polygon'?[g.arcs]:g.arcs).map(rings=>{
   const ring=rings[0].flatMap(n=>n<0?arcs[~n].slice().reverse():arcs[n])
   const ys=ring.map(p=>p[0]),xs=ring.map(p=>p[1])
   return {ring,state,s:Math.min(...ys),n:Math.max(...ys),e:Math.max(...xs),w:Math.min(...xs)}
  })
 })
}
function stateAt([y,x],regions){
 for(const {ring,state,s,n,e,w} of regions){
  if(y<s||y>n||x<w||x>e)continue
  let inside=false
  for(let i=0,j=ring.length-1;i<ring.length;j=i++){
   const [a,b]=ring[i],[c,d]=ring[j]
   if((a>y)!==(c>y)&&x<(d-b)*(y-a)/(c-a)+b)inside=!inside
  }
  if(inside)return state
 }
}
function splitRoad(path,miles,regions,fallback){
 const segments=[]
 let unknown=0
 for(let i=0;i<miles;i++){
  let state=regions&&stateAt(roadPoint(path,(i+.5)/miles),regions)
  if(!state){
   unknown++
   let n=(i+.5)*milesOf(fallback)/miles
   state=fallback.find(r=>(n-=r.miles)<0)?.state||fallback[0].state
  }
  if(segments.at(-1)?.state===state)segments.at(-1).miles++
  else segments.push({state,miles:1})
 }
 return {segments,fallback:!!unknown}
}
let roadChoices=[],addressResults=[],lastLookup={}
async function roadJSON(url,timeout=14000){
 const host=new URL(url).host,now=Date.now()
 if(now-lastLookup[host]<1100)throw Error('Slow down')
 lastLookup[host]=now
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),timeout)
 try{
  const response=await fetch(url,{credentials:'omit',cache:'no-store',referrerPolicy:'origin',signal:ctrl.signal})
  if(!response.ok)throw Error('Unavailable')
  return await response.json()
 }finally{clearTimeout(timer)}
}
function roadLookup(){
 const t=trip
 if(selected(t).some(s=>!roadPins[access(s)]))return modal('Separate transfer needed','<p>Plan fly-in or boat-only stops separately. Enter the miles you will actually drive.</p>'+primary('Enter miles','segmentsEdit()'))
 const useDefault=(!t.home&&!isBuilt(t))||t.home===gateways.IE
 const a=t.fly?airportPins[endpoints(t)[0]]:t.originPin||(useDefault?[33.9425,-117.2297]:null)
 modal('Find road routes','<div class="kit"><b>'+esc(start(t))+' · '+roadMode(t)+'</b><small>'+selected(t).map(s=>esc(accessLabel(s))).join(' → ')+'</small>'+
 '<small>Search sends a city or address to Photon. Selecting a match or entering coordinates sends route points to OSRM and loads state boundaries from jsDelivr. Use a nearby public landmark for privacy. © OpenStreetMap contributors.</small>'+
 (validPoint(a)?primary('Calculate from '+(t.fly?'airport':t.originPin?'selected point':'Moreno Valley'),'calculateRoad(['+a.join(',')+'])'):'')+
 (!t.fly?'<label>US address, town or latitude, longitude<input id="roadAddress" maxlength="160" value="'+esc(t.home||(!isBuilt(t)?gateways.IE:''))+'"></label>'+B('Search for start','searchStart()','secondary'):'')+
 '<div id="roadResults" role="status" class="kit"></div>'+B('Back to driving plan','driveView()','link')+'</div>')
}
const addressPoint=x=>x.geometry.coordinates.slice().reverse()
async function searchStart(){
 const el=$('roadResults'),q=$('roadAddress').value.trim()
 if(!q){el.textContent='Enter a starting point.';return}
 const point=q.split(',').map(Number)
 if(point.length===2&&point.every(Number.isFinite)){if(!validPoint(point)||q.split(',').some(x=>!x.trim())){el.textContent='Use latitude first, followed by longitude.';return}return calculateRoad(point,q)}
 el.textContent='Finding matches…'
 try{
  const data=await roadJSON('https://photon.komoot.io/api/?limit=6&lang=en&countrycode=us&q='+encodeURIComponent(q))
  if($('roadResults')!==el)return
  addressResults=data.features.filter(x=>(x.properties.countrycode?.toUpperCase()==='US'||x.properties.country?.startsWith('United States'))&&validPoint(addressPoint(x))).map(x=>{
   const p=x.properties
   return {label:[...new Set([p.name,[p.housenumber,p.street].filter(Boolean).join(' '),p.city,p.state,p.postcode].filter(Boolean))].join(', '),point:addressPoint(x)}
  })
  el.innerHTML=addressResults.length?'<b>Calculate from</b>'+addressResults.map((a,i)=>B(esc(a.label),'calculateRoad(addressResults['+i+'].point,addressResults['+i+'].label)','secondary')).join(''):'No US matches. Try a nearby town or coordinates.'
 }catch{el.textContent='Search unavailable. Enter latitude, longitude or use an offline gateway.'}
}
function routeResult(raw,t,regions){
 const path=raw.geometry.coordinates.map(([x,y])=>[+y.toFixed(5),+x.toFixed(5)])
 const legs=raw.legs.map(l=>({miles:Math.round(l.distance/1609.344),minutes:Math.round(l.duration/60)}))
 const miles=milesOf(legs)
 if(!miles||miles>30000||path.length<2||!path.every(validPoint))throw Error('Unsupported route')
 return {key:roadKey(t),path,legs,miles,checked:new Date().toISOString().slice(0,10),...splitRoad(path,miles,regions,t.segments)}
}
async function calculateRoad(point,label){
 const el=$('roadResults'),t=structuredClone(trip)
 if(!validPoint(point))return
 if(label){if($('roadAddress').value.trim()!==(t.home||gateways.IE))delete t.first;t.home=label;t.originPin=point}
 const points=[point,...selected(t).map(s=>roadPins[access(s)])]
 if(!t.oneWay)points.push(t.fly||t.endCity?airportPins[endpoints(t)[1]]||point:point)
 el.textContent='Tracing roads and checking state crossings…'
 try{
  const url='https://router.project-osrm.org/route/v1/driving/'+points.map(([y,x])=>x+','+y).join(';')+'?overview=simplified&geometries=geojson&alternatives=true'
  const [data,regions]=await Promise.all([roadJSON(url),outlines||roadJSON('https://cdn.jsdelivr.net/npm/us-atlas@3.0.1/states-10m.json',8500).then(top=>outlines=stateOutlines(top)).catch(()=>null)])
  if($('roadResults')!==el||!$('modal').open)return
  if(data.code!=='Ok'||!data.routes?.length||data.waypoints?.some(w=>w.distance>5000))throw Error('Check access')
  roadChoices=data.routes.slice(0,3).map(raw=>{
   const next=structuredClone(t)
   next.road=routeResult(raw,next,regions)
   if(!checkedRoad(next))throw Error('Bad route')
   next.custom.miles=false;next.custom.oldRate=false;refreshDrive(next)
   return next
  })
  const current=drivePlan(trip)
  modal('Compare drives','<div class="drive">'+rigWarning(t)+'<b>'+esc(start(t))+' · '+roadMode(t)+'</b>'+
   (current?'<small>Previous '+(trip.road?'route':'offline estimate')+' · '+driveSummary(current)+'</small>':'')+
   roadChoices.map((c,i)=>{
    const d=checkedRoad(c)
    return '<section><b>'+(i?'Alternative '+i:'Recommended roads')+'</b><strong>'+driveSummary(d)+'</strong><small>'+money(fuel(c).cost)+' fuel · '+d.segments.map(x=>x.state).join(' → ')+'</small>'+
     (d.fallback?'<small>Some state boundaries unavailable. Review state mileage and prices.</small>':'')+
     '<details><summary>Legs and times</summary>'+d.legs.map(l=>'<small>'+esc(l.to)+' · '+driveSummary(l)+'</small>').join('')+'</details>'+primary('Use this route','applyRoad('+i+')')+'</section>'
   }).join('')+'<small>OSRM car estimates to approximate access points. Excludes traffic, seasonal restrictions and RV clearance. Alternate roads appear when returned. Applying replaces mileage in this draft. The starting point and route are included in local backups.</small>'+B('Keep current plan','driveView()','secondary')+'</div>')
 }catch{el.textContent='Could not calculate this drive. Check access points, try a nearby city or use the offline plan. Your draft is unchanged.'}
}
function applyRoad(i){
 if(trip.custom.miles&&!confirm('Replace your manual mileage with this route?'))return
 trip=roadChoices[i];roadChoices=[];done();roadView(trip,checkedRoad(trip))
}
function stationButton(d,at){
 if(!d?.path)return ''
 const point=roadPoint(d.path,Math.max(0,at-10)/d.miles)
 return B('Find nearby fuel','stationSearch(['+point.join(',')+'])','link')
}
async function stationSearch(point){
 modal('Nearby fuel','<div class="kit"><small>About 10 route miles before your target, or near departure. Distances are straight-line. Check hours, access, grade and range before continuing.</small><div id="pumps" role="status">Checking OpenStreetMap…</div>'+placeSearch(point,'Gas stations')+B('Back to top-offs','refills()','secondary')+'</div>')
 const el=$('pumps')
 try{
  const q='[out:json][timeout:12];nwr["amenity"="fuel"](around:16093,'+point.join(',')+');out center 150;'
  const data=await roadJSON('https://overpass-api.de/api/interpreter?data='+encodeURIComponent(q))
  const results=data.elements.map(x=>{
   const p=x.center||x,where=[p.lat,p.lon]
   return {where,name:x.tags?.name||x.tags?.brand||'Fuel station',dist:distanceOnMap(point,where)*69}
  }).filter(x=>validPoint(x.where)).sort((a,b)=>a.dist-b.dist).slice(0,6)
  el.innerHTML=results.map(r=>'<div class="receipt">'+outside('https://www.google.com/maps/search/?api=1&query='+r.where.join(','),esc(r.name))+'<small>'+r.dist.toFixed(1)+' mi from search point</small></div>').join('')||'No stations returned within 10 miles. Check earlier along the drive.'
 }catch{el.textContent='Station data unavailable. Search the area in Maps.'}
}
// Optional EIA weekly regional averages. Key lives only in memory.
let eiaToken=''
const regionsByPadd=['','CT DE DC FL GA ME MD MA NH NJ NY NC PA RI SC VT VA WV','IL IN IA KS KY MI MN MO NE ND OH OK SD TN WI','AL AR LA MS NM TX','CO ID MT UT WY','AK AZ CA HI NV OR WA']
const products=['EPMRU','EPMMU','EPMPU','EPD2D']
function weeklyRates(rows,grade){
 const prices={},data=rows.filter(x=>x.product===products[grade]&&+x.value>0&&+x.value<100&&/^\d{4}-\d\d-\d\d$/.test(x.period))
 const date=data.map(x=>x.period).sort().at(-1)
 for(const state of Object.keys(rates)){
  const region='R'+regionsByPadd.findIndex(list=>list.split(' ').includes(state))+'0'
  const found=['S'+state,region].map(area=>data.find(x=>x.period===date&&x.duoarea===area)).find(Boolean)
  if(found)prices[state]=+found.value
 }
 if(!Object.keys(prices).length)throw Error('No data')
 return {date,prices,grade}
}
const basePrice=(t,s)=>t.weekly?.grade===t.grade&&t.weekly.prices[s]||rates[s][t.grade]
function fuelUpdates(){
 const t=trip
 const form=editor('Weekly fuel prices','<small>Get US Energy Information Administration averages for '+grades[t.grade]+'. State prices where reported, otherwise regional. Your custom prices stay in effect. No route or address sent.</small>'+
 '<label>Personal EIA API key<input name="token" type="password" autocomplete="off" placeholder="'+(eiaToken?'Use current session key':'Enter key')+'"></label>'+
 '<small>'+outside('https://www.eia.gov/opendata/register.php','Request a free key')+' · Kept only until reload. Refreshes on opening Fuel after seven days while this session is active. Dated rates stay with the trip.</small>'+
 '<div id="priceStatus" role="status"></div>'+(t.weekly?B('Return to offline prices','clearWeekly()','link'):''),'','Refresh prices')
 form.onsubmit=e=>{e.preventDefault();const token=form.elements.token.value.trim()||eiaToken;if(!token){$('priceStatus').textContent='Enter an EIA key.';return}
 updateWeekly(t,token,$('priceStatus'))}
}
function clearWeekly(){delete trip.weekly;eiaToken='';fuelDone()}
async function updateWeekly(t,token,status){
 const grade=t.grade
 if(status)status.textContent='Checking weekly prices…'
 try{
  const url=new URL('https://api.eia.gov/v2/petroleum/pri/gnd/data/')
  url.search=new URLSearchParams({api_key:token,frequency:'weekly','data[0]':'value','facets[product][]':products[grade],'sort[0][column]':'period','sort[0][direction]':'desc',length:'200'})
  const report=weeklyRates((await roadJSON(url)).response.data,grade)
  if(t!==trip||t.grade!==grade||!$('modal').open||(status&&status!==$('priceStatus'))||(!status&&(!$('weeklyStatus')||!t.weekly||token!==eiaToken)))return
  eiaToken=token;t.weekly={...report,checked:Date.now()};fuelDone()
 }catch{if(status)status.textContent='Could not update. Check your key or connection. Previous prices kept.'
 else if($('weeklyStatus'))$('weeklyStatus').textContent='Refresh failed. Previous prices kept.'}
}
function autoPrices(t){
 if(eiaToken&&t.weekly&&Date.now()-t.weekly.checked>604800000)updateWeekly(t,eiaToken)
}
function validRoadData(t){
 return (!t.originPin||validPoint(t.originPin))&&(!t.hours||Number.isFinite(t.hours)&&t.hours>=1&&t.hours<=12)&&
 (!t.road||!!checkedRoad(t))&&(!t.weekly||typeof t.weekly.date==='string'&&t.weekly.prices&&Object.values(t.weekly.prices).every(x=>Number.isFinite(x)&&x>0&&x<100))
}
