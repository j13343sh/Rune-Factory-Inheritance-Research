(() => {
'use strict';
const scope = document.querySelector('.rf-life-friendship');
if (!scope) return;
const values = JSON.parse(scope.querySelector('[data-life-values]').textContent);
const residentLookup = scope.querySelector('#resident .gift-filter');
if (residentLookup) {
  const filters = residentLookup.querySelector('.resident-filters');
  const viewport = residentLookup.querySelector('.resident-scroll');
  const pan = residentLookup.querySelector('.resident-pan');
  const [left, right] = pan.querySelectorAll('button');

  for (const picker of filters.querySelectorAll('.picker')) {
    const trigger = picker.querySelector('summary');
    const close = () => {
      picker.open = false;
      trigger.focus();
    };
    trigger.addEventListener('click', () => {
      for (const other of filters.querySelectorAll('.picker[open]')) {
        if (other !== picker) other.open = false;
      }
    });
    picker.querySelector('[data-close-picker]').addEventListener('click', close);
    picker.addEventListener('keydown', event => {
      if (event.key === 'Escape' && picker.open) {
        event.preventDefault();
        close();
      }
    });
    picker.addEventListener('focusout', event => {
      if (event.relatedTarget && !picker.contains(event.relatedTarget)) picker.open = false;
    });
    document.addEventListener('click', event => {
      if (picker.open && !picker.contains(event.target)) picker.open = false;
    });
  }

  function updatePan() {
    const limit = viewport.scrollWidth - viewport.clientWidth;
    pan.hidden = limit <= 1;
    left.setAttribute('aria-disabled', String(viewport.scrollLeft <= 1));
    right.setAttribute('aria-disabled', String(viewport.scrollLeft >= limit - 1));
  }
  pan.addEventListener('click', event => {
    const button = event.target.closest('[data-resident-pan]');
    if (!button || button.getAttribute('aria-disabled') === 'true') return;
    const pinnedWidth = viewport.querySelector('thead th').offsetWidth;
    viewport.scrollBy(Number(button.dataset.residentPan) * (viewport.clientWidth - pinnedWidth), 0);
  });
  filters.addEventListener('change', () => { viewport.scrollTop = 0; });
  filters.addEventListener('click', event => {
    if (event.target.matches('[data-clear]')) viewport.scrollTop = 0;
  });
  viewport.addEventListener('scroll', updatePan, { passive: true });
  new ResizeObserver(updatePan).observe(viewport);
  updatePan();
}

scope.querySelectorAll('.filter').forEach(box=>{const input=box.querySelector('input'), rows=[...box.querySelectorAll('tbody tr')];function run(){const q=input.value.trim().normalize('NFKC').toLowerCase();let n=0;for(const r of rows){r.hidden=!r.textContent.normalize('NFKC').toLowerCase().includes(q);if(!r.hidden)n++}box.querySelector('[role=status]').textContent=n+'件'}input.addEventListener('input',run);run()});scope.querySelectorAll('.switch').forEach(select=>{function show(){for(const id of select.value.split('|')){const box=select.parentElement.parentElement;for(const e of box.querySelectorAll('[data-view]'))e.hidden=e.dataset.view!==id}}select.addEventListener('change',show);show()});scope.querySelectorAll('.gift-filter').forEach(box=>{const norm=s=>s.normalize('NFKC').toLowerCase().trim();const rows=[...box.querySelectorAll('tbody tr')];const material=box.dataset.mode==='material';function run(){const resident=[...box.querySelectorAll('[data-resident]:checked')].map(x=>x.value);const gift=[...box.querySelectorAll('[data-gift]:checked')].map(x=>norm(x.value));for(const picker of box.querySelectorAll('.picker')){const n=picker.querySelectorAll('input:checked').length;picker.querySelector('[data-count]').textContent=n?n+'件選択':'すべて'}const ingredient=norm(box.querySelector('[data-ingredient]')?.value||'');let n=0;for(const row of rows){const c=row.cells;const names=material?[...c[2].querySelectorAll('.chip')].map(x=>x.textContent.trim()):[c[0].textContent.trim()];const gifts=material?[c[1].textContent]:[c[1],c[2],c[3]].flatMap(x=>[...x.querySelectorAll('.chip')].map(y=>y.textContent));const ingredients=material?c[0].textContent+' '+c[4].textContent:'';row.hidden=!!((resident.length&&!names.some(x=>resident.includes(x)))||(gift.length&&!gifts.some(x=>gift.includes(norm(x))))||(ingredient&&!norm(ingredients).includes(ingredient)));if(!row.hidden)n++}box.querySelector('[role=status]').textContent=n+'件'}box.addEventListener('input',run);box.addEventListener('change',run);box.addEventListener('click',event=>{if(event.target.matches('[data-clear]')){for(const x of event.target.closest('.picker').querySelectorAll('input:checked'))x.checked=false;run()}});run()});const buy=scope.querySelector('#buy');if(buy){function updateBuy(){const stock=Math.max(0,Math.floor(Number(buy.querySelector('#stock').value)||0));const deficit=Math.max(0,1-stock);const price=Number(buy.querySelector('#gift-choice').value);buy.querySelector('#buy-result').textContent='製作 1個 ／ 材料必要 1個 ／ 購入 '+deficit+'個 ／ 材料購入費 '+deficit*price+' G'}buy.addEventListener('input',updateBuy);buy.querySelector('#gift-choice').addEventListener('change',()=>{buy.querySelector('#stock').value=0;updateBuy()});updateBuy();}const material=scope.querySelector('#material-kind'), tool=scope.querySelector('#utensil-kind'), groups=[...scope.querySelectorAll('.ingredient')];
function catalog(){let n=0;for(const group of groups){let shown=0;for(const tr of group.querySelectorAll('tbody tr')){tr.hidden=Boolean(tool.value && tool.value!==tr.dataset.tool);if(!tr.hidden)shown++}group.hidden=Boolean(material.value&&material.value!==group.dataset.ingredient)||!shown;if(!group.hidden)n+=shown}scope.querySelector('#catalog-count').textContent=n+'明細';}material.addEventListener('change',catalog);tool.addEventListener('change',catalog);catalog();
const choice=scope.querySelector('#plan-choice');if(choice){const stock=scope.querySelector('#plan-stock');function prep(){const [food,tool,ingredient,price]=[['だんご','蒸し器','だんご粉',100],['ホットチョコレート','なべ','チョコレート',400]][choice.value];const buy=Math.max(0,1-Math.max(0,Math.floor(Number(stock.value)||0)));for(const group of groups){const sum=group.querySelector('[data-plan-total]');if(sum)sum.textContent=Number(group.dataset.ingredient===ingredient)}scope.querySelector('#plan-output').textContent=ingredient+' 小計1個 ／ '+food+' 1個（'+tool+'） ／ 購入 '+buy+'個・'+price*buy+' G';}choice.addEventListener('change',()=>{stock.value=0;prep()});stock.addEventListener('input',prep);prep();}

(() => {
const q = (s, root = scope) => root.querySelector(s);
const all = (s, root = scope) => [...root.querySelectorAll(s)];
const classes = ['大好物','好物','普通'];
const defs = values.defs;
const acquired = new Set(['イチゴの種','ジャガイモの種','木材','石材','ワイン','ワカサギ','エメラルド','オリハルコン','ドラゴンの牙','雷鳥の羽','魔人の角','ドクロ水晶','カブの種','鉄','クズ鉄','アンブロシアのイバラ','金剛花']);
const rows = all('#resident tbody tr').flatMap(tr => classes.map((kind,i) => ({
  name:tr.cells[0].textContent.trim(),kind,
  gifts:[...new Set(all('.chip',tr.cells[i+1]).map(el=>el.textContent.trim()).filter(Boolean))]
}))).filter(x=>x.gifts.length);
const selections = new Map();
const candidate = new Map();
const increment = (map,key,n) => map.set(key,(map.get(key)||0)+n);
const escape = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ordinary = q('#ordinary-choice');
const giftContainer = q('#gift-choices');
const ordinaryGifts=['カブの種','カブの酢漬け','おにぎり'];
for(const gift of ordinaryGifts) ordinary.add(new Option(gift,gift));
ordinary.value='カブの種';
const higherRanks=new Map();
for(const row of rows.filter(row=>row.kind!=='普通')){
  if(!higherRanks.has(row.name)) higherRanks.set(row.name,new Set());
  for(const gift of row.gifts) higherRanks.get(row.name).add(gift);
}
for (const [i,row] of rows.entries()) {
  for (const gift of row.gifts) {
    if(!candidate.has(gift)) candidate.set(gift,new Map());
    const byClass = candidate.get(gift);
    if(!byClass.has(row.kind)) byClass.set(row.kind,new Set());
    byClass.get(row.kind).add(row.name);
  }
  if(row.gifts.length < 2) continue;
  const field = document.createElement('fieldset');
  field.innerHTML = '<legend>'+escape(row.name)+' · '+row.kind+'</legend>';
  for(const gift of row.gifts) {
    const label = document.createElement('label');
    const input = document.createElement('input');
    Object.assign(input,{type:'radio',name:'gift-'+i,value:gift});
    input.addEventListener('change',()=>{selections.set(i,gift);if(row.kind==='普通') ordinary.value='';render();});
    label.append(input,gift);
    field.append(label);
  }
  giftContainer.append(field);
}
const dishMaps = all('.ingredient tr[data-tool]').map(tr=>({
  tr,gift:tr.cells[0].textContent.trim(),groups:all('.group',tr)
}));
const renderTable = (head,entries) => '<div class="scroll r3-scroll"><table><thead><tr>'+
  head.map(v=>'<th scope="col">'+escape(v)+'</th>').join('')+'</tr></thead><tbody>'+
  entries.map(([title,...values])=>'<tr><th scope="row">'+escape(title)+'</th>'+
    values.map(v=>'<td>'+escape(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
const list = (map) => [...map].sort(([a],[b])=>a.localeCompare(b,'ja'));
const supplyData = values.supplyData;
const purchases = new Map();
function initialPurchase(item,data){
  const buyByDefault=item==='カブの種'||materialCategory(item)==='雑貨・調味料';
  const index=buyByDefault?data.paths.findIndex(([seller])=>seller.includes('雑貨店')):-1;
  return {route:index<0?'':String(index),count:0,price:data.paths[index]?.[1]??null,followNeed:true};
}
const materialCategories = values.materialCategories;
const materialOrder = values.materialOrder;
function materialCategory(item){
  return materialCategories[item]||(item.endsWith('の種')?'種':'その他');
}
function renderMaterialGroups(materials){
  if(!materials.size) return '<p>集計できる材料がありません。</p>';
  const groups = new Map(materialOrder.map(category=>[category,[]]));
  for(const [item,n] of list(materials)){
    const category=materialCategory(item);
    groups.get(category).push([item,n]);
  }
  return '<div class="rf-tool-plan">'+[...groups].filter(([,items])=>items.length).map(([category,items])=>
    '<section class="rf-tool"><h4>'+escape(category)+'</h4><ul>'+
    items.map(([item,n])=>'<li><span>'+escape(item)+'</span><strong>'+n+'個</strong></li>').join('')+
    '</ul></section>').join('')+'</div>';
}
function renderTools(cooking,gifts){
  const groups=new Map();
  for(const [dish,count] of list(cooking)){
    const tool=defs[dish][0];
    if(!groups.has(tool)) groups.set(tool,[]);
    groups.get(tool).push([dish,count]);
  }
  q('#plan-tools').innerHTML='<div class="rf-tool-plan">'+list(groups).map(([tool,items])=>{
    const total=items.reduce((sum,[,n])=>sum+n,0);
    const details=items.map(([dish,count])=>{
      const direct=gifts.get(dish)||0;
      return [dish,direct,count-direct];
    });
    return '<section class="rf-tool"><h4>'+escape(tool)+' <span>'+total+'個</span></h4><ul>'+
      items.map(([dish,n])=>'<li><span>'+escape(dish)+'</span><strong>'+n+'個</strong></li>').join('')+
      '</ul><details><summary>配布・中間料理の内訳</summary>'+
      renderTable(['料理','配布分','中間料理分'],details)+'</details></section>';
  }).join('')+'</div>';
}
function renderSupply(materials,gifts,seedReserve){
  const needs=new Map(materials);
  for(const [gift,n] of gifts){
    if(!defs[gift]&&(acquired.has(gift)||supplyData[gift]?.direct)) increment(needs,gift,n);
  }
  if(seedReserve) increment(needs,'カブの種',seedReserve);
  const parent=q('#procurement-list');
  const openNames=new Set(all('details[open]',parent).map(el=>el.dataset.name));
  parent.replaceChildren();
  const budgets=[];
  const categories=new Map();
  for(const category of materialOrder){
    const section=document.createElement('section');
    section.className='rf-tool rf-supply-category';
    section.dataset.category=category;
    const heading=document.createElement('h4');
    const subtotal=document.createElement('span');
    subtotal.className='rf-category-subtotal';
    heading.append(category,subtotal);
    section.append(heading);
    categories.set(category,{section,subtotal});
  }
  for(const [item,need] of list(needs)){
    const data=supplyData[item]||{alt:'',paths:[]};
    const info=document.createElement('details');
    info.className='rf-supply-row';
    info.dataset.name=item;
    info.open=openNames.has(item);
    const summary=document.createElement('summary');
    const subtotal=document.createElement('strong');
    subtotal.className='rf-item-subtotal';
    summary.innerHTML=escape(item)+' <span class="rf-supply-count">必要 '+need+'個</span> ';
    summary.append(subtotal);
    const notes=document.createElement('p');
    notes.textContent=data.alt;
    const routes=document.createElement('ul');
    for(const [seller,price,condition] of data.paths){
      const line=document.createElement('li');
      line.textContent=seller+' · '+(price==null?'価格は店頭で確認':price.toLocaleString('ja-JP')+' G／個'+(scope.dataset.work==='rf4sp' && item==='白菜'?'':'（目安）'))+' · '+condition;
      routes.append(line);
    }
    const state=purchases.get(item)||initialPurchase(item,data);
    if(state.followNeed) state.count=state.route?need:0;
    purchases.set(item,state);
    const select=document.createElement('select');
    select.add(new Option('在庫・生産・採取など',''));
    data.paths.forEach(([seller],i)=>select.add(new Option(seller,String(i))));
    select.add(new Option('店頭で確認した別経路','manual'));
    select.value=state.route;
    const count=document.createElement('input');
    const price=document.createElement('input');
    for(const input of [count,price]) Object.assign(input,{type:'number',min:0,step:1});
    count.value=state.count;
    const balance=document.createElement('p');
    const label=(caption,input)=>{
      const result=document.createElement('label');
      result.append(caption,input);
      return result;
    };
    const priceLabel=label('単価 G／個',price);
    const category=categories.get(materialCategory(item));
    const row={state,need,balance,subtotal,category};
    budgets.push(row);
    function sync(){
      count.disabled=!state.route;
      priceLabel.hidden=!state.route;
      price.disabled=priceLabel.hidden;
      price.value=state.price??'';
    }
    select.addEventListener('change',()=>{
      if(!state.route && select.value){state.followNeed=true;state.count=need;}
      state.route=select.value;
      state.price=data.paths[state.route]?.[1]??null;
      if(!state.route) state.count=0;
      count.value=state.count;
      sync();
      updateBudget(budgets);
    });
    count.addEventListener('change',()=>{
      state.followNeed=false;
      state.count=Number.isSafeInteger(count.valueAsNumber)&&count.valueAsNumber>=0?count.valueAsNumber:0;
      count.value=state.count;
      updateBudget(budgets);
    });
    price.addEventListener('change',()=>{
      state.price=Number.isSafeInteger(price.valueAsNumber)&&price.valueAsNumber>=0?price.valueAsNumber:null;
      price.value=state.price??'';
      updateBudget(budgets);
    });
    info.append(summary);
    if(notes.textContent) info.append(notes);
    if(routes.children.length) info.append(routes);
    const controls=document.createElement('div');
    controls.className='rf-purchase-fields';
    controls.append(label('調達方法',select),label('買う数',count),priceLabel);
    info.append(controls,balance);
    sync();
    category.section.append(info);
  }
  for(const {section} of categories.values()) if(section.childElementCount>1) parent.append(section);
  updateBudget(budgets);
}
function updateBudget(budgets){
  let total=0,unpriced=0;
  const categoryTotals=new Map();
  const money=value=>value.toLocaleString('ja-JP')+' G';
  for(const {state,need,balance,subtotal,category} of budgets){
    const pending=state.count>0&&state.price==null;
    const amount=state.count*(state.price??0);
    const group=categoryTotals.get(category)||{amount:0,unpriced:0};
    group.amount+=amount;
    if(pending) group.unpriced+=state.count;
    categoryTotals.set(category,group);
    total+=amount;
    if(pending) unpriced+=state.count;
    subtotal.textContent=pending?'単価未入力':money(amount);
    const remainder=need-state.count;
    balance.textContent='購入 '+state.count+'個 ／ '+(remainder<0?'余り '+(-remainder)+'個':'手持ち・自給 '+remainder+'個');
  }
  for(const [category,group] of categoryTotals){
    category.subtotal.textContent=money(group.amount)+(group.unpriced?'（単価未入力 '+group.unpriced+'個）':'');
  }
  q('#procurement-total').textContent='全体購入費 '+money(total)+
    (unpriced?'（単価未入力 '+unpriced+'個を除く）':'');
}

function selectedGift(row,index){
  return selections.get(index)||(row.name==='フォルテ'&&row.kind==='大好物'&&row.gifts.includes('寄せ鍋')?'寄せ鍋':row.gifts[0]);
}
function render(){
  const gifts = new Map(), materials = new Map(), cooking = new Map(), unknown = new Map();
  function expand(gift,n,trail=[]){
    const def = defs[gift];
    if(!def || trail.includes(gift)){
      if(trail.length && !trail.includes(gift)) increment(materials,gift,n);
      else if(!acquired.has(gift)) increment(unknown,gift,n);
      return;
    }
    increment(cooking,gift,n);
    for(const [ingredient,count] of Object.entries(def[1])) expand(ingredient,n*count,[...trail,gift]);
  }
  let applied=0, provisional=0, seedReserve=0;
  const exceptions=[];
  const useTentativeRecipes=values.useTentativeRecipes;
  const selectedByResident=new Map();
  for(const [i,row] of rows.entries()){
    if(row.kind==='普通') continue;
    const gift=selectedGift(row,i);
    if(!selectedByResident.has(row.name)) selectedByResident.set(row.name,new Set());
    selectedByResident.get(row.name).add(gift);
  }
  for(const [i,row] of rows.entries()) {
    let gift=selectedGift(row,i);
    if(row.kind==='普通'&&ordinary.value){
      const requested=ordinary.value;
      const higher=higherRanks.get(row.name)?.has(requested);
      if(row.gifts.includes(requested)&&!higher){
        gift=requested;
        applied++;
      }else if(useTentativeRecipes&&requested!=='カブの種'&&!higher){
        gift=requested;
        applied++;
        provisional++;
      }else{
        exceptions.push(row.name);
        if(requested==='カブの種'&&!selectedByResident.get(row.name)?.has(requested)) seedReserve++;
      }
    }
    increment(gifts,gift,1);
    const options = giftContainer.querySelectorAll('[name="gift-'+i+'"]');
    options.forEach(el=>{el.checked=el.value===(selections.get(i)||gift);});
  }
  q('#ordinary-result').textContent=ordinary.value
    ? ordinary.value+'を普通枠に '+applied+'人'+(provisional?'（分類未確認の試算 '+provisional+'人を含む）':'')+
      (exceptions.length?'。'+exceptions.join('・')+'は住民ごとの普通品を使います':'')+
      (seedReserve?'。全員分を持ち歩くため、普通枠とは別に種を '+seedReserve+'個用意します':'')+'。'
    : '住民別の贈答品を下で選べます。';
  for(const [gift,n] of gifts) expand(gift,n);
  q('#plan-status').textContent = rows.length+'件の配布予定 · '+gifts.size+'品目 · 内訳要確認 '+unknown.size+'品目';
  const displayed = list(new Map([...gifts.keys()].map(gift=>[gift,candidate.get(gift)||new Map()]).concat([...candidate]))).filter(([gift])=>gifts.has(gift)||q('#all-gift-candidates').checked);
  q('#plan-gifts').innerHTML = renderTable(['贈答品','大好物候補','好物候補','普通候補','配布必要数','準備'],displayed.map(([gift,byClass])=>[
    gift,...classes.map(k=>byClass.get(k)?.size||0),gifts.get(gift)||0,
    defs[gift]?.[0] || (acquired.has(gift)?'調達':'内訳要確認')
  ]));
  q('#plan-materials').innerHTML = renderMaterialGroups(materials);
  renderTools(cooking,gifts);
  renderSupply(materials,gifts,seedReserve);
  q('#plan-unknown').textContent=list(unknown).map(([gift,n])=>gift+' × '+n).join('、')||'該当なし';
  for(const {tr,gift,groups} of dishMaps) {
    const byClass = candidate.get(gift);
    tr.cells[2].textContent = (gifts.get(gift)||0)+'個';
    for(const group of groups) {
      const label=q('b',group);
      const names=new Set(all('.chip',group).map(el=>el.textContent.trim()));
      if(label) label.dataset.count=' '+(byClass?.get(label.textContent)?.size ?? names.size)+'人';
    }
    if(defs[gift]) tr.dataset.tool=defs[gift][0];
    if(defs[gift]) tr.cells[3].textContent=defs[gift][0]+' '+Object.entries(defs[gift][1]).map(([k,n])=>k+' × '+n).join('、');
  }
  for (const section of all('.ingredient[data-ingredient]')) {
    const subtotal = q('.scope',section);
    if(subtotal && !section.querySelector('.r3-reference')){
      const sourceNote=document.createElement('details');
      sourceNote.className='r3-reference';
      const title=document.createElement('summary');
      title.textContent='まとめて用意する例';
      sourceNote.append(title,subtotal.textContent);
      subtotal.after(sourceNote);
    }
    if(subtotal) subtotal.textContent = materials.has(section.dataset.ingredient)
      ? '材料小計 '+materials.get(section.dataset.ingredient)+'個'
      : '材料小計 —（下記の配布数とは別集計）';
  }
}
ordinary.addEventListener('change',render);
q('#all-gift-candidates').addEventListener('change',render);
q('#reset-gifts').addEventListener('click',()=>{selections.clear();ordinary.value='カブの種';render();});
render();
const utensil=q('#utensil-kind');
for(const tool of new Set(dishMaps.map(({tr})=>tr.dataset.tool))) if(![...utensil.options].some(o=>o.value===tool)) utensil.add(new Option(tool,tool));
utensil.dispatchEvent(new Event('change'));
})();

})();
