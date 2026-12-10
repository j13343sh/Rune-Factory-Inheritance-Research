---
layout: rf-guide
slug: equipment-inheritance-guide
title: 装備継承・アレンジのステップガイド｜RF4SP・RF5
description: 製作・鑑定からレシピの読み解きまで。RF4SP・RF5の装備継承とアレンジを実習と図解で学ぶ初心者向け8ステップ。
kind: 基礎知識
lang: ja
lead: 装備を作って鑑定しながら、欲しい性能や特殊能力を引き継ぐ仕組みを8ステップで学びます。
seo_description: ルーンファクトリー4SP・5の装備継承とアレンジを8ステップで解説。製作枠の違い、性能元、固有能力、候補の競合を実習と図解で学べます。
seo_title: 装備継承・アレンジの基礎知識｜RF4SP・RF5｜RF装備継承研究
---
<div class="rf-inheritance-guide" markdown="1">

好きな見た目の武器を強くしたい。移動が速くなる靴を作りたい。スキル育成と製作RP軽減を一つのアクセサリーにまとめたい。装備継承は、そんな希望をかなえるための製作の工夫です。

このガイドはルーンファクトリー4スペシャル（RF4SP）と5（RF5）向けです。最初は簡単な製作から始め、他の人のレシピを読み、その手順の理由が分かることを目指します。すでに作りたい装備が決まっている方は[実用装備ガイド](practical-equipment.html)から始めても構いません。

## STEP 1　何を引き継ぎたいか決めよう {#step-1}

装備には見た目、攻撃力や防御力などの基礎性能、移動速度や経験値増加などの固有能力があります。素材による追加効果もあります。全部を一度に考えず、まず欲しいものを一つ決めましょう。

製作時に別の装備や素材を追加すると、完成品の性能やアレンジに影響します。完成後の強化とは別の仕組みです。鍛冶台・細工台と必要なレシピ、素材、鑑定を頼める状態を準備してください。ゲームを始めたばかりなら、[RF4SP序盤攻略](rf4sp-early-game.html)や[RF5序盤の銅](copper-early-rf5.html)も参考になります。後半の教材は素材や細工レベルが揃ってからで構いません。

## STEP 2　作って鑑定しよう {#crafting-slots}

製作画面の6枠のうち、必須素材を置いた残りに素材を追加できます。完成品に残るアレンジは最大3枠。完成後の強化はLv2～10の最大9回です。投入6枠と完成3枠は別物です。

<figure id="d01" class="rf-lesson">
<figcaption>製作画面の枠と完成品に残る枠</figcaption>
<p>投入6枠（必須素材3個の例）</p>
<ol class="rf-slots rf-lesson-slots" role="list">
  <li class="rf-craft-required"><span class="rf-slot-number">1</span><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#material"></use></svg><span>必須素材</span><small>必須</small></li>
  <li class="rf-craft-required"><span class="rf-slot-number">2</span><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#material"></use></svg><span>必須素材</span><small>必須</small></li>
  <li class="rf-craft-required"><span class="rf-slot-number">3</span><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#material"></use></svg><span>必須素材</span><small>必須</small></li>
  <li class="rf-craft-extra"><span class="rf-slot-number">4</span><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#material"></use></svg><span>追加できる枠</span><small>追加</small></li>
  <li class="rf-craft-extra"><span class="rf-slot-number">5</span><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#material"></use></svg><span>追加できる枠</span><small>追加</small></li>
  <li class="rf-craft-extra"><span class="rf-slot-number">6</span><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#material"></use></svg><span>追加できる枠</span><small>追加</small></li>
</ol>
<p>完成品のアレンジ枠</p>
<ol class="rf-slots"><li>アレンジ</li><li>アレンジ</li><li>アレンジ</li></ol>
<p>完成後に使う強化枠</p>
<ul class="rf-slots"><li>Lv2</li><li>Lv3</li><li>Lv4</li><li>Lv5</li><li>Lv6</li><li>Lv7</li><li>Lv8</li><li>Lv9</li><li>Lv10</li></ul>
</figure>

### 最初の実習：RF4SPのラウンドシールド

