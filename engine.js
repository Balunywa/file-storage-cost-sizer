/* All the maths. No page code in here, so tests can run it on its own. Sizes in GB, money in USD per month. */
const AZF='https://azure.microsoft.com/en-us/pricing/details/storage/files/',AZB='https://azure.microsoft.com/en-us/pricing/details/backup/',ADD='https://learn.microsoft.com/en-us/microsoft-365/commerce/add-storage-space?view=o365-worldwide',NET='https://www.netsysgroup.com/blog/azure-blob-storage-vs-azure-files-for-business',LUC='https://www.lucidity.cloud/feeds/blog/azure-file-share-premium-pricing',FEED='Microsoft price list';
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
['ssd','SSD space, per GB',.1001,LUC,'Third party, confirm'],
['ssdio','SSD speed, per IOPS over 3,000',.0271,LUC,'Third party, confirm'],
['ssdtp','SSD speed, per MiB/s over 100',.0395,LUC,'Third party, confirm'],
['use','Read, write and snapshot allowance, per TB',4,'','Our estimate'],
['azBack','Azure backup, per GB',.041,AZB,FEED],
['azBackG','Azure backup in a second region, per GB',.076,AZB,FEED],
['azFee','Azure backup fee, per storage account over 1 TB',10,AZB,FEED],
['egress','Data leaving Azure, per GB after 100 GB',.087,'https://azure.microsoft.com/en-us/pricing/details/bandwidth/','Microsoft'],
['vpn','VPN gateway (VpnGw1AZ), per month',153.3,'https://azure.microsoft.com/en-us/pricing/details/vpn-gateway/',FEED],
['sync','File Sync, per extra server',5,'https://learn.microsoft.com/en-us/answers/a/1185741','Microsoft forum, confirm']];
// The four options, as the share of files that goes to [SharePoint, OneDrive]. The rest goes to Azure Files.
function options(i){const p=Math.min(100,i.pers)/100,t=Math.min(1-p,i.team/100);return[[1,0],[0,1],[0,0],[t,p]]}
function price(i,r,[s,o],scale=1){
  const all=i.tb*1000*scale,sp=all*s,od=all*o,az=Math.max(0,all-sp-od),old=i.old/100,people=i.lic+i.newlic;
  const free=Math.max(0,1000+people*10-i.used*1000),over=Math.max(0,sp-free),arch=Math.min(over,sp*old);
  const odFree=Math.max(0,i.odq-i.odused)*people;
  const L={lic:all>0&&s+o>0?i.newlic*r.lic:0,spStore:(over-arch)*r.spExtra,spArch:arch*r.spArch,odStore:Math.max(0,od-odFree)*r.odExtra,azStore:0,use:0,net:0,mBack:i.spb?(sp+od)*r.spBack:0,azBack:0};
  if(az>1e-6){
    const down=i.down*1000*scale*az/all,res=i.tier==='v2'||i.tier==='ssd';
    if(i.tier==='v2')L.azStore=az*r.v2+Math.min(1000+Math.ceil(.2*az),50000)*r.v2io+Math.min(60+Math.ceil(.02*az),5120)*r.v2tp;
    else if(i.tier==='ssd')L.azStore=az*r.ssd+Math.min(az,99400)*r.ssdio+Math.min(.1*az,10240)*r.ssdtp;
    else L.azStore=(i.tier==='grs'?az*r.grs:az*(1-old)*r.hot+az*old*r.cool)*(1-i.disc/100);
    if(!res)L.use=az/1000*r.use*i.busy*(i.tier==='grs'?2:1); // writes cost twice as much with a second region
    L.net=Math.max(0,down-100)*r.egress+(i.vpn?r.vpn:0)+Math.max(0,i.sync-1)*r.sync;
    if(i.azb!=='none'){const a=az/i.acc,part=a>=1000?1:a>=100?.6:a>=10?.3:.1;L.azBack=az*(i.azb==='grs'?r.azBackG:r.azBack)+i.acc*r.azFee*part}
  }
  const total=Object.values(L).reduce((a,b)=>a+b,0);
  return{...L,total,sp,od,az,free,odFree,people};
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
