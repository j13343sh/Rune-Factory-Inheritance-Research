---
layout: default
title: アクセス解析・プライバシー
description: このサイトのアクセス解析、同意の選択と撤回、送信される情報について。
permalink: /privacy.html
og_type: website
---
# アクセス解析・プライバシー

{% if site.ga4_measurement_id != empty and site.ga4_measurement_id %}
当サイトは記事の利用状況を把握するため、Google LLCが提供するGoogle Analytics 4を利用します。初期状態は解析を行わず、下部の「解析に同意」を選択した後にGoogleのスクリプトを読み込みます。拒否しても記事の利用に影響はありません。

同意後はCookie等を使用し、閲覧ページ、ページタイトル、端末・ブラウザ等の利用情報がGoogleへ送信されます。Googleへの接続に伴いIPアドレス等の通信情報も扱われます。匿名性や個人を特定できないことは保証しません。氏名・メールアドレスの入力やUser-IDの指定は行いません。広告向けシグナル・広告パーソナライズは無効にしています。

ページURLはクエリとフラグメントを除いて送信し、参照元は同じホスト内ではクエリを除いたパス、外部サイトではホストまでに制限します。GA4の拡張計測は運営側で無効にする運用です。

選択はこのブラウザのローカルストレージにこのプロジェクト専用のキーで保存します。拒否・撤回ボタンで今後の計測を止めて再読み込みします。送信済みデータは撤回で削除されません。既存Cookieの削除を希望する場合はブラウザのサイトデータ削除を行ってください。ストレージを利用できない場合、選択は次のページに引き継がれません。

ブラウザのDo Not TrackまたはGlobal Privacy Controlが有効な場合は、同意操作があっても解析を開始しません。
{% else %}
現在、Google Analyticsの測定IDは未設定のため、当サイトのアクセス解析機能からGoogleへの通信は行いません。将来有効化した場合も、利用者が同意するまで読み込みません。
{% endif %}

Google Search ConsoleはGoogle検索での表示回数・クリック等の集計を運営者が確認する用途に使用します。所有権確認のmetaタグ自体は、閲覧者のブラウザからGoogleへ通信するものではありません。

- [Googleのプライバシーポリシー](https://policies.google.com/privacy?hl=ja)
- [Googleによるパートナーサイトの情報利用](https://policies.google.com/technologies/partner-sites?hl=ja)

同意しないアクセスや広告ブロッカーによるアクセスはGA4集計に含まれないため、集計値は全閲覧者数ではありません。

## Cloudflare Web Analytics

このホストのプロジェクト概要・研究サイト（英語版を含む）で計測を有効にしたページでは、Cloudflare, Inc. の Cloudflare Web Analytics を利用します。ページごとの閲覧状況、流入元、端末別の利用傾向、表示性能を集計し、サイトの改善に役立てます。

ブラウザは `static.cloudflareinsights.com` から計測スクリプトを取得し、閲覧ページや参照元のURL、ページ読み込み時間や表示の安定性などの性能指標、ページ読み込みごとの識別子を `https://cloudflareinsights.com/cdn-cgi/rum` へ送信します。Cloudflareは通信処理で送信元IPアドレスを受け取ります。同社の説明では、計測用の送信元IPアドレスは処理したデータセンターで破棄され、主要なデータベースやログには保存されません。処理場所は通信経路により、閲覧した国・地域と異なることがあります。

この計測スクリプトはCookieやブラウザのストレージを読み書きせず、Cloudflareはこのサービスで利用者個人を複数サイトにわたって追跡しないと説明しています。この計測は、上記のGoogle Analyticsの同意・撤回設定とは別に扱います。詳細は[Cloudflareのプライバシーポリシー](https://www.cloudflare.com/ja-jp/privacypolicy/)をご覧ください。

## Analytics and privacy {#analytics-privacy-en}

<div lang="en" markdown="1">
Where enabled on this host, Cloudflare Web Analytics helps us understand page views, referrals, device trends, and performance. The script loads from `static.cloudflareinsights.com` and sends page and referrer URLs, a per-load identifier, and performance measurements to `https://cloudflareinsights.com/cdn-cgi/rum`. Cloudflare receives the source IP address in transit and says it discards it during processing. Cloudflare says the beacon does not use cookies or browser storage and does not track individuals across sites. This service is separate from the Google Analytics preference above. See [Cloudflare’s Privacy Policy](https://www.cloudflare.com/privacypolicy/).
</div>
