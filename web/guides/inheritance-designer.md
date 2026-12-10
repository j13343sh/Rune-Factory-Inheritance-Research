---
layout: rf-guide
slug: inheritance-designer
title: 装備継承シミュレーター
description: ルーンファクトリー4スペシャル・5の製作台で、装備継承の候補・アレンジ3枠の競合・完成時の順序を確認できます。
lead: 製作台に装備や素材を置いて、何が継承候補になり、3つのアレンジ枠をどう取り合うかを確認できます。
kind: 装備継承ツール
lang: ja
seo_public: true
seo_title: 装備継承シミュレーター｜ルーンファクトリー4SP・5
permalink: /guides/inheritance-designer.html
---

## 製作台で試す {#simulate}

<noscript><p>製作台の操作にはJavaScriptが必要です。適用範囲と関連記事はこのページで確認できます。</p></noscript>

<div class="rf-inheritance-designer" markdown="0">
<div class="designer">
<section class="rf-diagnosis-box" aria-labelledby="bench">
<h2 id="bench">製作台</h2>
<label class="crafted-name">作成装備名（任意）<input id="crafted-name" type="text"></label>
<div class="controls">
<label>作品<select id="game"><option>RF5</option><option>RF4SP</option></select></label>
<label>完成装備<select id="category"><option>武器</option><option>盾</option><option selected>鎧</option><option>帽子</option><option>靴</option><option>アクセサリー</option></select></label>
<label>必須素材<select id="required"></select></label>
</div>
<div id="weapon-controls" class="controls"></div>
<div id="notice" role="status"></div>
<div class="tray" id="tray" aria-label="製作の6枠"></div>
<a class="result-jump" id="result-jump" href="#forecast">継承予測を見る</a>
<div id="editor"></div>
<div id="goals"></div>
<label><input id="check-object-x-first" type="checkbox"> 物体Xが完成時の先頭か確認する</label>
<details><summary>素材名を設定（任意）</summary>
<p>同種の素材を使用する場合は、同じ素材を選択してください。同じ名前の素材は同種として扱います。</p>
<div id="material-names" class="controls"></div>
</details>
<details><summary>構成例を読み込む</summary>
<p>読み込むと現在の製作台と素材名を置き換えます。</p>
<h3>基本例</h3><div id="basic-examples" class="actions"></div>
<h3>応用例</h3><div id="advanced-examples" class="actions"></div>
</details>
<button class="quiet-button" data-action="reset">投入枠を空にする</button>
</section>
<section class="rf-diagnosis-box prediction" aria-labelledby="forecast">
<h2 id="forecast">継承予測</h2>
<div id="result" aria-live="polite"></div>
<details id="evidence"><summary>判定根拠と確認範囲</summary><div id="notes"></div></details>
<details id="observation"><summary>鑑定結果を記録</summary><div id="observation-controls"></div></details>
</section>
</div>
</div>

## 判定の適用範囲 {#scope}

必須素材の数をゲーム内のレシピに合わせ、追加枠に装備や素材を置きます。未確認の内部アレンジは空の内部と区別してください。候補数、残る候補、完成時の順序は別々に表示します。

RF5の確率表示は、対応するメッシライト継承条件での等確率・非復元モデルによる理論値です。RF4SPでは候補と3枠の競合を表示します。未確定の順序や抽選確率、特殊能力の発現は、完成品の鑑定や実機で確認してください。

製法の選び方や仕組みは、[装備継承・アレンジのステップガイド](equipment-inheritance-guide.html)と[製法比較](method-comparison.html)で確認できます。
