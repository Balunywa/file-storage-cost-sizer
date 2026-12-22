// Refreshes prices.json from Microsoft's public Azure price list. Run: node scripts/update-prices.mjs
// SharePoint, OneDrive and Microsoft 365 Backup prices are not in that list. Check those by hand.
import {readFileSync,writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
export const METERS={
  hot:['productName','Files v2','Hot LRS Data Stored',1],
  cool:['productName','Files v2','Cool LRS Data Stored',1],
  grs:['productName','Files v2','Hot GRS Data Stored',1],
  wr:['productName','Files v2','Hot LRS Write Operations',1],
  rd:['productName','Files v2','Hot Read Operations',1],
  wrG:['productName','Files v2','Hot GRS Write Operations',1],
  meta:['productName','Files v2','LRS Metadata',1],
  metaG:['productName','Files v2','GRS Metadata',1],
  azBack:['serviceName','Backup','Azure Files Vaulted LRS Data Stored',1],
  azBackG:['serviceName','Backup','Azure Files Vaulted GRS Data Stored',1],
  azFee:['serviceName','Backup','Azure Files Vaulted Protected Instance',1],
  vpn:['serviceName','VPN Gateway','VpnGw1AZ',730], // priced by the hour; 730 hours in a month
};
export function pick(items,[field,value,meter,times],region){
  const hits=items.filter(i=>i.armRegionName===region&&i[field]===value&&i.meterName===meter&&i.type==='Consumption'&&!i.tierMinimumUnits&&i.currencyCode==='USD');
  const prices=[...new Set(hits.map(i=>i.retailPrice))];
  if(prices.length!==1||!(prices[0]>0))throw new Error(`Expected one price for "${meter}", found ${prices.length}`);
  return +(prices[0]*times).toFixed(6);
}
export function check(key,before,after){ // a big jump is more likely a mistake than a price change
  if(before&&Math.abs(after/before-1)>.5)throw new Error(`${key} moved from ${before} to ${after}. Check it by hand.`);
  return after;
}
async function main(){
  const file=new URL('../prices.json',import.meta.url),old=JSON.parse(readFileSync(file,'utf8')),rates={};
  for(const [key,m] of Object.entries(METERS)){
    const q=`armRegionName eq '${old.region}' and ${m[0]} eq '${m[1]}' and meterName eq '${m[2]}' and priceType eq 'Consumption'`;
    const r=await fetch('https://prices.azure.com/api/retail/prices?$filter='+encodeURIComponent(q));
    if(!r.ok)throw new Error(`Price list answered ${r.status}`);
    rates[key]=check(key,old.rates[key],pick((await r.json()).Items,m,old.region));
  }
  writeFileSync(file,JSON.stringify({checked:new Date().toISOString().slice(0,10),region:old.region,rates},null,2)+'\n');
  console.log(rates);
}
if(import.meta.url===pathToFileURL(process.argv[1]||'').href)await main();
