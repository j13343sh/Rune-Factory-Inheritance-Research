(() => {
const panel = document.querySelector('[data-icons-url]');
if (!panel) return;
const badges = {
  "defense": "<span class=\"rp-badge\" style=\"--tone:#35654f\"><svg width=\"22\" height=\"22\" aria-hidden=\"true\"><use href=\"ICON_PATH#rp-defense\"/></svg>防御力</span>",
  "magic": "<span class=\"rp-badge\" style=\"--tone:#356983\"><svg width=\"22\" height=\"22\" aria-hidden=\"true\"><use href=\"ICON_PATH#rp-magic\"/></svg>魔法防御力</span>",
  "poison": "<span class=\"rp-badge\" style=\"--tone:#694475\"><svg width=\"22\" height=\"22\" aria-hidden=\"true\"><use href=\"ICON_PATH#rp-poison\"/></svg>毒</span>",
  "seal": "<span class=\"rp-badge\" style=\"--tone:#535f6e\"><svg width=\"22\" height=\"22\" aria-hidden=\"true\"><use href=\"ICON_PATH#rp-seal\"/></svg>封印</span>",
  "paralysis": "<span class=\"rp-badge\" style=\"--tone:#765e16\"><svg width=\"22\" height=\"22\" aria-hidden=\"true\"><use href=\"ICON_PATH#rp-paralysis\"/></svg>マヒ</span>",
  "sleep": "<span class=\"rp-badge\" style=\"--tone:#426987\"><svg width=\"22\" height=\"22\" aria-hidden=\"true\"><use href=\"ICON_PATH#rp-sleep\"/></svg>睡眠</span>",
  "fatigue": "<span class=\"rp-badge\" style=\"--tone:#526640\"><svg width=\"22\" height=\"22\" aria-hidden=\"true\"><use href=\"ICON_PATH#rp-fatigue\"/></svg>疲労</span>",
  "sickness": "<span class=\"rp-badge\" style=\"--tone:#65546d\"><svg width=\"22\" height=\"22\" aria-hidden=\"true\"><use href=\"ICON_PATH#rp-sickness\"/></svg>病気</span>",
  "left": "<span class=\"rp-badge\" style=\"--tone:#46745f\"><svg width=\"22\" height=\"22\" aria-hidden=\"true\"><use href=\"ICON_PATH#rp-left\"/></svg>左岩の破片</span>",
  "right": "<span class=\"rp-badge\" style=\"--tone:#436b80\"><svg width=\"22\" height=\"22\" aria-hidden=\"true\"><use href=\"ICON_PATH#rp-right\"/></svg>右岩の破片</span>",
  "ten": "<span class=\"rp-badge\" style=\"--tone:#7f6836\"><svg width=\"22\" height=\"22\" aria-hidden=\"true\"><use href=\"ICON_PATH#rp-ten\"/></svg>10倍鉄</span>",
  "double": "<span class=\"rp-badge\" style=\"--tone:#7f6836\"><svg width=\"22\" height=\"22\" aria-hidden=\"true\"><use href=\"ICON_PATH#rp-double\"/></svg>倍鉄</span>"
};
for (const key of Object.keys(badges)) {
  badges[key] = badges[key].replace('ICON_PATH', panel.dataset.iconsUrl);
}
const form = document.querySelector('#rp-calc');
const values = document.querySelector('#rp-values');
const builds = {
  basic: { defense:1185, magic:675, resistance:54, left:1, right:1 },
  advanced: { defense:1460, magic:865, resistance:66, left:3, right:2 }
};
const number = new Intl.NumberFormat('ja-JP');
const ailments=['poison','seal','paralysis','sleep','fatigue','sickness'];
function update() {
  const formData = new FormData(form);
  const build = builds[formData.get('build')];
  const parts = Number(formData.get('parts'));
  const sum = value => number.format(value * parts);
  const resistance = build.resistance * parts;
  const row = (label, value) => '<div><dt>' + label + '</dt><dd>' + value + '</dd></div>';
  values.innerHTML = '<dl class="rp-result">' +
    row(badges.defense + '加算', '+' + sum(build.defense)) +
    row(badges.magic + '加算', '+' + sum(build.magic)) +
    '</dl><div class="rp-resistance"><div class="rp-result-heading"><strong>状態異常抵抗（各）</strong><b>' + resistance + '%</b></div>' +
    '<div class="rp-badges">' + ailments.map(key=>badges[key]).join('') + '</div>' +
    '<div class="rp-gauge" aria-hidden="true"><span style="width:' + Math.min(resistance,100) + '%"></span></div>' +
    '<div class="rp-scale"><span>0%</span><span>100% 基準</span></div>' +
    '<p class="rp-note">理論合算 ' + resistance + '%'+ (resistance > 100 ? '（基準を ' + (resistance - 100) + ' ポイント超過）' : '') + '。実効値とは区別してください。</p></div>' +
    '<div class="rp-result-heading"><strong>必要素材</strong><b>' + sum(build.left + build.right + 2) + '個</b></div><dl class="rp-materials">' +
    row(badges.left,sum(build.left)+'個') + row(badges.right,sum(build.right)+'個') + row(badges.ten,parts+'個') + row(badges.double,parts+'個') + '</dl>';
}
form.addEventListener('change', update);
update();
panel.hidden = false;
})();
