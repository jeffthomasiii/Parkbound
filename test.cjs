const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const read=p=>fs.readFileSync(p,'utf8')
vm.runInNewContext(read('guide.js')+';'+read('data.js')+';'+read('app.js').split('\nrender()')[0]+`
assert.equal(routes.length,12)
assert.equal(routes.flatMap(r=>r.stops).length,40)
assert.equal(catalog.length,64)
assert.equal(Object.keys(parkGuide).length,64)
assert.equal(tourStops.length,5)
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
`,{assert,fs})
vm.runInNewContext(read('sw.js')+';for(let f of files)assert.ok(fs.existsSync(f),f)',{fs,assert,Request:function(f){return new String(f)},self:{addEventListener(){}}})
console.log('12 trips, 40 numbered park pins, 64 parks, budget, templates and offline assets passed')
