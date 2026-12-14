(() => {
'use strict';
const scope = document.querySelector('.rf-life-expansion');
if (!scope) return;
const root=scope.querySelector('#progress'), leaves=[...root.querySelectorAll('[data-item]')], nodes=[root,...root.querySelectorAll('.node')];
const key='RF-expansion-eur2-'+scope.dataset.work;const storage=scope.querySelector('#storage');
try{const saved=JSON.parse(localStorage.getItem(key)||'[]');for(const l of leaves)l.checked=Array.isArray(saved)&&saved.includes(l.dataset.item);storage.textContent='このブラウザに進捗を保存します。'}catch{storage.textContent='この環境では進捗を保存できません。';}
const costs=new Map(leaves.map(l=>[l,l.dataset.cost.split(',').map(Number)]));
const num=n=>n.toLocaleString('ja-JP');
function update(persist){for(const node of nodes){const rows=[...node.querySelectorAll('[data-item]')],sel=rows.filter(l=>l.checked), head=node.querySelector(':scope > .node-head');const all=head.querySelector('[data-all]');
 all.checked=sel.length===rows.length;all.indeterminate=sel.length>0&&sel.length<rows.length;
 head.querySelector('[data-status]').textContent=(all.indeterminate?'一部解放済み · ':'')+sel.length+' / '+rows.length+' 解放済み';
 const dl=node.querySelector(':scope > .money');for(let i=0;i<4;i++){const total=rows.reduce((a,l)=>a+costs.get(l)[i],0),rem=rows.reduce((a,l)=>a+(l.checked?0:costs.get(l)[i]),0);dl.querySelector('[data-rem="'+i+'"]').textContent='残 '+num(rem);dl.querySelector('[data-total="'+i+'"]').textContent='総 '+num(total);}
}for(const l of leaves)l.closest('tr').dataset.done=l.checked;
if(persist)try{localStorage.setItem(key,JSON.stringify(leaves.filter(x=>x.checked).map(x=>x.dataset.item)));}catch{storage.textContent='この環境では進捗を保存できません。';}}
root.addEventListener('change',ev=>{const t=ev.target;if(t.matches('[data-all]')){const node=t.closest('.node');for(const l of node.querySelectorAll('[data-item]'))l.checked=t.checked;update(true);}else if(t.matches('[data-item]'))update(true);});
scope.querySelector('#category-select').addEventListener('change',ev=>{for(const node of root.querySelectorAll('.category'))node.hidden=Boolean(ev.target.value&&node.dataset.cat!==ev.target.value)});
scope.querySelector('#reset-all').addEventListener('click',()=>{if(!confirm('この作品の解放済みチェックをすべて解除しますか？'))return;for(const l of leaves)l.checked=false;update(true);});
update(false);

(() => {
const filter=scope.querySelector('#category-select');
const ledger=scope.querySelector('.ledger');
const summary=scope.querySelector('#scope-resources');
const show=scope.querySelector('#show-cost');

const headings=['資金','ポイント','木材','石材'];
function updateScope(){
  const category=[...ledger.querySelectorAll('[data-cat]')].find(el=>el.dataset.cat===filter.value);
  const root=category || ledger;
  const remain=headings.map(()=>0),total=headings.map(()=>0);
  for(const field of root.querySelectorAll('[data-item][data-cost]')){
    field.dataset.cost.split(',').map(Number).forEach((count,i)=>{total[i]+=count;if(!field.checked)remain[i]+=count;});
  }
  summary.querySelector('h2').textContent=(category?filter.value:'全体')+'の残必要資源';
  summary.querySelectorAll('dd strong').forEach((el,i)=>{el.textContent=remain[i].toLocaleString('ja-JP');});
  summary.querySelectorAll('dd small').forEach((el,i)=>{el.textContent='総額 '+total[i].toLocaleString('ja-JP');});
  scope.classList.toggle('r3-totals',show.checked);
}
scope.addEventListener('change',updateScope);
ledger.parentElement.addEventListener('click',()=>queueMicrotask(updateScope));
updateScope();
})();

})();
