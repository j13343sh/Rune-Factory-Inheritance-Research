---
layout: rf-guide
slug: shuffle-method
title: シャッフル製法｜RF4SP・RF5の投入順の工夫
description: RF4SP・RF5で使える投入順の工夫を、RF5の実機比較とRF4SPの実践例で紹介します。
kind: 製法
lang: ja
lead: 同じ素材でも、最初に使う装備によってリセットが必要になる場合があります。
seo_title: シャッフル製法｜RF4SP・RF5の装備継承と投入順
seo_description: RF4SP・RF5で使えるシャッフル製法。不要な抽選条件を減らす投入順の工夫を、RF5の実機比較とRF4SPのアクセサリー実践例で紹介します。
---

[装備継承・アレンジのステップガイド](equipment-inheritance-guide.html)で、枠の違いと作品ごとの特殊能力を確認できます。

<h2 id="shuffle-quiz">同じ素材なのに運ゲーになるのはどちら？</h2>

シャッフル製法はRF4SP・RF5で使えます。以下の画像と投入順の比較はRF5の実機例です。RF4SPでは[育成用アクセサリーの実践例](rf4sp-skill-training.html#ペンダントとマフラーの効果を一つにまとめる)があります。

同じ装備を、違う順番で入れました。欲しい組み合わせを作るために、やり直しが必要になる可能性があるのは、どちらでしょうか？

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:1rem">
<figure style="margin:0"><img src="{{ '/assets/images/shuffle/left.webp' | relative_url }}" alt="RF5 装飾画面。もこもこのマフラー、賢者の証の順に投入" style="width:100%;height:auto" loading="lazy"><figcaption>A（左）：もこもこのマフラー → 賢者の証</figcaption></figure>
<figure style="margin:0"><img src="{{ '/assets/images/shuffle/right.webp' | relative_url }}" alt="RF5 装飾画面。賢者の証、もこもこのマフラーの順に投入" style="width:100%;height:auto" loading="lazy"><figcaption>B（右）：賢者の証 → もこもこのマフラー</figcaption></figure>
</div>

<details style="margin:1rem 0"><summary><strong>答えを見る</strong></summary><p><strong>答えはA（左）です。</strong> この実機例では左の順序で抽選に依存する工程が生じ、右の順序ではその工程を回避できました。Aでも初回に狙いどおりになることがあります。</p></details>

この性質を利用して、不要な抽選やリセマラを減らす方法を、本研究では**シャッフル製法**と呼びます。

## 動かすのは「順序」

理由は、内部アレンジ参照（旧称「再帰処理」）の観測結果から説明できます。

<figure style="margin:1rem 0"><a href="{{ '/assets/images/shuffle/reference.png' | relative_url }}"><img src="{{ '/assets/images/shuffle/reference.png' | relative_url }}" alt="RF5の三条件比較。性能継承元と追加アレンジ側で内部アレンジの参照結果が異なる観測例" style="width:100%;height:auto" loading="lazy"></a><figcaption>観測当時の比較図（クリックで拡大）。図中の「再帰処理」は旧称であり、内部実装を確定するものではありません。</figcaption></figure>

比較図では、内部アレンジを持つもこもこのマフラーを追加アレンジ側に置いた条件と、性能継承元側に置いた条件で、完成品に現れる内部素材の情報が異なりました。装備本体が候補になることと、その内部アレンジが参照されることは別の観測です。

[ロケット→ゴーストの具体例](inheritance-basics.html#first-reference-example)でも、先頭の内部A・Bが参照され、後続の内部C・Dは参照されない一方、両方の本体が候補になります。順序を替えると参照される内部情報が変わり得るため、同じ素材でも競合する候補の構成が変わると説明できます。

重要なのは、乱数を操作することではなく、不要な抽選条件を減らせる投入順を選ぶことです。[オートアレンジと内部アレンジの基礎](inheritance-basics.html#装備製作を読む順序)も参照してください。

<h2 id="shuffle-steps">シャッフル製法の手順</h2>

順番を替えると、性能継承元も変わります。試す前に、狙う性能をどの装備から引き継ぐか、追加枠が足りるかを確認してください。

<ol class="steps"><li>通常レシピと追加装備を固定する。</li><li>各装備の内部アレンジを事前鑑定して記録する。</li><li>同カテゴリ装備の投入順を調整して製作する。</li><li>完成品を鑑定し、狙う特殊効果も別に確認する。</li></ol>

{% include rf/evidence.html type="観測" text="RF5の製作例では、同じ素材の順序変更により不要なランダム依存段階を避けられました。全レシピでの成功保証ではありません。" %}

内部が空の装備を先頭へ置く[クッション製法](cushion-method.html#候補集合を変える原理)は、この条件付き規則を利用する応用です。ダミー製法は候補の構成・種類を工夫する別の着眼点です。

本研究の装備鑑定担当は、RF4SPではバレット、RF5ではマーティンです。

**未確認**：全レシピへの適用、走査順序、内部候補登録アルゴリズム、成功率の一般値。RF5の実機比較から、RF4SPでの同一手順・同一成功率・同一内部処理は確認できません。

[クッション製法](cushion-method.html) / [3製法比較](method-comparison.html)

## RF5の実演：お守りを製作して鑑定 {#shuffle-appraisal-video}

{% include rf/method-video.html clip="RF5_shuffle_accessory_appraisal" label="RF5 投入順を変えたアクセサリーの製作・鑑定（1分11秒）" caption="前半は装飾台、後半はマーティンによる2個のお守りの鑑定です。鑑定は約0:47と1:04から確認できます。" %}

|映像の位置|完成品の外見・性能元|合成素材として表示されたもの|
|---|---|---|
|約0:47〜0:48|お守り・賢者の証|賢者の証、もこもこのマフラー|
|約1:04〜1:07|お守り・もこもこのマフラー|賢者の証、ふわふわ毛、ふわ毛|

同じ外見のお守りでも、性能元の表示と、合成素材欄に現れる内部由来の素材が変わります。冒頭の投入順の比較と見合わせると、どの装備が先に参照されるかで内部アレンジの候補が変わる、という既存の説明を具体的な画面で確認できます。表は動画で読める鑑定表示の記録です。反復成功率や特殊効果の実発現まではこの映像で測定していません。

RF5で投入順を変えると、内部アレンジの参照元に加え、性能元も変わる場合があります。基礎防御・魔法防御の差が用途に響きにくいアクセサリーでは、目的の特殊能力を安定して残すことを優先する選択もできます。性能元に由来する固有の耐性や数値が必要なら、性能元を維持するか、別の装備や強化素材で補えるか確認します。

投入順を選ぶ目的は、不要な内部アレンジの混入と継承抽選を減らすことです。[性能継承と多段階製作の確認項目](rf5-performance-inheritance.html)も参照してください。

## 出典と確認範囲

実機画像・観測比較図は今回の検証で使用した資料です。[内部アレンジ参照の現行研究記事](https://github.com/j13343sh/Rune-Factory-Inheritance-Research/blob/main/articles/Recursive-Processing.md)。旧称「再帰処理」を内部実装の確定名称として使用しません。
