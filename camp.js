// NPS planning snapshots, December 2026. Unknowns stay explicit.
// Service codes: 0 dry, E electric on some sites, F full on some sites, ? unknown.
// Lengths in feet distinguish a single RV, a trailer and the entire connected rig.
const campSites=[
 ['ever','Flamingo','camping','E','?','Look for an electric trailer site.'],
 ['jotr','Jumbo Rocks','jumbo-rocks-campground','0','?','Bring water. Confirm the whole combination fits the driveway.',{combined:35}],
 ['deva','Furnace Creek','developed-campgrounds','F','Area','Select a designated full hookup site for water, sewer and 30/50 amp service.'],
 ['chir','Bonita Canyon','bonita-canyon-campground','?','?','Check the wash crossing and include racks. Keep individual units under 29 ft.'],
 ['grca','Mather · South Rim','mather-campground-south-rim','0','?','Some loops have shorter limits. Verify tow vehicle parking.',{rv:30,trailer:27}],
 ['grca','Trailer Village · South Rim','trailer-village-rv-park-south-rim','F','?','Check available pad sizes with the operator.',{rv:50}],
 ['zion','Watchman','watchman-campground','E','Yes','Shaded sites have a 12 ft 6 in height cap. Check the individual pad and access route.',{rv:40,trailer:40}],
 ['brca','North Campground','northcampground','0','Summer','Look for RV loops. Check summer water access.'],
 ['care','Fruita','fruitacampground','0','Nearby','Water fill near the entrance. Compare driveway lengths by loop.'],
 ['arch','Devils Garden','camping','0','No','Driveways vary from 20 to 40 ft. Confirm the trailer and tow vehicle arrangement.',{rv:40}],
 ['cany','Island in the Sky · Willow Flat','camp-isky','0','No','No water. Most campsites are limited to 28 ft. Confirm the space before driving in.',{rv:28}],
 ['seki','Lodgepole · Sequoia','lodgepole','?','Seasonal','Few sites take the largest units. Check the mountain approach.',{rv:40,trailer:40}],
 ['yose','Upper Pines','pinescampgrounds','0','Yes','Choose the correct equipment type when reserving.',{rv:35,trailer:24}],
 ['romo','Moraine Park','mpcg','E','Yes','Selected sites offer 20, 30 or 50 amp electric service.',{rv:40,trailer:40}],
 ['grsa','Piñon Flats','pinonflatscampground','0','?','Some spaces are tent only.',{rv:25}],
 ['meve','Morefield','camping','F','Yes','Reserve early for the small number of full hookup sites.',{rv:46,trailer:46}],
 ['badl','Sage Creek','/badl/learn/management/superintendent-s-compendium.htm','?','?','Check unpaved road conditions before choosing this option.',{rv:19,trailer:19}],
 ['wica','Elk Mountain','campgrounds','?','?','Check individual sites against the 36 ft site length and 10 ft width with slides out.'],
 ['thro','Cottonwood','cottonwood-campground','?','?','Check the back-in length. Walk-to spaces exclude trailers.'],
 ['olym','Kalaloch','camping','?','Yes','Most RV spaces suit 21 ft units. A few accommodate 35 ft.',{rv:35}],
 ['mora','Cougar Rock','campgrounds','0','Closed at review','Verify seasonal road and water access.',{rv:35,trailer:27}],
 ['noca','Newhalem Creek','/noca/faqs.htm','0','Seasonal','Check site-specific total length and seasonal dump access.'],
 ['redw','Jedediah Smith','jedediah-smith-campground','0','?','Verify state park booking rules.',{rv:25,trailer:21}],
 ['lavo','Manzanita Lake','manzanita-lake-campground','0','Seasonal','Check opening dates and seasonal water.',{rv:40,trailer:40}],
 ['crla','Mazama','mazama_campground','F','Yes','Confirm the seasonal opening and select the hookup category.'],
 ['grte','Colter Bay Campground','colterbaycg','?','Yes','Check tow vehicle space. The neighboring RV park is separate.',{combined:45}],
 ['grte','Colter Bay RV Park','camping','F','?','Choose the RV park for full hookups.'],
 ['yell','Fishing Bridge RV Park','fishingbridgecg','F','?','Completely hard-sided units only. No tents or pop-ups.',{hard:true}],
 ['shen','Big Meadows','big-meadows-campground','0','?','Check winter closure dates.'],
 ['grsm','Cades Cove','cades-cove-campground','0','Yes','Check individual equipment limits and access roads.',{rv:40,trailer:35}],
 ['gumo','Pine Springs','pine_springs_campground','?','?','Paved RV area. Confirm the individual space.',{rv:50,trailer:50}]
].map(([code,name,page,power,dump,note,limits={}])=>({code,name,page,power,dump,note,limits}))
const dogNotes={
 acad:'Many carriage roads and hiking trails allow leashed dogs. Check exceptions before picking a hike.',
 npsa:'Keep pets off swimming beaches and public transit. Check entry rules before flying.',
 badl:'Use developed areas and roads. Skip trails and prairie dog colonies.',
 bibe:'Stick to roads and developed stops. Trails and riverbanks are off limits.',
 bisc:'Start at Convoy Point and verify island and boat access separately.',
 blca:'Check current restrictions for Rim Rock and North Rim Chasm View Nature trails.',
 brca:'Walk the paved Rim Trail between Sunrise and Sunset points. Skip unpaved overlooks and shuttles.',
 care:'Walk from the visitor center to Fruita Campground. Check the signed boundary on Fremont River Trail.',
 cave:'Arrange care for the cavern and bat flight program. Pets cannot join either.',
 chir:'Look at Bonita Creek and Silver Spur Meadow. Skip rock formation trails.',
 cong:'Leashed dogs can join all trails, including the boardwalk.',
 crla:'One leashed pet per hiker on permitted trails. Check snow conditions at Godfrey Glen.',
 cuva:'Consider the Ohio & Erie Canal Towpath Trail for a leashed walk.',
 dena:'Plan on roads and parking areas. Check trail exceptions before setting out.',
 drto:'The commercial ferry and seaplane exclude pets. Garden Key access does not include Fort Jefferson.',
 ever:'Stay off boardwalks, trails and the Shark Valley tram road with pets.',
 gaar:'Review restraint rules and confirm transport with your air taxi before booking.',
 jeff:'Keep pets restrained outside. Arrange care before entering the visitor center.',
 glac:'Stay in developed areas. Plan care for hikes.',
 glba:'Check designated land access before landing. Avoid beaches and trails.',
 grca:'Walk above the South Rim on leash. Pets cannot descend below the rim or board shuttles.',
 grte:'Plan care for trails, pathways and beaches. Pets cannot swim in park waters.',
 grba:'Check Lexington Arch Trail access. Pets cannot enter Lehman Caves.',
 grsa:'Consider Dunes Overlook Trail or Piñon Flats. Check sand temperatures first.',
 grsm:'Choose the Gatlinburg or Oconaluftee River trail for a leashed walk.',
 gumo:'Use the Pinery Trail or short Pine Springs campground connector.',
 hale:'Stick to paved paths and road areas. Hosmer Grove campground excludes dogs.',
 havo:'Check the designated parts of Mauna Loa Road. Avoid undeveloped areas.',
 hosp:'Leashed dogs are welcome on park trails.',
 indu:'Use Pinhook Upland Trail instead of Pinhook Bog Trail.',
 isro:'Companion dogs cannot enter, even aboard boats in park waters.',
 katm:'Check the Brooks Camp exclusion area and seasonal restrictions before flying.',
 kefj:'Confirm permitted parking areas and arrange care before hiking.',
 kova:'Confirm air taxi policies and current pet rules with the park before flying.',
 lacl:'The park discourages bringing pets. Check boat or air transport and restraint rules.',
 lavo:'Stick to campgrounds, parking and permitted snow-free roads. Plan care for trails.',
 maca:'Leashed dogs can use surface trails. Arrange care for caves and buildings.',
 meve:'Use permitted paved areas on Mesa Top Loop. Keep dogs out of ancestral sites.',
 mora:'The Pacific Crest Trail exception does not cover the entire Naches Peak Loop.',
 neri:'Leashed dogs can join all park trails.',
 noca:'Inside the national park, stay on the Pacific Crest Trail with leashed pets. Check recreation area rules separately.',
 olym:'Try Madison Falls or Spruce Railroad Trail. Check the exact beach section before walking.',
 pefo:'Leashed pets can use trails and designated wilderness. Keep them out of buildings.',
 pinn:'Stick to designated developed areas. Plan care before hiking.',
 redw:'Plan care for park trails. Check individual beach and campground rules.',
 romo:'Keep pets off trails, tundra and meadows. Plan care before hiking.',
 sagu:'Check Mica View Trail from Broadway trailhead. Review desert surface temperatures.',
 seki:'Use permitted paved roads, campgrounds and picnic areas. Arrange care for trails.',
 shen:'Most trails allow leashed pets. Check the park’s exception list for your hike.',
 thro:'Plan care for park trails. Consider the paved path in Medora.',
 viis:'Leashed dogs can join trails. Beaches are off limits.',
 voya:'Check frontcountry sites and boat ramps. Tour boats exclude pets.',
 whsa:'Use a leash up to six feet. Check heat before walking on the dunes.',
 wica:'Consider Prairie Vista Trail. Plan care for cave visits.',
 wrst:'Keep dogs leashed on trails and in the backcountry. Check local transport rules.',
 yose:'Use permitted paved paths such as Lower Yosemite Fall. Follow posted exceptions.',
 zion:'Use the Pa’rus Trail on leash. Keep dogs out of the water and off park shuttles.'
}
const dogSource={blca:'pets2',badl:'basicinfo',katm:'backcountry-regulations-and-suggested-best-practices',kova:'index'}
const npsAccess=(k,page)=>page.startsWith('/')?'https://www.nps.gov'+page:npsPlan(k)+page+'.htm'
const dogTip=k=>dogNotes[k]||petTips[k]


