/* All the maths. No page code in here, so tests can run it on its own. Sizes in GB, money in USD per month. */
const AZF='https://azure.microsoft.com/en-us/pricing/details/storage/files/',AZB='https://azure.microsoft.com/en-us/pricing/details/backup/',ADD='https://learn.microsoft.com/en-us/microsoft-365/commerce/add-storage-space?view=o365-worldwide',CALC='https://azure.microsoft.com/pricing/calculator/',NET='https://www.netsysgroup.com/blog/azure-blob-storage-vs-azure-files-for-business',FEED='Microsoft price list';
const RATES=[
['spExtra','Extra SharePoint space, per GB',.2,ADD,'Microsoft Learn'],
['odExtra','Extra OneDrive space, per GB',.2,ADD,'Microsoft Learn'],
['spArch','SharePoint archive, per GB',.05,'https://learn.microsoft.com/en-us/microsoft-365/archive/archive-faq','Microsoft Learn'],
['spBack','SharePoint and OneDrive backup, per GB',.15,'https://learn.microsoft.com/en-us/microsoft-365/backup/backup-pricing','Microsoft Learn'],
['lic','New Business Basic license, per person',7,'https://www.microsoft.com/en-us/microsoft-365/sharepoint/compare-sharepoint-plans','Microsoft'],
['hot','Azure standard, per GB',.0287,AZF,FEED],
['cool','Azure cool (old files), per GB',.0228,AZF,FEED],
['grs','Azure standard with second region, per GB',.0632,AZF,FEED],
['v2','Reserved space, per GB',.0073,NET,'Third party, confirm'],
['v2io','Reserved speed, per IOPS',.04,NET,'Third party, confirm'],
['v2tp','Reserved speed, per MiB/s',.06,NET,'Third party, confirm'],
['ssd','SSD space, per GB',.10001,CALC,'Microsoft pricing calculator'],
['ssdio','SSD speed, per IOPS over 3,000',.02701,CALC,'Microsoft pricing calculator'],
['ssdtp','SSD speed, per MiB/s over 100',.03942,CALC,'Microsoft pricing calculator'],
['wr','Azure writes and folder listings, per 10,000',.065,AZF,FEED],
['rd','Azure reads and other actions, per 10,000',.0052,AZF,FEED],
['wrG','Azure writes with a second region, per 10,000',.13,AZF,FEED],
['meta','Azure file details (metadata), per GB',.0297,AZF,FEED],
['metaG','File details with a second region, per GB',.0655,AZF,FEED],
['geo','Copying changes to a second region, per GB',.02,'https://azure.microsoft.com/en-in/pricing/details/data-transfers/','Microsoft'],
['azBack','Azure backup, per GB',.041,AZB,FEED],
['azBackG','Azure backup in a second region, per GB',.076,AZB,FEED],
['azFee','Azure backup fee, per storage account over 1 TB',10,AZB,FEED],
['egress','Data leaving Azure, per GB after 100 GB',.087,'https://azure.microsoft.com/en-us/pricing/details/bandwidth/','Microsoft'],
['vpn','VPN gateway (VpnGw1AZ), per month',153.3,'https://azure.microsoft.com/en-us/pricing/details/vpn-gateway/',FEED],
['pe','Private link, per month',7.3,'https://azure.microsoft.com/en-us/pricing/details/private-link/','Confirm in Azure calculator'],
['peGb','Private link, per GB moved',.01,'https://azure.microsoft.com/en-us/pricing/details/private-link/','Confirm in Azure calculator'],
['sync','File Sync, per extra server',5,'https://learn.microsoft.com/en-us/answers/a/1185741','Microsoft forum, confirm']];
const TYPICAL=1/3,META=.0075; // our estimates: million writes (and reads) per TB a month, and file details as a share of size
// The four options, as the share of files that goes to [SharePoint, OneDrive]. The rest goes to Azure Files.
function options(i){const p=Math.min(100,i.pers)/100,t=Math.min(1-p,i.team/100);return[[1,0],[0,1],[0,0],[t,p]]}
function price(i,r,[s,o],scale=1){
  const all=i.tb*1000*scale,sp=all*s,od=all*o,az=Math.max(0,all-sp-od),old=i.old/100,people=i.lic+i.newlic;
  const free=people?Math.max(0,1000+people*10-i.used*1000):0,over=Math.max(0,sp-free),arch=Math.min(over,sp*old);
  const odFree=Math.max(0,i.odq-i.odused)*i.lic+1000*i.newlic; // new Business Basic licenses always get 1 TB, and start empty
  const L={lic:all>0&&s+o>0?i.newlic*r.lic:0,spStore:(over-arch)*r.spExtra,spArch:arch*r.spArch,odStore:Math.max(0,od-odFree)*r.odExtra,mBack:i.spb?(sp+od)*(i.prot??100)/100*r.spBack:0,azStore:0,azWr:0,azRd:0,azSnap:0,azDisc:0,azMeta:0,azGeo:0,azBack:0,down:0,vpn:0,pe:0,sync:0};
  if(az>1e-6){
    const part=az/all,down=i.down*1000*scale*part,chg=az*i.chg/100,g=i.tier==='grs';
    if(i.tier==='v2'||i.tier==='ssd'){ // reserved: no fees per read or write, and snapshots sit in the reserved space
      const all=az+chg,n=Math.ceil(all/262144),p=Math.max(32,all/n); // one share holds 32 to 262,144 GB
      L.azStore=n*(i.tier==='v2'?p*r.v2+Math.min(1000+Math.ceil(.2*p),50000)*r.v2io+Math.min(60+Math.ceil(.02*p),5120)*r.v2tp:p*r.ssd+Math.min(p,99400)*r.ssdio+Math.min(.1*p,10240)*r.ssdtp);
    }else{
      const own=i.busy==='own',wr=own?i.wrm*scale*part:az/1000*TYPICAL*i.busy,rd=own?i.rdm*scale*part:az/1000*TYPICAL*i.busy,cover=gb=>Math.floor(gb/10240)*10240; // commitments are sold in blocks of 10 TB; the rest pays full price
      L.azStore=g?az*r.grs:az*(1-old)*r.hot+az*old*r.cool;
      L.azWr=wr*100*(g?r.wrG:r.wr);L.azRd=rd*100*r.rd;
      L.azSnap=chg*(g?r.grs:r.hot);L.azDisc=-i.disc/100*(g?cover(az+chg)*r.grs:cover(az*(1-old)+chg)*r.hot+cover(az*old)*r.cool);L.azMeta=az*META*(g?r.metaG:r.meta);L.azGeo=g?chg*r.geo:0;
    }
    L.down=Math.max(0,down-100)*r.egress;L.vpn=i.vpn?r.vpn:0;L.pe=i.pe?r.pe+(down+chg)*r.peGb:0;L.sync=Math.max(0,i.sync-1)*r.sync;
    if(i.azb!=='none'){const a=az/i.acc,f=a>=1000?1:a>=100?.6:a>=10?.3:.1;L.azBack=(az+chg*i.keep)*(i.azb==='grs'?r.azBackG:r.azBack)+i.acc*r.azFee*f}
  }
  const total=Object.values(L).reduce((a,b)=>a+b,0);
  return{...L,total,use:L.azWr+L.azRd+L.azSnap+L.azMeta+L.azGeo,net:L.down+L.vpn+L.pe+L.sync,sp,od,az,free,odFree,people};
}
// The working behind a total: amount x price = cost. A test checks that these lines always add up to price().
function maths(i,r,o){
  const x=price(i,r,o),A=[],n=v=>v.toLocaleString('en-US',{maximumFractionDigits:v<10?2:0}),d=v=>'$'+v.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:4});
  const add=(group,name,qty,unit,rate,per,cost=qty*rate,note)=>{if(qty>1e-6)A.push({group,name,how:note||`${n(qty)} ${unit} × ${d(rate)}${per?' '+per:''}`,cost})};
  const gb=(g,name,q,rate)=>add(g,name,q,'GB',rate),S='Storage and licenses',U='Usage and network',B='Backup';
  if(x.total<=0&&!x.sp&&!x.od&&!x.az)return A;
  const old=i.old/100,over=Math.max(0,x.sp-x.free),arch=Math.min(over,x.sp*old);
  if(x.sp+x.od>0)add(S,'New licenses',i.newlic,'people',r.lic);
  gb(S,'SharePoint, inside your free space',x.sp-over,0);gb(S,'SharePoint, extra space',over-arch,r.spExtra);gb(S,'SharePoint archive, old files',arch,r.spArch);
  gb(S,'OneDrive, inside the space people have',Math.min(x.od,x.odFree),0);gb(S,'OneDrive, extra space',Math.max(0,x.od-x.odFree),r.odExtra);
  if(i.spb)gb(B,'Microsoft 365 backup',(x.sp+x.od)*(i.prot??100)/100,r.spBack);
  if(x.az>1e-6){
    const part=x.az/(i.tb*1000),down=i.down*1000*part,chg=x.az*i.chg/100,g=i.tier==='grs';
    if(i.tier==='v2'||i.tier==='ssd'){const v=i.tier==='v2',c=Math.ceil((x.az+chg)/262144),p=Math.max(32,(x.az+chg)/c);
      gb(S,'Azure space you reserve, with room for snapshots',c*p,v?r.v2:r.ssd);
      add(S,'Azure speed you reserve',c*(v?Math.min(1000+Math.ceil(.2*p),50000):Math.min(p,99400)),v?'IOPS':'IOPS over the free 3,000',v?r.v2io:r.ssdio);
      add(S,'Azure throughput you reserve',c*(v?Math.min(60+Math.ceil(.02*p),5120):Math.min(.1*p,10240)),v?'MiB/s':'MiB/s over the free 100',v?r.v2tp:r.ssdtp);
    }else{
      if(g)gb(S,'Azure space, copied to a second region',x.az,r.grs);else{gb(S,'Azure space, hot',x.az*(1-old),r.hot);gb(S,'Azure space, cool (old files)',x.az*old,r.cool)}
      if(x.azDisc)add(S,'Commitment discount',1,'','','',x.azDisc,`${i.disc}% off each full 10 TB block`);
      gb(U,'Snapshots of changed files',chg,g?r.grs:r.hot);gb(U,'File details (names, dates)',x.az*META,g?r.metaG:r.meta);
      const w=g?r.wrG:r.wr,m=v=>v>=1e6?n(v/1e6)+' million':n(v),own=i.busy==='own',wr=(own?i.wrm*part:x.az/1000*TYPICAL*i.busy)*1e6,rd=(own?i.rdm*part:x.az/1000*TYPICAL*i.busy)*1e6;
      add(U,'Writes and folder listings',wr,'','','',x.azWr,`${m(wr)} × ${d(w)} per 10,000`);add(U,'Reads',rd,'','','',x.azRd,`${m(rd)} × ${d(r.rd)} per 10,000`);
      if(g)gb(U,'Copying changes to the second region',chg,r.geo);
    }
    if(down>0)add(U,'Downloads to offices',1,'','','',x.down,down>100?`${n(down-100)} GB × ${d(r.egress)}, after the first 100 GB free`:`${n(down)} GB, inside the free 100 GB`);
    if(i.vpn)add(U,'VPN',1,'','','',x.vpn,'Fixed monthly price');
    if(i.pe)add(U,'Private link',1,'','','',x.pe,`${d(r.pe)} fixed + ${n(down+chg)} GB × ${d(r.peGb)}`);
    if(i.sync>1)add(U,'File Sync',i.sync-1,'extra servers',r.sync);
    if(i.azb!=='none'){const rate=i.azb==='grs'?r.azBackG:r.azBack,q=x.az+chg*i.keep;gb(B,i.azb==='grs'?'Azure backup, copied to a second region':'Azure backup',q,rate);add(B,'Azure backup fee',1,'','','',x.azBack-q*rate,`${n(i.acc)} storage account${i.acc>1?'s':''}, priced by size`)}
  }
  return A;
}
// How the free SharePoint space holds up: now, in a year, and when it runs out.
function room(i,r,sp){
  const people=i.lic+i.newlic,pool=people?1000+people*10:0,free=Math.max(0,pool-i.used*1000),over=Math.max(0,sp-free),g=1+i.growth/100,yr=price(i,r,[sp/(i.tb*1000),0],g);
  const full=over>0?0:sp<=0||g<=1?Infinity:12*Math.log(free/sp)/Math.log(g);
  return{people,pool,free,over,full,cost:Math.max(0,sp-free)*r.spExtra,overYr:Math.max(0,sp*g-free),costYr:yr.spStore+yr.spArch};
}
// The plain answer to "what does a GB cost?": storage, backup, and both together.
function perGB(r){return[
  ['SharePoint, inside your free space',0,r.spBack,'Licenses, if you need more'],
  ['SharePoint, extra space you buy',r.spExtra,r.spBack,'Licenses, if you need more'],
  ['OneDrive, inside each person\'s space',0,r.spBack,'Licenses, if you need more'],
  ['Azure Files, standard',r.hot,r.azBack,'Small usage and network fees'],
  ['Azure Files, old files (cool)',r.cool,r.azBack,'Higher fees to open files'],
  ['Azure Files, with a second region',r.grs,r.azBackG,'Small usage and network fees']
].map(([name,store,back,extra])=>({name,store,back,both:store+back,extra}))}
function forecast(i,r,opt,months){let s=i.move*i.tb;for(let m=0;m<months;m++)s+=price(i,r,opt,(1+i.growth/100)**(m/12)).total;return s}
