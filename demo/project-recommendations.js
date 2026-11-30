'use strict';
// Local demo matching; no model requests and no writes to project registers.
const mpState={seed:'',region:'全部',strategy:'industry',result:null};
const mpTerms=['芯片','半导体','集成电路','机器人','人工智能','算力','软件','工业','医疗','诊断','生物','新能源','材料','通信','传感','制造','平台'];
function mpProjects(){const seen=new Map();for(const d of dxDeals){const name=dxDealCompany(d.name);if(!seen.has(name))seen.set(name,d)}return [...seen.values()]}
function mpRank(seed,region,strategy){
  const text=d=>String(d.summary||'');const tags=d=>mpTerms.filter(t=>text(d).includes(t));
  const a=tags(seed),industry=dxIndustry(seed.sector||'');
  return mpProjects().filter(d=>dxDealCompany(d.name)!==dxDealCompany(seed.name)&&(region==='全部'||d.region===region)).map(d=>{
    const b=tags(d),common=a.filter(t=>b.includes(t));
    const same=industry!=='其他科技与服务'&&industry===dxIndustry(d.sector||'');
    const iw=strategy==='technology'?30:70,tw=100-iw;
    const score=(same?iw:0)+Math.round(tw*common.length/Math.max(1,new Set([...a,...b]).size));
    return {id:d.id,name:dxDealCompany(d.name),region:d.region,sector:d.sector,score,reasons:[same?'同属'+industry:'产业方向不同',common.length?'共同业务关键词：'+common.join('、'):'业务摘要暂无共同关键词']};
  }).filter(d=>d.score>=25).sort((a,b)=>b.score-a.score||a.name.localeCompare(b.name,'zh-CN')).slice(0,8);
}
function mpOpen(){
  const projects=mpProjects();if(!projects.some(d=>d.id===mpState.seed))mpState.seed=projects[0]?.id||'';
  const options=(values,current)=>values.map(([id,name])=>`<option value="${dxE(id)}" ${id===current?'selected':''}>${dxE(name)}</option>`).join('');
  openModal('相似项目推荐',`<form id="mpForm"><p>① 选择参照项目 → ② 设置推荐范围 → ③ 查看推荐理由和项目档案</p><div class="dx-report-form"><label>参照项目<select name="seed" required>${options(projects.map(d=>[d.id,dxDealCompany(d.name)]),mpState.seed)}</select></label><label>候选区域<select name="region">${options([['全部','全部区域'],...dxRegions.map(r=>[r.id,r.city])],mpState.region)}</select></label><label>匹配侧重<select name="strategy">${options([['industry','同赛道优先'],['technology','相似技术与产品优先']],mpState.strategy)}</select></label><button type="submit">生成推荐清单</button></div><p>本地规则演示，匹配产业及业务摘要关键词；仅检索现有演示项目库。项目档案不代表已完成投资，相似度不代表投资价值。</p></form><div id="mpResults" aria-live="polite">${mpState.result===null?'选择参照后生成推荐。':mpResults()}</div>`,'项目研究');
}
function mpResults(){return mpState.result.length?mpState.result.map(r=>`<article class="field" style="margin-top:12px"><b>${dxE(r.name)}</b><p>${dxE(dxName(r.region))} · ${dxE(r.sector)} · 资料相似度 ${r.score}/100</p><p>${r.reasons.map(dxE).join('；')}</p><p>下一步核查：产品与客户验证、团队、融资阶段及财务材料。</p><button class="dx-outline" data-mp-project="${dxE(r.id)}">查看项目档案 ↗</button></article>`).join(''):'当前范围暂无达到匹配条件的候选，可扩大区域范围或切换匹配侧重。'}
document.addEventListener('click',e=>{if(e.target.closest('[data-mp-action="open"]')){mpState.result=null;mpState.seed=dx.dealId||mpState.seed;mpOpen()}const b=e.target.closest('[data-mp-project]');if(b){closeModal();dx.dealId=b.dataset.mpProject;dxNavigate('projects')}});
document.addEventListener('submit',e=>{if(e.target.id!=='mpForm')return;e.preventDefault();const data=new FormData(e.target),seed=mpProjects().find(d=>d.id===data.get('seed'));if(!seed)return;mpState.seed=seed.id;mpState.region=data.get('region');mpState.strategy=data.get('strategy');mpState.result=mpRank(seed,mpState.region,mpState.strategy);document.getElementById('mpResults').innerHTML=mpResults()});
document.addEventListener('change',e=>{if(e.target.closest('#mpForm')){mpState.result=null;document.getElementById('mpResults').textContent='条件已修改，请重新生成推荐。'}});
