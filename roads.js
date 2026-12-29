// Offline planning corridors. Approximate road miles, grouped in travel order.
// Lowercase nodes are park access points. Uppercase nodes are city gateways.
const gateways={
 IE:'Moreno Valley, CA',LA:'Los Angeles, CA',SD:'San Diego, CA',BAR:'Barstow, CA',BAK:'Bakersfield, CA',FRE:'Fresno, CA',SF:'San Francisco, CA',SAC:'Sacramento, CA',RED:'Redding, CA',MED:'Medford, OR',PDX:'Portland, OR',SEA:'Seattle, WA',SPO:'Spokane, WA',RNO:'Reno, NV',LV:'Las Vegas, NV',ELY:'Ely, NV',STG:'St. George, UT',CED:'Cedar City, UT',RICH:'Richfield, UT',SLC:'Salt Lake City, UT',MOA:'Moab, UT',GR:'Green River, UT',GJ:'Grand Junction, CO',DEN:'Denver, CO',MON:'Montrose, CO',DUR:'Durango, CO',PUE:'Pueblo, CO',FLG:'Flagstaff, AZ',PHX:'Phoenix, AZ',TUC:'Tucson, AZ',KING:'Kingman, AZ',ABQ:'Albuquerque, NM',ELP:'El Paso, TX',BOI:'Boise, ID',IDA:'Idaho Falls, ID',JAC:'Jackson, WY',KAL:'Kalispell, MT',MIS:'Missoula, MT',BOZ:'Bozeman, MT',BIL:'Billings, MT',RAP:'Rapid City, SD',DIC:'Dickinson, ND',CHE:'Cheyenne, WY',FAR:'Fargo, ND',OMA:'Omaha, NE',MSP:'Minneapolis, MN',CHI:'Chicago, IL',CLE:'Cleveland, OH',STL:'St. Louis, MO',KC:'Kansas City, MO',OKC:'Oklahoma City, OK',AMA:'Amarillo, TX',DAL:'Dallas, TX',SAT:'San Antonio, TX',HOU:'Houston, TX',NOL:'New Orleans, LA',JAX:'Jacksonville, FL',ORL:'Orlando, FL',MIA:'Miami, FL',ATL:'Atlanta, GA',NAS:'Nashville, TN',KNO:'Knoxville, TN',CLT:'Charlotte, NC',IAD:'Washington Dulles, VA',NYC:'New York, NY',BOS:'Boston, MA',BAN:'Bangor, ME',ANC:'Anchorage, AK',FAI:'Fairbanks, AK',OGG:'Kahului, HI',ITO:'Hilo, HI'}