細工レシピLv15、必須素材は銅1個。銅2個と虫の皮1個を用意し、強化せずに次の2個を作ります。通常で作った盾を追加素材に使う必要はありません。レシピを作れる状態かゲーム内で確認してください。

<figure id="round-shield-basic" class="rf-lesson rf-craft-board" markdown="0">
<figcaption>通常のラウンドシールド</figcaption>
<ol class="rf-slots rf-lesson-slots" role="list">
  <li class="rf-craft-required"><span class="rf-slot-number">1</span><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#copper"></use></svg><span>銅</span><small>必須</small></li>
  <li class="rf-craft-empty"><span class="rf-slot-number">2</span><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#empty"></use></svg><span>空き</span><small></small></li>
  <li class="rf-craft-empty"><span class="rf-slot-number">3</span><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#empty"></use></svg><span>空き</span><small></small></li>
  <li class="rf-craft-empty"><span class="rf-slot-number">4</span><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#empty"></use></svg><span>空き</span><small></small></li>
  <li class="rf-craft-empty"><span class="rf-slot-number">5</span><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#empty"></use></svg><span>空き</span><small></small></li>
  <li class="rf-craft-empty"><span class="rf-slot-number">6</span><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#empty"></use></svg><span>空き</span><small></small></li>
</ol>
<p class="rf-craft-check"><span>製作 → <svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#shield"></use></svg>ラウンドシールド</span><span>→ <svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#appraise"></use></svg>鑑定で通常品を確認</span></p>
</figure>
<figure id="round-shield-extra" class="rf-lesson rf-craft-board" markdown="0">
<figcaption>虫の皮を追加したラウンドシールド</figcaption>
<ol class="rf-slots rf-lesson-slots" role="list">
  <li class="rf-craft-required"><span class="rf-slot-number">1</span><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#copper"></use></svg><span>銅</span><small>必須</small></li>
  <li class="rf-craft-extra"><span class="rf-slot-number">2</span><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#shell"></use></svg><span>虫の皮</span><small>追加</small></li>
  <li class="rf-craft-empty"><span class="rf-slot-number">3</span><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#empty"></use></svg><span>空き</span><small></small></li>
  <li class="rf-craft-empty"><span class="rf-slot-number">4</span><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#empty"></use></svg><span>空き</span><small></small></li>
  <li class="rf-craft-empty"><span class="rf-slot-number">5</span><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#empty"></use></svg><span>空き</span><small></small></li>
  <li class="rf-craft-empty"><span class="rf-slot-number">6</span><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#empty"></use></svg><span>空き</span><small></small></li>
</ol>
<p class="rf-craft-check"><span>製作 → <svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#shield"></use></svg>ラウンドシールド</span><span>→ <svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#appraise"></use></svg>残った素材と数値を確認</span></p>
</figure>

通常のラウンドシールドの資料上の基礎値は防御15・魔防7、虫の皮の素材効果は防御+1・毒抵抗+15%です。追加した完成品の値を実測済みとして示しているわけではありません。素材Lvなどの条件を揃え、実際の完成品を比較しましょう。

### 鑑定の読み方 {#appraisal}

RF4SPはバレット、RF5はドグまたはマーティンに装備の鑑定を頼めます。通常品と追加品について、残った素材、防御、毒抵抗を確認します。表示される数値や実際の効果も別に確認しましょう。違いが分からなければ、追加素材と完成品をもう一度確認してください。

本研究の鑑定はRF4SPでバレット、RF5でマーティンを使用しました。

RF5ではゲーム内で確認できる安価なレシピと空き枠を使い、同様に通常品と追加品を比較できます。本ガイドでは具体的なRF5の実習レシピは確定していません。

## STEP 3　好きな外見に性能を引き継ごう {#performance}

同じカテゴリの武器を使う基本例です。片手剣Aを製作先に選び、その必須素材と、欲しい基礎性能を持つ片手剣Bを空き枠に入れます。性能継承が成立するとAの外見でBの基礎性能を使えます。Bを性能元と呼びます。

<figure id="d02" class="rf-lesson"><figcaption>外見と基礎性能を分ける</figcaption><ul class="rf-slots"><li>製作先 A<br>外見を選ぶ</li><li>継承元 B<br>性能を選ぶ</li><li>完成品<br>Aの外見＋Bの基礎性能</li></ul></figure>