// Dimensions are stored as whole inches. A blank value never means clearance.
const rigModes=['Travel trailer','Motorhome','Car & hotel','Fly & drive','Tent camping']
const rigFields=['unit','total','width','height','axle']
const rigFor=t=>t.rigs?.[t.vehicle]||{}
const towRig=t=>t.vehicle==='Travel trailer'||rigFor(t).tow==='yes'
const inchText=n=>Math.floor(n/12)+'′ '+n%12+'″'
function validRigs(r){
 if(r==null)return true
 return typeof r==='object'&&!Array.isArray(r)&&Object.entries(r).every(([m,x])=>rigModes.includes(m)&&x&&typeof x.name==='string'&&x.name.length<=52&&
 ['yes','no'].includes(x.tow)&&['unknown','hard','soft'].includes(x.shell)&&['any','electric','full'].includes(x.power)&&['any','need'].includes(x.dump)&&
 Number.isInteger(x.weight)&&x.weight>=0&&x.weight<=200000&&rigFields.every(f=>Number.isInteger(x[f])&&x[f]>=0&&x[f]<=1200))
}
function rigEdit(){
 const t=trip,x=rigFor(t),trailer=t.vehicle==='Travel trailer'
 const dim=(k,label)=>'<fieldset><legend>'+label+'</legend>'+pair(num(k+'F','Feet',Math.floor((x[k]||0)/12),0,100,1),num(k+'I','Inches',(x[k]||0)%12,0,11,1))+'</fieldset>'
 const form=editor('Vehicle profile','<div class="rigForm"><b>'+esc(t.vehicle)+'</b><small>Enter loaded travel dimensions, including mirrors, racks and rooftop equipment. Leave zero for unknown. Use the actual hitched length for a combination.</small>'+
 inputField('name','Profile name',x.name,'text',52)+
 (trailer?'':pick('tow','Towing a second unit?',[['no','No'],['yes','Yes']],x.tow||'no'))+
 dim('unit',trailer?'Trailer alone · hitch to rear':'Vehicle alone')+
 '<div id="towFields">'+dim('total','Full combination · hitched')+dim('axle','Hitch to rear trailer axle')+'</div>'+
 dim('width','Widest point · mirrors included')+dim('height','Highest point')+
 num('weight','Total loaded weight (lb)',x.weight||0,0,200000,1)+
 pick('shell','Sleeping unit',[['unknown','Unspecified'],['hard','Fully hard-sided'],['soft','Tent or soft-sided']],x.shell||(t.vehicle==='Tent camping'?'soft':'unknown'))+
 pick('power','Hookups required',[['any','No requirement'],['electric','Electric or full'],['full','Full · electric, water, sewer']],x.power||'any')+
 pick('dump','Dump station needed',[['any','No requirement'],['need','On site']],x.dump||'any')+
 inputField('rig','Private trip notes',t.prep?.rig,'text',300)+
 '<small>Profiles follow the travel mode into new plans. Saved trips keep their own copy. Measurements and notes stay out of shared itineraries.</small><small role="alert" id="rigError"></small></div>',v=>{
  const {name,shell,power,dump}=v
  const profile={name:name.trim(),shell,power,dump,tow:trailer?'yes':v.tow,weight:+v.weight}
  for(const k of rigFields)profile[k]=+v[k+'F']*12+ +v[k+'I']
  if(profile.tow==='no')profile.total=profile.axle=0
  if(!validRigs({[t.vehicle]:profile})||profile.total&&profile.total<=profile.unit||trailer&&profile.unit&&profile.axle>profile.unit||profile.total&&profile.axle>profile.total){
   $('rigError').textContent='Check dimensions. Combined length must exceed the individual unit. Axle distance must fit the rig. Maximum 100 ft.';return
  }
  t.rigs={...t.rigs,[t.vehicle]:profile}
  readyData().rig=v.rig;t.party=true
  keepPrep();accessGuide()
 },'Save profile')
 if(!trailer){
  const update=()=>$('towFields').hidden=form.elements.tow.value!=='yes'
  form.elements.tow.onchange=update;update()
 }
}
const highwayPages={
 deva:['Artists Drive','/deva/learn/management/rules-and-regulations.htm'],
 meve:['Beyond Morefield Campground','/meve/learn/management/upload/2025-MEVE-Superintendents-Compendium.pdf#page=6'],
 grsm:['Roaring Fork Motor Nature Trail','roaringfork'],
 grte:['Signal Mountain Summit Road','/thingstodo/signalmountainsummit.htm'],
 arch:['Oversized parking','parking'],
 olym:['Deer Park Road','deer-park'],
 bibe:['Chisos Basin Campground approach','basin_campground'],
 zion:['Zion–Mt. Carmel Highway · Canyon Junction to East Entrance','large-vehicles'],
 glac:['Going-to-the-Sun Road · Avalanche Creek to Rising Sun','maps'],
 romo:['Old Fall River Road','old_fall_river_road'],
 yose:['Glacier Point Road · beyond Sentinel Dome / Taft Point trailhead','restrictions'],
 seki:['Generals Highway · southern approach','basicinfo'],
 neri:['RV access and primitive camping','tips-for-rvs']
}
function roadReview(t,k){
 const x=rigFor(t),tow=towRig(t),length=tow?x.total:x.unit,alerts=[],notes=[]
 const check=(value,max,label,weight=false)=>{
  const limit=weight?max.toLocaleString('en-US')+' lb':inchText(max)
  if(!value)notes.push('Check '+label+' · limit '+limit)
  else if(value>max)alerts.push(label+' exceeds '+limit)
  else notes.push(label+' · '+(weight?value+' lb':inchText(value))+' / '+limit)
 }
 if(k==='zion'){
  check(length,tow?600:429,tow?'Combined length':'Length')
  if(tow)check(x.axle,312,'Hitch to rear axle')
  check(x.width,94,'Width');check(x.height,136,'Height');check(x.weight,50000,'Loaded weight',true)
  notes.push('Check South Entrance exceptions and alternate roads if oversized.')
 }else if(k==='deva'){
  check(length,300,'Overall length');check(x.width,108,'Width')
 }else if(k==='meve'){
  if(tow)alerts.push('No trailers or towed vehicles beyond Morefield')
  notes.push('Check the trailer parking area before continuing.')
 }else if(k==='grsm'||k==='grte'){
  if(tow||t.vehicle==='Motorhome')alerts.push('Leave the trailer or motorhome off this road')
  notes.push('Check the permitted vehicle types on this scenic drive.')
 }else if(k==='arch'){
  notes.push('Oversized parking is limited. Check visitor center parking or leave the trailer in town.')
 }else if(k==='olym'){
  notes.push('NPS considers this approach unsuitable for trailers and RVs.')
 }else if(k==='bibe'){
  notes.push('NPS advises against trailers over 20 ft and RVs over 24 ft on this approach.')
 }else if(k==='glac'){
  check(length,252,'Overall length');check(x.width,96,'Width')
  if(!x.height||x.height>120)notes.push('Overhang concern above 10 ft westbound from Logan Pass to The Loop.')
 }else if(k==='romo'||k==='yose'){
  if(tow)alerts.push('No towing on this segment')
  else check(length,k==='romo'?300:360,'Length')
 }else if(k==='seki'){
  if(!length||length>264)notes.push('NPS recommends Highway 180 for vehicles over 22 ft. Check winter access.')
 }else if(k==='neri')notes.push('Park campgrounds have no hookups, potable water or dump stations. Review the RV access guide.')
 return {alerts,notes}
}
const utility={0:'No electric hookups',E:'Electric sites',F:'Full hookup sites','?':'Verify hookups'}
function siteReview(t,site){
 const x=rigFor(t),lim=site.limits,alerts=[],notes=[],tow=towRig(t)
 function compare(value,max,label){
  if(max&&value>max*12)alerts.push(label+' exceeds '+max+' ft')
  else if(max)notes.push(label+' · '+(value?inchText(value)+' / ':'verify against ')+max+' ft')
 }
 if(lim.hard){
  if(x.shell==='soft'||t.vehicle==='Tent camping')alerts.push('Hard-sided units only')
  else if(x.shell!=='hard')notes.push('Verify fully hard-sided equipment')
 }
 const trailer=t.vehicle==='Travel trailer',rv=t.vehicle==='Motorhome'
 if(trailer||rv||tow||lim.combined){
  if(lim.trailer&&!trailer&&!lim.rv)notes.push('Trailer limits do not verify your selected equipment')
  if(lim.rv&&!rv&&!lim.trailer)notes.push('Motorhome limits do not verify your selected equipment')
  if(trailer)compare(x.unit,lim.trailer,'Trailer')
  if(rv)compare(x.unit,lim.rv,'Motorhome')
  compare(tow?x.total:x.unit,lim.combined,'Overall length')
  if(!lim.combined&&!(trailer&&lim.trailer||rv&&lim.rv))notes.push('Check equipment length with the provider')
  if(tow&&!lim.combined)notes.push('Verify room for both vehicles')
 }
 if(x.power&&x.power!=='any'){
  if(site.power==='0'||x.power==='full'&&site.power==='E'&&site.code==='zion')alerts.push('Required hookups unavailable')
  else if(site.power==='?'||x.power==='full'&&site.power==='E')notes.push('Confirm required hookups')
 }
 if(x.dump==='need'){
  if(['No','Closed at review'].includes(site.dump))alerts.push('No operating dump station listed')
  else if(site.dump!=='Yes')notes.push('Verify on-site dump access for your dates')
 }
 if(site.code==='zion'&&x.height>150)notes.push('Avoid shaded sites with the 12 ft 6 in cap')
 return {alerts,notes}
}
function petConflict(t,k){
 if(!t.dogs)return ''
 if(['chis','isro'].includes(k))return 'Companion pets cannot visit'
 if(k==='drto')return 'Commercial ferry and seaplane exclude pets'
 if(k==='crla'&&t.dogs>t.adults)return 'One pet per hiker on permitted trails'
 if(k==='katm')return 'Check the Brooks Camp pet exclusion'
 return ''
}
const outsideCamping={
 sagu:'/sagu/what-to-know-before-you-visit.htm',
 pefo:'backpacking',
 cave:'/cave/learn/management/upload/2026-CAVE-Superintendent-s-Compendium-version-01-29-2026.pdf#page=18'
}
function campIssues(t,name){
 const k=parkGuide[name].code
 const risks=[...roadReview(t,k).alerts,petConflict(t,k)].filter(Boolean)
 if(outsideCamping[k]&&(towRig(t)||t.vehicle==='Motorhome'))risks.push('Plan an RV stay outside the park')
 for(const site of campSites.filter(s=>s.code===k)){
  const problems=siteReview(t,site).alerts
  if(problems.length)risks.push(site.name+' · '+problems[0])
 }
 return risks
}
function accessSummary(t,compact=false){
 const n=selected(t).filter(s=>campIssues(t,s.name).length).length
 return n?n+' stop'+(n===1?'':'s')+' with possible conflicts':compact?'Review your stops':t.vehicle+' · '+t.dogs+' dogs · Review access'
}
function accessGuide(){
 const x=rigFor(trip),tow=towRig(trip),len=tow?x.total:x.unit
 modal('RV, camping & pets','<div class="kit camping"><section><b>'+esc(x.name||'Travel setup')+'</b><small>'+esc(trip.vehicle)+' · '+trip.dogs+' dogs · '+(len?inchText(len)+' overall':'Length unknown')+'</small>'+
 (trip.prep?.rig?'<small>'+esc(trip.prep.rig)+'</small>':'')+
 primary(x.name!=null?'Edit vehicle profile':'Set up vehicle','rigEdit()')+B('Change travel party','partyEdit(true)','link')+'</section>'+
 '<b>'+esc(accessSummary(trip,true))+'</b><small>Checks cover selected roads and example campsites. A flag applies to that option only. Confirm your exact route, equipment and site before booking.</small><div class="stack">'+
 selected().map(s=>{
  const issues=campIssues(trip,s.name),count=campSites.filter(c=>c.code===s.code).length
  return line(issues.length?9:7,s.name,issues[0]||(count?count+' campground option'+(count>1?'s':''):'Find nearby stays')+' · Pet rules','campPark('+catalog.indexOf(s.name)+')')
 }).join('')+'</div>'+B('Stays & costs','records(true)','secondary')+backReady()+'</div>')
}

