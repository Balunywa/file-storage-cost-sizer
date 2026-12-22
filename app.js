{
const $=id=>document.getElementById(id),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const usd=n=>(n<-.5?'-$':'$')+Math.abs(Math.round(n)).toLocaleString('en-US'),tb=n=>(n/1000).toLocaleString('en-US',{maximumFractionDigits:1})+' TB';
const N=['SharePoint','OneDrive','Azure Files','Mix'],COL=['sp','od','az','mx'],ORDER=[3,0,2,1];
const I={sp:'<circle cx="9" cy="8" r="3.2"/><path d="M3 19c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><path d="M15.5 5.2a3.2 3.2 0 0 1 0 5.6M17.5 14c2.2.6 3.5 2.4 3.5 5"/>',od:'<circle cx="12" cy="8" r="3.6"/><path d="M5 20c0-3.9 3.1-6.5 7-6.5s7 2.6 7 6.5"/>',az:'<rect x="3" y="4" width="18" height="6.5" rx="1.5"/><rect x="3" y="13.5" width="18" height="6.5" rx="1.5"/><path d="M7 7.2h.01M7 16.8h.01"/>',mx:'<rect x="3" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5"/>',
 edit:'<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',list:'<path d="M4 6h16M4 12h16M4 18h10"/>',line:'<path d="M4 4v16h16"/><path d="m7 15 4-5 3 3 5-7"/>',swap:'<path d="M4 8h14l-3-3M20 16H6l3 3"/>',check:'<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.7 2.7L16 9.8"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.3a2.6 2.6 0 1 1 3.7 2.5c-.8.4-1.2.9-1.2 1.8M12 16.8h.01"/>',tag:'<path d="M3 12V4h8l10 10-8 8z"/><path d="M7.5 8.500h.01"/>',xl:'<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M4 9h16M4 15h16M10 9v12"/>',pdf:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="1.5"/><path d="M4 16V4h12"/>',link:'<path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"/>',reset:'<path d="M4 12a8 8 0 1 0 2.500-5.800L4 8.500M4 4v4.500h4.500"/>',warn:'<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/>'};
const ic=k=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>`;
const badge=k=>`<span class="ico" style="background:var(--${COL[k]})">${ic(COL[k])}</span>`;
const PATH=[['start','Start','What will your files cost in the cloud?','Compare SharePoint, OneDrive, Azure Files or a mix, with backup and fees included.'],['files','Your files','Tell us about your files','A rough size is fine. The split decides which option fits.'],['m365','Microsoft 365','What you have in Microsoft 365','Your licenses come with free space. We use that first.'],['azure','Azure Files','How you would use Azure Files','Azure charges for more than space, so this step counts the other fees.'],['results','Results','Your results','The best fit, what it costs, and what happens if things change.']];
const EXTRA={questions:['Help','Short answers, each with a link to the Microsoft page behind it.'],prices:['Prices and assumptions','Every price in the estimate, where it came from, and what is left out.']};
$('ol').innerHTML=PATH.map((t,k)=>`<li><button type="button" data-go="${t[0]}"><b>${k||''}</b><span>${t[1]}</span></button></li>`).join('');$('ol').querySelector('b').innerHTML=ic('check');
[['xl','xl','Download Excel'],['pdf','pdf','Download PDF'],['copy','copy','Copy summary'],['link','link','Copy link'],['reset','reset','Start over']].forEach(b=>$(b[0]).innerHTML=ic(b[1])+b[2]);
const F=['tb','pers','team','old','growth','lic','newlic','used','odq','odused','spb','prot','azb','down','vpn','pe','tier','busy','wrm','rdm','chg','disc','keep','acc','sync','now','move','every'].map($);
$('rg').innerHTML=RATES.map(r=>`<label class="f">${r[1]}<small>${r[3]?`<a href="${r[3]}" target="_blank" rel="noopener">${r[4]}</a>`:r[4]}</small><div class="box"><span>$</span><input id="p-${r[0]}" type="number" inputmode="decimal" min="0" step="any" value="${r[2]}"></div></label>`).join('');
const NOTES=['These are list prices. Enterprise agreement, partner and volume prices are not included, and neither are enterprise costs such as support plans, security tools, staff time and training.','Licenses you already have, and any SharePoint overage you already pay, are not counted. New licenses use the Business Basic price, which covers up to 300 people.','Typical use means about 333,000 writes and 333,000 reads per TB each month. That is our estimate, not a Microsoft figure. Your current server can tell you the real number. File details (metadata) are counted as 0.75% of file size.','Microsoft 365 backup is priced for the files you move. Files already in SharePoint or OneDrive, and files in the recycle bins, cost the same per GB and are extra if you protect them too.','OneDrive assumes files are spread evenly across people. Someone with far more files than others may need extra space sooner.','Old files use Azure\'s cool rate, and SharePoint\'s archive rate once your free space is full. Opening cool files again costs extra. Archived files must be brought back first.','Reserved storage uses Microsoft\'s suggested speed for the size, with files filling all the space.','Every download is priced at the first paid rate, so very large volumes may cost less.','Also not included: tax, restoring from backup, the write fees while you first copy files in, and running any servers you keep.','1 TB is counted as 1,000 GB. Microsoft counts slightly differently, so expect small differences.'];
$('notes').innerHTML=NOTES.map(n=>`<li>${n}</li>`).join('');
$('fit').innerHTML=[[0,'Files a team works on together',['Several people edit the same document','Works in Teams, Office and the browser','Everyone shares one pool of space','Apps that need a shared drive may not work']],[1,'One person\'s own files',['Each person gets their own space','Good for home folders','Not a shared drive','After someone leaves, files are archived or deleted at 93 days']],[2,'Apps and shared drives',['Works like the S: drive you have today','Good for app data, scans and large media','No editing together in a browser','Offices usually need a VPN']],[3,'Most companies',['Puts each file where it works best','Uses space you already pay for first','Two or three places to look after, not one']]].map(f=>`<div class="card"><header>${badge(f[0])}<div><h2 style="margin:0">${N[f[0]]}</h2><span class="m">${f[1]}</span></div></header><ul>${f[2].map(x=>`<li>${x}</li>`).join('')}</ul></div>`).join('');
const LN='https://learn.microsoft.com/en-us/';
$('faq').innerHTML=[
['Where does the free SharePoint space come from?','Your company gets 1 TB once. Each eligible license adds 10 GB. Everyone shares the total.',LN+'office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-limits'],
['What happens when SharePoint is full?','It can become read-only. You can clean up, archive old sites, buy a block of space, or pay only for what is over.',ADD],
['Is OneDrive space shared with SharePoint?','No. Each person has their own OneDrive space. Spare space there does not help SharePoint.',LN+'office365/servicedescriptions/onedrive-for-business-service-description'],
['What happens to OneDrive when someone leaves?','Without a license, the files are archived or deleted after 93 days. Archived files cost $0.05 per GB a month, and $0.60 per GB to bring back unless you give the person a license again.',LN+'sharepoint/unlicensed-onedrive-accounts'],
['Are my files already backed up?','Not separately. SharePoint keeps deleted files in a recycle bin for 93 days. Backup is an extra service.',LN+'purview/retention-policies-sharepoint'],
['Will deleting files lower my backup bill?','Not right away. Microsoft 365 Backup keeps charging for deleted files until they drop out of the backup, for example after a year. Clean up first.',LN+'microsoft-365/backup/backup-pricing'],
['Can Azure Files be our S: drive?','Yes. Offices usually need a VPN, because many internet providers block the connection it uses.',LN+'azure/storage/files/storage-files-planning'],
['Why does Azure charge for opening files?','Azure charges for data that leaves its network. The first 100 GB each month is free, and uploads are free.','https://azure.microsoft.com/en-us/pricing/details/bandwidth/'],
['Is a snapshot the same as a backup?','No. Snapshots sit with the files. A vault backup is a separate copy, and Microsoft recommends it.',LN+'training/modules/design-solution-for-backup-disaster-recovery/5-design-for-azure-files-backup-recovery'],
['What is the difference between pay-as-you-go, provisioned v1 and provisioned v2?','Pay-as-you-go: you pay for what you store and each read and write. Provisioned v2: you choose space and speed, and pay for that amount whether you use it or not. Provisioned v1: the older version, where speed is tied to size.',LN+'azure/storage/files/understanding-billing'],
['Why do I not see hot and cool in Microsoft\'s calculator?','Hot and cool exist only for pay-as-you-go on HDD. If you choose SSD or a provisioned model, they disappear. Choose HDD and pay-as-you-go to see them.',LN+'azure/storage/files/understanding-billing'],
['Which Azure billing should we use?','Microsoft recommends reserved space and speed (provisioned v2) for new shares. This tool starts with pay-as-you-go because it is easier to compare. Try both under More Azure choices, in step 3.',LN+'azure/storage/files/understanding-billing']
].map(q=>`<details class="q"><summary>${q[0]}</summary><p>${q[1]} <a href="${q[2]}" target="_blank" rel="noopener">Read Microsoft's page</a></p></details>`).join('');
const TIP={
 tb:['The total size of the files you want to move. Your file server or storage reports show it.'],
 pers:['Files only one person uses, such as a home folder or H: drive. These fit OneDrive.'],
 team:['Documents several people open and edit, such as budgets, plans and policies. These fit SharePoint.','Whatever is left goes to Azure Files.'],
 old:['Files nobody has opened in a year. They can sit in cheaper storage: the cool tier in Azure, or the archive in SharePoint.','Deleting them saves the most.'],
 growth:['How much bigger your files get each year. It does not change this month\'s price. It changes years two and three.'],
 lic:['Each license adds 10 GB to one pool of SharePoint space. The whole company shares it.','Find the number in the Microsoft 365 admin center, under Billing.'],
 newlic:['Only needed if some people have no Microsoft 365 license today. Each one costs $7 a month here.'],
 used:['Space already taken comes off your free space. Old versions and the recycle bin count too.'],
 odq:['The space each person gets for their own files. It is separate from the shared SharePoint pool.','New Business Basic licenses always count as 1 TB.'],
 odused:['A rough average is fine. It comes off each person\'s own space.'],
 spb:['A separate, paid copy you can go back to. It covers every file, not just the extra ones.','You can restore a single file from the last 14 days. For anything older, you restore the whole site.'],
 prot:['Microsoft charges $0.15 for each GB you protect. If some files do not need a backup, lower this.'],
 azb:['A separate copy kept in a vault. Snapshots alone are not enough, because they sit next to the files.','A second region protects you if a whole Azure location fails, and costs more.'],
 busy:['Pay-as-you-go charges a tiny fee for each read, write and folder listing. Microsoft calls these transactions.','Your file server\'s performance reports can show the real number.'],
 chg:['Azure keeps the old version of changed files as snapshots, so you can go back. More change means more space.'],
 down:['Uploading to Azure is free. Sending files back out to your offices is not, after the first 100 GB each month.'],
 vpn:['A secure tunnel between your office and Azure. Most offices need one to use Azure Files like a normal drive.'],
 pe:['Gives your files a private address inside your Azure network, so office traffic does not use a public one.'],
 tier:['<strong>Pay-as-you-go, hot:</strong> pay for what you store, plus a small fee per read and write. The easiest place to start. Hot and cool tiers exist only here.','<strong>Plus a second region:</strong> the same, with a copy in another part of the country.','<strong>Provisioned v2 (HDD):</strong> you choose the space and speed, and pay for that amount whether you use it or not. No fee per read or write. Microsoft recommends v2 for new shares. It can also be copied to a second region, but this tool does not price that.','<strong>Provisioned v2 (SSD):</strong> the same idea on much faster drives, for databases and demanding apps.','<strong>Provisioned v1:</strong> the older version, where speed is tied to size. It is not offered here because Microsoft recommends v2.'],
 disc:['Promise to use the space for 1 or 3 years and storage gets cheaper. It is sold in blocks of 10 TB, so only full blocks get the discount. It does not lower read, write, backup or network fees, and it does not apply to provisioned v2.'],
 keep:['How far back you want to go. Only the changed files are added each month, not a full copy.'],
 acc:['A storage account is the container that holds your Azure shares. Backup has a small fee for each one. Most companies can start with 1.'],
 sync:['Keeps often-used files on a Windows server in the office, so they open fast. The full set stays in Azure.']};
Object.entries(TIP).forEach(([id,t])=>{const l=$(id).closest('label'),w=document.createElement('div'),b=document.createElement('button'),x=document.createElement('div'),n=l.cloneNode(true);n.querySelectorAll('small,.box').forEach(e=>e.remove());
 w.className='fw';l.replaceWith(w);b.type='button';b.className='tip';b.innerHTML='<span aria-hidden="true">?</span>';b.setAttribute('aria-label','Explain: '+n.textContent.trim());b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls','t-'+id);
 x.className='tipx';x.id='t-'+id;x.hidden=true;x.innerHTML=t.map(p=>`<p>${p}</p>`).join('');w.append(l,b,x);b.onclick=()=>{x.hidden=!x.hidden;b.setAttribute('aria-expanded',String(!x.hidden))}});
const P=[...$('rg').querySelectorAll('input')],ALL=[...F,...P],get=e=>e.type==='checkbox'?e.checked:e.value,set=(e,v)=>{e.type==='checkbox'?e.checked=v===true||v==='true':e.value=v};
const D=Object.fromEntries(ALL.map(e=>[e.id,get(e)]));
const num=e=>{let v=parseFloat(e.value);if(!isFinite(v))v=0;v=Math.max(+(e.min||0),v);return e.max?Math.min(+e.max,v):v};
const read=()=>{const i={};F.forEach(e=>i[e.id]=e.type==='checkbox'?e.checked:e.id==='tier'||e.id==='azb'||e.value==='own'?e.value:e.tagName==='SELECT'?+e.value:num(e));return[i,Object.fromEntries(P.map(e=>[e.id.slice(2),e.value===''?+D[e.id]:num(e)]))]};
const pages=location.hostname.endsWith('.github.io')||['localhost','127.0.0.1'].includes(location.hostname);
const ROWS=[['New licenses','lic'],['Extra SharePoint space','spStore'],['SharePoint archive','spArch'],['Extra OneDrive space','odStore'],['Microsoft 365 backup','mBack'],['Azure Files space','azStore'],['Azure writes and listings','azWr'],['Azure reads','azRd'],['Azure snapshots','azSnap'],['Azure commitment discount','azDisc'],['Azure file details','azMeta'],['Azure second-region copying','azGeo'],['Azure backup','azBack'],['Azure downloads to offices','down'],['Azure VPN','vpn'],['Azure private link','pe'],['Azure File Sync','sync']];
let rep={},checked='December 22, 2026';
const best=O=>{const[t,p]=O[3],z=Math.max(0,1-t-p),mix=[t,p,z].filter(x=>x>1e-4).length>1;return mix?3:t>.99?0:p>.99?1:2};
function whatifs(i,r,k){ // each case is run through the same maths as the main result
 const now=price(i,r,options(i)[k]).total,size=f=>({tb:+(i.tb*f).toFixed(3),down:+(i.down*f).toFixed(3),...(i.busy==='own'?{wrm:+(i.wrm*f).toFixed(3),rdm:+(i.rdm*f).toFixed(3)}:{})}),c=[
 ['Your files grow by 20%',size(1.2)],['Your files double',size(2)],
 ['SharePoint has no free space left',{used:+(1+(i.lic+i.newlic)*.01).toFixed(2)}],
 ['You clean out 20% of files first',size(.8)],
 ...(i.tier==='hot'?[['You keep a copy in a second Azure region',{tier:'grs',azb:i.azb==='none'?'none':'grs'}]]:[]),
 ['You use provisioned v2 instead of pay-as-you-go (confirm this price)',{tier:'v2'}],['You need fast SSD drives',{tier:'ssd'}],
 [i.vpn?'You already have a VPN to Azure':'You need a new VPN to Azure',{vpn:!i.vpn}],
 ...(i.busy===1&&(i.tier==='hot'||i.tier==='grs')?[['Apps read and write four times as much',{busy:4}]]:[]),
 ['Offices open twice as many files from Azure',{down:i.down*2}],
 ...(i.azb!=='none'&&i.keep===0?[['You keep 12 months of older Azure backups',{keep:12}]]:[]),
 ...(i.spb&&!i.prot?[]:[[i.spb?'Another tool backs up SharePoint and OneDrive':'You add Microsoft 365 Backup',{spb:!i.spb}]]),
 [i.azb==='none'?'You add Azure backup':'You skip Azure backup',{azb:i.azb==='none'?'lrs':'none'}]];
 return c.map(([n,x])=>{const j={...i,...x},t=price(j,r,options(j)[k]).total;return{n,x,t,d:t-now}}).filter(w=>Math.abs(w.d)>.5&&!(w.x.tb>1e5));
}
// Which steps and options matter for these files. SharePoint and OneDrive need at least one licensed person.
function needs(i){const[t,p]=options(i)[3],z=1-t-p>1e-4;return{m365:t>1e-4||p>1e-4||i.every,azure:z||i.every}}
const can=(i,o)=>i.lic+i.newlic>0||o[0]+o[1]<=1e-4;
function shown(i){const O=options(i),[t,p]=O[3],pick=best(O),fits=[t>1e-4,p>1e-4,1-t-p>1e-4,pick===3];return ORDER.filter(k=>(fits[k]||i.every&&k<3)&&can(i,O[k]))}
const EXK=['tb','team','growth','lic','down'];let EX=new Set(EXK); // example numbers nobody has changed yet
const guess=v=>v===''?'':String(+(v/15).toFixed(2));let lastTb='',VIEW=null;
function draw(){
 const[i,r]=read(),O=options(i),R=O.map(o=>price(i,r,o)),t=R.map(x=>x.total),gb=i.tb*1000,[ts,ps]=O[3],rest=Math.max(0,1-ts-ps),pick=best(O),mixed=pick===3,M=R[3],SH=shown(i),ready=gb>0&&can(i,O[pick]),ms=SH.some(k=>k!==2),as=SH.some(k=>R[k].az>.5);
 // The suggestion puts files where they work. A cheaper choice is named, not hidden.
 let cheap=[0,2,3].filter(k=>SH.includes(k)).reduce((a,b)=>t[b]<t[a]-.5?b:a,pick);if(t[pick]-t[cheap]<.5)cheap=pick;
 document.querySelectorAll('[data-for]').forEach(s=>s.value=num($(s.dataset.for)));
 $('split').innerHTML=[[ps,'od'],[ts,'sp'],[rest,'az']].map(x=>`<i style="width:${x[0]*100}%;background:var(--${x[1]})"></i>`).join('');
 const pc=x=>Math.round(x*1000)/10+'%';
 $('splitk').innerHTML=`<span><i style="background:var(--od)"></i>OneDrive ${pc(ps)}</span><span><i style="background:var(--sp)"></i>SharePoint ${pc(ts)}</span><span><i style="background:var(--az)"></i>Azure Files ${pc(rest)}</span>`+(i.pers+i.team>100?'<span>That was over 100%, so team files were reduced.</span>':'');
 const res=i.tier==='v2'||i.tier==='ssd';$('prot').disabled=!i.spb;$('keep').disabled=$('acc').disabled=i.azb==='none';$('busy').disabled=res;$('disc').disabled=res;$('busynote').textContent=res?'Not used: this storage type has no fee per read or write.':'Azure charges a little each time a file is read or written.';$('own').hidden=i.busy!=='own'||res;
 let head='Enter how many TB you want to move',body='<button type="button" class="lnk" data-go="files">Add a size</button>';
 if(gb&&!ready){head='Add your Microsoft 365 licenses';body=`You have ${[ts>0&&'team',ps>0&&'personal'].filter(Boolean).join(' and ')} files. ${[ts>0&&'SharePoint',ps>0&&'OneDrive'].filter(Boolean).join(' and ')} only work${ts>0&&ps>0?'':'s'} with licenses. <button type="button" class="lnk" data-go="m365">Add licenses</button> or <button type="button" class="lnk" data-go="files">change your files</button>`}
 if(ready){head=mixed?`Suggested: a mix, about ${usd(t[3])} a month`:`Suggested: ${N[pick]}, about ${usd(t[pick])} a month`;body=(mixed?'It puts each file where it works best.':'It fits the files you described.')+(cheap!==pick?` ${cheap===3?'A mix':'All '+N[cheap]} would cost ${usd(t[pick]-t[cheap])} less a month, but `+(cheap===2?'people could not edit files together.':cheap===0&&rest>1e-4?'apps that need a shared drive may not work.':'files would move away from where they fit best.'):SH.length<2?['',' They are all team files, so nothing else is needed.',' They are all personal files, so nothing else is needed.',' None are team or personal files, so nothing else is needed.'][[1,2,3][pick]]:pick===1?'':' It also costs the least of the shared options.')}
 $('results').className=ready?'':'wait';$('verdict').className=ready?'bar':'bar w';$('everybox').hidden=!i.every&&[0,1,2].every(k=>SH.includes(k));$('spare').hidden=!(ts+ps>1e-4);rail(i);lastTb=$('tb').value;
 $('verdict').innerHTML=ic(ready?'check':'edit')+`<div><h2>${head}</h2><p>${body}</p></div>`;
 const why=['For team files. Apps that need a shared drive may not work.','For personal files only. Not a shared drive.','For apps and shared drives. No editing together.',[[M.od,'OneDrive'],[M.sp,'SharePoint'],[M.az,'Azure Files']].filter(x=>x[0]>.5).map(x=>`${tb(x[0])} in ${x[1]}`).join(', ')||'Each file where it works best'];
 $('cards').innerHTML=SH.map(k=>`<article class="o${k===pick&&gb?' best':''}"><header>${badge(k)}<h3>${k===3?'Mix':'All '+N[k]}</h3></header><div class="v n">${usd(t[k])}</div><span class="m n">a month</span>${gb?`<span class="gb n">$${(t[k]/gb).toFixed(3)} per GB</span><span class="m">storage, backup and fees</span>`:''}<p>${why[k]}</p>${i.now?`<p><strong>${t[k]<=i.now?usd(i.now-t[k])+' less':usd(t[k]-i.now)+' more'}</strong> than today</p>`:''}${gb&&(k===pick||k===cheap&&SH.length>1)?`<div class="tag">${k===pick?'<span>Suggested</span>':'<span class="lo">Lowest shared option</span>'}</div>`:''}</article>`).join('');
 const w=[],LEFT={tb:'file size',team:'team files',growth:'growth',lic:'licenses',down:'downloads'},nd=needs(i),left=Object.keys(LEFT).filter(k=>EX.has(k)&&$(k).value===D[k]&&(k!=='lic'||nd.m365)&&(k!=='down'||nd.azure));
 if(left.length&&!isDemo())w.push(`Still using the example's numbers for: ${left.map(k=>`${LEFT[k]} (${D[k]}${{tb:' TB',lic:'',down:' TB'}[k]??'%'})`).join(', ')}. Change them, or use Start over.`);
 const spMax=Math.max(0,...SH.map(k=>R[k].sp)),azMax=Math.max(0,...SH.map(k=>R[k].az)),lim=res?262144:102400;
 if(spMax>25600)w.push(`One SharePoint site holds 25 TB, so ${tb(spMax)} needs at least ${Math.ceil(spMax/25600)} sites. The price does not change.`);
 if(azMax>lim)w.push(`One Azure file share of this type holds ${res?256:100} TB, so ${tb(azMax)} needs at least ${Math.ceil(azMax/lim)} shares.`);
 if(as&&i.tier==='v2')w.push('The provisioned v2 prices come from a third party. Check them in Microsoft\'s pricing calculator before you rely on this total.');
 if(as&&i.disc>0&&!res&&!SH.some(k=>R[k].azDisc))w.push('The commitment discount is not applied. Microsoft sells it in blocks of 10 TB, and you have less than that.');
 if(M.sp>M.free+.01)w.push(`Your team files need ${tb(M.sp-M.free)} more SharePoint space than you have free. The extra is in the price.`);
 if(M.od>M.odFree+.01)w.push('Personal files are bigger than the OneDrive space your people have. The extra is in the price.');
 if(i.every&&!M.people)w.push('SharePoint and OneDrive are left out of the comparison because you entered no Microsoft 365 licenses.');
 if(ms&&i.newlic>300)w.push('The $7 Business Basic plan stops at 300 people. Larger companies need an Enterprise plan, so change the license price under Prices.');
 if(!i.spb&&ms)w.push('SharePoint and OneDrive backup is off, so those totals leave it out.');
 if(as&&i.old>0&&i.tier!=='hot')w.push('The cheaper price for old Azure files only works with pay-as-you-go in one region, so it is not used here.');
 if(i.azb==='none'&&as)w.push('Azure backup is off, so those totals leave it out.');
 $('warn').hidden=!w.length;$('warn').innerHTML=ic('warn')+`<ul>${w.map(x=>`<li>${x}</li>`).join('')}</ul>`;
 const mx=Math.max(...SH.map(k=>t[k]))||1,G=R.map(x=>[x.lic+x.spStore+x.spArch+x.odStore+x.azStore+x.azDisc,x.use+x.net,x.mBack+x.azBack]);
 $('bars').innerHTML=SH.map(k=>`<div class="h"><span>${N[k]}</span><div role="img" aria-label="Storage and licenses ${usd(G[k][0])}, usage and network ${usd(G[k][1])}, backup ${usd(G[k][2])}">${['c1','c2','c3'].map((c,j)=>`<i style="width:${G[k][j]/mx*100}%;background:var(--${c})" title="${usd(G[k][j])}"></i>`).join('')}</div><b class="n">${usd(t[k])}</b></div>`).join('');
 const meter=(n,need,free,c,note)=>`<div class="meter"><p><span>${n}</span><span class="n">${tb(need)} of ${tb(free)}</span></p><div><i style="width:${free?Math.min(100,need/free*100):need?100:0}%;background:var(--${need>free+.01?'warn':c})"></i></div><span class="m">${need>free+.01?'Over by '+tb(need-free)+'. ':''}${note}</span></div>`;
 $('meters').innerHTML=meter('SharePoint',M.sp,M.free,'sp','Shared by the whole company.')+meter('OneDrive',M.od,M.odFree,'od',`Split across ${M.people.toLocaleString('en-US')} people.`);
 const th=SH.map(k=>`<th>${['Share&shy;Point','One&shy;Drive','Azure Files','Mix'][k]}</th>`).join('');$('lh').innerHTML='<th>Cost</th>'+th;$('fh').innerHTML='<th>Period</th>'+th;
 const td=f=>SH.map(k=>`<td>${usd(f(k))}</td>`).join(''),rows=ROWS.filter(x=>SH.some(k=>Math.abs(R[k][x[1]])>.005));
 $('lines').innerHTML=rows.map(([n,k])=>`<tr><td>${n}</td>${td(o=>R[o][k])}</tr>`).join('')+`<tr class="sum"><td>Total</td>${td(o=>t[o])}</tr>`;
 const months=Array.from({length:36},(_,m)=>O.map(o=>price(i,r,o,(1+i.growth/100)**(m/12)).total)),yr=(k,y)=>months.slice(y*12,y*12+12).reduce((a,b)=>a+b[k],0)+(y?0:i.move*i.tb),tot=k=>yr(k,0)+yr(k,1)+yr(k,2);
 $('fk').innerHTML=SH.map(k=>`<span><i style="background:var(--${COL[k]})"></i>${N[k]}</span>`).join('');
 $('fc').innerHTML=[0,1,2].map(y=>`<tr><td>Year ${y+1}</td>${td(k=>yr(k,y))}</tr>`).join('')+`<tr class="sum"><td>3 years</td>${td(tot)}</tr>`+(i.now?`<tr><td>Saving against today</td>${td(k=>i.now*36-tot(k))}</tr>`:'');
 const wi=whatifs(i,r,pick);
 $('wn').textContent=`Compared with your suggested option, ${mixed?'the mix':N[pick]}, at ${usd(t[pick])} a month.`;
 $('wi').innerHTML=wi.map((x,k)=>`<tr><td>${x.n}</td><td class="${x.d>0?'up':'dn'}">${x.d>0?'+':''}${usd(x.d)}</td><td>${usd(x.t)}</td><td><button type="button" class="btn ghost" data-w="${k}" aria-label="Try: ${esc(x.n)}">Try it</button></td></tr>`).join('');
 const g3=n=>n?'$'+n.toFixed(2):'$0';
 $('pg').innerHTML=perGB(r).map(x=>`<tr><td>${x.name}</td><td>${g3(x.store)}</td><td>${g3(x.back)}</td><td>${g3(x.both)}</td><td>${usd(x.both*1000)}</td><td>${x.extra}</td></tr>`).join('');
 const M3=O.map(o=>gb?maths(i,r,o):[]),pg3=v=>(v<0?'-$':'$')+Math.abs(v/gb).toFixed(3)+' per GB',usd2=v=>v>0&&v<.5?'under $1':usd(v);
 const work=(L,G=['Storage and licenses','Usage and network','Backup'])=>G.map(g=>{const a=L.filter(x=>x.group===g),c=a.reduce((n,x)=>n+x.cost,0);return a.length?`<tr class="grp"><td>${g} <small>${pg3(c)}</small></td><td>${usd(c)}</td></tr>`+a.map(x=>`<tr><td>${x.name}<small>${x.how}</small></td><td>${x.cost===0?'Free':usd2(x.cost)}</td></tr>`).join(''):''}).join('')+(L.length?`<tr class="sum"><td>Total a month <small>${pg3(L.reduce((n,x)=>n+x.cost,0))}, for ${tb(gb)}</small></td><td>${usd(L.reduce((n,x)=>n+x.cost,0))}</td></tr>`:'');
 if(!SH.includes(VIEW))VIEW=null;const vw=VIEW??pick,nm=k=>k===3?'Mix':'All '+N[k];
 $('pickw').innerHTML=SH.length>1?SH.map(k=>`<button type="button" class="btn" data-v="${k}" aria-pressed="${k===vw}">${nm(k)}</button>`).join(''):'';
 $('workn').textContent=`${nm(vw)}: the amount, times Microsoft's price, for every cost.`;$('workt').innerHTML=ready?work(M3[vw]):'';
 const tiles=k=>{const sp=R[k].sp;if(!gb||sp<.5||!M.people)return'';const q=room(i,r,sp),y=q.full/12,T=(a,b,c,h)=>`<div class="tile${h?' hot':''}"><span>${a}</span><b class="n">${b}</b><span>${c}</span></div>`,sz=v=>v<1000?Math.round(v).toLocaleString('en-US')+' GB':tb(v);
  return T('Free space left',sz(q.free),`1 TB + ${q.people.toLocaleString('en-US')} × 10 GB${i.used?`, less ${i.used} TB used`:''}`)+T(q.over?'Over by':'Space to spare',sz(q.over||q.free-sp),q.over?`${usd(R[k].spStore+R[k].spArch)} a month extra`:`after adding ${sz(sp)}`,q.over>0)+T('Extra cost in 12 months',usd(q.costYr)+' a month',`at ${i.growth}% growth`,q.costYr>.5&&!q.over)+T('Runs out of free space',q.over?'Already over':!isFinite(q.full)?'Not growing':q.full<1?'Within a month':q.full<24?`In ${Math.floor(q.full)} month${Math.floor(q.full)===1?'':'s'}`:y>=10?'10+ years':`In about ${Math.floor(y)} years`,q.over?'Extra space is $'+r.spExtra.toFixed(2)+' per GB':'then $'+r.spExtra.toFixed(2)+' per GB')};
 $('room2').innerHTML=ready?tiles(vw):'';const m1=ts>1e-4?(mixed?3:0):i.every?0:-1;$('room1').innerHTML=m1<0?'':tiles(m1);$('roomc').hidden=!$('room1').innerHTML;$('roomn').textContent=m1<0?'':`For the ${tb(R[m1].sp)} that would go to SharePoint.`;
 const fz=mixed?3:2,az3=M3[fz].filter(x=>/^Azure|^Commitment|^Snap|^File|^Writes|^Reads|^Copying|^Downloads|^VPN|^Private/.test(x.name));
 $('feen').textContent=R[fz].az>.5?`For the ${tb(R[fz].az)} that would go to Azure Files${mixed?' in the mix':''}. Per month.`:'None of your files would go to Azure Files.';
 $('fees').innerHTML=R[fz].az>.5?az3.map(x=>`<tr><td>${x.name}<small>${x.how}</small></td><td>${usd2(x.cost)}</td></tr>`).join('')+`<tr class="sum"><td>Azure Files total <small>$${(az3.reduce((n,x)=>n+x.cost,0)/R[fz].az).toFixed(3)} per GB</small></td><td>${usd(az3.reduce((n,x)=>n+x.cost,0))}</td></tr>`:'';
 $('side').innerHTML=`<h2>Your estimate so far</h2>${ready?`<p class="m">${mixed?'Suggested: a mix':'Suggested: '+N[pick]}</p><div class="v n">${usd(t[pick])}</div><p class="m">a month, <strong>$${(t[pick]/gb).toFixed(3)} per GB</strong></p>`:`<p class="m">${gb?'Add your licenses to see a price.':'Add a size to see a price.'}</p>`}${(ready?SH:[]).filter(k=>k!==pick).map(k=>`<p class="ln"><span>${k===3?'Mix':'All '+N[k]}</span><b class="n">${usd(t[k])}</b></p>`).join('')}`;
 $('run').innerHTML=ready?`<small>Estimate so far</small><b class="n">${usd(t[pick])} a month</b>`:'';
 const hit=F.every(f=>String(get(f))===String(D[f.id]))?0:-1;
 $('sample').hidden=hit<0;$('mine').textContent=gb&&hit<0?'Change my numbers':'Start with my numbers';$('demo').textContent=gb&&hit<0?'See my results':'Show me an example';$('sample').innerHTML=ic('edit')+`<div><h2>These are example numbers</h2><p>This is a made-up company with 30 TB and 500 people. <button type="button" class="lnk" data-mine>Use my own numbers</button></p></div>`;
 rep={i,r,R,t,sample:hit>=0,pg:perGB(r),N,ORDER:SH,G,pick,head,body,why,warn:w,rows,months,yr,tot,wi,ready,maths:M3,notes:NOTES,checked,rates:RATES.map(x=>[x[1],r[x[0]],x[4],x[3]]),company:$('co').value.trim(),
  inputs:F.filter(e=>e.id!=='every'&&(needs(i).m365||!$('m365').contains(e))&&(needs(i).azure||!$('azure').contains(e))&&(e.id!=='wrm'&&e.id!=='rdm')||i.busy==='own').map(e=>{const l=e.closest('label'),c=l.cloneNode(true);c.querySelectorAll('small,.box').forEach(x=>x.remove());const u=[...l.querySelectorAll('.box span')].map(x=>x.textContent).map(x=>x==='$'?'US dollars':x).join(' ');return[c.textContent.trim(),e.type==='checkbox'?(e.checked?'Yes':'No'):e.tagName==='SELECT'?e.selectedOptions[0].textContent:num(e),u]})};
 chart();
 if(pages){const q=new URLSearchParams();ALL.forEach(e=>{if(String(get(e))!==String(D[e.id]))q.set(e.id,get(e))});if(q.size&&EX.size&&!isDemo())q.set('ex',[...EX]);try{history.replaceState(history.state,'',q.size?'#'+q:location.pathname)}catch{}}
 window.claude?.hot?.snapshot?.(()=>({...Object.fromEntries(ALL.map(e=>[e.id,get(e)])),ex:[...EX].join()}));
}
function chart(){
 const s=$('line');if(!s.clientWidth||!rep.months)return;const W=s.clientWidth,H=300,L=58,B=28,T=12,mx=Math.max(1,...rep.months.flatMap(v=>rep.ORDER.map(k=>v[k]))),p=10**Math.floor(Math.log10(mx)),step=[.2,.25,.5,1,2,2.5].map(x=>x*p).find(x=>mx/x<=5)||p*2,top=Math.ceil(mx/step)*step,x=m=>L+(W-L-12)*m/35,y=v=>T+(H-T-B)*(1-v/top);
 let h='';for(let v=0;v<=top+1e-6;v+=step)h+=`<line x1="${L}" x2="${W-12}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${L-8}" y="${y(v)+4}" text-anchor="end">${usd(v)}</text>`;
 [0,11,23,35].forEach(m=>h+=`<text x="${x(m)}" y="${H-8}" text-anchor="${m===0?'start':m===35?'end':'middle'}">${m?m+1:'Month 1'}</text>`);
 h+=rep.ORDER.slice().reverse().map(k=>`<polyline fill="none" stroke="var(--${COL[k]})" stroke-width="${k===rep.pick?3.5:2}" points="${rep.months.map((v,m)=>x(m).toFixed(1)+','+y(v[k]).toFixed(1)).join(' ')}"/>`).join('');
 s.setAttribute('viewBox',`0 0 ${W} ${H}`);s.innerHTML=h;
}
let here='start',last='start';
const steps=(i=read()[0])=>{const n=needs(i);return PATH.map(x=>x[0]).filter(p=>!(p in n)||n[p])};
function rail(i){ // only the steps that matter for these files, numbered in order
 const S=steps(i),at=S.indexOf(here),k=PATH.findIndex(x=>x[0]===here),form=k>0&&k<4;
 document.querySelectorAll('#ol button').forEach((b,j)=>{const p=PATH[j][0],n=S.indexOf(p);b.parentNode.hidden=n<0;if(j)b.firstChild.textContent=n;b.parentNode.className=j===k?'on':k>j?'done':'';j===k?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current')});
 $('now1').textContent=form?`Step ${Math.max(1,at)} of ${S.length-2}: ${PATH[k][1]}`:'Results';$('prog').firstChild.style.width=(k===4?100:Math.max(1,at)/(S.length-1)*100)+'%';
 const op=options(i);$('next').disabled=k===4&&!(i.tb>0&&can(i,op[best(op)]));const nx=S[at+1],lab=k===0?'Work out my cost':k===4?'Download PDF':nx==='results'?'See my results':`Next<span class="lg">: ${nx?PATH.find(x=>x[0]===nx)[1]:''}</span>`;if($('next').dataset.l!==lab){$('next').dataset.l=lab;$('next').innerHTML=lab} // redrawing the button mid-click would lose the click
}
function show(p,push=true){
 if((p==='m365'||p==='azure')&&!steps().includes(p))p='files';
 const k=PATH.findIndex(x=>x[0]===p),x=k<0?EXTRA[p]:PATH[k].slice(2);if(k>=0)last=p;here=p;
 [...PATH.map(t=>t[0]),'questions','prices'].forEach(id=>$(id).hidden=id!==p);
 const form=k>0&&k<4;$('inputs').hidden=k<1;document.querySelector('.split2').hidden=!form;
 $('title').textContent=x[0];$('sub').textContent=x[1];
 $('steps').hidden=k<1;rail(read()[0]);
 $('foot').className=k===0?'home':'';$('back').hidden=k===0;$('run').hidden=!form;$('back').textContent=k<0?'Back to '+PATH.find(t=>t[0]===last)[1].toLowerCase().replace('microsoft','Microsoft').replace('azure files','Azure Files'):k===4?'Change my numbers':'Back';
 $('next').hidden=k<0||k===4&&!pages;$('tberr').textContent='';
 if(push){try{history.pushState({p},'',location.href)}catch{}scrollTo(0,0);$('title').focus({preventScroll:true})}chart();
}
const go=d=>{const S=steps(),k=S.indexOf(here);if(here==='files'&&d>0&&!num($('tb'))){$('tberr').textContent='Enter a size first. A rough guess is fine.';$('tb').focus();return}
 show(PATH.every(x=>x[0]!==here)?last:here==='results'&&d<0?'files':k<0?(d<0?'files':'results'):S[k+d])};
// The example is only an example: your own numbers start empty, so nothing made-up stays in your estimate.
const BLANK=['tb','pers','team','growth','lic','down','wrm','rdm'],isDemo=()=>F.every(f=>String(get(f))===String(D[f.id])),fill=()=>F.forEach(e=>set(e,D[e.id])),clear=()=>{fill();BLANK.forEach(k=>$(k).value='')};
const mine=()=>{if(isDemo()){clear();EX.clear()}draw();show('files')};$('mine').onclick=mine;$('sample').addEventListener('click',e=>{if(e.target.closest('[data-mine]'))mine()});
$('demo').onclick=()=>{if(!num($('tb'))){fill();EX=new Set(EXK)}draw();show('results')};
$('next').onclick=()=>here==='results'?$('pdf').click():here==='start'?mine():go(1);$('back').onclick=()=>go(-1);$('home').onclick=()=>show('start');
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)show(b.dataset.go)});
addEventListener('popstate',e=>{show(e.state?.p||'start',false);scrollTo(0,0)});
$('inputs').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('input')&&here!=='results'){e.preventDefault();e.target.blur();go(1)}});
$('df').addEventListener('toggle',chart);new ResizeObserver(chart).observe($('view'));
let tm;const say=t=>{$('msg').textContent=t;clearTimeout(tm);tm=setTimeout(()=>$('msg').textContent='',6000)},copy=async(t,ok)=>{try{await navigator.clipboard.writeText(t);say(ok)}catch{say('Your browser blocked copying.')}};
$('copy').onclick=()=>copy(`${rep.sample?'EXAMPLE NUMBERS, not your company\n':''}Cost per GB, per month (storage + backup)\n${rep.pg.map(x=>`${x.name}: $${x.both.toFixed(2)}`).join('\n')}\n\n${rep.head}\n${rep.body}\n\n`+rep.ORDER.map(k=>`${N[k]}: ${usd(rep.t[k])} a month, ${usd(rep.tot(k))} over 3 years`).join('\n')+`\n\n${rep.pick===3?`Mix: ${rep.why[3]}\n`:''}${rep.warn.length?'Notes: '+rep.warn.join(' ')+'\n':''}Estimate only for ${rep.i.tb} TB, from US list prices. Not a quote. Enterprise agreement pricing and enterprise costs are not included.`,'Summary copied');
$('link').hidden=!pages;$('link').onclick=()=>copy(location.href,'Link copied. It holds the numbers you typed.');
$('reset').onclick=()=>{ALL.forEach(e=>set(e,D[e.id]));clear();EX.clear();$('co').value='';draw();show('files')};
const out=(id,fn,name)=>$(id).onclick=async()=>{const b=$(id);b.disabled=true;say(`Making your ${name} file`);try{await fn(rep);say(`${name} file ready`)}catch(e){console.error(e);say(`Could not make the ${name} file. Please try again.`)}b.disabled=false};
out('xl',exportExcel,'Excel');out('pdf',exportPdf,'PDF');if(!pages){$('xl').hidden=$('pdf').hidden=true;$('copy').classList.add('p')}
$('pickw').onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;VIEW=+b.dataset.v;draw();$('pickw').querySelector('[aria-pressed=true]')?.focus()};
$('wi').onclick=e=>{const b=e.target.closest('[data-w]');if(!b)return;const x=rep.wi[b.dataset.w];Object.entries(x.x).forEach(([k,v])=>set($(k),v));draw();show('results');say('Applied: '+x.n)};
document.querySelectorAll('[data-for]').forEach(s=>s.oninput=()=>{const o=s.dataset.for==='pers'?'team':'pers';$(s.dataset.for).value=s.value;EX.delete('team');if(+s.value+num($(o))>100)$(o).value=100-s.value;draw()});
$('tb').addEventListener('input',()=>{$('tberr').textContent='';if($('down').value===guess(lastTb)){$('down').value=guess($('tb').value);EX.delete('down')}});
EXK.forEach(k=>$(k).addEventListener('input',()=>EX.delete(k)));
$('inputs').onsubmit=e=>e.preventDefault();[...ALL,$('co')].forEach(e=>e.addEventListener('input',draw));
ALL.forEach(e=>{if(e.type==='number')e.addEventListener('change',()=>{if(e.value!=='')e.value=num(e);else if(P.includes(e))e.value=D[e.id];draw()})});
const start=d=>{const h=pages?Object.fromEntries(new URLSearchParams(location.hash.slice(1))):{},s={...(d||{}),...h};if(Object.keys(s).length)EX=new Set((s.ex||'').split(',').filter(k=>EXK.includes(k)));ALL.forEach(e=>{if(e.id in s)set(e,s[e.id]);if(e.tagName==='SELECT'&&e.selectedIndex<0)e.value=D[e.id]});draw();show(!ALL.some(e=>e.id in h)?'start':num($('tb'))?'results':'files',false)};
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data);
// Newer Azure prices, if the weekly update has saved any. The page works without them.
(async()=>{const own=location.hostname.endsWith('.github.io')?`https://raw.githubusercontent.com/${location.hostname.split('.')[0]}/${location.pathname.split('/')[1]}/main/prices.json`:null;
 for(const u of[own,'prices.json'])if(u)try{const q=await fetch(u,{cache:'no-cache'});if(!q.ok)continue;const j=await q.json();
  for(const[k,v]of Object.entries(j.rates)){const e=$('p-'+k);if(e&&typeof v==='number'&&v>0){const same=get(e)===D[e.id];D[e.id]=String(v);if(same)e.value=v}}
  const d=new Date(j.checked+'T12:00:00');if(!isNaN(d)){checked=d.toLocaleDateString('en-US',{day:'numeric',month:'long',year:'numeric'});$('checked').textContent=`Azure prices checked ${checked}. Microsoft 365 prices checked December 22, 2026.`}draw();return}catch{}})();
}