<figure id="d03" class="rf-lesson"><figcaption>片手剣を製作する場合</figcaption>
<details open><summary>同じカテゴリから継承</summary><p>片手剣Aの外見・操作で、片手剣Bの性能を使います。例の通常条件では、盾の数値性能の反映率は100%です。</p></details>
<details><summary>メッシライトで別カテゴリから継承</summary><p>片手剣Aの外見・操作で、戦闘用ハンマーBの性能を使います。例の通常条件では、ハンマー由来のカテゴリに従い、盾の数値性能の反映率は50%です。</p></details></figure>

これは模式図です。実際に試す場合はゲーム内で同カテゴリ・空き枠のあるレシピを確認し、素材装備の内部を鑑定してください。完成後に外見・性能元・数値を確認します。異カテゴリにはメッシライト鉱石が必要となる別の方法があります。[武器と盾の詳しい説明](weapon-category-shield.html)を参照してください。武器・鎧・盾・帽子などで性能継承が成立すると、製作先の外見で性能元の数値を使えます。メッシライトによる性能継承の成立と、鉱石がアレンジに残ることは別です。強化は原則として最終装備が完成してから行います。実測は[RF4SPの検証](rf4sp-messhilite-trials.html)と[RF5の4,000回検証](rf5-4000-trials.html)を参照してください。

## STEP 4　靴やアクセサリーの能力をまとめよう {#special-effects}

移動速度やスキル経験値などの固有能力は数値性能と別に考えます。靴・アクセサリーを完成後の強化素材にするだけでは固有能力は継承できません。製作時に組み合わせます。

<figure id="d04" class="rf-lesson"><figcaption>作品別に見る固有能力4種類の構成</figcaption>
<details open><summary>RF4SPの構成</summary><p>欲しい効果のうち一つを持つ装備を製作先にします。</p><ul class="rf-slots"><li>完成品自身 A</li><li>アレンジ B</li><li>アレンジ C</li><li>アレンジ D</li></ul></details>
<details><summary>RF5の構成</summary><p>性能継承が成立すると、製作先の固有能力は性能元由来に置き換わります。</p><ul class="rf-slots"><li>性能元 A</li><li>アレンジ B</li><li>アレンジ C</li><li>アレンジ D</li></ul></details></figure>

RF4SPでは製作先自身の固有能力、RF5では性能継承が成立したときの性能元の固有能力が基準です。通常アレンジ3枠とは別の供給経路なので、最大4種類の装備由来の構成を狙えます。4種類の効果発現を保証する意味ではありません。RF4SPの靴・アクセサリーの数値性能継承は資料間に記述差があり未確定です。

### 中心教材：製作RP軽減とスキル育成

手編みのマフラーとハートのペンダントの能力をまとめます。素材装備は購入品・報酬品でも内部が空とは限りません。個体ごとに鑑定します。

**RF4SP**：細工Lv43の手編みのマフラーを選び、必須素材の毛糸玉4個にハートのペンダント1個を追加して製作します。

<figure id="wool-scarf-craft" class="rf-lesson rf-craft-board" markdown="0">
<figcaption>RF4SPの手編みのマフラー</figcaption>
<ol class="rf-slots rf-lesson-slots" role="list">
  <li class="rf-craft-required"><span class="rf-slot-number">1</span><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#yarn"></use></svg><span>毛糸玉</span><small>必須</small></li>
  <li class="rf-craft-required"><span class="rf-slot-number">2</span><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#yarn"></use></svg><span>毛糸玉</span><small>必須</small></li>
  <li class="rf-craft-required"><span class="rf-slot-number">3</span><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#yarn"></use></svg><span>毛糸玉</span><small>必須</small></li>
  <li class="rf-craft-required"><span class="rf-slot-number">4</span><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#yarn"></use></svg><span>毛糸玉</span><small>必須</small></li>
  <li class="rf-craft-extra"><span class="rf-slot-number">5</span><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#pendant"></use></svg><span>ハートのペンダント</span><small>追加</small></li>
  <li class="rf-craft-empty"><span class="rf-slot-number">6</span><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#empty"></use></svg><span>空き</span><small></small></li>
