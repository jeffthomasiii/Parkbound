// Planning snapshots from NPS park fee pages. Codes shared by Sequoia and Kings Canyon.
const fieldData={}
function assignCodes(field,groups){
 for(const [value,codes] of Object.entries(groups))for(const code of codes.split(' ')){
  const info=fieldData[code]??={}
  if(field in info)throw Error('Duplicate '+field+' for '+code)
  info[field]=value
 }
}
assignCodes('zone',{
 'America/Los_Angeles':'chis crla deva grba jotr lavo mora noca olym pinn redw seki yose',
 'America/Denver':'arch badl blca brca cany care cave glac grsa grte meve romo thro whsa wica yell zion gumo',
 'America/Phoenix':'chir grca pefo sagu',
 'America/Chicago':'bibe hosp indu jeff maca voya',
 'America/New_York':'acad bisc cong cuva drto ever grsm isro neri shen',
 'America/Anchorage':'dena gaar glba katm kefj kova lacl wrst',
 'Pacific/Honolulu':'hale havo','Pacific/Pago_Pago':'npsa','America/St_Thomas':'viis'
})
assignCodes('fee',{
 0:'npsa bisc chis chir cong cuva gaar jeff glba grba grsm hosp katm kefj kova lacl maca neri noca redw viis voya wica wrst',
 7:'isro',10:'gumo',15:'cave dena drto',20:'care',25:'grsa indu pefo sagu whsa',
 30:'arch badl bibe blca cany crla deva hale havo jotr lavo meve mora olym pinn shen thro',
 35:'acad brca ever glac grca grte romo seki yell yose zion'
})
assignCodes('climate',{
 alpine:'blca brca crla glac grba grsa grte lavo meve mora noca romo seki yell yose',
 desert:'arch bibe cany care cave chir deva grca gumo jotr pefo pinn sagu whsa zion',
 north:'dena gaar glba katm kefj kova lacl wrst',
 coast:'acad chis olym redw',
 tropical:'bisc drto ever viis',
 ocean:'npsa hale havo',
 forest:'cong cuva grsm hosp jeff maca neri shen',
 plains:'badl indu isro thro voya wica'
})
const climateNotes={
 alpine:['Snow and short days. Check winter access.','Lower trails may thaw while high roads stay closed.','Allow for cool mornings and afternoon storms.','Look for early snow on high passes.'],
 desert:['Cold mornings and possible ice at elevation.','Allow for wind and large temperature swings.','Plan low-elevation stops early. Check heat and storm forecasts.','Days cool unevenly. Check canyon and wash conditions.'],
 north:['Short or absent daylight. Confirm winter transport.','Thaw can interrupt access. Confirm flight and boat schedules.','Long daylight and variable rain. Allow for transport delays.','Daylight drops quickly. Check final departure dates.'],
 coast:['Wind and rough seas can limit access.','Check showers, tides and crossing times.','Fog can linger even on a warm day inland.','Leave room for wind and storm delays.'],
 tropical:['Often drier. Check boat schedules and sea conditions.','Expect increasing warmth and humidity.','Check tropical weather and afternoon storms.','Watch tropical forecasts and changes to boat service.'],
 ocean:['Check rain, surf and wind at your destination.','Allow for showers and elevation changes.','Compare coastal heat with higher elevations.','Check wind, rain and sea conditions before outings.'],
 forest:['Check local frost and road conditions.','Rain can affect rivers and trail access.','Allow for humidity and afternoon storms.','Check daylight, rain and changing temperatures.'],
 plains:['Check snow, ice and wind exposure.','Watch for thaw, mud and changing winds.','Review storm forecasts and shade availability.','Allow for frost, wind and shorter days.']
}
const outings={
 acad:'Ocean Path overlooks|Jordan Pond shoreline',npsa:'Tutuila coastal views|Pola Island viewpoint',arch:'Windows area|Delicate Arch viewpoint',
 badl:'Badlands Loop overlooks|Door Trail',bibe:'Chisos Basin views|Santa Elena Canyon',bisc:'Dante Fascell waterfront|Guided boat outing',
 blca:'Gunnison Point|South Rim overlooks',brca:'Sunrise Point|Bryce amphitheater walk',cany:'Mesa Arch area|Grand View Point',care:'Fruita historic district|Scenic Drive',
 cave:'Reserved cavern entry|Big Room route',chis:'Ventura visitor center|Full island excursion by boat',chir:'Massai Point|Echo Canyon area',
 cong:'Boardwalk Loop|Guided paddle',crla:'Rim Village|Open stretches of Rim Drive',cuva:'Brandywine Falls|Towpath Trail',
 deva:'Zabriskie Point|Badwater Basin',dena:'Visitor center trails|Reserved park bus day',drto:'Key West departure planning|Fort Jefferson boat excursion',
 ever:'Anhinga Trail|Shark Valley tram',gaar:'Gateway orientation|Arrange a guided backcountry trip',jeff:'Museum galleries|Reserved tram ride',
 glac:'Lake McDonald shoreline|Going-to-the-Sun Road',glba:'Bartlett Cove|Glacier viewing cruise',grca:'Mather Point|South Rim Trail',
 grte:'Oxbow Bend|Jenny Lake shoreline',grba:'Visitor center exhibits|Lehman Caves tour',grsa:'Dunes overlook|Explore the dune field',
 grsm:'Sugarlands area|Cades Cove loop',gumo:'Pine Springs area|McKittrick Canyon',hale:'Summit overlooks|Kīpahulu on a separate day',
 havo:'Crater overlooks|Chain of Craters Road',hosp:'Bathhouse Row|Hot Springs Mountain',indu:'Lake Michigan beach|Dune trails',
 isro:'Arrival dock orientation|Ranger-led island outing',jotr:'Hidden Valley|Keys View',katm:'Brooks Camp orientation|Bear viewing platforms',
 kefj:'Exit Glacier area|Full fjords cruise',seki:'Grant Grove|Kings Canyon scenic drive',kova:'Gateway orientation|Arrange a flight to the dunes',
 lacl:'Port Alsworth orientation|Guided lake excursion',lavo:'Manzanita Lake|Volcanic highway overlooks',maca:'Visitor center exhibits|Reserved cave tour',
 meve:'Mesa Top Loop|Reserved cliff dwelling tour',mora:'Paradise viewpoints|Paradise meadow trails',neri:'Canyon Rim overlooks|Fayette Station Road',
 noca:'Diablo Lake viewpoint|North Cascades Highway stops',olym:'Lake Crescent|Hoh Rain Forest',pefo:'Crystal Forest|Painted Desert overlooks',
 pinn:'Bear Gulch area|Reservoir walk',redw:'Lady Bird Johnson Grove|Prairie Creek area',romo:'Sprague Lake|Trail Ridge Road',
 sagu:'One district scenic drive|Visitor center nature trails',shen:'Skyline Drive overlooks|Big Meadows',thro:'Painted Canyon overlook|South Unit drive',
 viis:'Cruz Bay orientation|Trunk Bay outing',voya:'Rainy Lake visitor center|Boat tour',whsa:'Dunes Drive|Interdune Boardwalk',
 wica:'Prairie viewpoints|Reserved cave tour',wrst:'Copper Center orientation|Kennecott district visit',yell:'Old Faithful area|Grand Prismatic overlooks',
 yose:'Tunnel View|Yosemite Valley walk',zion:'Pa’rus Trail|Zion Canyon shuttle stops'
}
function visitIdeas(name,duration){
 const code=parkGuide[name].code
 const [first,second]=(name==='Sequoia'?'Giant Forest|General Sherman Tree':outings[code]).split('|')
 const short=duration<1
 return (short?'Short visit · ':'Start with ')+first+
 (short?'':'<small>'+(duration>1?'Another day · ':'If time allows · ')+second+'</small>')+
 '<small>'+esc(parkGuide[name].tip)+'</small>'+(transferCodes.has(code)?'<small>Confirm transport first. A short visit may only fit the gateway.</small>':'')
}
function localDate(zone,date=new Date()){
 const parts=new Intl.DateTimeFormat('en-CA',{year:'numeric',month:'2-digit',day:'2-digit',timeZone:zone}).formatToParts(date)
 const get=k=>parts.find(x=>x.type===k).value
 return get('year')+'-'+get('month')+'-'+get('day')
}
function shiftDate(date,days){
 const d=new Date(date+'T12:00:00Z')
 d.setUTCDate(d.getUTCDate()+days)
 return d.toISOString().slice(0,10)
}
function arrival(t,i){
 if(!t.date||i<0||!/^\d{4}-\d\d-\d\d$/.test(t.date)||!Number.isFinite(Date.parse(t.date)))return ''
 const days=t.stay.filter(Boolean)
 const offset=t.custom.short?Math.floor(i*t.days/days.length):t.before+days.slice(0,i).reduce((sum,n)=>sum+Math.ceil(n),0)
 return shiftDate(t.date,offset)
}
// Approximate solar events at a standard level horizon (-0.833 degrees).
function daylight(coords,date,zone){
 const [lat,lon]=coords,rad=Math.PI/180,base=Date.parse(date+'T00:00:00Z')
 const day=1+(base-Date.UTC(+date.slice(0,4),0,1))/86400000
 const g=2*Math.PI*(day-1)/365,c=n=>Math.cos(n*g),s=n=>Math.sin(n*g)
 const equation=229.18*(.000075+.001868*c(1)-.032077*s(1)-.014615*c(2)-.040849*s(2))
 const decl=.006918-.399912*c(1)+.070257*s(1)-.006758*c(2)+.000907*s(2)-.002697*c(3)+.00148*s(3)
 const h=(Math.cos(90.833*rad)-Math.sin(lat*rad)*Math.sin(decl))/(Math.cos(lat*rad)*Math.cos(decl))
 if(h>1)return ['No sunrise','Polar night']
 if(h< -1)return ['Midnight sun','No sunset']
 const delta=4*Math.acos(h)/rad
 return [-delta,delta].map(m=>new Date(base+60000*Math.round(720-4*lon-equation+m)).toLocaleTimeString('en-US',{timeZone:zone,hour:'numeric',minute:'2-digit'}))
}

