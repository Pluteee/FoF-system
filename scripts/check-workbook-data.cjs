const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),dir=path.join(root,'demo');
const hosts={};
const ctx=vm.createContext({labels:{},renderers:{},sourceFunds:[],window:{},localStorage:{getItem(){return null}},document:{addEventListener(){},getElementById(){return null}},escapeHTML:s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;'),host:id=>hosts[id]??=( {innerHTML:''})});
const read=f=>fs.readFileSync(path.join(dir,f),'utf8'),run=s=>vm.runInContext(s,ctx);
for(const f of ['source-data.js','scenario-data.js','internal-profile.js'])run(read(f));
run(read('experience.js').replace(/renderDxDashboard\(\);\s*$/,''));
assert.equal(run('sourceWorkbook.asOf'),'2026-07-10');
assert.equal(run('dxRegionFunds("shenzhen").length'),34);
assert.equal(run('dxRegionDeals("shenzhen").length'),38);
assert.equal(run('dxPaths.some(p=>p.region==="shenzhen")'),false);
assert.equal(run('Object.keys(demoScenario.fundPerformance).some(id=>id.startsWith("SF"))'),false);
assert.equal(run('demoScenario.fundExits.some(p=>p.fundId.startsWith("SF"))'),false);
assert.equal(run('dxFundStage(dxFunds[0])'),'阶段待补');
assert.equal(run('dxDealMeta(dxDeals[0]).valuation'),null);
assert.equal(run('dxMoney(null)'),'待补充');
run('dx.fundRegion="shenzhen";dx.dealRegion="shenzhen";renderDxFunds();renderDxDeals();');
for(const [kind,key] of [['funds','funds'],['deals','projects']]){
  const records=run(`sourceWorkbook.${kind}`);
  for(const record of records){assert(hosts[key].innerHTML.includes(ctx.escapeHTML(record.name)),record.id);assert.equal(record.row,Number(record.id.slice(2))+2)}
}
const html=read('index.html');let scripts='';
for(const match of html.matchAll(/<script\b[^>]*src="([^"?]+)[^"]*"[^>]*><\/script>/g))scripts+='\n'+read(match[1]);
new vm.Script(scripts);
assert(read('index.html').indexOf('internal-profile.js')<read('index.html').indexOf('experience.js'));
assert.equal(run('sourceWorkbook.kind'),'workbook');
console.log('Internal workbook records, source rows, list rendering, missing-data handling, scenario separation, storage scope and shared script syntax verified.');