</ol>
<p class="rf-craft-check"><span>製作 → <svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#scarf"></use></svg>手編みのマフラー</span><span>→ <svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#appraise"></use></svg>ペンダントの保持と効果を確認</span></p>
</figure>

製作先のマフラーの固有能力と、アレンジに残るペンダントの能力を狙います。ペンダントの内部や今回の必須素材から候補が増える場合があるので、完成後に鑑定します。調達には細工43が必要なため最初の実習とは分けています。[育成攻略](rf4sp-skill-training.html)も参考にできます。

**RF5**：通常レシピはゲーム内で確認してください。追加2枠が確保できる場合の投入順を示します。最初のペンダントは内部空を鑑定で確認します。

<figure class="rf-lesson" markdown="0"><figcaption>RF5の手編みのマフラーで確認する投入順</figcaption><p>必須素材と配置はゲーム内レシピを確認します。</p><ol class="rf-flow"><li><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#pendant"></use></svg>ハートのペンダント</li><li><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#scarf"></use></svg>手編みのマフラー（改善例で追加）</li></ol></figure>

|比較|追加順|性能元|狙い・結果|
|---|---|---|---|
|基本|ペンダントのみ|ペンダント|マフラーの固有能力が消える構成|
|改善|ペンダント→マフラー|ペンダント|マフラー本体も残し両能力を狙う|

改善例ではペンダント、マフラー、補充素材Xという説明モデルが使われています。Xの種類や完成順を保証する図ではありません。性能元と通常枠にペンダントが重複しても、目的の能力が揃えば問題ありません。お守りにマフラー→ペンダントを追加する別経路もありますが、同じレシピではありません。[RF5特殊能力の説明](rf5-special-effect-inheritance.html)を参照してください。

<figure id="d05" class="rf-lesson"><figcaption>RF5で性能元が重複した場合</figcaption>
<details open><summary>異なる由来が4種類の例</summary><ul class="rf-slots"><li>性能元 A</li><li>枠1 B</li><li>枠2 C</li><li>枠3 D</li></ul></details>
<details><summary>性能元が重複して3種類の例</summary><ul class="rf-slots"><li>性能元 A</li><li>枠1 A（重複）</li><li>枠2 B</li><li>枠3 C</li></ul><p>Dが残っていません。</p></details></figure>

完成後は鑑定だけでなく実際の効果も確認します。RP軽減は同じレシピ・スキルLv・疲労など、経験値は同じ行動・スキルLvなどの条件で装備前後を比較する方法が考えられます。表示精度や具体的測定手順は未確認です。数値耐性は固有能力とは別に確認します。

## STEP 5　なぜ欲しい素材が残らないのか {#arrangement-inheritance}

完成品に残る可能性のある素材や装備を「候補」と呼びます。追加した素材だけが候補とは限りません。候補が4個以上なら最大3枠に収まらないため競合します。

<figure id="d06" class="rf-lesson"><figcaption>候補が保持枠を超える例</figcaption><ol class="rf-flow"><li>追加素材や素材装備の内部情報から候補が生まれる</li><li>A・B・C・Dの4候補から、最大3枠に収まる結果が選ばれる</li><li>例えばA・B・Dが残り、Cが落ちる</li></ol></figure>

例えばA・B・C・DのうちA・B・Dが残ればCは落ちています。欲しいものが候補にあることと、残ることは別です。候補が3個以内でも性能元・順序・効果発現が目的に合うとは限りません。候補を増やすことが常に不利という意味でもありません。

### 入れていない素材はどこから来る？ {#auto-arrange}

直接追加した素材、素材装備が以前から持つ内部アレンジ、靴・アクセサリー本体、今回の必須素材からの自動補充が主な出所です。追加なしの通常製作では必須素材3個以下なら補充0、4個なら1、5個なら2が基本です。追加や継承があると変わるので一律に当てはめません。