const roadGraph=new Map()
const roadLines=`
SD CA100 IE CA65 LA CA65 chis
SD CA150 LA CA115 BAK CA110 FRE CA170 SAC CA160 RED CA125OR25 MED OR275 PDX OR10WA165 SEA
IE CA90 BAR CA115NV45 LV NV80AZ29UT15 STG UT42 zion UT85 brca UT115 care UT155 arch UT5 MOA UT32 cany
BAR CA130 BAK
IE CA85 jotr CA165 BAR CA180 deva CA95NV35 LV
deva CA300 chis
deva CA255 jotr
deva CA280NV70 RNO NV15CA115 SAC CA87 SF CA130 pinn CA112 FRE CA80 yose
SF CA170 yose
SF CA320 redw CA80OR70 MED OR80 crla OR60CA115 lavo CA50 RED
SAC CA165 lavo
RNO NV18CA135 lavo
BAK CA125 sequ CA32 seki CA55 FRE
seki CA145 yose
FRE CA80 sequ
LA CA340 SF
LA CA125 BAR
LV NV105AZ3 KING AZ145 FLG AZ80 grca AZ215UT40 zion
BAR CA145AZ10 KING AZ195 PHX AZ115 TUC AZ18 sagu AZ120 chir AZ75NM125TX20 ELP
IE CA150AZ175 PHX AZ145 FLG AZ115 pefo AZ50NM165 ABQ NM240TX25 ELP
chir AZ245 pefo
SD CA175AZ180 PHX
LV NV250 ELY NV65 grba NV10UT160 RICH
RNO NV320 ELY NV25UT215 SLC
STG UT52 CED UT115 RICH UT105 GR UT50 MOA
CED UT78 brca
CED UT60 zion
RICH UT75 care UT90 GR
RICH UT160 SLC UT180 GR UT102CO27 GJ CO245 DEN CO65 romo
GJ CO60 MON CO15 blca CO145 meve CO36 DUR CO175 grsa CO115 PUE CO115 DEN
MON CO108 DUR
MON CO170 grsa
romo CO255 grsa
MOA UT80CO45 meve
ABQ NM185CO30 DUR
ABQ NM190CO65 grsa
ABQ NM225 whsa NM78TX15 ELP TX110 gumo TX10NM27 cave NM180 whsa
ELP TX325 bibe TX410 SAT TX195 HOU TX110LA240 NOL LA45MS78AL66FL360 JAX FL140 ORL FL235 MIA FL40 bisc FL25 ever FL140 drto FL165 MIA
ELP TX420 SAT
ABQ NM195TX75 AMA TX110OK150 OKC OK180KS170MO5 KC MO250 STL MO2 jeff
OKC OK120TX85 DAL TX275 SAT
DAL TX240 HOU
DAL TX165AR130 hosp AR190TN390 KNO TN42 grsm TN20NC185 CLT
OKC OK180AR145 hosp
NOL LA45MS78AL230GA115 ATL GA77TN105 KNO
ATL GA250FL110 JAX
ATL GA145SC85 cong SC83NC15 CLT NC165VA230 shen VA68 IAD
JAX FL25GA110SC150 cong
KNO TN125VA115WV65 neri WV135VA125 shen
KNO TN125VA280 shen
STL MO4IL175KY65TN65 NAS TN180 KNO
NAS TN45KY48 maca KY160OH255 cuva OH23 CLE
IAD VA8MD110PA140OH20 CLE OH170IN125 indu IN28IL22 CHI IL295MO5 STL
CLE OH160PA310NJ75NY10 NYC NY30CT110MA75 BOS MA42NH16ME180 BAN ME50 acad
IAD VA10MD100DE22NJ120NY5 NYC
CLE OH120WV160 neri
DEN CO95WY6 CHE WY70NE455 OMA NE4IA135IL330 CHI
OMA NE5IA15MO165 KC
DEN CO175KS425MO5 KC
PUE CO95NM95TX110 AMA
CHE WY252SD45 RAP SD62 badl SD250MN270 MSP MN85WI290IL35 CHI
RAP SD62 wica SD82 badl
RAP SD158ND100 thro ND35 DIC ND290 FAR ND5MN235 MSP MN285 voya
FAR ND3MN225 voya
DIC ND65MT250 BIL MT145 BOZ MT205 MIS MT120 KAL MT32 glac
glac MT390WY15 yell WY58 grte WY15 JAC WY30ID60 IDA ID130UT85 SLC
BOZ MT88WY5 yell
BIL MT100WY75 yell
BIL MT105WY195SD30 RAP
SLC UT85ID255 BOI ID55OR375 PDX
BOI ID285 IDA
SLC UT80WY360 CHE
SEA WA280 SPO WA20ID75MT105 MIS
SEA WA85 olym WA185 mora WA90 SEA WA115 noca WA235 SPO
PDX OR10WA150 mora
PDX OR10WA220 olym
ANC AK240 dena AK125 FAI AK260 wrst AK230 ANC AK125 kefj
IDA ID110WY5 yell
SPO WA25ID80MT135 KAL
CED UT165 care
SLC UT380AZ170 grca
grca AZ175 KING
AMA TX345 DAL
SAC CA135 pinn
OGG HI38 hale
ITO HI30 havo
`
for(const line of roadLines.trim().split('\n')){
 const cells=line.split(' ')
 for(let i=1;i<cells.length;i+=2){
  const runs=Array.from(cells[i].matchAll(/([A-Z]{2})(\d+)/g),m=>({state:m[1],miles:+m[2]})).filter(r=>r.miles)
  for(const [a,b,segments] of [[cells[i-1],cells[i+1],runs],[cells[i+1],cells[i-1],runs.slice().reverse()]]){
   if(!roadGraph.has(a))roadGraph.set(a,[])
   roadGraph.get(a).push({to:b,segments})
  }
 }
}
const arrivals=['MIA','','','','','DEN','RAP','SEA','','KAL','IAD','ELP']
const departures=['MIA','','','','','MON','DIC','SEA','','JAC','KNO','ELP']
const access=s=>s.name==='Sequoia'?'sequ':s.code
const gatewayKey=v=>String(v).toLowerCase().replace(/airport|[^a-z0-9]/g,'')
function gateway(v){
 const k=gatewayKey(v)
 if(!k)return ''
 const aliases={inlandempire:'IE',inlandempireca:'IE',riverside:'IE',riversideca:'IE',lax:'LA',las:'LV',slc:'SLC',ord:'CHI',sfo:'SF',phx:'PHX',lasvegasnv:'LV',san:'SD',den:'DEN',sea:'SEA',mia:'MIA',pdx:'PDX',dfw:'DAL'}
 return Object.keys(gateways).find(k2=>[gateways[k2],gateways[k2].split(',')[0]].some(n=>gatewayKey(n)===k))|| (Object.hasOwn(aliases,k)?aliases[k]:'')
}
function endpoints(t){
 if(t.fly)return [arrivals[t.r],departures[t.r]]
 const home=t.home?gateway(t.home):isBuilt(t)?'':'IE'
 return [home,Object.hasOwn(gateways,t.endCity)?t.endCity:home]
}
const routeCache=new Map()
function roadPath(a,b){
 if(!roadGraph.has(a)||!roadGraph.has(b))return null
 if(!routeCache.has(a)){
  const best=new Map([[a,{miles:0,steps:[]}]]),open=new Set([a])
  while(open.size){
   let u
   for(const v of open)if(!u||best.get(v).miles<best.get(u).miles)u=v
   open.delete(u)
   const prev=best.get(u)
   for(const edge of roadGraph.get(u)){
    const miles=prev.miles+milesOf(edge.segments)
    if(miles<(best.get(edge.to)?.miles??Infinity)){
     best.set(edge.to,{miles,steps:[...prev.steps,edge]});open.add(edge.to)
    }
   }
  }
  routeCache.set(a,best)
 }
 return routeCache.get(a).get(b)||null
}
function drivePlan(t,stops){
 if(!stops&&t.road){const d=checkedRoad(t);if(d)return d}
 return offlineDrive(t,stops||selected(t))
}
function offlineDrive(t,stops=selected(t)){
 const [a,b]=endpoints(t)
 const keys=[a,...stops.map(access),b],labels=[gateways[a],...stops.map(s=>({chis:'Ventura ferry',drto:'Key West ferry'}[s.code]||s.name)),gateways[b]]
 if(t.oneWay){keys.pop();labels.pop()}
 let miles=0,minutes=0,legs=[],segments=[],towns=[]
 for(let i=1;i<keys.length;i++){
  const leg=roadPath(keys[i-1],keys[i])
  if(!leg)return null
  const duration=Math.round(leg.miles*60/(leg.miles<100?38:leg.miles<250?46:54))
  legs.push({from:labels[i-1],to:labels[i],at:miles,miles:leg.miles,minutes:duration,via:leg.steps.slice(0,-1).map(e=>gateways[e.to]).filter(Boolean)})
  minutes+=duration;miles+=leg.miles
  let at=miles-leg.miles
  for(const e of leg.steps){
   at+=milesOf(e.segments)
   if(gateways[e.to]&&at<miles)towns.push({at,name:gateways[e.to]})
   for(const run of e.segments){
   if(segments.at(-1)?.state===run.state)segments.at(-1).miles+=run.miles
   else segments.push({...run})
   }
  }
 }
 return {legs,segments,miles,minutes,towns}
}
function refreshDrive(t){
 if(t.road&&!checkedRoad(t))delete t.road
 const plan=drivePlan(t)
 if(t.custom.miles){t.custom.review=true;t.custom.auto=false;return}
 const old=t.segments[0]?.state
 t.segments=plan&&plan.miles<=30000?plan.segments:isBuilt(t)?manualMiles(t):[{state:old||'CA',miles:0}]
 if(old!==t.segments[0].state)delete t.first
 t.custom.review=!milesOf(t.segments)
 t.custom.auto=!t.custom.review
}
function suggestStops(t){
 const list=selected(t),[a,b]=endpoints(t)
 if(!offlineDrive(t))return null
 const keys=[a,...list.map(access),b],dist=(i,j)=>t.oneWay&&j===keys.length-1?0:roadPath(keys[i],keys[j]).miles
 // Reverse subpaths only when total road mileage decreases, holding endpoints fixed.
 for(let pass=0;pass<list.length*2;pass++){
  let delta=0,left,right
  for(let i=1;i<=list.length;i++)for(let j=i+1;j<=list.length;j++){
   const save=dist(i-1,i)+dist(j,j+1)-dist(i-1,j)-dist(i,j+1)
   if(save>delta){delta=save;left=i;right=j}
  }
  if(!delta)break
  const len=right-left+1
  keys.splice(left,len,...keys.slice(left,right+1).reverse())
  list.splice(left-1,len,...list.slice(left-1,right).reverse())
 }
 return list
}
const driveTime=m=>Math.floor(m/60)+'h '+m%60+'m'
const driveSummary=d=>d.miles.toLocaleString()+' mi · '+driveTime(d.minutes)
function driveView(){
 const t=trip,d=drivePlan(t),manual=t.custom.miles
 if(d?.path)return roadView(t,d)
 if(!d)return modal('Driving plan','<div class="drive">'+roadTools(t) +'<p>'+(!endpoints(t)[0]?'Choose a nearby starting city to calculate road miles.':'These parks are outside the connected driving network. Split island, fly-in and mainland visits into separate plans or enter only the miles you will drive.')+'</p>'+primary('Starting point','originEdit()')+B('Enter miles by state','segmentsEdit()','secondary')+'</div>')
 const order=suggestStops(t),alt=drivePlan(t,order),diff=d.miles-alt.miles
 const active=t.custom.auto&&!manual
 modal('Driving plan','<div class="drive">'+'<div class="driveTotals"><div><small>Road miles</small><b>'+d.miles.toLocaleString()+'</b></div><div><small>Drive time</small><b>'+driveTime(d.minutes)+'</b></div></div>'+
 '<small>'+esc(gateways[endpoints(t)[0]])+' · '+roadMode(t)+' · '+(active?money(fuel(t).cost)+' fuel':'Preview only')+'</small>'+
 roadTools(t)+driveBreaks(t,d)+
 (active?'':primary(manual?'Replace manual mileage':'Use these miles','useDrive()'))+
 (diff?'<section><b>Save about '+diff+' mi</b><small>'+order.map(s=>esc(s.name)).join(' → ')+'</small>'+B(isBuilt(t)?'Use shorter order':'Create shorter copy','useOrder()','secondary')+'</section>':order.length>1?'<small>No shorter order found for these stops.</small>':'')+
 '<div>'+d.legs.map(l=>'<div class="receipt"><b>'+esc(l.from)+' → '+esc(l.to)+'</b><small>'+driveSummary(l)+(l.via.length?' · via '+esc(l.via.join(', ')):'')+'</small></div>').join('')+'</div>'+
 '<small>Approximate road corridors at 38–54 mph. Excludes breaks, local sightseeing, traffic, flights and ferries. Verify seasonal access and driving directions before departure.</small>'+
 (active?primary('Fuel & top-offs','fuelMenu()'):'')+B('Change starting point','originEdit()','secondary')+'</div>')
}
function useDrive(){
 const t=trip
 if(drivePlan(t).miles>30000)return notify('Split routes over 30,000 miles into smaller trips.')
 if(t.custom.miles&&!confirm('Replace your entered miles with this driving estimate?'))return
 t.custom.miles=false;refreshDrive(t);fuelDone()
}
function useOrder(){
 const t=trip,order=suggestStops(t)
 if(!order)return
 if(t.custom.miles&&!confirm('Replace manual miles with the shorter route estimate?'))return
 const next=makePlan(t,order.map(s=>s.name),isBuilt(t)?t.title:(routeFor(t).name+' · Custom').slice(0,48),true)
 if(t.fly){next.home=gateways[arrivals[t.r]];next.endCity=departures[t.r]}
 next.custom.miles=false;refreshDrive(next)
 const apply=()=>{trip=next;done();driveView()}
 if(isBuilt(t))apply();else leaveDraft(apply)
}
function fuelLeg(at,d){
 const leg=d?.legs.find(l=>at>=l.at&&at<l.at+l.miles)
 const town=d?.towns.find(v=>v.at===at)
 return leg?'<small>'+esc(leg.from)+' → '+esc(leg.to)+' · '+(at-leg.at)+' mi into leg</small>'+(town?'<small>Check fuel near '+esc(town.name)+' at mile '+town.at+'</small>':''):''
}
