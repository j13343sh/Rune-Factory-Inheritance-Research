---
layout: rf-guide
slug: crafting-effort-calculator
noindex: true
title: 装備製作負荷シミュレーター
kind: 計算ツール
lang: ja
lead: 成功率と作業時間を入力し、装備が1個完成するまでの平均的な負担を比べます。
description: 2つの装備製法を、準備・成功・失敗にかかる時間と成功率から比較します。
---

<link rel="stylesheet" href="{{ '/assets/css/rf-crafting-effort.css' | relative_url }}">
<script type="module" src="{{ '/assets/js/rf-crafting-effort.mjs' | relative_url }}"></script>

## 2つの製法を比べる

初期準備には、最初の1回だけ行う作業を入力します。成功試行には製作から成功確認まで、失敗試行には製作から失敗確認・ロードや再準備までを含めます。時間の単位はすべて秒です。

<div data-crafting-effort markdown="0">
  <p data-effort-static>フォームでの計算にはJavaScriptが必要です。下に計算式と適用条件を掲載しています。</p>
  <form hidden>
    <div class="effort-grid">
      {% assign methods = 'A,B' | split: ',' %}
      {% for method in methods %}
      <fieldset>
        <legend>製法{{ method }}</legend>
        <label for="probability-{{ method }}">1回の成功率（%）</label>
        <input id="probability-{{ method }}" name="probability-{{ method }}" type="number" min="0" max="100" step="any" required>
        <label for="setup-{{ method }}">初期準備（秒）</label>
        <input id="setup-{{ method }}" name="setup-{{ method }}" type="number" min="0" step="any" required>
        <label for="success-{{ method }}">成功試行（秒）</label>
        <input id="success-{{ method }}" name="success-{{ method }}" type="number" min="0" step="any" required>
        <label for="failure-{{ method }}">失敗試行（秒）</label>
        <input id="failure-{{ method }}" name="failure-{{ method }}" type="number" min="0" step="any" required>
      </fieldset>
      {% endfor %}
    </div>
    <button type="submit">比較する</button>
  </form>
  <p data-effort-error role="alert" hidden></p>
  <section data-effort-results aria-label="比較結果" hidden>
    <p class="effort-summary" role="status" data-effort-summary></p>
    <dl class="effort-rows">
      <div class="effort-columns" aria-hidden="true"><span></span><strong>製法A</strong><strong>製法B</strong></div>
      {% assign labels = '期待総作業時間,期待試行回数,期待失敗回数,90%以上に必要な試行数,95%以上に必要な試行数,99%以上に必要な試行数' | split: ',' %}
      {% for label in labels %}
      <div class="effort-columns">
        <dt>{{ label }}</dt>
        <dd data-effort-value aria-label="製法A"></dd>
        <dd data-effort-value aria-label="製法B"></dd>
      </div>
      {% endfor %}
    </dl>
    <p>各試行は独立で、各製法の成功率は毎回一定、初期準備は1回と仮定します。期待値は平均の目安です。90・95・99%は少なくとも1回成功する確率で、所要時間の上限や成功保証を示す値ではありません。</p>
  </section>
</div>

## 計算式と適用条件

成功確率を *p*、初期準備を *T₀*、成功試行を *Tₛ*、失敗試行を *T𝒇* とすると、初回の成功までの期待試行回数は 1/*p*、期待失敗回数は (1−*p*)/*p* です。**期待総作業時間は *T₀* ＋ *Tₛ* ＋ 期待失敗回数 × *T𝒇*** です。

*n* 回以内に1回以上成功する確率は 1−(1−*p*)ⁿ です。90・95・99%の各行には、その確率以上になる最小の試行数を表示します。0%では何回試しても到達せず、100%なら初回で到達します。非常に大きい試行数や数値精度の境界にある値は概数として表示します。

成功率は利用者が入力した値を使います。装備や素材からゲーム内の成功率を推定する機能はありません。失敗後に条件や成功率が変わる場合は、このモデルから得た値を目安として扱ってください。

**入力例（説明用の仮定値）**。製法Aを成功率25%・準備0秒・成功60秒・失敗60秒、製法Bを60%・準備300秒・成功60秒・失敗60秒とすると、平均はAが4分、Bが6分40秒です。