<figure id="d07" class="rf-lesson"><figcaption>必須素材数と新規オートアレンジの目安</figcaption>
<details><summary>必須素材3個</summary><p>自動アレンジ 0枠</p><ol class="rf-slots"><li><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#empty"></use></svg><span>空き</span></li><li><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#empty"></use></svg><span>空き</span></li><li><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#empty"></use></svg><span>空き</span></li></ol></details>
<details><summary>必須素材4個</summary><p>自動アレンジ 1枠</p><ol class="rf-slots"><li><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#auto"></use></svg><span>自動</span></li><li><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#empty"></use></svg><span>空き</span></li><li><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#empty"></use></svg><span>空き</span></li></ol></details>
<details open><summary>必須素材5個</summary><p>自動アレンジ 2枠</p><ol class="rf-slots"><li><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#auto"></use></svg><span>自動</span></li><li><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#auto"></use></svg><span>自動</span></li><li><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#empty"></use></svg><span>空き</span></li></ol></details></figure>

<figure id="d08" class="rf-lesson"><figcaption>完成品に想定外の素材が残る二つの経路</figcaption><dl><dt>新規オートアレンジ</dt><dd>今回のレシピの必須素材から新たに生じます。</dd><dt>既存内部アレンジ</dt><dd>素材に使った装備が以前から保持している情報が参照される場合があります。</dd></dl><p>どちらも完成品の構成に影響します。鑑定では、表示された素材がどこから来たかも確認します。</p></figure>

鑑定から脱落前の全候補を一意に復元できるわけではありません。製作前の鑑定も大切です。

## STEP 6　作り方を少し変えてみよう {#step-6}

確認済みの通常同カテゴリ条件では、最初の該当装備の内部が参照され、後続の内部は参照されません。靴・アクセサリーでは後続本体も候補になり得ます。製作画面の1枠目という意味ではなく、すべてのカテゴリ・特殊継承に共通する保証でもありません。

例えば靴Aの内部がX・Y、靴Bの内部がZなら、A→Bの確認条件で補充前候補はA・X・Y・Bです。同じ靴Bでも内部空と鑑定できた個体を用意してB→Aとすると、不要な内部候補を抑えられる場合があります。RF5では性能元も変わり得るので数値や能力も見直します。