const extraFee=new Set('acad brca ever glac grca grte romo seki yell yose zion'.split(' '))
const perPerson=new Set('cave dena drto gumo isro'.split(' '))
function entryRate(code,date,days){
 const md=date?+date.slice(5).replace('-',''):0
 if(code==='romo'&&days<=1)return 30
 if(md){
  if(code==='glac'&&(md<501||md>=1101))return 25
  if(code==='meve'&&(md<501||md>=1101))return 20
  if(code==='crla'&&(md<522||md>=1101))return 20
  if(code==='lavo'&&(md<416||md>=1201))return 10
 }
 return +fieldData[code].fee
}
function feeSummary(t,config=t.entry||{}){
 const adults=Math.min(config.count??t.adults,t.adults)
 const nonresident=Math.min(config.nonresident??0,adults)
 const annual=nonresident&&nonresident===adults?250:80
 let separate=0,uncovered=0,sharedUntil=-1,elapsed=0
 const rows=selected(t).map((s,i)=>{
  const code=s.code,days=Math.ceil(t.stay.filter(Boolean)[i]),date=arrival(t,i)
  const shared=code==='seki'&&elapsed<sharedUntil
  if(code==='seki'&&!shared)sharedUntil=elapsed+7
  elapsed+=days
  const each=perPerson.has(code),rate=entryRate(code,date,days)*(code==='isro'?days:1)
  const surcharge=extraFee.has(code)?nonresident*100:0
  const cost=shared?0:rate*(each?adults:1)+surcharge
  separate+=cost
  if(each)uncovered+=rate*Math.max(adults-4,0)
  return {name:s.name,code,cost,detail:shared?'Shared seven-day entry':!rate?'No standard entry fee':each?money(rate)+' × '+adults+' ages 16+':money(rate)+' per vehicle'+(surcharge?' + '+money(surcharge)+' nonresident fee':'')}
 })
 return {separate,uncovered,annual,rows,passCost:annual+uncovered,saving:separate-uncovered-annual}
}
function entryCost(t){
 if(!t.entry||t.entry.mode==='manual')return 0
 const f=feeSummary(t)
 return t.entry.mode==='annual'?f.passCost:t.entry.mode==='owned'?f.uncovered:f.separate
}
function comparePass(){
 const t=trip,config=t.entry||{},count=Math.min(config.count??t.adults,t.adults)
 const form=editor('Entrance fees & passes',
 '<small>One private vehicle · 2026 NPS rates. Check future prices before travel. Include the pass holder in your count.</small>'+
 pair(num('count','Ages 16+',count,0,t.adults,1),num('nonresident','Nonresidents 16+',Math.min(config.nonresident||0,count),0,count,1))+
 '<div class="kit" id="feeTable"></div>'+
 pick('mode','Include in trip budget',choices(['manual','single','annual','owned']).map(([k])=>[k,({manual:'No automatic entry fees',single:'Individual entries',annual:'Buy an annual pass',owned:'Already have a valid pass'})[k]]),config.mode||'manual')+
 '<small>Existing fees stay in your budget. Remove any duplicate entry costs from Flights, fees & other. Excludes parking, special tours, ferries, reservations and camping.</small>'+
 '<small>One standard admission per park, except daily Isle Royale fees. Shared Sequoia and Kings Canyon entry within seven days. Undated trips use peak rates. '+outside('https://www.nps.gov/planyourvisit/passes.htm','NPS pass options')+'</small>',
 v=>{t.entry={mode:v.mode,count:+v.count,nonresident:+v.nonresident};done();notify('Budget updated · '+estimate(t))},'Apply to budget')
 const refresh=()=>{
  const count=+form.elements.count.value,nr=form.elements.nonresident
  nr.max=count
  if(+nr.value>count)nr.value=count
  const f=feeSummary(t,{count,nonresident:+nr.value})
  $('feeTable').innerHTML='<section>'+titleCost('Individual entries',money(f.separate))+titleCost('Annual pass + extras',money(f.passCost))+
  '<b>'+(f.saving>0?'Save '+money(f.saving)+' with the pass':f.saving<0?'Paying separately saves '+money(-f.saving):'Same cost for this trip')+'</b>'+
  '<small>'+money(f.annual)+(f.annual===80?' US resident':' nonresident')+' annual pass. Assumes an eligible adult holds the pass. Per-person sites cover up to four adults.'+(f.uncovered?' Extra admissions · '+money(f.uncovered):'')+'</small></section>'+
  f.rows.map(r=>'<div class="receipt">'+titleCost(r.name,money(r.cost))+'<small>'+r.detail+' · '+outside(npsPlan(r.code)+'fees.htm','NPS fees')+'</small></div>').join('')
 }
 form.oninput=refresh;refresh()
}
const npsPlan=k=>'https://www.nps.gov/'+k+'/planyourvisit/'
function conditionsHub(){
 modal('Park conditions','<div class="kit">'+line(11,'Compare entrance passes',trip.entry&&trip.entry.mode!=='manual'?money(entryCost(trip))+' included in budget':'Review costs for your route','comparePass()')+
 '<small>Select a stop to check closures, forecast, daylight and booking windows.</small><div class="stack">'+selected().map((s,i)=>line(0,s.name,span(i),'parkDay('+catalog.indexOf(s.name)+')')).join('')+'</div>'+
 B('Edit trip dates','schedule()','secondary')+'</div>')
}
const bookingRules={
 jotr:['Reserved campsites','campgrounds.htm',6],
 zion:['Watchman Campground','watchman-campground.htm',6],
 arch:['Devils Garden camping','camping.htm',6],
 grca:['Mather Campground','camping.htm',6],
 yose:['Upper Pines camping','campgrounds.htm',5],
 hale:['Summit sunrise','haleakala-sunrise-reservations-faq.htm',60]
}
function bookingCheck(code,date){
 const rule=bookingRules[code]
 if(!rule)return shiftDate(date,-90)
 if(code==='hale')return shiftDate(date,-60)
 const d=new Date(date+'T12:00:00Z'),day=d.getUTCDate()
 d.setUTCDate(1)
 d.setUTCMonth(d.getUTCMonth()-rule[2]-(code==='yose'&&day<15?1:0))
 const last=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0)).getUTCDate()
 d.setUTCDate(code==='yose'?15:Math.min(day,last))
 return d.toISOString().slice(0,10)
}
function planReminder(i,date){
 const name=catalog[i],code=parkGuide[name].code,rule=bookingRules[code]
 const check=bookingCheck(code,date),today=localDate(fieldData[code].zone)
 const due=check<today&&date>=today?today:check
 editRecord(false,-1,{park:name,date,due,name:rule?.[0]||'Check access & reservations',kind:rule&&code!=='hale'?'Camping permit':'Entry reservation'})
}
function parkDay(i,chosen='',length=0){
 const name=catalog[i],s=parkStop(name),k=s.code,info=fieldData[k],base=npsPlan(k),j=selected().findIndex(x=>x.name===name)
 const planned=arrival(trip,j),date=chosen||planned||localDate(info.zone)
 const duration=length||(j<0?1:trip.stay.filter(Boolean)[j])
 const season=Math.floor((+date.slice(5,7)%12)/3)
 const [rise,set]=daylight(s.coords,date,info.zone)
 const rule=bookingRules[k],due=bookingCheck(k,date),today=localDate(info.zone)
 const fee=entryRate(k,date,duration)
 const event='parkDay('+i+',this.value,'+duration+')'
 modal(name,'<div class="kit outlook">'+
 '<label>'+(planned&&planned===date?'Planned arrival':'Preview date · itinerary unchanged')+'<input type="date" aria-label="Preview date" min="1900-01-01" max="2100-12-31" value="'+date+'" onchange="if(this.value&&this.validity.valid)'+event+'"></label>'+
 '<a class="secondary" target="_blank" rel="noopener noreferrer" href="'+base+'conditions.htm">NPS alerts & road closures ↗</a>'+
 '<div class="drive"><div class="driveTotals"><div><small>Sunrise</small><b>'+rise+'</b></div><div><small>Sunset</small><b>'+set+'</b></div></div></div>'+
 '<small>Approximate park time · '+info.zone.replaceAll('_',' ')+' · Terrain can block direct sunlight.</small>'+
 '<section><b>Seasonal outlook</b><small>'+climateNotes[info.climate][season]+'</small><div id="forecastPanel">'+B('Check weather & alerts','fetchWeather('+i+',&quot;'+date+'&quot;)','link')+'<small>Sends the park coordinates to the National Weather Service. Forecasts cover the next several days.</small></div>'+outside('https://forecast.weather.gov/MapClick.php?lat='+s.coords[0]+'&lon='+s.coords[1],'NWS forecast')+'</section>'+
 '<section><b>Time in the park</b><div class="duration">'+[.5,1,2].map((v,n)=>B(['Half day','1 day','2+ days'][n],'showIdeas('+i+','+v+',this)',(v===Math.min(2,duration)?'active':' '))).join('')+'</div><div id="outings">'+visitIdeas(name,duration)+'</div></section>'+
 '<section><b>'+(fee?money(fee)+(perPerson.has(k)?' per person age 16+'+(k==='isro'?' daily':''):' per private vehicle'):'No standard entry fee')+'</b><small>2026 baseline. '+(extraFee.has(k)?'Additional nonresident fees may apply. ':'')+'Other costs may apply. '+outside(base+'fees.htm','Official fees')+'</small>'+(j>=0?B('Compare trip passes','comparePass()','link'):'')+'</section>'+
 '<section><b>'+(rule?rule[0]:'Reservation check')+'</b><small>'+(rule?(k==='yose'?'Typical release on the 15th, up to five months ahead.':k==='hale'?'Check 60 days before arrival.':'Check up to six months ahead.'):'Parkbound suggests checking 90 days ahead. Some bookings open earlier.')+' Verify dates and exceptions with the provider.</small><p>'+(date<today?'Past visit · '+fmt(date):due<today?'Check now · Suggested date was '+fmt(due):'Check on '+fmt(due))+'</p>'+
 outside(base+(rule?.[1]||'index.htm'),'NPS planning')+' · '+outside('https://www.recreation.gov/','Recreation.gov')+'<br>'+
 (j>=0&&date>=today?B('Add booking reminder','planReminder('+i+',&quot;'+date+'&quot;)','link'):'')+'</section>'+
 B('Trip conditions','conditionsHub()','secondary')+'</div>')
}
function showIdeas(i,n,button){
 for(const child of button.parentElement.children)child.classList.toggle('active',child===button)
 $('outings').innerHTML=visitIdeas(catalog[i],n)
}


