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
const defaults=r=>({r,id:'',date:'',days:Math.round((routes[r].max+routes[r].min)/2),adults:2,dogs:0,vehicle:'Travel trailer',limit:2500,miles:1000,mpg:11,gas:4.5,rate:60,food:30,extra:250,notes:''})
let trip=db.draft||defaults(3)
function notify(s){$('toast').textContent=s;clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',2700)}
function persist(){db.draft=trip;try{localStorage.setItem(key,JSON.stringify(db));return true}catch{notify('Storage unavailable. Export a backup.');return false}}
const B=(s,fn,c='')=>'<button type="button" class="'+c+'" onclick="'+fn+'">'+s+'</button>'
const primary=(s,f)=>B(s,f,'primary'),link=(s,f)=>B(s,f,'link'),pic=i=>'<img alt="" src="'+routes[i].img+'">',badge=i=>'<img class="patch" alt="" src="badge'+i+'.webp">'
const title=(s,b='')=>'<div class="row"><h2>'+s+'</h2>'+b+'</div>',group=s=>'<div class="stack grow">'+s+'</div>',tabs=arr=>'<div class="tabs">'+arr.map((n,i)=>B(n,'switchTab('+i+')',tab===i?'active':'')).join('')+'</div>'
const line=(i,a,b,fn)=>B((typeof i==='number'?icon(i):i)+'<div>'+esc(a)+'<small>'+esc(b)+'</small></div>'+icon(6),fn,'line')
const count=()=>Object.keys(db.visits).length
function modal(name,html){$('modal').innerHTML=title(name,B('✕',"closeBox()"))+html;if(!$('modal').open)$('modal').showModal()}
function closeBox(){$('modal').close()}
function go(n,t=0){closeBox();page=n;tab=t;slide=0;render()}
function switchTab(i){tab=i;slide=0;render()}
function choose(i,n=2){if(trip.r!==i)trip={...trip,r:i,id:'',date:'',days:defaults(i).days,notes:''};idx=0;persist();go(n)}
function routeSelect(){return '<select aria-label="Seasonal route" onchange="choose(+this.value,page)">'+routes.map((r,i)=>'<option value="'+i+'" '+(i===trip.r?'selected':'')+'>'+r.month+' · '+r.name+'</option>').join('')+'</select>'}
function explore(){
let r=routes[trip.r],alt=[1,4,3,9].filter(i=>i!==trip.r).slice(0,2)
return '<div class="scene grow">'+pic(trip.r)+'<span class="eyebrow">'+r.month+' · Featured road trip</span><h1>'+r.name+'</h1>'+r.min+'–'+r.max+' days &nbsp; · &nbsp; '+r.stops.length+' parks'+primary('View trip '+icon(5),'detail('+trip.r+')')+'</div>'+title('Road trips',link('All 12 routes →','browse(0)'))+'<div class="duo">'+alt.map(i=>B(pic(i)+'<h3>'+routes[i].name+'</h3><small>'+routes[i].month+' · '+routes[i].min+'–'+routes[i].max+' days</small>','detail('+i+')','scene')).join('')+'</div>'+B(badge(0)+'<div>Park passport<small>'+count()+' of 64 parks visited</small></div>'+icon(6),'go(4)','passport optional')
}
function browse(k){modal('Seasonal trips','<div class="stack">'+routes.slice(k,k+4).map((r,i)=>line('<img class="patch" src="'+r.img+'" alt="">',r.name,r.month+' • '+r.min+'–'+r.max+' days','detail('+(k+i)+')')).join('')+'</div><div class="actions">'+B('Previous','browse('+(k+8)%12+')','secondary')+B((k/4+1)+' / 3 · Next','browse('+(k+4)%12+')','secondary')+'</div>')}
function detail(i){let r=routes[i];modal(r.name,'<p class="eyebrow">'+r.month+' • '+r.min+'–'+r.max+' days</p><b>'+r.stops.map(s=>s.name).join(' → ')+'</b><p>'+r.gateway+'</p><p>'+r.tip+'</p><div class="actions">'+B('See map','choose('+i+',1)','secondary')+primary('Plan trip','choose('+i+')')+'</div>')}
function costs(t){return {Fuel:Math.round(t.miles/t.mpg*t.gas),Overnights:Math.round((t.days-1)*t.rate),Food:Math.round(t.days*t.adults*t.food),'Other costs':Math.round(t.extra)}}
const total=t=>Object.values(costs(t)).reduce((a,b)=>a+b,0)
function plan(){
let t=trip,r=routes[t.r],left=t.limit-total(t)
return title('Plan a trip',link('Route info','detail('+t.r+')'))+routeSelect()+tabs(['Preferences','Budget'])+(tab?group(Object.entries(costs(t)).map(([n,v])=>'<div class="wide">'+titleCost(n,money(v))+'<progress value="'+v+'" max="'+Math.max(total(t),1)+'"></progress></div>').join('')+line(11,money(total(t))+' total',money(Math.abs(left))+(left<0?' over':' under')+' budget · Edit rates','edit(3)')):group(line(7,db.home||'Set starting point',r.gateway,'edit(0)')+line(2,t.date?fmt(t.date):'Choose dates',t.days+' days · Suggested '+r.min+'–'+r.max,'edit(0)')+line(10,t.adults+' travelers · '+t.dogs+' dogs',t.vehicle,'edit(1)')+line(11,money(t.limit)+' budget',money(total(t))+' estimate · Edit assumptions','edit(2)')+line(1,'Route & parks',r.stops.length+' stops · '+r.month,'go(1)')))+'<div class="actions">'+B('Itinerary','go(3,1)','secondary')+primary(t.id?'Update trip':'Save trip','saveTrip()')+'</div>'
}
function titleCost(n,v){return '<div class="row"><b>'+n+'</b>'+v+'</div>'}
function edit(k){
let fields=[[['home','Starting city'],['date','Departure date'],['days','Days away',1,90]],[['adults','Travelers',1,30],['dogs','Dogs',0,10],['vehicle','Travel mode']],[['limit','Total budget ($)',0],['miles','Total driving miles',0],['mpg','Fuel economy (mpg)',1],['gas','Price per gallon ($)',0]],[['rate','Cost per night ($)',0],['food','Daily food per traveler ($)',0],['extra','Other costs incl. flights & fees ($)',0]],[['notes','Trip notes']]][k]
modal(['Dates & starting point','Travel party','Driving costs','Daily costs','Trip notes'][k],'<form id="editor">'+fields.map(([n,l,min,max])=>'<label>'+l+(n==='vehicle'?'<select name="vehicle">'+['Travel trailer','Car & hotel','Fly & drive','Tent camping','Motorhome'].map(v=>'<option '+(trip.vehicle===v?'selected':'')+'>'+v+'</option>').join('')+'</select>':'<input name="'+n+'" value="'+esc(n==='home'?db.home:trip[n])+'" '+(min!=null?'required type="number" min="'+min+'" max="'+(max||1000000)+'" step="'+(max?1:0.01)+'"':n==='date'?'type="date"':'maxlength="'+(n==='home'?32:160)+'"')+'>')+'</label>').join('')+(k===2||k===3?'<small>Enter your estimates. Mileage and rates are manual for each route.</small>':'')+'<button class="primary">Apply changes</button></form>')
$('editor').onsubmit=e=>{e.preventDefault();for(let [n,v] of new FormData(e.target)){if(n==='home')db.home=v.trim();else trip[n]=typeof trip[n]==='number'?+v:v.trim()}persist();closeBox();render()}
}
function saveTrip(){if(!trip.id)trip.id=String(Date.now());db.saved=[{...trip},...db.saved.filter(t=>t.id!==trip.id)];if(persist())notify('Trip saved on this device');go(3)}
function loadTrip(i){trip={...db.saved[i]};idx=0;persist();go(3,1)}
function removeTrip(){db.saved=db.saved.filter(t=>t.id!==trip.id);trip.id='';persist();go(3)}
function span(i){let n=routes[trip.r].stops.length,d=Math.max(1,trip.days-1);let a=Math.floor(i*d/n)+1,b=Math.max(a,Math.floor((i+1)*d/n));return a===b?'Day '+a:'Days '+a+'–'+b}
function itinerary(){return group(routes[trip.r].stops.map((s,i)=>line('<span class="num">'+(i+1)+'</span>',s.name,span(i),'parkInfo('+i+')')).join('')+line(3,'Trip notes',trip.notes?'View or edit notes':'Add notes','edit(4)'))}
function tripsPage(){
let r=routes[trip.r],t=trip,ls=db.saved.slice(slide,slide+4)
return title('My Trips',tab?link('Edit trip','go(2)'):link('New trip +','newTrip()'))+tabs(['Saved','Itinerary'])+(tab?'<div class="row"><b>'+r.name+'</b>'+link('Outline','outline()')+'</div>'+itinerary()+'<div class="actions">'+B('View map','go(1)','secondary')+primary(t.id?'Update trip':'Save trip','saveTrip()')+'</div>':ls.length?group(ls.map((s,i)=>line('<img class="patch" src="'+routes[s.r].img+'" alt="">',routes[s.r].name,(s.date?fmt(s.date):'Flexible')+' · '+s.days+' days · '+money(total(s)),'loadTrip('+(slide+i)+')')).join(''))+(db.saved.length>4?pager(db.saved.length,4):'')+(t.id?B('Remove selected · '+r.name,"modal('Remove saved trip?',primary('Remove from device','removeTrip()'))",'danger'):''):'<div class="scene grow">'+pic(t.r)+'<h1>Save your first trip</h1>'+r.name+primary('Continue planning','go(2)')+'</div>')
}
function newTrip(){trip=defaults(trip.r);idx=0;persist();go(2)}
function outline(){let r=routes[trip.r];modal('Trip outline','<p>'+r.gateway+'</p><ol>'+r.outline.split(' / ').map(x=>'<li>'+x+'</li>').join('')+'</ol><p>'+r.tip+'</p><small>Suggested for '+r.min+'–'+r.max+' days. Check current access and trailer limits before leaving.</small>')}
function parkInfo(i){idx=i;render();let r=routes[trip.r],s=r.stops[i],origin=i?r.stops[i-1].to:db.home
let dir='https://www.google.com/maps/dir/?api=1&travelmode=driving&destination='+encodeURIComponent(s.to)+(origin?'&origin='+encodeURIComponent(origin):'')
modal(s.name,'<b>'+span(i)+' · '+s.to+'</b><p>'+s.tip+'</p><small>Guide estimate · '+s.time+'. Based on the original itinerary, not live directions.</small><div class="actions"><a href="'+dir+'" target="_blank" rel="noopener">Directions ↗</a><a target="_blank" rel="noopener" href="https://www.nps.gov/'+s.code+'/">Park alerts ↗</a></div>'+B(db.visits[s.name]?'View passport entry':'Log visit','visit('+catalog.indexOf(s.name)+')','full secondary'))}
let atlas,observer
function disposeMap(){
  observer?.disconnect()
  atlas?.remove()
  atlas=null
}
function mapPage(){
 const r=routes[trip.r]
 return title('Trip route',link('Itinerary →','go(3,1)'))+routeSelect()+
 '<div class="mapBody grow"><section class="stopList"><h3>Route stops</h3>'+
 r.stops.map((s,i)=>line('<span class="num">'+(i+1)+'</span>',s.name,span(i),'focusStop('+i+',true)')).join('')+
 '<small>Dashed lines show the visit order. Open directions for roads and transfers.</small></section>'+
 '<div class="mapFrame"><div id="atlas" aria-label="Interactive map of route stops"></div>'+B('Fit trip','fitTrip()','fit')+'<div id="missing" hidden>Map offline. Reconnect to load roads. '+link('Retry','render()')+'</div></div></div>'+
 '<div class="row panel currentStop">'+B('←','focusStop(idx-1,true)','secondary')+'<div id="selectedStop"></div>'+B('→','focusStop(idx+1,true)','secondary')+'</div>'+primary('Park details & directions','parkInfo(idx)')
}
function fitTrip(){
 const stops=routes[trip.r].stops
 atlas.fitBounds(stops.map(s=>s.coords),{paddingTopLeft:[46,86],paddingBottomRight:[56,52],maxZoom:11,animate:false})
}
function focusStop(i,zoom=false){
 const stops=routes[trip.r].stops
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
 const stops=routes[trip.r].stops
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
 L.polyline(stops.map(s=>s.coords),{color:'#184e43',weight:4,dashArray:'7 8',interactive:false}).addTo(m)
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
function visit(i){let n=catalog[i];modal(n,'<div class="visitArt">'+artwork(n)+'</div><form id="entry"><label>Visit date<input required type="date" value="'+esc(db.visits[n]||new Date().toLocaleDateString('sv-SE'))+'"></label><button class="primary">Save visit</button>'+(db.visits[n]?B('Remove visit','delete db.visits[catalog['+i+']];persist();closeBox();render()','danger'):'')+'</form>');$('entry').onsubmit=e=>{e.preventDefault();db.visits[n]=e.target.querySelector('input').value;persist();closeBox();render()}}
const collection=[...parks,...catalog.filter(p=>!parks.includes(p))]
function artwork(n){
 const j=collection.indexOf(n)-6
 if(j<0)return badge(j+6)
 return '<span class="embroidered" style="background-image:url(patches'+Math.floor(j/12)+'.webp);background-position:'+((j%4)*100/3)+'% '+(Math.floor(j%12/4)*50)+'%"></span>'
}
function passport(){
 const controls=title('More',link('Find a park','searchPark()'))+tabs(['Passport','Settings'])
 if(tab)return controls+group(line(7,'Starting point',db.home||'Set your home city','edit(0)')+line(10,'Travel party',trip.vehicle,'edit(1)')+line(4,'Appearance',db.theme==='sage'?'Sage · Switch to light':'Light · Switch to Sage','theme()')+line(3,'Local data','Export or restore a backup','backup()')+line(1,'About Parkbound','Version 1.2 · Offline access','about()'))
 return controls+'<div>'+titleCost('Park passport',count()+' of 64')+'<progress max="64" value="'+count()+'"></progress></div><div class="tiles grow">'+collection.slice(slide,slide+6).map(n=>B(artwork(n)+'<span>'+n+(db.visits[n]?' ✓':'')+'</span>','visit('+catalog.indexOf(n)+')',db.visits[n]?'earned':'locked')).join('')+'</div><small class="optional">Tap a patch to record a visit and unlock its colors.</small>'+pager(64,6)
}
function sidePanel(){
 const t=trip,r=routes[t.r]
 if(page===4)return '<aside class="summary"><div class="scene">'+pic(t.r)+'<span class="eyebrow">Park passport</span><h2>'+count()+' of 64 visited</h2></div>'+title('Travel preferences')+'<p>'+esc(db.home||'Choose a starting city')+'<br>'+esc(t.vehicle)+'</p>'+B('Plan a trip','go(2)','secondary')+'</aside>'
 return '<aside class="summary"><div class="scene">'+pic(t.r)+'<span class="eyebrow">'+r.month+' · '+r.stops.length+' parks</span><h2>'+r.name+'</h2></div>'+title('Estimated cost',money(total(t)))+Object.entries(costs(t)).map(([n,v])=>'<div class="breakdown">'+titleCost(n,money(v))+'<progress value="'+v+'" max="'+Math.max(total(t),1)+'"></progress></div>').join('')+link('Review route →','go(1)')+'</aside>'
}
function searchPark(){modal('All 64 parks','<select aria-label="Park" id="park">'+catalog.map((p,i)=>'<option value="'+i+'">'+p+(db.visits[p]?' ✓':'')+'</option>').join('')+'</select><div class="actions">'+primary('Visit record',"visit(+$('park').value)")+'</div>')}
function theme(){db.theme=db.theme==='sage'?'light':'sage';persist();render()}
function about(){modal('Parkbound','<p>A pocket guide to 12 seasonal trips and 64 parks. Trip dates, costs and driving times are estimates. Check current road, pet and trailer restrictions with each park.</p><p>Use the browser menu to install or add to your home screen. On iPhone, use Share → Add to Home Screen.</p><p>'+('serviceWorker' in navigator&&navigator.serviceWorker.controller?'Offline app active.':'Open online and reload once for offline access.')+' Map tiles and external links need a connection. Data stays in this browser. Scenic images are illustrations.</p>')}
function backup(){modal('Local data','<p>Backups include your starting city, notes, saved trips and visits. Restoring replaces your current records.</p>'+B('Export backup','exportData()','primary full')+'<p><label>Restore from backup<input type="file" accept=".json" onchange="restore(this.files[0])"></label></p>')}
function exportData(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(db)],{type:'application/json'}));a.download='Parkbound-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
async function restore(f){if(!f)return;try{let b=JSON.parse(await f.text()),valid=t=>t&&Number.isInteger(t.r)&&routes[t.r]&&Object.keys(defaults(0)).every(k=>typeof t[k]===typeof defaults(0)[k]&&(typeof t[k]!=='number'||Number.isFinite(t[k])&&t[k]>=0&&t[k]<=1000000))&&t.mpg>=1&&t.days>=1
if(!valid(b.draft)||!Array.isArray(b.saved)||!b.saved.every(valid)||typeof b.home!=='string'||!['light','sage'].includes(b.theme)||!Object.entries(b.visits).every(([p,d])=>catalog.includes(p)&&typeof d==='string'))throw Error()
if(confirm('Replace existing trips and visits with this backup?')){db=b;trip=b.draft;idx=0;persist();go(4)}}catch{alert('Select a valid Parkbound backup.')}}
function render(){
disposeMap()
document.body.className=db.theme==='light'?'light':''
document.querySelector('meta[name="theme-color"]').content=db.theme==='light'?'#f6f8f3':'#35483e'
$('root').innerHTML='<header>'+B('<img src="icon192.png" alt="">Parkbound','go(0)','brand')+'<div>'+B(icon(7),'searchPark()','find')+B(db.theme==='sage'?'☀':'☾','theme()','theme')+'</div></header><main class="'+(['explore','mapView','planner','journey','account'][page]+(page===2||page===3||page===4&&tab?' workspace':''))+'">'+[explore,mapPage,plan,tripsPage,passport][page]()+(page===2||page===3||page===4&&tab?sidePanel():'')+'</main><nav>'+names.map((n,i)=>B(icon(i)+n,'go('+i+')',i===page?'active':'')).join('')+'</nav>'
if(page===1)initMap()
document.querySelector('.find').setAttribute('aria-label','Find park in passport');document.querySelector('.theme').setAttribute('aria-label','Change theme')
}
render()
if('serviceWorker' in navigator){let controlled=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(controlled&&!$('modal').open)location.reload()})}
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>notify('Offline storage unavailable'))
