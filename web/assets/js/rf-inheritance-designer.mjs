'use strict';
function choose(n,k) {
  if(k>n) return 0;
  let count=1;
  for(let i=1;i<=k;i++) count=count*(n-i+1)/i;
  return count;
}
function frequencies(values) {
  const counts=new Map();
  for(const v of values) counts.set(v,(counts.get(v)||0)+1);
  return counts;
}
function probability(pool,goal) {
  if(pool.length<3||goal.length!==3||pool.some(x=>!x)||goal.some(x=>!x)) return null;
  const counts=frequencies(pool);
  let favorable=1;
  for(const [type,n] of frequencies(goal)) favorable*=choose(counts.get(type)||0,n);
  const total=choose(pool.length,3);
  return {favorable,total,value:favorable/total};
}
if(typeof module!=='undefined') module.exports={probability};

'use strict';
const probabilityFor=typeof module==='undefined'?probability:require('./probability.cjs').probability;
const bodyCategory=category=>['靴','アクセサリー'].includes(category);
function materialName(type, names) {
  return names&&Object.hasOwn(names,type)?names[type].trim():'';
}
function materialSpecies(type, names) {
  const name=materialName(type,names);
  return name?'named-material:'+name:type;
}
function predict(plan) {
  const {game,category,required,additions,mode='normal',goal=[],ordered=false,requiredEquipment=false,special=false,materialNames}=plan;
  const out={status:'ok',candidates:[],ignored:[],unknown:[],notices:[],performance:null,reference:null,refill:null,refillRange:null,count:null,overflow:null,theory:null,order:null,retained:null,placement:null};
  if(required<1||required>5||!Number.isInteger(required)||required+additions.length>6) {
    out.status='invalid';out.notices.push(required===6?'必須6枠の特殊なレシピは対象外です。':'製作台の投入枠は合計6枠です。');return out;
  }
  if(requiredEquipment||special) out.notices.push('必須装備・特殊除外を含むため、通常の補充・抽選規則は適用できません。');
  const equips=additions.filter(a=>a.kind==='equip');
  const ores=additions.filter(a=>a.kind==='ore');
  const normals=additions.filter(a=>a.kind==='material');
  const unusual=additions.filter(a=>a.kind==='unknown');
  const eligible=equips.filter(a=>a.category===category&&(category!=='武器'||a.weapon===(plan.weapon||'片手剣')));
  const cross=equips.filter(a=>a.category==='武器'&&a.weapon!==(plan.weapon||'片手剣'));
  const messy=mode==='ore'&&category==='武器';
  const supportedOre=messy&&ores.length===1&&cross.length===1&&equips.length===1;
  let donor=null;
  const add=(id,type,label,source,evidence='通常規則')=>out.candidates.push({id,type,label,source,evidence});
  const addMaterial=(id,type,label,source)=>out.candidates.push({
    id,type,label:materialName(type,materialNames)||label,source,evidence:'通常規則',
    species:materialSpecies(type,materialNames)
  });
  for(const a of unusual) out.unknown.push({label:a.label+'の候補化',max:null});
  if(messy) {
    if(!ores.length) out.notices.push('鉱石の入れ忘れ：追加枠にメッシライト鉱石を配置してください。');
    if(!supportedOre) {
      out.unknown.push({label:'メッシライト経路',max:null});
      out.notices.push('異なる武器カテゴリの継承元を1個指定してください。');
      if(ores.length) out.notices.push('鉱石自体もアレンジへ混入し得ます。');
    } else {
      donor=cross[0];
      out.notices.push('鉱石の1候補化は説明モデルです。');
    }
  } else {
    if(ores.length) out.unknown.push({label:'通常継承に配置された鉱石',max:null});
    for(const a of equips) {
      if(!eligible.includes(a)) out.ignored.push({label:a.label,reason:'カテゴリ違いのため継承対象外'});
    }
    if(!requiredEquipment&&!special) {
      if(eligible.length===1||bodyCategory(category)||category==='盾'&&eligible.length===2) {
        donor=eligible[0]||null;
        for(const a of eligible.slice(1)) out.ignored.push({label:a.label,id:a.id,reason:category==='盾'?'性能・内部・本体のすべてに非関与':'内部は非参照。本体は候補'});
      } else if(eligible.length>1) {
        out.unknown.push({label:'複数装備の内部参照元',max:null});
      }
    }
    for(const a of eligible) {
      if(!bodyCategory(category)&&!out.ignored.some(x=>x.id===a.id&&x.reason.includes('すべて'))) out.ignored.push({label:a.label,reason:'装備本体は候補外'});
    }
  }
  if(requiredEquipment||special) {
    donor=null;out.unknown.push({label:'特殊な参照・候補除外',max:null});
  }
  if(donor) {
    out.reference=donor;
    out.performance=game==='RF4SP'&&bodyCategory(category)?'完成装備の固有能力を基礎':donor.label;
    const parts=donor.internal||[];
    if(!donor.complete) out.unknown.push({label:donor.label+'の未確認内部',max:3-parts.length});
    if(!messy&&game==='RF5'&&category==='武器') out.notices.push('武器の多段階性能継承は留保。上記は初回通常継承の性能元です。');
  }
  for(const item of additions) {
    if(item.kind==='material') addMaterial(item.id,item.type,item.label,'直接追加');
    if(item.kind==='ore'&&supportedOre) {
      add(item.id,'ore','メッシライト鉱石','暗黙的混入','限定モデル');
    }
    if(!messy&&bodyCategory(category)&&!requiredEquipment&&!special&&eligible.includes(item)) {
      add(item.id,item.type,item.label,'装備本体');
    }
    if(item===donor) {
      for(const [i,part] of (donor.internal||[]).entries()) {
        const addPart=typeof part.type==='string'&&part.type.startsWith('equip-')?add:addMaterial;
        addPart(donor.id+':'+i,part.type,part.label,'内部参照');
      }
    }
  }
  const n=out.candidates.length;
  const mixed=required===4&&additions.length===2&&eligible.length===1&&normals.length===1&&donor?.complete&&
    (category==='鎧'&&[1,2].includes(donor.internal.length)||category==='靴'&&[0,1].includes(donor.internal.length));
  const single=additions.length===1&&eligible.length===1&&donor?.complete;
  if(!requiredEquipment&&!special) {
    if(required<=3) out.refill=0;
    else if(!messy&&(!additions.length||single||mixed)) out.refill=Math.min(required-3,Math.max(0,3-n));
    else if(!messy&&!ores.length&&!unusual.length) out.refillRange=[0,required-3];
  }
  if(out.refill!==null) {
    for(let i=0;i<out.refill;i++) add('refill:'+i,null,null,'オートアレンジ補充');
  } else out.unknown.push({label:'補充数',max:out.refillRange?.[1]??null});
  const min=out.candidates.length;
  const max=out.unknown.some(u=>u.max===null)?null:min+out.unknown.reduce((s,u)=>s+u.max,0);
  out.count={min,max};
  out.overflow=min>3?'yes':max===null?'unknown':max<=3?'no':'possible';
  if(out.overflow==='yes') {
    out.order='順序不定';
  } else if(min===max) {
    out.retained=[...out.candidates];
    const bodyAndInternal=game==='RF5'&&bodyCategory(category)&&donor?.internal?.length>0;
    if(!messy&&game==='RF4SP'&&min===3) {
      out.order='順不同';
    } else if(out.unknown.length||out.refill>0||bodyAndInternal||messy&&game!=='RF5') {
      out.order='配置順未確定';
    } else {
      out.placement=messy
        ? [...out.retained.filter(item=>item.type!=='ore'),...out.retained.filter(item=>item.type==='ore')]
        : [...out.retained];
      if(min) out.order=messy?'鉱石を末尾に表示':'投入順';
    }
  }
  if(game==='RF5'&&supportedOre&&!ordered&&out.refill===0&&!out.unknown.length&&donor?.complete&&donor.internal.length===3&&goal.length===3) {
    out.theory=probabilityFor(out.candidates.map(a=>a.species??a.type),[...goal].map(type=>materialSpecies(type,materialNames)));
  }
  return out;
}
function reconcile(result, observed, materialNames) {
  const expected=result.candidates.map(a=>a.species??a.type).filter(Boolean);
  const exact=result.count?.min===result.count?.max&&expected.length===result.count?.min&&result.overflow==='no';
  const mismatch=Boolean(exact&&JSON.stringify(expected.sort())!==JSON.stringify(observed.map(type=>materialSpecies(type,materialNames)).sort()));
  return {mismatch,observed:[...observed]};
}
if(typeof module!=='undefined') module.exports={predict,reconcile};

