---
layout: rf-en
lang: en
title: Equipment Crafting and Inheritance in Rune Factory 4 Special and 5
seo_title: Rune Factory 4 Special & 5 Equipment Inheritance Guide
seo_description: Learn how to inherit stats and special effects, craft shoes and accessories, upgrade equipment, and use Light Ore in Rune Factory 4 Special and Rune Factory 5.
og_locale: en_US
og_site_name: Rune Factory Equipment Inheritance Research
seo_language: en
permalink: /en/
seo_public: true
---

You can craft gear with the look you want and carry over the stats or effects you need. This guide covers Rune Factory 4 Special (RF4SP) and Rune Factory 5 (RF5). Start by deciding what you want from the finished item. A weapon may need higher attack, while a pair of shoes may need a movement or evasion effect.

## Plan the craft before upgrading

A recipe uses up to six material slots, including its required ingredients. The finished item can hold up to three arrangement entries. Count the free recipe slots before you start. If the pieces you want cannot all fit, consider an intermediate item that already carries some of those effects.

Check stats and arrangement separately. Stats tell you what performance the finished item inherited. Appraisal helps you see which materials or pieces of equipment survived in the arrangement. Ask Barrett in RF4SP, or either Martin or Darroch in RF5. For an effect such as movement speed, try wearing the finished item as well. An item’s appearance does not tell you whether its special effect is active.

Upgrade the final item after crafting and checking inheritance. In RF5, upgrades on an intermediate item do not carry forward through ordinary performance inheritance. Adding a pair of shoes or an accessory as an upgrade to an already finished item does not transfer its equipment-specific special effect.

**Reading the Japanese guides:** Use your browser’s **Translate** option when you open a Japanese guide or tool linked below. Keep the Japanese item name handy when a translated recipe or equipment name differs from the name in your game. The glossary at the end lists some useful terms.

[Equipment inheritance basics (Japanese)]({{ '/guides/equipment-inheritance-guide.html' | relative_url }}) · [RF5 stat inheritance and multi-stage crafting (Japanese)]({{ '/guides/rf5-performance-inheritance.html' | relative_url }})

<h2 id="carry-over-shoe-and-accessory-effects">Carry over shoe and accessory effects</h2>

When you use shoes to craft shoes, or an accessory to craft another accessory, the added item itself can become a candidate alongside entries from an internal arrangement. This makes it possible to combine several effects.

In RF4SP’s ordinary shoe crafting, the finished shoe keeps its own innate ability. In RF5’s ordinary stat inheritance, the stat donor supplies the innate effect. The extra effects still depend on what survives in the arrangement. When an RF5 craft misses an effect, check both the stat donor and the arrangement before rebuilding the recipe.

## Use Light Ore for cross-category weapon crafting

To use one weapon’s appearance and moves with another weapon category’s stats, reserve two free slots and add the stat donor and Light Ore. Check the final stats, then compare defense and magic defense with and without a shield if shield performance matters to your build. Numerical shield stats and elemental or status resistances are separate. The weapon and shield guide explains the tested category differences and scale upgrades.

[Light Ore, weapon categories, and shields (Japanese)]({{ '/guides/weapon-category-shield.html' | relative_url }})

<div class="iw-step">01 · The candidate pool</div>

## You added one item. Why are there so many candidates?

You added a single pair of shoes. But what if those shoes already carry three arrangement entries?

When crafting shoes, the shoes themselves can become a candidate alongside the entries they carry. The candidate pool contains the items and entries that could end up in the finished arrangement.

{% capture iw_shoes %}<span class="token iw-shoes">Shoes</span>{% endcapture %}
{% capture iw_entries %}<span class="token">A</span><span class="token">B</span><span class="token">C</span>{% endcapture %}
<figure class="panel iw-model">
  <div class="iw-row"><strong>One pair of shoes</strong><div class="tokens iw-pair">{{ iw_shoes }}<div class="iw-inside"><small>Internal arrangement</small><div class="tokens">{{ iw_entries }}</div></div></div></div>
  <div class="iw-row"><strong>Four possible candidates</strong><div class="tokens">{{ iw_shoes }}{{ iw_entries }}</div></div>
  <div class="iw-row"><strong>Room for up to three</strong><div class="tokens iw-slots"><span class="token">?</span><span class="token">?</span><span class="token">?</span></div></div>
  <figcaption><strong>Four candidates. Three slots. What gets left out?</strong>
  <p>The number of items you add is not necessarily the number of candidates.</p>
  This example assumes that the shoes and all three entries are candidates, with no other candidates added. It illustrates a model based on observed results. The exact selection process and individual odds are not shown.</figcaption>
</figure>

<div class="iw-step">02 · The cushion method</div>

## Sometimes, an empty pair of shoes is exactly what you need.

What if the first pair of shoes you add carries nothing inside?

In certain crafting setups, the game can use the internal arrangement of the first pair of shoes you add while bypassing those of later pairs. If that first pair has an empty internal arrangement, it can help keep unwanted materials out of the candidate pool.

**This is the idea behind the cushion method.**

<figure class="panel iw-model">
  <div class="iw-row"><strong>One pair of shoes</strong><div class="tokens iw-pair">{{ iw_shoes }}<div class="iw-inside"><small>Internal arrangement</small><span class="iw-empty">Empty</span></div></div></div>
  <figcaption><strong>The shoes are still a candidate. They just bring no arrangement entries of their own.</strong>
  <p>This shows only what this pair contributes. Empty means the shoes carry no arrangement entries. Auto-arrangement can still introduce other candidates.</p></figcaption>
