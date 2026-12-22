{
const $=id=>document.getElementById(id),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const usd=n=>(n<-.5?'-$':'$')+Math.abs(Math.round(n)).toLocaleString('en-US'),tb=n=>(n/1000).toLocaleString('en-US',{maximumFractionDigits:1})+' TB';
const N=['SharePoint','OneDrive','Azure Files','Mix'],COL=['sp','od','az','mx'],ORDER=[3,0,2,1];
const I={sp:'<circle cx="9" cy="8" r="3.2"/><path d="M3 19c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><path d="M15.5 5.2a3.2 3.2 0 0 1 0 5.6M17.5 14c2.2.6 3.5 2.4 3.5 5"/>',od:'<circle cx="12" cy="8" r="3.6"/><path d="M5 20c0-3.9 3.1-6.5 7-6.5s7 2.6 7 6.5"/>',az:'<rect x="3" y="4" width="18" height="6.5" rx="1.5"/><rect x="3" y="13.5" width="18" height="6.5" rx="1.5"/><path d="M7 7.2h.01M7 16.8h.01"/>',mx:'<rect x="3" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5"/>',
 edit:'<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',list:'<path d="M4 6h16M4 12h16M4 18h10"/>',line:'<path d="M4 4v16h16"/><path d="m7 15 4-5 3 3 5-7"/>',swap:'<path d="M4 8h14l-3-3M20 16H6l3 3"/>',check:'<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.7 2.7L16 9.8"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.3a2.6 2.6 0 1 1 3.7 2.5c-.8.4-1.2.9-1.2 1.8M12 16.8h.01"/>',tag:'<path d="M3 12V4h8l10 10-8 8z"/><path d="M7.5 8.500h.01"/>',xl:'<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M4 9h16M4 15h16M10 9v12"/>',pdf:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="1.5"/><path d="M4 16V4h12"/>',link:'<path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"/>',reset:'<path d="M4 12a8 8 0 1 0 2.500-5.800L4 8.500M4 4v4.500h4.500"/>',warn:'<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/>'};
const ic=k=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>`;
const badge=k=>`<span class="ico" style="background:var(--${COL[k]})">${ic(COL[k])}</span>`;
const TABS=[['inputs','Your numbers','edit'],['overview','Overview','mx','Cost overview','See which option fits your files and what it costs.'],['breakdown','Breakdown','list','Cost breakdown','Every line that makes up each total.'],['forecast','Forecast','line','Three-year forecast','How the cost grows as your files grow.'],['whatif','What if','swap','What if','See which changes move your bill the most, then try one.'],['choose','Which to choose','check','Which to choose','What each option is good at, and where it falls short.'],['questions','Questions','help','Common questions','Short answers, each with a link to the Microsoft page behind it.'],['prices','Prices','tag','Prices and assumptions','Every price in the estimate, where it came from, and what is left out.']];
$('tabs').innerHTML=TABS.map(t=>`<button type="button" role="tab" data-t="${t[0]}" title="${t[1]}" aria-label="${t[1]}"${t[0]==='inputs'?' class="only"':''}>${ic(t[2])}<span>${t[1]}</span></button>`).join('');
[['xl','xl','Export to Excel'],['pdf','pdf','Download PDF'],['copy','copy','Copy summary'],['link','link','Copy link'],['reset','reset','Reset']].forEach(b=>$(b[0]).innerHTML=ic(b[1])+b[2]);
const EX=[['Example company: 30 TB, 500 people',{}],['Small office: 3 TB, 25 people',{tb:3,pers:30,team:50,lic:25,down:.2,growth:15}],['Company with home folders',{pers:20,team:30}],['Lots of app data: 80 TB',{tb:80,team:10,down:6,old:30}],['SharePoint already full',{used:6}]];
$('example').innerHTML=EX.map((e,k)=>`<option value="${k}">${e[0]}</option>`).join('')+'<option value="own" hidden>Your own numbers</option>';
const F=['tb','pers','team','old','growth','lic','newlic','used','odq','odused','spb','azb','down','vpn','tier','busy','disc','acc','sync','now','move'].map($);
$('rg').innerHTML=RATES.map(r=>`<label class="f">${r[1]}<small>${r[3]?`<a href="${r[3]}" target="_blank" rel="noopener">${r[4]}</a>`:r[4]}</small><div class="box"><span>$</span><input id="p-${r[0]}" type="number" inputmode="decimal" min="0" step="any" value="${r[2]}"></div></label>`).join('');
const NOTES=['Licenses you already have, and any SharePoint overage you already pay, are not counted. New licenses use the Business Basic price, which covers up to 300 people.','Read, write and snapshot fees use an allowance of $4 per TB for typical use, doubled for a second region. It is our estimate, not a Microsoft price. Quiet use is about a third of that, and busy use is four times.','OneDrive assumes files are spread evenly across people. Someone with far more files than others may need extra space sooner.','Old files use Azure\'s cool rate, and SharePoint\'s archive rate once your free space is full. Opening cool files again costs extra. Archived files must be brought back first.','Reserved storage uses Microsoft\'s suggested speed for the size, with files filling all the space.','Every download is priced at the first paid rate, so very large volumes may cost less.','Not included: tax, support, security tools, traffic between two Azure regions, and running any servers you keep.','1 TB is counted as 1,000 GB. Microsoft counts slightly differently, so expect small differences.'];
$('notes').innerHTML=NOTES.map(n=>`<li>${n}</li>`).join('');
$('fit').innerHTML=[[0,'Files a team works on together',['Several people edit the same document','Works in Teams, Office and the browser','Everyone shares one pool of space','Apps that need a shared drive may not work']],[1,'One person\'s own files',['Each person gets their own space','Good for home folders','Not a shared drive','After someone leaves, files are archived or deleted at 93 days']],[2,'Apps and shared drives',['Works like the S: drive you have today','Good for app data, scans and large media','No editing together in a browser','Offices usually need a VPN']],[3,'Most companies',['Puts each file where it works best','Uses space you already pay for first','Two or three places to look after, not one']]].map(f=>`<div class="card"><header>${badge(f[0])}<div><h2 style="margin:0">${N[f[0]]}</h2><span class="m">${f[1]}</span></div></header><ul>${f[2].map(x=>`<li>${x}</li>`).join('')}</ul></div>`).join('');
const LN='https://learn.microsoft.com/en-us/';
$('faq').innerHTML=[
['Where does the free SharePoint space come from?','Your company gets 1 TB once. Each eligible license adds 10 GB. Everyone shares the total.',LN+'office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-limits'],
['What happens when SharePoint is full?','It can become read-only. You can clean up, archive old sites, buy a block of space, or pay only for what is over.',ADD],
['Is OneDrive space shared with SharePoint?','No. Each person has their own OneDrive space. Spare space there does not help SharePoint.',LN+'office365/servicedescriptions/onedrive-for-business-service-description'],
['What happens to OneDrive when someone leaves?','Without a license, the files are archived or deleted after 93 days. Archived files cost $0.05 per GB a month, and $0.60 per GB to bring back unless you give the person a license again.',LN+'sharepoint/unlicensed-onedrive-accounts'],
['Are my files already backed up?','Not separately. SharePoint keeps deleted files in a recycle bin for 93 days. Backup is an extra service.',LN+'purview/retention-policies-sharepoint'],
['Will deleting files lower my backup bill?','Not right away. Microsoft 365 Backup keeps charging for deleted files for a year, so clean up first.',LN+'microsoft-365/backup/backup-pricing'],
['Can Azure Files be our S: drive?','Yes. Offices usually need a VPN, because many internet providers block the connection it uses.',LN+'azure/storage/files/storage-files-planning'],
['Why does Azure charge for opening files?','Azure charges for data that leaves its network. The first 100 GB each month is free, and uploads are free.','https://azure.microsoft.com/en-us/pricing/details/bandwidth/'],
['Is a snapshot the same as a backup?','No. Snapshots sit with the files. A vault backup is a separate copy, and Microsoft recommends it.',LN+'training/modules/design-solution-for-backup-disaster-recovery/5-design-for-azure-files-backup-recovery'],
['Which Azure billing should we use?','Microsoft recommends reserved space and speed (provisioned v2) for new shares. This tool starts with pay-as-you-go because it is easier to compare. Try both under Storage type.',LN+'azure/storage/files/understanding-billing']
].map(q=>`<details class="q"><summary>${q[0]}</summary><p>${q[1]} <a href="${q[2]}" target="_blank" rel="noopener">Read Microsoft's page</a></p></details>`).join('');
const P=[...$('rg').querySelectorAll('input')],ALL=[...F,...P],get=e=>e.type==='checkbox'?e.checked:e.value,set=(e,v)=>{e.type==='checkbox'?e.checked=v===true||v==='true':e.value=v};
const D=Object.fromEntries(ALL.map(e=>[e.id,get(e)]));
const num=e=>{let v=parseFloat(e.value);if(!isFinite(v))v=0;v=Math.max(+(e.min||0),v);return e.max?Math.min(+e.max,v):v};
const read=()=>{const i={};F.forEach(e=>i[e.id]=e.type==='checkbox'?e.checked:e.id==='tier'||e.id==='azb'?e.value:e.tagName==='SELECT'?+e.value:num(e));return[i,Object.fromEntries(P.map(e=>[e.id.slice(2),num(e)]))]};
const pages=location.hostname.endsWith('.github.io')||['localhost','127.0.0.1'].includes(location.hostname);
const ROWS=[['New licenses','lic'],['Extra SharePoint space','spStore'],['SharePoint archive','spArch'],['Extra OneDrive space','odStore'],['Microsoft 365 backup','mBack'],['Azure Files space','azStore'],['Azure usage fees','use'],['Azure network','net'],['Azure backup','azBack']];
let rep={},checked='December 22, 2026';
const best=O=>{const[t,p]=O[3],z=Math.max(0,1-t-p),mix=[t,p,z].filter(x=>x>1e-4).length>1;return mix?3:t>.99?0:p>.99?1:2};
function whatifs(i,r,k){ // each case is run through the same maths as the main result
 const now=price(i,r,options(i)[k]).total,size=f=>({tb:+(i.tb*f).toFixed(3),down:+(i.down*f).toFixed(3)}),c=[
 ['Your files grow by 20%',size(1.2)],['Your files double',size(2)],
 ['SharePoint has no free space left',{used:+(1+(i.lic+i.newlic)*.01).toFixed(2)}],
 ['You clean out 20% of files first',size(.8)],
 ...(i.tier==='hot'?[['You keep a copy in a second Azure region',{tier:'grs',azb:i.azb==='none'?'none':'grs'}]]:[]),
 ['You use reserved Azure space and speed (v2)',{tier:'v2'}],['You need fast SSD drives',{tier:'ssd'}],
 [i.vpn?'You already have a VPN to Azure':'You need a new VPN to Azure',{vpn:!i.vpn}],
 ['Offices open twice as many files from Azure',{down:i.down*2}],
 [i.spb?'Another tool backs up SharePoint and OneDrive':'You add Microsoft 365 Backup',{spb:!i.spb}],
 [i.azb==='none'?'You add Azure backup':'You skip Azure backup',{azb:i.azb==='none'?'lrs':'none'}]];
 return c.map(([n,x])=>{const j={...i,...x},t=price(j,r,options(j)[k]).total;return{n,x,t,d:t-now}}).filter(w=>Math.abs(w.d)>.5);
}
function draw(){
 const[i,r]=read(),O=options(i),R=O.map(o=>price(i,r,o)),t=R.map(x=>x.total),gb=i.tb*1000,[ts,ps]=O[3],rest=Math.max(0,1-ts-ps),pick=best(O),mixed=pick===3,M=R[3];
 // The suggestion puts files where they work. A cheaper choice is named, not hidden.
 let cheap=[0,2,3].reduce((a,b)=>t[b]<t[a]-.5?b:a,pick===1?3:pick);if(t[pick]-t[cheap]<.5)cheap=pick;
 document.querySelectorAll('[data-for]').forEach(s=>s.value=num($(s.dataset.for)));
 $('split').innerHTML=[[ps,'od'],[ts,'sp'],[rest,'az']].map(x=>`<i style="width:${x[0]*100}%;background:var(--${x[1]})"></i>`).join('');
 const pc=x=>Math.round(x*1000)/10+'%';
 $('splitk').innerHTML=`<span><i style="background:var(--od)"></i>OneDrive ${pc(ps)}</span><span><i style="background:var(--sp)"></i>SharePoint ${pc(ts)}</span><span><i style="background:var(--az)"></i>Azure Files ${pc(rest)}</span>`+(i.pers+i.team>100?'<span>That was over 100%, so team files were reduced.</span>':'');
 const res=i.tier==='v2'||i.tier==='ssd';$('busy').disabled=res;$('disc').disabled=res;$('busynote').textContent=res?'Not used: this type has no read or write fees.':'Sets read, write and snapshot fees.';
 let head='Enter how many TB you want to move',body='Add it under Your numbers, step 1.';
 if(gb){head=mixed?`Suggested: a mix, at ${usd(t[3])} a month`:`Suggested: ${N[pick]}, at ${usd(t[pick])} a month`;body=(mixed?'It puts each file where it works best.':'It fits the files you described.')+(cheap!==pick?` ${cheap===3?'A mix':'All '+N[cheap]} would cost ${usd(t[pick]-t[cheap])} less a month, but `+(cheap===2?'people could not edit files together.':cheap===0?'apps that need a shared drive may not work.':'files would move away from where they fit best.'):' It also costs the least of the shared options.')}
 $('verdict').innerHTML=ic('check')+`<div><h2>${head}</h2><p>${body}</p></div>`;
 const why=['For team files. Apps that need a shared drive may not work.','For personal files only. Not a shared drive.','For apps and shared drives. No editing together.',[[M.od,'OneDrive'],[M.sp,'SharePoint'],[M.az,'Azure Files']].filter(x=>x[0]>.5).map(x=>`${tb(x[0])} in ${x[1]}`).join(', ')||'Each file where it works best'];
 $('cards').innerHTML=ORDER.map(k=>`<article class="o${k===pick&&gb?' best':''}"><header>${badge(k)}<h3>${k===3?'Mix':'All '+N[k]}</h3></header><div class="v n">${usd(t[k])}</div><span class="m n">a month${gb?`<br>$${(t[k]/gb).toFixed(2)} per GB`:''}</span><p>${why[k]}</p>${i.now?`<p><strong>${t[k]<=i.now?usd(i.now-t[k])+' less':usd(t[k]-i.now)+' more'}</strong> than today</p>`:''}${gb&&(k===pick||k===cheap)?`<div class="tag">${k===pick?'<span>Suggested</span>':'<span class="lo">Lowest shared option</span>'}</div>`:''}</article>`).join('');
 const w=[];
 if(M.sp>M.free+.01)w.push(`Your team files need ${tb(M.sp-M.free)} more SharePoint space than you have free. The extra is in the price.`);
 if(M.od>M.odFree+.01)w.push('Personal files are bigger than the OneDrive space your people have. The extra is in the price.');
 if((ps>0||ts>0)&&!M.people)w.push('SharePoint and OneDrive need Microsoft 365 licenses. Add your license count.');
 if(i.newlic>300)w.push('The $7 Business Basic plan stops at 300 people. Change the license price under Prices.');
 if(!i.spb&&gb)w.push('SharePoint and OneDrive backup is off, so those totals leave it out.');
 if(i.azb==='none'&&gb)w.push('Azure backup is off, so those totals leave it out.');
 $('warn').hidden=!w.length;$('warn').innerHTML=ic('warn')+`<ul>${w.map(x=>`<li>${x}</li>`).join('')}</ul>`;
 const mx=Math.max(...t)||1,G=R.map(x=>[x.lic+x.spStore+x.spArch+x.odStore+x.azStore,x.use+x.net,x.mBack+x.azBack]);
 $('bars').innerHTML=ORDER.map(k=>`<div class="h"><span>${N[k]}</span><div role="img" aria-label="Storage and licenses ${usd(G[k][0])}, usage and network ${usd(G[k][1])}, backup ${usd(G[k][2])}">${['c1','c2','c3'].map((c,j)=>`<i style="width:${G[k][j]/mx*100}%;background:var(--${c})" title="${usd(G[k][j])}"></i>`).join('')}</div><b class="n">${usd(t[k])}</b></div>`).join('');
 const meter=(n,need,free,c,note)=>`<div class="meter"><p><span>${n}</span><span class="n">${tb(need)} of ${tb(free)}</span></p><div><i style="width:${free?Math.min(100,need/free*100):need?100:0}%;background:var(--${need>free+.01?'warn':c})"></i></div><span class="m">${need>free+.01?'Over by '+tb(need-free)+'. ':''}${note}</span></div>`;
 $('meters').innerHTML=meter('SharePoint',M.sp,M.free,'sp','Shared by the whole company.')+meter('OneDrive',M.od,M.odFree,'od',`Split across ${M.people.toLocaleString('en-US')} people.`);
 const th=ORDER.map(k=>`<th>${['Share&shy;Point','One&shy;Drive','Azure Files','Mix'][k]}</th>`).join('');$('lh').innerHTML='<th>Cost</th>'+th;$('fh').innerHTML='<th>Period</th>'+th;
 const td=f=>ORDER.map(k=>`<td>${usd(f(k))}</td>`).join(''),rows=ROWS.filter(x=>R.some(y=>y[x[1]]>.005));
 $('lines').innerHTML=rows.map(([n,k])=>`<tr><td>${n}</td>${td(o=>R[o][k])}</tr>`).join('')+`<tr class="sum"><td>Total</td>${td(o=>t[o])}</tr>`;
 const months=Array.from({length:36},(_,m)=>O.map(o=>price(i,r,o,(1+i.growth/100)**(m/12)).total)),yr=(k,y)=>months.slice(y*12,y*12+12).reduce((a,b)=>a+b[k],0)+(y?0:i.move*i.tb),tot=k=>yr(k,0)+yr(k,1)+yr(k,2);
 $('fk').innerHTML=ORDER.map(k=>`<span><i style="background:var(--${COL[k]})"></i>${N[k]}</span>`).join('');
 $('fc').innerHTML=[0,1,2].map(y=>`<tr><td>Year ${y+1}</td>${td(k=>yr(k,y))}</tr>`).join('')+`<tr class="sum"><td>3 years</td>${td(tot)}</tr>`+(i.now?`<tr><td>Saving against today</td>${td(k=>i.now*36-tot(k))}</tr>`:'');
 const wi=whatifs(i,r,pick);
 $('wn').textContent=`Compared with your suggested option, ${mixed?'the mix':N[pick]}, at ${usd(t[pick])} a month.`;
 $('wi').innerHTML=wi.map((x,k)=>`<tr><td>${x.n}</td><td class="${x.d>0?'up':'dn'}">${x.d>0?'+':''}${usd(x.d)}</td><td>${usd(x.t)}</td><td><button type="button" class="btn o" data-w="${k}" aria-label="Try: ${esc(x.n)}">Try it</button></td></tr>`).join('');
 const g3=n=>n?'$'+n.toFixed(2):'$0';
 $('pg').innerHTML=perGB(r).map(x=>`<tr><td>${x.name}</td><td>${g3(x.store)}</td><td>${g3(x.back)}</td><td>${g3(x.both)}</td><td>${usd(x.both*1000)}</td><td>${x.extra}</td></tr>`).join('');
 $('barn').textContent=mixed?'Suggested: mix':'Suggested: '+N[pick];$('bart').textContent=usd(t[pick])+' a month';
 let hit=EX.findIndex(e=>{const v={...D,...e[1]};return F.every(f=>String(get(f))===String(v[f.id]))});$('example').value=hit<0?'own':hit;
 $('sample').hidden=hit<0;$('sample').innerHTML=ic('edit')+`<div><h3>These are example numbers</h3><p>The totals below are for a made-up company. Add your own under Your numbers.</p></div>`;
 rep={i,r,R,t,sample:hit>=0,pg:perGB(r),N,ORDER,G,pick,head,body,why,warn:w,rows,months,yr,tot,wi,notes:NOTES,checked,rates:RATES.map(x=>[x[1],r[x[0]],x[4],x[3]]),company:$('co').value.trim(),
  inputs:F.map(e=>{const l=e.closest('label'),c=l.cloneNode(true);c.querySelectorAll('small,.box').forEach(x=>x.remove());const u=[...l.querySelectorAll('.box span')].map(x=>x.textContent).map(x=>x==='$'?'US dollars':x).join(' ');return[c.textContent.trim(),e.type==='checkbox'?(e.checked?'Yes':'No'):e.tagName==='SELECT'?e.selectedOptions[0].textContent:num(e),u]})};
 if(!$('forecast').hidden)chart();
 if(pages){const q=new URLSearchParams();ALL.forEach(e=>{if(String(get(e))!==String(D[e.id]))q.set(e.id,get(e))});try{history.replaceState(null,'',q.size?'#'+q:location.pathname)}catch{}}
 window.claude?.hot?.snapshot?.(()=>Object.fromEntries(ALL.map(e=>[e.id,get(e)])));
}
function chart(){
 const s=$('line'),W=s.clientWidth||600,H=300,L=58,B=28,T=12,mx=Math.max(1,...rep.months.flat()),p=10**Math.floor(Math.log10(mx)),step=[.2,.25,.5,1,2,2.5].map(x=>x*p).find(x=>mx/x<=5)||p*2,top=Math.ceil(mx/step)*step,x=m=>L+(W-L-12)*m/35,y=v=>T+(H-T-B)*(1-v/top);
 let h='';for(let v=0;v<=top+1e-6;v+=step)h+=`<line x1="${L}" x2="${W-12}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${L-8}" y="${y(v)+4}" text-anchor="end">${usd(v)}</text>`;
 [0,11,23,35].forEach(m=>h+=`<text x="${x(m)}" y="${H-8}" text-anchor="${m===0?'start':m===35?'end':'middle'}">Month ${m+1}</text>`);
 h+=ORDER.slice().reverse().map(k=>`<polyline fill="none" stroke="var(--${COL[k]})" stroke-width="${k===rep.pick?3.5:2}" points="${rep.months.map((v,m)=>x(m).toFixed(1)+','+y(v[k]).toFixed(1)).join(' ')}"/>`).join('');
 s.setAttribute('viewBox',`0 0 ${W} ${H}`);s.innerHTML=h;
}
const small=matchMedia('(max-width:900px)');let tab='overview';
function show(t,top=true){
 if(t==='inputs'&&!small.matches)t='overview';tab=t;const inp=t==='inputs';
 $('inputs').hidden=small.matches&&!inp;$('view').hidden=inp;
 TABS.slice(1).forEach(x=>{if(!inp)$(x[0]).hidden=x[0]!==t;if(x[0]===t){$('title').textContent=x[3];$('sub').textContent=x[4]}});
 document.querySelectorAll('#tabs button').forEach(b=>{const on=b.dataset.t===t;b.setAttribute('aria-selected',on);if(on&&small.matches)b.parentNode.scrollTo({left:b.offsetLeft-60})});
 $('barb').textContent=inp?'See results':'Edit numbers';if(t==='forecast')chart();if(top)scrollTo(0,0);
}
$('tabs').onclick=e=>{const b=e.target.closest('button');if(b)show(b.dataset.t)};
$('tabs').onkeydown=e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();const v=[...$('tabs').children].filter(b=>b.offsetParent),n=v[(v.indexOf(document.activeElement)+d+v.length)%v.length];n.focus();show(n.dataset.t,false)};
$('bar').onclick=()=>show(tab==='inputs'?'overview':'inputs');small.onchange=()=>show(small.matches?tab:tab==='inputs'?'overview':tab,false);
new ResizeObserver(()=>{if(!$('forecast').hidden)chart()}).observe($('view'));
let tm;const say=t=>{$('msg').textContent=t;clearTimeout(tm);tm=setTimeout(()=>$('msg').textContent='',6000)},copy=async(t,ok)=>{try{await navigator.clipboard.writeText(t);say(ok)}catch{say('Your browser blocked copying.')}};
$('copy').onclick=()=>copy(`${rep.sample?'EXAMPLE NUMBERS, not your company\n':''}Cost per GB, per month (storage + backup)\n${rep.pg.map(x=>`${x.name}: $${x.both.toFixed(2)}`).join('\n')}\n\n${rep.head}\n${rep.body}\n\n`+ORDER.map(k=>`${N[k]}: ${usd(rep.t[k])} a month, ${usd(rep.tot(k))} over 3 years`).join('\n')+`\n\nMix: ${rep.why[3]}\n${rep.warn.length?'Notes: '+rep.warn.join(' ')+'\n':''}Planning estimate for ${rep.i.tb} TB from US list prices. Not a quote.`,'Summary copied');
$('link').hidden=!pages;$('link').onclick=()=>copy(location.href,'Link copied. It holds the numbers you typed.');
$('reset').onclick=()=>{ALL.forEach(e=>set(e,D[e.id]));$('co').value='';draw();say('Back to the first example')};
const out=(id,fn,name)=>$(id).onclick=async()=>{const b=$(id);b.disabled=true;say(`Making your ${name} file`);try{await fn(rep);say(`${name} file ready`)}catch(e){console.error(e);say(`Could not make the ${name} file. Please try again.`)}b.disabled=false};
out('xl',exportExcel,'Excel');out('pdf',exportPdf,'PDF');if(!pages){$('xl').hidden=$('pdf').hidden=true;$('copy').classList.add('p')}
$('example').onchange=e=>{if(e.target.value==='own')return;const v={...D,...EX[e.target.value][1]};F.forEach(f=>set(f,v[f.id]));draw()};
$('wi').onclick=e=>{const b=e.target.closest('[data-w]');if(!b)return;const x=rep.wi[b.dataset.w];Object.entries(x.x).forEach(([k,v])=>set($(k),v));draw();show('overview');say('Applied: '+x.n)};
document.querySelectorAll('[data-for]').forEach(s=>s.oninput=()=>{const o=s.dataset.for==='pers'?'team':'pers';$(s.dataset.for).value=s.value;if(+s.value+num($(o))>100)$(o).value=100-s.value;draw()});
$('inputs').onsubmit=e=>e.preventDefault();[...ALL,$('co')].forEach(e=>e.addEventListener('input',draw));
ALL.forEach(e=>{if(e.type==='number')e.addEventListener('change',()=>{e.value=num(e);draw()})});
const start=d=>{const h=pages?Object.fromEntries(new URLSearchParams(location.hash.slice(1))):{},s={...(d||{}),...h};ALL.forEach(e=>{if(e.id in s)set(e,s[e.id]);if(e.tagName==='SELECT'&&e.selectedIndex<0)e.value=D[e.id]});draw();show('overview',false)};
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data);
// Newer Azure prices, if the weekly update has saved any. The page works without them.
(async()=>{const own=location.hostname.endsWith('.github.io')?`https://raw.githubusercontent.com/${location.hostname.split('.')[0]}/${location.pathname.split('/')[1]}/main/prices.json`:null;
 for(const u of[own,'prices.json'])if(u)try{const q=await fetch(u,{cache:'no-cache'});if(!q.ok)continue;const j=await q.json();
  for(const[k,v]of Object.entries(j.rates)){const e=$('p-'+k);if(e&&typeof v==='number'&&v>0){const same=get(e)===D[e.id];D[e.id]=String(v);if(same)e.value=v}}
  const d=new Date(j.checked+'T12:00:00');if(!isNaN(d)){checked=d.toLocaleDateString('en-US',{day:'numeric',month:'long',year:'numeric'});$('checked').textContent=`Azure prices checked ${checked}. Microsoft 365 prices checked December 22, 2026.`}draw();return}catch{}})();
}
