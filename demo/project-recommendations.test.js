const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const ctx=vm.createContext({document:{addEventListener(){}},dxDeals:[
 {id:'a',name:'参照',region:'sz',sector:'软件',summary:'工业软件平台'},
 {id:'a2',name:'参照（第二轮）',region:'sz',sector:'软件',summary:'工业软件平台'},
 {id:'b',name:'候选',region:'sh',sector:'软件',summary:'工业软件平台'},
 {id:'c',name:'不相关',region:'sz',sector:'医疗',summary:'诊断'},
 {id:'b2',name:'候选（第二轮）',region:'sh',sector:'软件',summary:'工业软件平台'}
],dxDealCompany:s=>s.replace(/（第二轮）$/,''),dxIndustry:s=>s});
vm.runInContext(fs.readFileSync(__dirname+'/project-recommendations.js','utf8'),ctx);
const run=s=>vm.runInContext(s,ctx);
assert.equal(run('mpProjects().length'),3);
assert.equal(run("mpRank(dxDeals[0],'全部','industry').length"),1);
assert.equal(run("mpRank(dxDeals[0],'全部','industry')[0].score"),100);
assert.equal(run("mpRank(dxDeals[0],'sz','industry').length"),0);
assert.equal(run("mpRank(dxDeals[0],'全部','technology')[0].id"),'b');
assert.equal(run('dxDeals.length'),5);
const experience=fs.readFileSync(__dirname+'/experience.js','utf8');
assert(!experience.includes('window.nrDashboardPanel?.()'));
const html=fs.readFileSync(__dirname+'/index.html','utf8');
assert(html.includes('data-view="linkage"'));
assert(html.includes('id="linkage" class="view section-hidden"'));
assert.equal((html.match(/src="project-recommendations.js/g)||[]).length,1);
console.log('Recommendation deduplication, self exclusion, regional scope, ranking and navigation wiring passed.');