既存の[シャッフル実演](shuffle-method.html#shuffle-appraisal-video)では、お守りに、もこもこのマフラー→賢者の証と入れる場合と逆順を比較しています。0:47・1:04の鑑定を見比べると、性能元と内部アレンジの違いを確認できます。前者は性能元マフラー、内部は賢者の証・ふわふわ毛・ふわ毛。後者は性能元賢者の証、内部は賢者の証・マフラーです。これは公開実演の記録に基づく説明です。

順番を変えるのがシャッフル、内部空の装備を先に使うのがクッション、中継装備の候補を段階的に整えるのがダミー製法です。どれも目的に応じた手段で、無条件に成功する方法ではありません。

<figure class="rf-lesson"><figcaption>RF4SPの多段階製作例</figcaption><ol class="rf-flow"><li>サクラカブを加えてステステスニーカーを作る</li><li>前の完成品を追加してゴーストブーツを作る</li><li>同じ要領でロケットウィング、次にフェアリーブーツへつなぐ</li></ol><p>この実演では最終鑑定で目的の靴3種が表示されました。工程と確認範囲は<a href="dummy-method.html#サクラカブを使う応用実演">サクラカブダミー製法の実演</a>を参照してください。</p></figure>

## STEP 7　実際のレシピを読み解こう {#step-7}

RF5のロケットゴーストは移動速度を狙う靴の製作例です。スニーキングブーツの必須素材3枠をゲーム内で確認し、次の順に追加します。

<figure id="rocket-ghost-craft" class="rf-lesson rf-craft-board" markdown="0">
<figcaption>RF5ロケットゴーストの投入順</figcaption>
<ol class="rf-slots rf-lesson-slots" role="list">
  <li class="rf-craft-required"><span class="rf-slot-number">1</span><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#material"></use></svg><span>必須素材</span><small>必須</small></li>
  <li class="rf-craft-required"><span class="rf-slot-number">2</span><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#material"></use></svg><span>必須素材</span><small>必須</small></li>
  <li class="rf-craft-required"><span class="rf-slot-number">3</span><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#material"></use></svg><span>必須素材</span><small>必須</small></li>
  <li class="rf-craft-extra"><span class="rf-slot-number">4</span><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#boots"></use></svg><span>内部空を確認したレザーブーツ</span><small>追加</small></li>
  <li class="rf-craft-extra"><span class="rf-slot-number">5</span><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#boots"></use></svg><span>ゴーストブーツ</span><small>追加</small></li>
  <li class="rf-craft-extra"><span class="rf-slot-number">6</span><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#boots"></use></svg><span>ロケットウィング</span><small>追加</small></li>
</ol>
<p class="rf-craft-check"><span>製作 → <svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#boots"></use></svg>スニーキングブーツ</span><span>→ <svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#appraise"></use></svg>3種の保持と効果を確認</span></p>
</figure>

レザー本体・ゴースト本体・ロケット本体を候補にする構成です。レザーブーツは不要な内部参照を抑える役割を持ち、RF5では性能元にもなります。**製作先・外見はスニーキングブーツ、性能元はレザーブーツ**です。実演の鑑定では3種類が表示されていますが、事前内部状態の独立確認・反復再現率・完全な効果発現は未確認です。[製作例と実演](rf5-rocket-ghost.html#rocket-recipe)で確認できます。

自分のレシピを考えるときも、まず目的、空き投入枠、性能元、内部状態、残したい候補を順に確認します。[装備継承シミュレーター](inheritance-designer.html)で作品・カテゴリ・必須素材数・追加順・内部状態を入力して候補を整理できます。未確認を空と入力しないでください。実際の効果や成功を保証するツールではありません。

## STEP 8　学んだことを確かめよう {#step-8}

覚えておきたい三つの原理は、①性能元とアレンジを分ける、②候補の出所と最大3枠を考える、③鑑定と実際の効果を確かめる、です。

<details class="rf-lesson" markdown="0"><summary>問題1　必須素材4個なら追加は何個？</summary><p>答え　2個。投入6枠と完成アレンジ3枠は別です。</p></details>

<details class="rf-lesson" markdown="0"><summary>問題2　RF5でマフラーを作り、ペンダントを性能元にしたらRP軽減が消えた。何を見る？</summary><p>答え　性能元とマフラー本体がアレンジに残ったかを確認します。外見だけでは能力は分かりません。</p></details>

<details class="rf-lesson" markdown="0"><summary>問題3　入れた覚えのない素材が残った。なぜ？</summary><p>答え　今回の必須素材からの補充や素材装備の内部参照が考えられます。メッシライトを使う構成では鉱石も候補になり得ます。鑑定だけで原因を特定できない場合もあります。</p></details>

<details class="rf-lesson" markdown="0"><summary>問題4　ロケットゴーストで内部空のレザーを先に使う理由は？</summary><p>答え　ゴースト→ロケットの前に置き、後続の不要な内部参照を抑えるためです。レザー本体も候補になり、RF5では性能元にもなります。</p></details>

<details class="rf-lesson" markdown="0"><summary>問題5　鑑定で目的の靴3種類が表示されたら成功？</summary><p>答え　保持は確認できましたが、実際の能力発現も確認します。</p></details>

### 最後の課題

好きな既存レシピを一つ選び、何を狙うか、なぜその素材・順番か、製作前後に何を確認するか、失敗したら何を見直すかを説明してみましょう。素材を変えるなら性能元や候補も変わらないか考えます。すべての仕様を覚える必要はありません。

## 次に進むなら

- [欲しい装備を作る](practical-equipment.html)：目的別の実用攻略。
- [自分で設計する：装備継承総合リファレンス](advanced-inheritance-design.html)：条件比較と逆算設計。
- [装備継承の統合理論](inheritance-basics.html)：候補形成とモデルの詳細。
- [製法診断](inheritance-diagnosis.html#symptoms)：失敗原因を整理。
- [クッション](cushion-method.html)・[ダミー](dummy-method.html)・[シャッフル](shuffle-method.html)・[製法比較](method-comparison.html)：具体的な工夫。
- [候補数計算器](candidate-count-calculator.html)：適用条件を確認して理論値を計算。

<section class="rf-lesson rf-lesson-supplement" markdown="1">

## 専門補足：順序が重要になる場合

ここからは必要になったときに読めば十分です。

### 物体Xとアレンジ順序 {#object-x}

物体Xは以降に適用される素材の数値効果の正負を反転させるために使います。反転したい素材が残っていても、完成時の順序が違えば結果は変わります。RF4SPでは[2候補と3候補の並び順を実機で比較](rf4sp-item-order.html)しています。

#### RF5の候補数3と4の境界 {#rf5-order-boundary}

筆者の確認では、RF5の通常のアレンジでは、再抽選を伴わず3枠に収まる場合、投入順が維持されます。旧研究資料の境界観測もこの挙動と整合します。別の装備を介した継承など、あらゆる3候補以下の条件で順序が固定されるかは未確認です。候補が4個以上になって再抽選が発生する条件では、どの素材が残るかと、残った素材の並び順の両方が変わり得ます。

<figure id="d09" class="rf-lesson" markdown="0">
<figcaption>RF5の完成アレンジを候補数で比較</figcaption>
<details open>
<summary>3候補：順序を維持する基本例</summary>
<p>通常の直接アレンジで、再抽選がない場合</p>
<p><strong>素材投入順</strong></p>
<ol class="rf-slots"><li><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#object"></use></svg><span>物体X</span></li><li><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#apple"></use></svg><span>無力のリンゴ</span></li><li><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#apple"></use></svg><span>無力のリンゴ</span></li></ol>
<p class="rf-order-arrow"><span aria-hidden="true">↓</span> 再抽選なし</p>
<p><strong>完成品のアレンジ枠（投入順を維持）</strong></p>
<ol class="rf-slots"><li><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#object"></use></svg><span>物体X</span></li><li><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#apple"></use></svg><span>無力のリンゴ</span></li><li><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#apple"></use></svg><span>無力のリンゴ</span></li></ol>
</details>
<details>
<summary>4候補：再抽選で残る素材や並び順が変わる例</summary>
<p><strong>継承候補</strong></p>
<ol class="rf-slots"><li><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#object"></use></svg><span>物体X</span></li><li><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#apple"></use></svg><span>無力のリンゴ</span></li><li><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#apple"></use></svg><span>無力のリンゴ</span></li><li><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#seed"></use></svg><span>カブの種</span></li></ol>
<p class="rf-order-arrow"><span aria-hidden="true">↓</span> 再抽選</p>
<p><strong>完成品のアレンジ枠</strong></p>
<p>60回の検証では、以下の3例をいずれも観測しました。</p>
<p>例1：リンゴ1個が脱落</p>
<ol class="rf-slots"><li><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#object"></use></svg><span>物体X</span></li><li><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#apple"></use></svg><span>無力のリンゴ</span></li><li><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#seed"></use></svg><span>カブの種</span></li></ol>
<p>例2：例1と同じ素材が残り、並び順が変化</p>
<ol class="rf-slots"><li><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#seed"></use></svg><span>カブの種</span></li><li><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#object"></use></svg><span>物体X</span></li><li><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#apple"></use></svg><span>無力のリンゴ</span></li></ol>
<p>例3：カブの種が脱落</p>
<ol class="rf-slots"><li><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#apple"></use></svg><span>無力のリンゴ</span></li><li><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#object"></use></svg><span>物体X</span></li><li><svg class="rf-craft-icon" aria-hidden="true" focusable="false"><use href="{{ '/assets/img/rf-craft-icons.svg' | relative_url }}#apple"></use></svg><span>無力のリンゴ</span></li></ol>
</details>
<p>候補と完成枠の関係を説明する図です。実機の抽選を再現するものではありません。</p>
</figure>

RF5の物体X検証では、4候補から3候補が残る条件で、60回の試行から**識別できる12通りの並び順すべて**を観測しました。同じ無力のリンゴ2個は見分けられないため、入れ替えだけで異なる状態には数えません。12状態が等確率なら期待回数は各5回です。Pearsonのカイ二乗適合度検定では **χ²＝6.0、自由度11、p≒0.873** で、この60回の結果から等確率仮説は棄却できませんでした。内部処理の確率や、他のレシピでも同じ分布になるかは、この検定では確定できません。

[シャッフル製法](shuffle-method.html)が扱うのは、製作時の投入順を変えて、どの装備の内部アレンジが参照されるかを調整することです。ここで比較したのは、候補が選ばれた後の完成品の並び順です。


</section>

</div>