</figure>

Appraise the shoes before you use them, and check which pair you add first. Place the empty pair first among the applicable items of the same category. If that pair already has an effect you want, its presence among the candidates works in your favor. Check the recipe for required ingredients that could also enter the pool.

[See the cushion method in practice (Japanese)]({{ '/guides/cushion-method.html' | relative_url }}) · [Auto-arrangement (Japanese)]({{ '/guides/auto-arrange-control.html' | relative_url }}) · [RF5 special effects (Japanese)]({{ '/guides/rf5-special-effect-inheritance.html' | relative_url }}) · [RF5 shoes (Japanese)]({{ '/guides/rf5-recommended-shoes.html' | relative_url }}) · [RF5 accessories (Japanese)]({{ '/guides/rf5-recommended-accessories.html' | relative_url }})

<div class="iw-step">03 · Light Ore trials</div>

<h2 id="what-the-light-ore-trials-found">What happened after 4,000 crafting attempts?</h2>

**What happens when you change the materials you use?**

To explore that question, let's look at a different crafting experiment in Rune Factory 5.

Would using more copies of the same material change the results? In Rune Factory 5, I tested four Light Ore inheritance setups using Love Crystals. I crafted 1,000 weapons per setup, for a total of 4,000 trials.

A weapon showing **9% HP drain** counted as a success. A weapon showing **6%** counted as a failure.

{% assign iw_rates = "3,250,25.0|4,387,38.7|5,519,51.9|6,571,57.1" | split: "|" %}
<figure class="chart iw-rates">
  <figcaption><strong>Observed success rates — Rune Factory 5</strong>Light Ore inheritance with Love Crystals · 1,000 trials per setup</figcaption>
  <div aria-hidden="true">
    <div class="axis"><span>0%</span><span>25%</span><span>50%</span><span>75%</span><span>100%</span></div>
    {% for row in iw_rates %}{% assign r = row | split: "," %}
    <div class="bar-row"><span>{{ r[0] }}-stack</span><div class="track"><div class="bar" style="width:{{ r[2] }}%"></div></div><strong>{{ r[2] }}%</strong></div>
    {% endfor %}
  </div>
  <table aria-label="RF5 Light Ore trial results">
    <thead><tr><th scope="col">Experimental setup</th><th scope="col">Successful trials</th><th scope="col">Observed success rate</th></tr></thead>
    <tbody>{% for row in iw_rates %}{% assign r = row | split: "," %}
      <tr><th scope="row">{{ r[0] }}-stack</th><td>{{ r[1] }} / 1,000</td><td>{{ r[2] }}%</td></tr>
    {% endfor %}</tbody>
  </table>
  <p>The stack labels identify the experimental setups. They do not represent the total candidate count or the number of materials you can freely add to a recipe.</p>
</figure>

The observed success rate rose from 25.0% in the 3-stack setup to 57.1% in the 6-stack setup. These results apply to the tested setups. They do not establish the game's internal selection rules or predict the success rate of every recipe.

### A separate test in Rune Factory 4 Special: 400 trials

In RF4SP, I compared Love Crystal and Glitta Augite at 3-stack and 6-stack, with 100 trials per material and setup. Love Crystal succeeded **29/100** and **59/100** times, respectively. Glitta Augite succeeded **28/100** and **58/100** times. The Love Crystal trials used the 9% versus 6% comparison. The Glitta Augite trials used an appraisal showing three copies as the success criterion. The measured rates were close in these recipes. Material differences may still matter in other setups.

### What do you want in your candidate pool?

**More candidates can mean more competition. More copies of what you want can also help.**

Which candidates are in the pool? And how many copies of each?

The candidate-count calculator models selection without replacement under equal-probability assumptions for the specified candidates. Use it to compare situations that fit those assumptions. Actual odds for a different craft need their own evidence, especially when candidate selection or survival differs between the two games.

[RF5 trial report (Japanese)]({{ '/guides/rf5-4000-trials.html' | relative_url }}) · [RF4SP trial report (Japanese)]({{ '/guides/rf4sp-messhilite-trials.html' | relative_url }}) · [Candidate-count calculator (Japanese)]({{ '/guides/candidate-count-calculator.html' | relative_url }}) · [Crafting and inheritance diagnostic (Japanese)]({{ '/guides/inheritance-diagnosis.html' | relative_url }})

## Quick glossary

| English | Japanese |
| --- | --- |
| Equipment inheritance | 装備継承 |
| Stat inheritance | 性能継承 |
| Special effect inheritance | 特殊能力継承 |
| Love Crystal | 愛の結晶 |
| Glitta Augite | グリッタ輝石 |
| Internal arrangement | 内部アレンジ |
| Auto-arrangement | オートアレンジ |
| Light Ore | メッシライト鉱石 |
| Upgrading | 強化 |

## English research and historical references

[English research article index](https://github.com/j13343sh/Rune-Factory-Inheritance-Research/tree/main/articles) · [Candidate-count model](https://github.com/j13343sh/Rune-Factory-Inheritance-Research/blob/main/articles/Candidate-Count-Model.md) · [Light Ore inheritance study (historical PDF)]({{ '/pdf/english_edition/08_Messhilite_Inheritance_Analysis.pdf' | relative_url }})

<aside class="iw-close">
  <strong>What will you craft?</strong>
  <p>Every piece of equipment starts with a choice.</p>
  <p>What do you want to keep?<br>What are you willing to leave behind?</p>
</aside>