function campFlags({alerts,notes}){
 return alerts.map(a=>'<p class="campFlag"><strong>Check · </strong>'+esc(a)+'</p>').join('')+notes.map(n=>'<small>'+esc(n)+'</small>').join('')
}
function campCard(site,i,inTrip){
 const result=siteReview(trip,site),idx=campSites.indexOf(site)
 const booked=items().findIndex(x=>included(x)&&stayItem(x)&&x.park===catalog[i]&&x.name===site.name)
 return '<section><b>'+site.name+'</b><small>'+utility[site.power]+' · Dump station · '+(site.dump==='?'?'Verify':site.dump)+'</small>'+
 campFlags(result)+'<small>'+site.note+'</small>'+outside(npsAccess(site.code,site.page),'NPS details')+
 (site.code==='arch'?outside('https://www.recreation.gov/camping/campgrounds/234059','Recreation.gov'):'')+
 (inTrip?B(booked>=0?'Review stay':result.alerts.length?'Review before adding':'Add to stays',booked>=0?'editRecord(true,'+booked+')':'campStay('+i+','+idx+')','secondary'):'')+'</section>'
}
function campStay(i,idx){
 const name=catalog[i],site=campSites[idx],j=selected().findIndex(s=>s.name===name)
 if(j<0||site.code!==parkGuide[name].code)return
 const issues=siteReview(trip,site).alerts
 if(issues.length&&!confirm(issues.join('. ')+'. Continue with a planning record only?'))return
 editRecord(true,-1,{name:site.name,kind:site.name.includes('RV Park')?'RV park':'Campground',park:name,date:arrival(trip,j),nights:1,rate:trip.rate,status:'To book'})
}
function campPark(i,fromProfile=false){
 const name=catalog[i],k=parkGuide[name].code,sites=campSites.filter(s=>s.code===k)
 const road=highwayPages[k],pet=petConflict(trip,k),inTrip=selected().some(s=>s.name===name)
 const search=q=>outside('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q+' near '+({chis:'Ventura Harbor CA',drto:'Key West FL'}[k]||name+' National Park '+parkGuide[name].region)),q)
 const petUrl=npsAccess(k,dogSource[k]||'pets')
 modal(name,'<div class="kit camping"><small>'+esc(rigFor(trip).name||trip.vehicle)+' · '+trip.dogs+' dogs · '+(inTrip?'In this trip':'Preview using current trip')+'</small>'+
 '<section><b>Road access</b>'+(road?'<small>'+road[0]+'</small>'+campFlags(roadReview(trip,k))+outside(npsAccess(k,road[1]),'NPS access guide'):'<small>No automatic road check here. Confirm restrictions with the park.</small>')+
 '<small>Car routes do not check clearance or detour around restricted roads.</small>'+outside(npsAccess(k,'conditions'),'Closures & conditions')+'</section>'+
 '<section><b>Dogs at this park</b>'+(pet?'<p class="campFlag">'+pet+'</p>':'')+'<small>'+esc(dogTip(k))+'</small>'+outside(petUrl,k==='kova'?'NPS trip planning':'NPS guidance')+(trip.dogs?search('Dog boarding'):'')+'</section>'+
 (outsideCamping[k]?'<section><b>Plan outside the park</b><small>RV camping is unavailable inside this park.</small>'+outside(npsAccess(k,outsideCamping[k]),'NPS camping rules')+'</section>':'')+
 '<b>Campgrounds & lodging</b><small>December 2026 planning notes. Amenities and limits vary by site and season. Confirm pet policies, utilities and dates. No live availability.</small>'+
 B('Check a specific campsite','checkListing('+i+')','secondary')+
 sites.map(s=>campCard(s,i,inTrip)).join('')+
 '<section><b>'+(sites.length?'Other options':'Find a stay')+'</b><small>Search Google Maps around this stop. Confirm road or boat access with the operator.</small><div class="parkLinks">'+search('RV parks')+search('Campgrounds')+search(trip.dogs?'Pet-friendly hotels':'Hotels')+search('RV dump stations')+'</div>'+
 outside(npsAccess(k,'index'),'NPS planning')+(inTrip?B('Enter another stay','editRecord(true,-1,{park:catalog['+i+']})','secondary'):'')+'</section>'+
 '<small>Pet notes cover companion animals. Service animal rules differ. Enter the actual nightly rate before saving a stay. Draft records do not book a site.</small>'+
 B('Vehicle & trip checks','accessGuide()','secondary')+(fromProfile?B('Back to park','profile('+i+')','link'):'')+'</div>')
}
function rigWarning(t){
 if(!/trailer|Motorhome/.test(t.vehicle)&&!towRig(t)&&!rigFor(t).unit)return ''
 const names=selected(t).filter(s=>roadReview(t,s.code).alerts.length).map(s=>s.name)
 return '<section><b>'+(names.length?'Road limits · '+esc(names.join(', ')):'Check RV access')+'</b><small>Car estimates ignore equipment limits. Check each approach before following a route.</small>'+B('Review RV access','accessGuide()','secondary')+'</section>'
}

// A specific listing can have tighter limits than a campground-wide maximum.
function checkListing(i){
 const name=catalog[i],k=parkGuide[name].code,t=trip
 const f=editor('Check a campsite','<div class="rigForm"><b>'+esc(name)+'</b><small>Enter only published limits from the individual listing. Leave unknown values at zero. This comparison is temporary.</small>'+
 inputField('site','Campground and site number','','text',100)+
 pick('basis','Length applies to',[['combined','Entire connected rig'],['trailer','Trailer only'],['rv','Motorhome only']],'combined')+
 pair(num('length','Max length (ft)',0,0,200,.01),num('pets','Max dogs',0,0,20,1))+
 pick('petRule','Pet policy',[['unknown','Check with provider'],['yes','Dogs permitted'],['no','No dogs']],'unknown')+
 pick('power','Hookups offered',[['?','Unspecified'],['0','None'],['E','Electric only'],['F','Full']],'?')+
 pick('dump','On-site dump station',[['?','Unspecified'],['Yes','Yes'],['No','No']],'?')+
 '<div id="listingResult" aria-live="polite"></div></div>',v=>{
  const site={name:v.site.trim()||'Campsite',code:k,limits:{[v.basis]:+v.length},power:v.power,dump:v.dump}
  const res=listingReview(t,site,v.petRule,+v.pets)
  const box=$('listingResult')
  box.innerHTML='<b>'+esc(site.name)+'</b>'+campFlags(res)+'<small>Confirm the published limits and maneuvering space before booking. Only the site name and park carry into a new stay.</small>'+
    (selected().some(s=>s.name===name)?'<button type="button" class="secondary">Start a stay record</button>':'')
  const button=box.querySelector('button')
  if(button)button.onclick=()=>editRecord(true,-1,{name:site.name,park:name,date:arrival(t,selected(t).findIndex(s=>s.name===name))})
  box.scrollIntoView({block:'nearest'})
 },'Compare with profile')
 f.oninput=()=>$('listingResult').replaceChildren()
}
function listingReview(t,site,policy,maxDogs){
 const result=siteReview(t,site)
 if(site.power==='E'&&rigFor(t).power==='full'&&!result.alerts.includes('Required hookups unavailable')){
  result.alerts.push('Full hookups required but only electric is offered')
  result.notes=result.notes.filter(n=>n!=='Confirm required hookups')
 }
 if(t.dogs){
  if(policy==='no')result.alerts.push('Dogs are not permitted')
  else if(maxDogs&&t.dogs>maxDogs)result.alerts.push('Your party exceeds the '+maxDogs+' dog limit')
  else if(policy==='unknown')result.notes.push('Confirm dog access')
 }
 if(!result.alerts.length)result.notes.push('No conflict identified in the information provided. Unknown limits remain unchecked.')
 return result
}
