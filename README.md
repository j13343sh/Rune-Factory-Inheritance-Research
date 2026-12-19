# Rune Factory Inheritance Research — RF装備継承研究

**Research Website / 研究サイト:** [English equipment guide](https://j13343sh.github.io/Rune-Factory-Inheritance-Research/en/) · [日本語版](https://j13343sh.github.io/Rune-Factory-Inheritance-Research/)

攻略・製作例・実機検証を探す方は、上記の日本語版をご覧ください。GitHubには、英語の研究記事、数理モデル、観測記録、PDFなどの資料をまとめています。

[日本語](#日本語) | [English](#english)

## 日本語

**ルーンファクトリー4スペシャル（ルンファク4SP／RF4SP）・ルーンファクトリー5（ルンファク5／RF5）の装備継承・装備アレンジの仕組みや継承確率を、実機観測と統計・数学モデルから調べた研究アーカイブです。**

装備製作で狙った性能が継承される条件や、候補数と成功確率の関係を研究しています。一般的な攻略手順のまとめではなく、観測結果・数理モデル・未解決の仮説を区別して整理しています。

将来的には、ルーンファクトリー6（ルンファク6／RF6）についても、装備継承に関連する検証可能な仕組みが確認できれば、研究対象として追加する予定です。

![候補数モデルはなぜ生まれたのか](images/candidate-count-model/candidate-count-model-origin-jp.png)

欲しい性能が継承されるかどうかは、投入した素材の数だけでは説明できません。「何が候補になるか」を見極め、狙う結果に合わせて製作条件を設計する。この考え方を[候補数モデル（Candidate Count Model）](articles/Candidate-Count-Model.md)として整理しています。

![候補数モデルの概要](images/candidate-count-model/candidate-count-model-overview-jp.png)

公開する実機観測の結果は、ゲーム内の反復試行と統計分析に基づきます。数理モデルは仮定と適用範囲を示し、参照情報は独立に確認した結果と区別します。装備本体候補化、内部アレンジ参照、第一同カテゴリ内部アレンジ参照は観測された挙動として扱い、候補プールへ至る未確認の内部処理は断定しません。「第一」は投入順と結果の対応を指し、内部で先頭から走査する仕組みが確認されたという意味ではありません。

またサブコンテンツとして好感度戦略なども公開しています。



**日本語の詳細資料：** [公開Google Drive](https://drive.google.com/drive/u/0/folders/1y9JR9AFVTS0ytAcWwDjW5m9K1c4tW2cB?ths=true)（PDF・観測記録など）  
**GitHub内の案内：** [英語の研究記事一覧](articles/README.md) · [研究全体の道筋](ROADMAP.md)・[日本語PDF](https://github.com/j13343sh/Rune-Factory-Inheritance-Research/tree/main/pdf)

---

## English

Observation-based research archive for **Rune Factory 4 Special** and **Rune Factory 5**.

Have you ever wondered why some inheritance attempts succeed much more often than others?

This research began while trying to create roleplay-oriented equipment without sacrificing performance, while keeping the required effort practical.

Rather than relying on repeated trial and error, I wanted to understand why some inheritance setups were consistently easier than others.

This repository documents the observations, models, and experiments that eventually led to the Candidate Count Model.

The gameplay findings published here are based on repeated in-game observations and statistical analysis. We state the assumptions and scope of our models and distinguish reference material from independently verified findings.

In the future, I intend to accumulate insights regarding **Rune Factory 6** as well.

---

## Mathematical Perspective

```mermaid
flowchart TB

%% =========================================================
%% Observation Targets
%% =========================================================

subgraph Targets["Observation Targets"]
    EI["Equipment Inheritance"]
    SI["Shop Inventory"]
end

%% =========================================================
%% Common Observation Framework
%% =========================================================

EI --> CC
SI --> CC

CC["Candidate Collection"]
CC --> CS["Candidate Set"]
CS --> CB["Candidate Combination"]
CB --> SEL["Candidate Selection"]
SEL --> OUT["Observed Outcome"]

%% =========================================================
%% Mathematical Perspective
%% =========================================================

subgraph Math["Mathematical Perspective"]
    ST["Set Theory"]
    COM["Combinatorics"]
    PROB["Probability"]
end

ST -.-> CS
COM -.-> CB
PROB -.-> SEL

%% =========================================================
%% Repository Architecture
%% =========================================================

subgraph Repo["Repository Perspective"]
    RP["Repository Philosophy"]
    COF["Common Observation Framework"]
    IRM["Individual Research Models"]
end

RP --> COF
COF --> IRM

IRM --> CCM["Candidate Count Model"]
IRM --> INH["Equipment Inheritance"]
IRM --> SHOP["Shop Inventory"]
```

Many Rune Factory systems may share a common structural pattern observed through gameplay.

Candidate Set
↓
Combination
↓
Selection
↓
Observed Outcome

This repository approaches equipment inheritance and shop inventory through this common structure.

The framework draws upon concepts from:

- Set Theory
- Combinatorics
- Probability (when random selection is involved)

---

## Repository Status

Current phase: **Release Preparation**

The repository architecture, article relationships, and directory structure are treated as stable for release.

This README serves as the public entry point.

For the full navigation graph, see:

- [ROADMAP](ROADMAP.md)

---

## Main Research Root

The central research root of this repository is:

- [Candidate Count Model](articles/Candidate-Count-Model.md)

The Candidate Count Model is an observation-based framework for interpreting inheritance behavior through candidate structure, combination space, and success probability.

---

## Major Research Articles

These articles are existing repository nodes connected to the Candidate Count Model.

### Candidate Count Branch

- [Auto Arrange](articles/Auto-Arrange.md)  
  Observation-based model describing how required recipe materials may become inheritance candidates.

- [Equipment-Body Candidateization](articles/Self-Contamination.md)  
  Observed entry of a source equipment body; the filename retains historical terminology. Candidate-pool construction remains unknown.

- [Internal Arrangement Reference / First Same-Category Internal-Arrangement Reference](articles/Recursive-Processing.md)  
  Broad observation of later internal Arrangement reference. In repeated tests with multiple same-category equipment pieces, the result corresponded to the piece placed first, and reversing input order changed the result. This conditional behavioral rule is **First Same-Category Internal-Arrangement Reference**. The historical “Recursive Processing” filename does not establish an internal algorithm.

- [Success Probability](articles/Success-Probability.md)  
  Mathematical interface connecting candidate count, combination space, and expected inheritance success.

- [Light Ore Inheritance](articles/Messhilite-Inheritance.md)  
  Validation-oriented article using Light Ore inheritance observations to test candidate-count and combination-space explanations.

---

## Gameplay Articles

These articles document practical gameplay strategies, complete playthroughs, and observation-based case studies derived from repeated experimentation and long-term play.

### Strategy Guides

* [Efficient Friendship Farming Strategy](articles/Efficient-Friendship-Farming-Strategy.md)
* [RF5 Daily Friendship Farming Guide](articles/RF5-Daily-Friendship-Farming-Guide.md)
* [RF4SP Daily Friendship Farming Guide](articles/RF4SP-Daily-Friendship-Farming-Guide.md)
* [Triple Gift Mechanics](articles/Triple-Gift-Mechanics.md)
* [The Hidden Cost of Shipping Everything](articles/The-Hidden-Cost-of-Shipping.md)

### Case Studies

Practical examples demonstrating how observation-based strategies perform during real gameplay.

* [Rune Factory 5 Spring Story Clear (NG+)](case-studies/RF5-Spring-Story-Clear.md)
* [Rune Factory 5 Rigbarth Maze Early Challenge](case-studies/RF5-Rigbarth-Maze-Early-Challenge.md)
* [Rune Factory 5 Spring 4–5 Copper Route](case-studies/RF5-Spring-4-5-Copper-Route.md)
* [Rune Factory 5 Treasure Chest Pattern](case-studies/RF5-Treasure-Chest-Pattern.md)


---

## Repository Folders

```text
README.md
ROADMAP.md

articles/
case-studies/
csv/
game-guide/
images/
mermaid/
pdf/
reference-assets/
research/
research-methodology/
ルンファク（全部入り文字列検索可）/

web/
.github/
```

## research-methodology/

This repository documents not only research results, but also the thinking and judgment processes used to obtain them.

- [Research Process](research-methodology/research-process.md)  
  A visual overview of how questions, parallel evaluation, decisions, validation, and learning form a continuous research cycle.

- [Judgment Architecture](research-methodology/judgment-architecture.md)  
  A conceptual model explaining how Judgment, Knowledge, Experience, and Reality interact.

For the full methodology overview, see the [Research Methodology index](research-methodology/README.md).

---

### articles/

English Markdown research articles and gameplay guides.

This folder contains the primary AI-search-friendly entry points for the repository, including observation-based research, gameplay strategies, and practical guides.

* [Articles README](articles/README.md)

---

### case-studies/

Observation-based gameplay documentation.

This folder contains complete playthroughs, optimization attempts, discovery records, and practical case studies demonstrating how repository strategies perform during actual gameplay.

---

### images/

Image assets used throughout the repository.

Images are organized by article or topic.

---

### mermaid/

Mermaid source files used to generate repository diagrams.

Rendered figures may be stored under `images/`.

---

### pdf/

Stable Japanese research archive.

These PDF documents preserve detailed observations, validation reports, mathematical interpretation, and long-form discussion.

---

### research/

Experimental records, validation documents, datasets, and supporting research materials.

---

### csv/

Structured datasets and reference tables used during validation and analysis.

---

### ルンファク（全部入り文字列検索可）/

Searchable Japanese source archive containing the complete text version of the research materials.

---

### web/

Source files for the public research website, including Jekyll layouts, guides, navigation, stylesheets, and interactive calculators.

The website implementation is maintained separately from the original research materials.

The website is built and deployed automatically through GitHub Actions, preserving existing public URLs without duplicating the research archive.

---

### .github/

GitHub Actions workflows and supporting scripts for website builds, public path preservation, validation, and deployment.

---

## PDF Research Archive

The detailed Japanese PDF archive includes:

- [00_README_継承仕様整理](pdf/00_README_継承仕様整理.pdf)
- [00_サマリー](pdf/00_サマリー.pdf)
- [01_用語定義](pdf/01_用語定義.pdf)
- [02_基本仕様整理](pdf/02_基本仕様整理.pdf)
- [03_オートアレンジ詳細](pdf/03_オートアレンジ詳細.pdf)
- [04_自己混入解析](pdf/04_自己混入解析.pdf) — historical PDF and physical filename
- [05_再帰処理解析](pdf/05_再帰処理解析.pdf) — historical PDF and physical filename
- [06_抽選処理解析](pdf/06_抽選処理解析.pdf)
- [07_数式・一般化モデル](pdf/07_数式・一般化モデル.pdf)
- [08_メッシライト継承解析](pdf/08_メッシライト継承解析.pdf)
- [09_高難度継承と実運用](pdf/09_高難度継承と実運用.pdf)
- [10_ロールプレイ装備研究](pdf/10_ロールプレイ装備研究.pdf)
- [11_未解決問題・今後の検証課題](pdf/11_未解決問題・今後の検証課題.pdf)
- [12_補遺](pdf/12_補遺.pdf)
- [99_付録_AI比較ログ](pdf/99_付録_AI比較ログ.pdf)

---

## Supporting Documents

Additional supporting notes at the repository root include:

- `00_DOWNLOAD OK.txt`
- `00_roadmap_en.txt`
- `99_bonus_Efficient_Friendship_Guide.txt`
- `99_補足_成功率収束について.txt`
- `99_補遺_追加未解決事項備忘録.txt`
- `99_備忘録_ゲーム検証方法論と検証環境.txt`
- `99_Memo_Collaborative_Research_Environment_and_AI_Selection.txt`
- `99_余談_作物花類陳列候補数問題と効率的な好感度上げ.txt`

---

## Research Position

This archive does not claim to prove internal game code or implementation details.

Its purpose is to document observed behavior and provide reproducible observation-based models that may explain those observations.

Some hypotheses remain unresolved.

Future observations may refine, revise, or replace current interpretations.

---

## Navigation

- [ROADMAP](ROADMAP.md)
- [Articles](articles/README.md)
- [PDF Archive](pdf/README.md)

---

## License

This project is licensed under the CC BY-NC 4.0 License.

See [LICENSE.md](LICENSE.md) for details.