'use strict';

const $=id=>document.getElementById(id);
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const options=(list,value)=>list.map(item=>'<option'+(item===value?' selected':'')+'>'+esc(item)+'</option>').join('');
const button=(action,text,value='',cls='quiet-button')=>'<button class="'+cls+'" data-action="'+action+'" data-value="'+esc(value)+'">'+esc(text)+'</button>';
const weaponTypes=['片手剣','両手剣','槍','斧','ハンマー','杖','双剣','拳','農具'];
const types=['A','B','C','D','E','F'];
let materialNames={};
let craftedName='';
let checkObjectXFirst=false;
const defaultLabel=type=>type==='ore'?'メッシライト鉱石':type?'素材'+type:'内容不明';
const label=type=>materialName(type,materialNames)||defaultLabel(type);
const typeLabel=type=>materialName(type,materialNames)?label(type)+'（素材'+type+'）':defaultLabel(type);
const game=()=>$('game').value;
const category=()=>$('category').value;
let required=3, weapon='片手剣', mode='normal', selection=null, serial=0, equipSerial=0;
let goal=[], additions=[], parked=[], observations=[], pending=[], ordered=false, notice='', comparison=null, requiredEquipment=false;
const id=()=>String(++serial);
const material=type=>({id:id(),kind:'material',type,label:defaultLabel(type)});
const equip=(cat=category(),w=weapon)=> {
  const key=id();
  return {id:key,kind:'equip',category:cat,weapon:w,type:'equip-'+key,label:cat+(++equipSerial<=26?String.fromCharCode(64+equipSerial):equipSerial),internal:[],complete:false};
};
const ore=()=>({id:id(),kind:'ore',type:'ore',label:label('ore')});
const list=()=>additions.filter(Boolean);
const typeList=()=>[...new Set([...types,...list().filter(x=>x.kind==='equip').map(x=>x.type)])];
function plan(items=list()) {
  return {game:game(),category:category(),weapon,mode,required,goal,ordered,requiredEquipment,materialNames,additions:items};
}
function renderTray() {
  $('required').innerHTML=options(['1','2','3','4','5','6'],String(required));
  $('weapon-controls').innerHTML=category()==='武器'
    ?'<label>完成武器の種類<select id="weapon">'+options(weaponTypes,weapon)+'</select></label><label>継承方式<select id="mode">'+options(['通常継承','メッシライト継承'],mode==='ore'?'メッシライト継承':'通常継承')+'</select></label>':'';
  $('notice').textContent=notice;
  $('tray').innerHTML=Array.from({length:6},(_,i)=>{
    if(i<required) return '<button class="required" data-action="requiredSlot" aria-pressed="'+(selection==='required')+'"><small>必須 '+(i+1)+'</small>レシピ素材</button>';
    const j=i-required;
    const a=additions[j];
    const hint=a?.kind==='equip'?(a.complete?'内部 '+a.internal.length:'内部未確認'):a?.kind==='ore'?'混入候補':a?.kind==='material'?'種類 '+a.type:'';
    return '<button data-action="slot" data-value="'+j+'" aria-pressed="'+(selection===j)+'"><small>追加 '+(j+1)+'</small>'+
      esc(a?.kind==='material'?label(a.type):a?.label||'＋ 追加')+'<small>'+esc(hint)+'</small></button>';
  }).join('');
}
function typeOptions(selected) {
  return '<option value="">種類を選ぶ</option>'+typeList().map(t=>'<option value="'+esc(t)+'"'+(t===selected?' selected':'')+'>'+esc(t.startsWith('equip-')?list().find(a=>a.type===t)?.label:typeLabel(t))+'</option>').join('');
}
function renderEditor() {
  if(selection===null) {
    $('editor').innerHTML='<p>追加枠を選ぶと装備や素材を置けます。</p>';
    return;
  }
  if(selection==='required') {
    $('editor').innerHTML='<p>ゲームのレシピに従う枠です。</p><label><input id="requiredEquipment" type="checkbox" '+(requiredEquipment?'checked':'')+'> 必須素材に装備を含む</label>';
    return;
  }
  const a=additions[selection];
  if(!a) {
    $('editor').innerHTML='<p>追加 '+(selection+1)+' に置く</p><div class="actions">'+button('addEquip',category()==='武器'?'武器を置く':'同カテゴリ装備', '', '')+
      (mode==='ore'&&category()==='武器'&&!list().some(i=>i.kind==='ore')?button('addOre','メッシライト鉱石'):'')+
      types.map(t=>button('addMaterial',typeLabel(t),t)).join('')+button('addUnknown','特殊・種別不明')+
      parked.filter(canPlace).map(x=>button('restore',(x.kind==='material'?label(x.type):x.label)+'を戻す',x.id)).join('')+'</div>';
    return;
  }
  const r=predict(plan());
  let html='<p><strong>'+esc(a.kind==='material'?label(a.type):a.label)+'</strong></p><div class="actions">'+
    (selection>0?button('shift','← 前へ',selection-1):'')+(selection<5-required?button('shift','後ろへ →',selection+1):'')+button('remove','枠から外す')+'</div>';
  if(a.kind==='equip') {
    if(category()==='武器'&&a.category==='武器') html+='<label>継承元の武器種類 <select id="donorWeapon">'+options(weaponTypes,a.weapon)+'</select></label>';
    if(r.reference?.id===a.id||mode==='ore'&&a.weapon!==weapon&&a.category==='武器') {
      html+='<p>内部アレンジ</p><div class="actions">'+[0,1,2,3].map(n=>button('internalCount',n?n+'個':'空',n)).join('')+button('internalUnknown','一部・未鑑定')+'</div>'+
        '<div class="internal-fields">'+a.internal.map((x,i)=>'<label>内部 '+(i+1)+' <select data-inner="'+i+'">'+typeOptions(x.type)+'</select></label>').join('')+'</div>';
    } else html+='<p class="subtle">この条件では内部参照元として確定していません。</p>';
  } else if(a.kind==='material') html+='<label>素材種類 <select id="materialType">'+types.map(t=>'<option value="'+t+'"'+(t===a.type?' selected':'')+'>'+esc(typeLabel(t))+'</option>').join('')+'</select></label>';
  if(a.kind==='equip'||a.kind==='unknown') html+='<details><summary>表示名（任意）</summary><input id="rename" aria-label="表示名" value="'+esc(a.label)+'"></details>';
  $('editor').innerHTML=html;
}
function countText(r) {
  if(!r.count) return '判定停止';
  const {min,max}=r.count;
  return min===max?min+'候補':min+'〜'+(max??'上限不明')+'候補';
}
function candidateName(candidate) {
  return candidate.label?.trim() || (candidate.source==='装備本体'?'不明装備':'不明素材');
}
function renderArrangement(r) {
  if(!r.count) return '';
  let html='<p><strong>完成時のアレンジ枠</strong>'+ (r.order?'（'+esc(r.order)+'）':'')+'</p>';
  if(r.retained&&!r.placement) {
    html+='<p class="subtle">全候補を保持</p><ul class="retained-list">'+
      r.retained.map(candidate=>'<li>'+esc(candidateName(candidate))+'</li>').join('')+'</ul>';
    return html;
  }
  return html+'<div class="seats" aria-label="完成時のアレンジ3枠">'+Array.from({length:3},(_,i)=>{
    const candidate=r.placement?.[i];
    return '<span>'+esc(candidate?candidateName(candidate):r.placement?'空き':'未確定')+'</span>';
  }).join('')+'</div>';
}
function renderResult(r) {
  $('result-jump').textContent=countText(r)+' · 継承予測へ';
  const state={yes:'枠あふれ：ランダム抽選が発生します',no:'枠あふれなし',possible:'枠あふれの可能性あり',unknown:'枠あふれ未判定'}[r.overflow];
  let html='<div class="metric">'+esc(countText(r))+(r.count?' / 3枠':'')+'</div>';
  if(state) html+='<p class="'+(r.overflow==='no'?'':'alert')+'">'+state+'</p>';
  if(game()==='RF4SP'&&r.overflow==='yes') html+='<p class="subtle">RF4SPの抽選は均等とは限りません。</p>';
  if(r.notices.length) html+=r.notices.filter(x=>!x.includes('説明モデル')&&!x.includes('留保')).map(x=>'<p class="alert">'+esc(x)+'</p>').join('');
  html+='<ul class="candidate-list">'+r.candidates.map(x=>'<li class="'+(x.type==='ore'?'implicit':'')+'"><strong>'+esc(candidateName(x))+'</strong><small>'+esc(x.source+(x.evidence==='限定モデル'?'（限定モデル）':''))+'</small></li>').join('')+'</ul>';
  html+='<dl class="fact"><dt>外見（作成装備名）</dt><dd>'+esc(craftedName.trim()||'未入力')+'</dd><dt>性能継承元</dt><dd>'+esc(r.performance||'指定なし・未判定')+'</dd><dt>内部参照元</dt><dd>'+esc(r.reference?.label||'指定なし・未判定')+'</dd><dt>オートアレンジ補充</dt><dd>'+
    esc(r.refill!==null?r.refill+'個':r.refillRange?r.refillRange.join('〜')+'個（通常モデル範囲）':'個数不明')+'</dd></dl>';
  html+=renderArrangement(r);
  if(checkObjectXFirst) {
    const first=r.placement?.[0];
    const objectX=candidate=>types.includes(candidate?.type)&&materialName(candidate.type,materialNames)==='物体X';
    const status=r.placement
      ? objectX(first)?'成立（物体Xが先頭）':'不成立（物体Xが先頭にない）'
      : '未確定（完成品の鑑定で物体Xが先頭か確認）';
    html+='<p><strong>物体Xが完成時の先頭</strong>　'+status+'</p>';
  }
  if(r.ignored.length) html+='<p class="subtle">'+r.ignored.map(x=>esc(x.label+'：'+x.reason)).join('<br>')+'</p>';
  if(r.unknown.length) html+='<p class="subtle">個数・参照の未確定：'+r.unknown.map(x=>esc(x.label)).join('、')+'</p>';
  if(mode==='ore') {
    html+=r.theory?'<div class="rf-diagnosis-result"><strong>モデル理論値 '+(100*r.theory.value).toFixed(2)+'%</strong><p>'+r.theory.favorable+' / '+r.theory.total+' 組合せ。順不同、等確率・非復元。'+(!r.theory.favorable?'この候補集合では目的構成は成立しません。':'')+'</p></div>':
      '<p class="subtle">'+(game()==='RF4SP'?'RF4SPの任意構成の成功確率は不明です。':'理論値は未判定。異カテゴリ武器1個・内部3枠の種類確認・鉱石・補充0・順不同の目的3枠が必要です。')+'</p>';
  }
  if(comparison) html+='<p class="subtle">変更前 '+esc(countText(comparison))+' → 現在 '+esc(countText(r))+
    (comparison.theory&&r.theory?' ／ 理論値 '+(100*comparison.theory.value).toFixed(2)+'% → '+(100*r.theory.value).toFixed(2)+'%':'')+'</p>';
  $('result').innerHTML=html;
  $('notes').textContent=['D08 更新差分・RF-RES-FB-001 第39〜41章・第43章。候補の保持と順序・特殊能力の発現は別判定です。',r.order||'',...r.notices].join(' ');
}
function canPlace(a) {
  return a.kind==='ore'?mode==='ore'&&!list().some(x=>x.kind==='ore'):a.kind!=='equip'||a.category===category();
}
function renderGoals() {
  $('goals').innerHTML=mode==='ore'&&game()==='RF5'?'<h3>目的の3枠</h3><div class="controls">'+[0,1,2].map(i=>
    '<label>枠 '+(i+1)+'<select data-goal="'+i+'">'+typeOptions(goal[i])+'</select></label>').join('')+
    '</div><label><input id="ordered" type="checkbox" '+(ordered?'checked':'')+'> 並び順も条件にする（理論計算対象外）</label>':'';
}
function renderObservation() {
  $('observation-controls').innerHTML='<p>実際に残った素材種類を追加してください。</p><div class="actions">'+types.map(t=>button('observeAdd',label(t),t)).join('')+
    button('observeClear','入力を消す')+button('observeSave',pending.length?'鑑定結果を記録':'空と確認して記録')+
    '</div><p>'+esc(pending.map(label).join('、')||'鑑定入力なし')+'</p>'+
    observations.slice(-3).map(x=>'<p>'+esc((x.mismatch?'予測との不一致：':'記録：')+(x.observed.map(label).join('、')||'空'))+'</p>').join('');
}
function redraw(focus=null) {
  renderTray();renderEditor();renderGoals();renderResult(predict(plan()));renderObservation();
  if(focus!==null) $('tray').querySelector('[data-value="'+focus+'"]')?.focus({preventScroll:true});
}
function remember() { comparison=predict(plan()); }
const examples=[
  {id:'armor', name:'鎧の混合投入'},
  {id:'shoe', name:'靴の本体候補'},
  {id:'ore', name:'メッシライト継承・AABの計算', game:'RF5'},
  {id:'brooch2', name:'吸収ブローチ・2枠', advanced:true},
  {id:'brooch3', name:'吸収ブローチ・3枠', advanced:true},
  {id:'glitter', name:'メッシライト継承・グリッタ輝石3積み', advanced:true},
  {id:'glitter6', name:'メッシライト継承・グリッタ輝石6積み', advanced:true},
  {id:'rocket-normal', name:'ロケットゴースト・通常製法', advanced:true},
  {id:'rocket', name:'ロケットゴースト・クッション製法', advanced:true},
  {id:'apple-armor', name:'鎧・物体Xと無力のリンゴ', game:'RF5', advanced:true}
];
function renderExamples() {
  const available=examples.filter(example=>!example.game||example.game===game());
  for(const [id,advanced] of [['basic-examples',false],['advanced-examples',true]]) {
    $(id).innerHTML=available.filter(example=>Boolean(example.advanced)===advanced).map(example=>
      '<button class="quiet-button" data-demo="'+example.id+'">'+esc(example.name)+'</button>').join('');
  }
}
function renderNameFields() {
  $('material-names').innerHTML=types.map(type=>
    '<label>素材'+type+'<input type="text" data-material-name="'+type+'" value="'+esc(materialNames[type]||'')+'"></label>').join('');
  $('crafted-name').value=craftedName;
  $('check-object-x-first').checked=checkObjectXFirst;
}
function namedEquip(name, contents, w=weapon) {
  const donor=equip(category(),w);
  if(name) donor.label=name;
  donor.complete=true;
  donor.internal=[...contents].map(type=>({type,label:defaultLabel(type)}));
  return donor;
}
function loadExample(which) {
  if(!examples.some(example=>example.id===which&&(!example.game||example.game===game()))) return;
  equipSerial=0;
  additions=[];pending=[];goal=[];parked=[];comparison=null;ordered=false;requiredEquipment=false;notice='';selection=null;
  materialNames={};craftedName='';checkObjectXFirst=false;required=3;mode='normal';
  switch(which) {
    case 'shoe':
      $('category').value='靴';
      additions=[namedEquip(null,''),equip(),equip()];
      break;
    case 'rocket-normal':
      $('category').value='靴';
      craftedName='スニーキングブーツ';
      additions=[namedEquip('ロケットウィング','AB'),namedEquip('ゴーストブーツ','CD')];
      notice=game()==='RF4SP'
        ?'RF4SPの比較用構成です。先頭の靴の内部2個と靴本体2足が3枠を競合します。完成装備の固有能力が性能の基礎です。'
        :'公開記事の通常製法の比較モデルです。先頭の靴の内部2個と靴本体2足で4候補となり、3枠を競合します。';
      break;
    case 'rocket':
      $('category').value='靴';
      craftedName='スニーキングブーツ';
      additions=['レザーブーツ','ゴーストブーツ','ロケットウィング'].map((name,index)=>
        index===0?namedEquip(name,''):{...equip(),label:name});
      notice=game()==='RF4SP'
        ?'内部が空の先頭靴を使うRF4SPの比較用構成です。この3候補は全保持・順不同です。公開実演の最終工程には抽選が残ります。'
        :'先頭のレザーブーツは内部が空と鑑定済みの想定です。完成後に鑑定と移動効果を確認します。';
      break;
    case 'apple-armor':
      $('category').value='鎧';
      materialNames={A:'物体X',B:'無力のリンゴ'};
      additions=[material('A'),material('B'),material('B')];
      checkObjectXFirst=true;
      notice='公開記事のRF5直接アレンジ3候補例を、必須素材3枠の鎧で表示します。再抽選がない条件では投入順を維持します。';
      break;
    case 'ore':
    case 'glitter':
    case 'glitter6': {
      $('category').value='武器';weapon='片手剣';mode='ore';
      const six=which==='glitter6';
      const glitter=which!=='ore';
      required=six?1:glitter?3:2;
      const donor=namedEquip(null,glitter?'AAA':'AAB','両手剣');
      additions=[donor,ore()];
      if(glitter) {
        materialNames={A:'グリッタ輝石'};
        goal=['A','A','A'];
        if(six) additions.push(material('A'),material('A'),material('A'));
        notice=six
          ?'必須素材1枠。グリッタ輝石6個は継承元の内部3個と直接追加3個です。鉱石を含めて製作台の6枠に収まります。'
          :'内部にグリッタ輝石3個を持つ継承元を用いたモデル例です。';
      } else {
        additions.push(material('A'));
        goal=['A','A','B'];
      }
      break;
    }
    case 'brooch2':
    case 'brooch3': {
      const three=which==='brooch3';
      const rf4=game()==='RF4SP';
      checkObjectXFirst=true;
      $('category').value='アクセサリー';required=2;
      craftedName=rf4?'エメラルドブローチ':'ルビーブローチ';
      materialNames={A:'物体X',B:rf4?'ミックスハーブ':'油'};
      additions=[material('A'),material('B')];
      if(three) additions.push(material('B'));
      notice=rf4
        ? three?'物体Xが先頭に残った完成品を、ミックスハーブで1回追加強化する111%案です。3候補の順序は抽選です。'
          :'物体X→ミックスハーブを保持し、完成後にミックスハーブで2回追加強化する106%の簡略案です。'
        : three?'油2個をアレンジする例です。追加強化は製作台の予測対象外です。'
          :'油1個で火吸収110%を狙う例です。完成品の耐性を確認します。';
      notice='必須素材はプラチナと'+(rf4?'エメラルド':'ルビー')+'の2枠です。'+notice;
      break;
    }
    default:
      $('category').value='鎧';
      additions=[namedEquip(null,'ABC'),material('D')];
  }
  renderNameFields();
  redraw();
}
document.addEventListener('click',event=>{
  const b=event.target.closest('button');
  if(!b) return;
  if(b.dataset.demo) return loadExample(b.dataset.demo);
  const {action,value}=b.dataset;
  const a=additions[selection];
  switch(action) {
    case 'slot': selection=selection===Number(value)?null:Number(value);break;
    case 'requiredSlot': selection='required';break;
    case 'addEquip': remember();additions[selection]=equip();break;
    case 'addOre': remember();additions[selection]=ore();break;
    case 'addMaterial': remember();additions[selection]=material(value);break;
    case 'addUnknown': remember();additions[selection]={id:id(),kind:'unknown',label:'候補化未確認の素材'};break;
    case 'restore': remember();additions[selection]=parked.find(x=>x.id===value);parked=parked.filter(x=>x.id!==value);break;
    case 'remove': remember();additions[selection]=null;break;
    case 'shift': {
      remember();const dest=Number(value);
      [additions[selection],additions[dest]]=[additions[dest],additions[selection]];selection=dest;break;
    }
    case 'internalCount':
      remember();a.complete=true;
      a.internal=Array.from({length:Number(value)},(_,i)=>a.internal[i]||{type:null,label:null});break;
    case 'internalUnknown':
      remember();a.complete=false;break;
    case 'observeAdd': if(pending.length<3) pending.push(value);break;
    case 'observeClear': pending=[];break;
    case 'observeSave': {
      observations.push(reconcile(predict(plan()),pending,materialNames));
      const donor=equip();
      donor.label='鑑定済み装備 '+observations.length;donor.complete=true;
      donor.internal=pending.map(type=>({type,label:defaultLabel(type)}));parked.push(donor);
      notice='鑑定済み装備を記録しました。空の追加枠で再利用できます。';pending=[];break;
    }
    case 'reset': additions=[];parked=[];goal=[];selection=null;comparison=null;notice='';requiredEquipment=false;break;
    default:return;
  }
  redraw(action==='slot'||action==='shift'?selection:null);
});
function parkInvalid() {
  const removed=list().filter(a=>a.kind==='ore'?mode!=='ore':a.kind==='equip'&&a.category!==category());
  parked.push(...removed);
  additions=additions.map(a=>removed.includes(a)?null:a);
  notice=removed.length?'以前の条件の '+removed.map(a=>a.label).join('、')+' を枠から退避しました。条件が合うと再投入できます。':'';
}
document.addEventListener('change',event=>{
  const field=event.target;
  const a=additions[selection];
  switch(field.id) {
    case 'game':
      renderExamples();comparison=null;
      notice='必須枠・投入品・内部情報を維持しました。作品に応じて確率表示を更新します。';break;
    case 'category':
      comparison=null;selection=null;
      if(category()!=='武器'&&mode==='ore') mode='normal';
      parkInvalid();break;
    case 'required': {
      comparison=null;selection=null;const next=Number(field.value);
      const kept=list(); parked.push(...kept.slice(Math.max(0,6-next)));
      additions=kept.slice(0,6-next);required=next;
      notice=kept.length>6-next?'追加枠が減ったため、入りきらない投入品を退避しました。':'';
      break;
    }
    case 'mode': mode=field.value==='メッシライト継承'?'ore':'normal';comparison=null;parkInvalid();break;
    case 'weapon': weapon=field.value;comparison=null;break;
    case 'check-object-x-first': checkObjectXFirst=field.checked;break;
    case 'ordered': ordered=field.checked;comparison=null;break;
    case 'requiredEquipment': requiredEquipment=field.checked;comparison=null;break;
    case 'donorWeapon': remember();a.weapon=field.value;break;
    case 'materialType': remember();a.type=field.value;a.label=defaultLabel(a.type);break;
    case 'rename': if(field.value.trim()) a.label=field.value.trim();break;
    default:
      if(field.dataset.goal!==undefined) {goal[Number(field.dataset.goal)]=field.value;comparison=null;}
      else if(field.dataset.inner!==undefined) {remember();a.internal[Number(field.dataset.inner)]={type:field.value||null,label:field.value?defaultLabel(field.value):null};}
      else return;
  }
  redraw();
});
document.addEventListener('input',event=>{
  const field=event.target;
  if(field.id==='crafted-name') {
    craftedName=field.value;
    renderResult(predict(plan()));
  } else if(types.includes(field.dataset.materialName)) {
    comparison=null;
    materialNames[field.dataset.materialName]=field.value;
    redraw();
  }
});
renderExamples();
renderNameFields();
redraw();
