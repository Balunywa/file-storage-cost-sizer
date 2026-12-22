/* Excel and PDF downloads. The libraries load only when someone asks for a file. */
const loadOnce={};
function lib(src){return loadOnce[src]??=new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{delete loadOnce[src];no(new Error('Could not load '+src))};document.head.append(s)})}
function save(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),10000)}
function fileName(d,ext){const c=d.company.replace(/[^\p{L}\p{N} _-]/gu,'').replace(/\s+/g,' ').trim();return `${c?c+' ':''}File storage estimate.${ext}`}
const today=()=>new Date().toLocaleDateString('en-US',{day:'numeric',month:'long',year:'numeric'});
const money=n=>(n<-.5?'-$':'$')+Math.abs(Math.round(n)).toLocaleString('en-US');

const NOTICE='ESTIMATE ONLY, NOT A QUOTE. Uses public US list prices. Enterprise agreement, partner and volume pricing is not included. Enterprise costs such as support plans, security tools, staff time, training and tax are not included either.';
async function exportExcel(d){
  await lib('vendor/exceljs.min.js');
  const wb=new ExcelJS.Workbook(),NAVY='FF0B2A4A',SOFT='FFE8F1FC',O=d.ORDER,names=O.map(k=>k===3?'Mix':'All '+d.N[k]),col=j=>'BCDE'[j];
  wb.created=new Date();
  const sheet=(name,widths,title,sub)=>{const s=wb.addWorksheet(name,{views:[{showGridLines:false}],pageSetup:{orientation:'landscape',fitToPage:true,fitToWidth:1,fitToHeight:0}});s.columns=widths.map(width=>({width}));s.addRow([title]).font={size:16,bold:true,color:{argb:NAVY}};s.addRow([sub]).font={color:{argb:'FF566070'}};s.addRow([]);return s};
  const head=(s,cells)=>{const r=s.addRow(cells);r.height=22;r.eachCell((c,n)=>{c.font={bold:true,color:{argb:'FFFFFFFF'}};c.fill={type:'pattern',pattern:'solid',fgColor:{argb:NAVY}};c.alignment={vertical:'middle',horizontal:n>1&&s.nums!==false?'right':'left',wrapText:true}});return r};
  const usd=(r,from=2,to=5,f='$#,##0')=>{for(let c=from;c<=to;c++)r.getCell(c).numFmt=f;return r};
  const total=r=>{r.font={bold:true};r.eachCell(c=>{c.border={top:{style:'medium'}};c.fill={type:'pattern',pattern:'solid',fgColor:{argb:SOFT}}});return r};
  const S=sheet('Summary',[30,18,18,18,18],d.company?`File storage estimate for ${d.company}`:'File storage estimate',`${today()}. US list prices, East US.`);
  const nt=S.addRow([NOTICE]);nt.height=48;S.mergeCells(nt.number,1,nt.number,5);nt.getCell(1).alignment={wrapText:true,vertical:'middle'};nt.getCell(1).font={bold:true,color:{argb:'FF7A4B00'}};nt.getCell(1).fill={type:'pattern',pattern:'solid',fgColor:{argb:'FFFFF5DF'}};S.addRow([]);
  const B=sheet('Breakdown',[34,18,18,18,18],'Cost per month, line by line','Totals add up the lines above them.');
  head(B,['Cost',...names]);const b0=B.rowCount+1;
  d.rows.forEach(([n,k])=>usd(B.addRow([n,...O.map(o=>d.R[o][k])]),2,5,'$#,##0.00'));
  const b1=B.rowCount,sumRow=(s,label,a,z,vals,f)=>total(usd(s.addRow([label,...vals.map((v,j)=>({formula:`SUM(${col(j)}${a}:${col(j)}${z})`,result:v}))]),2,5,f));
  const bt=d.rows.length?sumRow(B,'Total',b0,b1,O.map(o=>d.t[o]),'$#,##0.00').number:0;
  const Mw=sheet('How it adds up',[44,58,18],'How the price adds up','The amount, times the price, for every cost. Per month.');
  O.forEach((k,j)=>{total(Mw.addRow([names[j],'','']));const m0=Mw.rowCount+1;d.maths[k].forEach(x=>{Mw.addRow([x.name,x.how,x.cost]).getCell(3).numFmt='$#,##0.00'});if(d.maths[k].length){const m1=Mw.rowCount,q=Mw.addRow(['Total a month','',{formula:`SUM(C${m0}:C${m1})`,result:d.t[k]}]);q.font={bold:true};q.getCell(3).numFmt='$#,##0.00';const z=Mw.addRow(['Price per GB','',{formula:`C${q.number}/${d.i.tb*1000}`,result:d.t[k]/d.i.tb/1000}]);z.getCell(3).numFmt='$0.000'}Mw.addRow([])});
  const Fc=sheet('Forecast',[16,18,18,18,18,14],'Three-year forecast',`Files grow ${d.i.growth}% a year, a little each month. Prices and license count stay the same.`);
  head(Fc,['Month',...names,'Files (TB)']);const f0=Fc.rowCount+1;
  d.months.forEach((m,n)=>{const r=usd(Fc.addRow([n+1,...O.map(o=>m[o]),d.i.tb*(1+d.i.growth/100)**(n/12)]));r.getCell(1).alignment={horizontal:'left'};r.getCell(O.length+2).numFmt='#,##0.0'});
  const mv=usd(Fc.addRow(['One-time move',...O.map(()=>d.i.move*d.i.tb)])).number,ft=sumRow(Fc,'3-year total',f0,mv,O.map(o=>d.tot(o))).number;
  Fc.views=[{state:'frozen',ySplit:f0-1,showGridLines:false}];
  // summary points at the other sheets
  if(d.sample)S.addRow(['Example numbers, not your company']).font={bold:true,color:{argb:'FF7A4B00'}};
  S.addRow([d.head]).font={size:13,bold:true};S.addRow([d.body]);S.addRow([]);
  head(S,['',...names]);const s1=S.rowCount+1;
  usd(total(S.addRow(['Cost per month',...O.map((o,j)=>bt?{formula:`Breakdown!${col(j)}${bt}`,result:d.t[o]}:0)])));
  usd(S.addRow(['Cost per year at today\'s size',...O.map((o,j)=>({formula:`${col(j)}${s1}*12`,result:d.t[o]*12}))]));
  usd(S.addRow(['3 years, with growth',...O.map((o,j)=>({formula:`Forecast!${col(j)}${ft}`,result:d.tot(o)}))]));
  if(d.i.tb)usd(S.addRow(['Cost per GB, per month',...O.map((o,j)=>({formula:`${col(j)}${s1}/${d.i.tb*1000}`,result:d.t[o]/d.i.tb/1000}))]),2,5,'$0.000');
  if(d.i.now)usd(S.addRow(['Monthly saving against today',...O.map((o,j)=>({formula:`${d.i.now}-${col(j)}${s1}`,result:d.i.now-d.t[o]}))]),2,5,'$#,##0;[Red]-$#,##0');
  const fit=S.addRow(['Good to know',...O.map(o=>d.why[o])]);fit.height=80;fit.eachCell(c=>c.alignment={wrapText:true,vertical:'top'});
  const G=sheet('Cost per GB',[42,14,14,14,16,34],'What does one GB cost?','Per month, at US list prices.');head(G,['Where the file lives','Storage','Backup','Both','1 TB a month, with backup','You may also pay']);d.pg.forEach(x=>{const r=G.addRow([x.name,x.store,x.back]),n=r.number;r.getCell(4).value={formula:`B${n}+C${n}`,result:x.both};r.getCell(5).value={formula:`D${n}*1000`,result:x.both*1000};r.getCell(6).value=x.extra;r.getCell(6).alignment={horizontal:'right'};[2,3,4].forEach(c=>r.getCell(c).numFmt='$0.00##');r.getCell(5).numFmt='$#,##0'});
  if(d.warn.length){S.addRow([]);S.addRow(['Check these']).font={bold:true};d.warn.forEach(w=>S.addRow([w]))}
  S.addRow([]);S.addRow(['To try different numbers, change them in the app and download again.']).font={italic:true,color:{argb:'FF566070'}};
  const W=sheet('What if',[50,20,20],'What if something changes?',`Compared with the suggested option at ${money(d.t[d.pick])} a month.`);head(W,['If this happens','Change a month','New total']);d.wi.forEach(w=>usd(W.addRow([w.n,w.d,w.t]),2,2,'+$#,##0;-$#,##0').getCell(3).numFmt='$#,##0');
  const Y=sheet('Your numbers',[44,34,14],'The numbers you entered','');Y.nums=false;head(Y,['Item','Your answer','Unit']);d.inputs.forEach(x=>Y.addRow(x).getCell(2).alignment={horizontal:'left'});
  const Q=sheet('Prices',[48,14,28,70],'Prices used',`Azure prices checked ${d.checked}. Confirm for your region and contract.`);Q.nums=false;head(Q,['Price','US dollars','Source','Link']);
  d.rates.forEach(([n,v,src,url])=>{const r=Q.addRow([n,v,src,'']);r.getCell(2).numFmt='$#,##0.00##';r.getCell(2).alignment={horizontal:'left'};if(url){r.getCell(4).value={text:url,hyperlink:url};r.getCell(4).font={color:{argb:'FF0B62C4'},underline:true}}});
  Q.addRow([]);Q.addRow(['What is and is not included']).font={bold:true};d.notes.forEach(n=>{const r=Q.addRow([n]);Q.mergeCells(r.number,1,r.number,4);r.height=32;r.getCell(1).alignment={wrapText:true,vertical:'top'}});
  wb.eachSheet(s=>s.eachRow(r=>r.eachCell(c=>{c.font={...c.font,name:'Calibri',size:c.font?.size||11}})));
  save(new Blob([await wb.xlsx.writeBuffer()],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}),fileName(d,'xlsx'));
}

