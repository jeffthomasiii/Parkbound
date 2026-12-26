const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const read=p=>fs.readFileSync(p,'utf8')
vm.runInNewContext(read('data.js')+';'+read('app.js').split('\nrender()')[0]+`
assert.equal(routes.length,12)
assert.equal(routes.flatMap(r=>r.stops).length,40)
assert.equal(catalog.length,64)
assert.equal(new Set(collection.map(artwork)).size,64)
assert.equal(collection[6],"Acadia")
assert.equal(collection[63],"Yosemite")
assert.ok(collection.every(n=>!artwork(n).includes("undefined")))
for(let n=0;n<64;n+=6){slide=n;assert.equal((passport().match(/class="locked"/g)||[]).length,Math.min(6,64-n))}
const [first,second]=pinLayout([{x:280,y:120},{x:265,y:136}],358,400)
assert.ok(Math.abs(first.x-second.x)>=50||Math.abs(first.y-second.y)>=52)
slide=0
assert.equal(total({...defaults(0),days:10,mpg:10,gas:4}),1790)
for(let i=0;i<12;i++){
 trip=defaults(i)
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