async function nws(url){
 const endpoint=new URL(url)
 if(endpoint.origin!=='https://api.weather.gov')throw Error('Unexpected forecast host')
 const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),9500)
 try{
  const response=await fetch(endpoint,{signal:abort.signal,credentials:'omit',referrerPolicy:'no-referrer',headers:{Accept:'application/geo+json'}})
  if(!response.ok)throw Error('Weather unavailable')
  return await response.json()
 }finally{clearTimeout(timer)}
}
function weatherHTML(periods,alerts,date,zone){
 const current=localDate(zone)
 const forecast=periods?.filter(x=>x.startTime.slice(0,10)===date)||[]
 const focus=forecast.length?forecast:periods?.slice(0,2)||[]
 const header=forecast.length?'Forecast for '+fmt(date):'Next available forecast'
 return '<hr><b>Current weather alerts</b>'+
 (alerts==null?'<small>Alerts unavailable. Check NWS directly.</small>':!alerts.length?'<small>No active weather alerts returned for this point.</small>':alerts.map(a=>'<small>'+esc(a.properties.headline||a.properties.event)+'</small>').join(''))+
 (date!==current?'<small>Alerts describe current conditions only.</small>':'')+
 (focus.length?'<p><b>'+header+'</b></p>'+(!forecast.length?'<small>Selected date outside forecast.</small>':'')+focus.map(x=>'<small>'+esc(x.name)+' · '+esc(x.temperature)+'°'+esc(x.temperatureUnit)+' · '+esc(x.shortForecast)+'</small>').join(''):'<small>Forecast unavailable. Check NWS directly.</small>')+
 '<small>Checked '+new Date().toLocaleString('en-US',{timeZone:zone,dateStyle:'medium',timeStyle:'short'})+' park time · NWS</small>'
}
async function fetchWeather(i,date){
 const panel=$('forecastPanel'),s=parkStop(catalog[i]),point=s.coords.join(','),url='https://api.weather.gov/'
 panel.textContent='Checking National Weather Service…'
 const [f,a]=await Promise.allSettled([nws(url+'points/'+point).then(x=>nws(x.properties.forecast)),nws(url+'alerts/active?point='+point)])
 if(panel!==$('forecastPanel'))return
 const periods=f.value?.properties?.periods,features=a.value?.features
 panel.innerHTML=weatherHTML(Array.isArray(periods)?periods:null,Array.isArray(features)?features:null,date,fieldData[s.code].zone)+B('Refresh weather','fetchWeather('+i+',&quot;'+date+'&quot;)','link')
}

