'use strict';
demoScenario.paths=demoScenario.paths.filter(p=>p.region!=='shenzhen');
demoScenario.updates=demoScenario.updates.filter(p=>p.region!=='shenzhen');
demoScenario.fundExits=demoScenario.fundExits.filter(p=>!p.fundId.startsWith('SF'));
for(const id of Object.keys(demoScenario.fundPerformance))if(id.startsWith('SF'))delete demoScenario.fundPerformance[id];
sourceFunds.splice(0,sourceFunds.length,...sourceWorkbook.funds.map(f=>({...f,id:f.id.replace('SF','F'),district:f.place,source:sourceWorkbook.fileName,confidence:'原始Excel逐行导入'})));
