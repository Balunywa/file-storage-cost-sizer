// Run with: node --test tests/
const {test}=require('node:test'),A=require('node:assert'),fs=require('fs');
const html=fs.readFileSync(__dirname+'/../index.html','utf8');
const src=html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1];
const {RATES,price,forecast}=new Function(src+';return{RATES,price,forecast}')();
const r=Object.fromEntries(RATES.map(x=>[x[0],x[2]]));
const base={tb:30,growth:0,lic:500,used:0,arch:0,spb:true,tier:'hot',busy:1,azb:'lrs',acc:1,down:2,vpn:true,sync:0};
const eq=(a,b,t=1)=>A.ok(Math.abs(a-b)<=t,`${a} is not close to ${b}`);
const T=(o,s)=>price({...base,...o},r,s).total;
test('30 TB example matches the presentation',()=>{eq(T({},1),9300);eq(T({},0),2540);eq(T({},.2),2963)});
test('what-if scenarios',()=>{eq(T({used:6},.2),4163);eq(T({tier:'grs',azb:'grs'},.2),4631);eq(T({vpn:false},.2),2810);eq(T({spb:false},.2),2063)});
test('inside free space, storage is free',()=>eq(T({tb:5,spb:false},1),0,0));
test('SharePoint already over its limit gives no negative cost',()=>eq(T({tb:1,used:50,spb:false},1),200));
test('archive is charged only on what is over free space',()=>{eq(T({tb:7,arch:50,spb:false},1),50);eq(T({tb:6,arch:50,spb:false},1),0,0)});
test('nothing in Azure means no Azure fees',()=>{const x=price(base,r,1);eq(x.net+x.azBack+x.use,0,0)});
test('SSD is close to the Microsoft worked example, 10,240 GiB',()=>eq(price({...base,tb:10.24,tier:'ssd'},r,0).azStore,1341,5));
test('forecast with no growth is flat; growth raises it',()=>{eq(forecast(base,r,0,12),T({},0)*12);A.ok(forecast({...base,growth:20},r,0,36)>T({},0)*36)});
test('zero data costs nothing',()=>[0,.5,1].forEach(s=>eq(T({tb:0},s),0,0)));