async function exportPdf(d){
  await lib('vendor/jspdf.umd.min.js');await lib('vendor/jspdf.plugin.autotable.min.js');
  const p=new jspdf.jsPDF({unit:'pt',format:'letter'}),W=p.internal.pageSize.getWidth(),H=p.internal.pageSize.getHeight(),X=44,IN=W-2*X,NAVY=[11,42,74],INK=[27,31,36],MUTE=[86,96,112],C=[[36,59,83],[123,147,171],[223,160,33]],O=d.ORDER,names=O.map(k=>k===3?'Mix':d.N[k]);
  let y=0;
  const text=(t,size=10,color=INK,bold=false,gap=4,w=IN,x=X)=>{p.setFont('helvetica',bold?'bold':'normal').setFontSize(size).setTextColor(...color);const l=p.splitTextToSize(String(t),w);p.text(l,x,y+size);y+=l.length*size*1.28+gap};
  const need=h=>{if(y+h>H-56){p.addPage();y=48}},title=(t,h=110)=>{need(h);y+=8;text(t,14,NAVY,true,4)};
  const table=(head,body,o={})=>{p.autoTable({startY:y+2,margin:{left:X,right:X,bottom:56,top:48},head:[head],body,theme:'grid',styles:{font:'helvetica',fontSize:9.5,cellPadding:6,textColor:INK,lineColor:[221,225,231],lineWidth:.5},headStyles:{fillColor:NAVY,textColor:255,halign:'right'},columnStyles:{1:{halign:'right'},2:{halign:'right'},3:{halign:'right'},4:{halign:'right'}},didParseCell:c=>{if(c.section==='head'&&(c.column.index===0||o.left===c.column.index))c.cell.styles.halign='left';if(o.sum&&c.section==='body'&&c.row.index===o.sum-1){c.cell.styles.fontStyle='bold';c.cell.styles.fillColor=[232,241,252]}},...o.x});y=p.lastAutoTable.finalY+12};
  p.setFillColor(...NAVY).rect(0,0,W,84,'F');p.setTextColor(255).setFont('helvetica','bold').setFontSize(20).text('File storage estimate',X,40);p.setFont('helvetica','normal').setFontSize(10.5).text(`${/^[\x20-\xff]+$/.test(d.company)?'Prepared for '+d.company+'. ':''}${today()}. ${d.i.tb.toLocaleString('en-US')} TB of files, growing ${d.i.growth}% a year.`,X,60,{maxWidth:IN});
  y=100;if(d.sample)text('Example numbers, not your company',10.5,[122,75,0],true,6);
  {p.setFont('helvetica','bold').setFontSize(9.5);const l=p.splitTextToSize(NOTICE,IN-20),bh=l.length*12.5+12;p.setFillColor(255,245,223).rect(X,y,IN,bh,'F');p.setTextColor(122,75,0).text(l,X+10,y+16);y+=bh+8}
  text('What does one GB cost, per month?',14,NAVY,true,2);table(['Where the file lives','Storage','Backup','Both','1 TB a month, with backup'],d.pg.map(x=>[x.name,...[x.store,x.back,x.both].map(v=>v?'$'+v.toFixed(2):'$0'),money(x.both*1000)]),{x:{styles:{font:'helvetica',fontSize:9.5,cellPadding:4,textColor:INK,lineColor:[221,225,231],lineWidth:.5}}});text('Azure Files also has usage and network fees. They are included in the totals below.',9.5,MUTE,false,8);
  text(d.head,16,NAVY,true,4);text(d.body,11,INK,false,8);
  table(['',...names],[['Cost per month',...O.map(k=>money(d.t[k]))],...(d.i.tb?[['Cost per GB, per month',...O.map(k=>'$'+(d.t[k]/d.i.tb/1000).toFixed(3))]]:[]),['Cost per year at today\'s size',...O.map(k=>money(d.t[k]*12))],['3 years, with growth',...O.map(k=>money(d.tot(k)))],...(d.i.now?[['Monthly saving against today',...O.map(k=>money(d.i.now-d.t[k]))]]:[])],{sum:1});
  title('Where the money goes',190);
  ['Storage and licenses','Usage and network','Backup'].reduce((x,t,j)=>{p.setFillColor(...C[j]).rect(x,y+2,8,8,'F');p.setFontSize(9).setFont('helvetica','normal').setTextColor(...MUTE).text(t,x+12,y+10);return x+30+p.getTextWidth(t)},X);y+=22;
  const mx=Math.max(...O.map(k=>d.t[k]))||1;O.forEach((k,j)=>{p.setFont('helvetica','normal').setFontSize(10).setTextColor(...INK).text(names[j],X,y+13);let x=X+78;d.G[k].forEach((v,g)=>{const w=v/mx*(IN-150);if(w>.1)p.setFillColor(...C[g]).rect(x,y,w,18,'F');x+=w});p.setFont('helvetica','bold').text(money(d.t[k]),x+7,y+13);y+=27});y+=6;
  title('What each option is for',110);O.forEach((k,j)=>{need(20);p.setFont('helvetica','bold').setFontSize(10).setTextColor(...INK).text(names[j],X,y+10);text(d.why[k],10,INK,false,3,IN-78,X+78)});
  if(d.warn.length){title('Check these',60);d.warn.forEach(w=>{need(24);text('- '+w,10)})}
  if(p.getNumberOfPages()<2){p.addPage();y=40}title('Cost per month, line by line');table(['Cost',...names],[...d.rows.map(([n,k])=>[n,...O.map(o=>money(d.R[o][k]))]),['Total',...O.map(k=>money(d.t[k]))]],{sum:d.rows.length+1});
  title(`How the ${d.pick===3?'mix':d.N[d.pick]} price adds up`,150);table(['Cost','Amount and price','A month'],[...d.maths[d.pick].map(x=>[x.name,x.how.replace(/×/g,'x'),x.cost===0?'Free':x.cost>0&&x.cost<.5?'under $1':money(x.cost)]),['Total',`$${(d.t[d.pick]/d.i.tb/1000).toFixed(3)} per GB`,money(d.t[d.pick])]],{sum:d.maths[d.pick].length+1,left:1,x:{columnStyles:{1:{halign:'left'},2:{halign:'right'}},styles:{font:'helvetica',fontSize:9,cellPadding:4,textColor:INK,lineColor:[221,225,231],lineWidth:.5}}});
  title('What to budget');table(['Period',...names],[...[0,1,2].map(n=>['Year '+(n+1),...O.map(k=>money(d.yr(k,n)))]),['3 years',...O.map(k=>money(d.tot(k)))]],{sum:4});
  if(d.wi.length){title('What if something changes?',150);table(['If this happens','Change a month','New total'],d.wi.map(w=>[w.n,(w.d>0?'+':'')+money(w.d),money(w.t)]))}
  title('The numbers behind this estimate',150);table(['Item','Your answer'],d.inputs.map(x=>[x[0],`${typeof x[1]==='number'?x[1].toLocaleString('en-US'):x[1]} ${x[2]}`.trim()]),{x:{columnStyles:{1:{halign:'left'}},headStyles:{fillColor:NAVY,textColor:255,halign:'left'},styles:{font:'helvetica',fontSize:9,cellPadding:4,textColor:INK}}});
  title('Prices used',150);text(`US list prices for East US. Azure prices checked ${d.checked}. Confirm for your region and contract.`,9.5,MUTE);table(['Price','US dollars','Source'],d.rates.map(x=>[x[0],'$'+x[1].toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:4}),x[2]]),{x:{styles:{font:'helvetica',fontSize:9,cellPadding:4,textColor:INK},columnStyles:{1:{halign:'right'},2:{halign:'left'}}},left:2});
  title('What is and is not included',90);d.notes.forEach(n=>{need(36);text('- '+n,9.5)});
  const n=p.getNumberOfPages();for(let k=1;k<=n;k++){p.setPage(k);p.setFont('helvetica','normal').setFontSize(8.5).setTextColor(...MUTE);p.text('Estimate only, not a quote. Enterprise pricing and costs not included. Not made or endorsed by Microsoft.',X,H-28);p.text(`Page ${k} of ${n}`,W-X,H-28,{align:'right'})}
  save(p.output('blob'),fileName(d,'pdf'));
}
