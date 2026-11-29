const targets = [90, 95, 99];

function trialsFor(percent, failureLog, target) {
  const estimate = Math.log((100 - target) / 100) / failureLog;
  const nearest = Math.round(estimate);
  // With decimal inputs these are the only exact integer ties:
  // the rational failure probability must be an nth root of 1/10, 1/20 or 1/100.
  if (percent === 100 || percent === target) return { count: 1, approximate: false };
  if (percent === 90 && target === 99) return { count: 2, approximate: false };
  const nearInteger = Math.abs(estimate - nearest) <= 8 * Number.EPSILON * estimate;
  return {
    count: Math.ceil(estimate),
    approximate: estimate > 1e9 || nearInteger,
  };
}

export function compareMethod(percent, setup, success, failure) {
  if (![percent, setup, success, failure].every(Number.isFinite) ||
      percent < 0 || percent > 100 || [setup, success, failure].some(time => time < 0) ||
      (percent > 0 && percent < 1e-300)) {
    throw new RangeError('成功率は0～100%（正の最小値は1e-300%）、時間は0秒以上の有限の数を入力してください。');
  }
  if (percent === 0) return null;
  const trials = 100 / percent;
  const failures = (100 - percent) / percent;
  // Near 100%, use the complement directly so it retains its precision.
  const failureLog = percent > 50 ? Math.log((100 - percent) / 100) : Math.log1p(-percent / 100);
  return {
    trials,
    failures,
    time: setup + success + failures * failure,
    thresholds: targets.map(target => trialsFor(percent, failureLog, target)),
  };
}

const number = new Intl.NumberFormat('ja-JP', { maximumFractionDigits: 3 });
const scientific = new Intl.NumberFormat('ja-JP', { notation: 'scientific', maximumSignificantDigits: 4 });
const format = value => value >= 1e9 || (value > 0 && value < .001) ? scientific.format(value) : number.format(value);

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return '表示範囲外';
  if (seconds < 60 || seconds >= 1e9) return `${format(seconds)}秒`;
  const rounded = Math.round(seconds * 1000) / 1000;
  return `${format(Math.floor(rounded / 60))}分 ${format(rounded % 60)}秒`;
}

function display(method) {
  if (!method) return ['到達しない（0%）', '到達しない', '上限なし', ...targets.map(() => '到達しない')];
  return [
    formatTime(method.time),
    `${format(method.trials)}回`,
    `${format(method.failures)}回`,
    ...method.thresholds.map(({ count, approximate }) => `${approximate ? '約' : ''}${format(count)}回`),
  ];
}

function summarize(a, b) {
  if (!a && !b) return '両製法とも成功率0%で、成功に到達しません。';
  if (!a || !b) return `製法${a ? 'A' : 'B'}のみ成功に到達できます（もう一方は成功率0%）。`;
  if (![a.time, b.time].every(Number.isFinite)) return '総作業時間が表示範囲を超えています。';
  if (a.time === b.time) return '両製法の期待総作業時間は同じです。';
  const name = a.time < b.time ? 'A' : 'B';
  return `製法${name}の期待総作業時間が ${formatTime(Math.abs(a.time - b.time))}短い見込みです。`;
}

function readInput(input) {
  const digits = input.value.split(/[eE]/)[0].replace(/[^0-9]/g, '').replace(/^0+|0+$/g, '');
  if (digits.length > 15 || (digits && input.valueAsNumber === 0)) {
    throw new RangeError('有効数字15桁以内で、数値として扱える範囲を入力してください。');
  }
  return input.valueAsNumber;
}

const app = globalThis.document?.querySelector('[data-crafting-effort]');
if (app) {
  const form = app.querySelector('form');
  const results = app.querySelector('[data-effort-results]');
  const error = app.querySelector('[data-effort-error]');
  const summary = app.querySelector('[data-effort-summary]');
  const outputs = [...app.querySelectorAll('[data-effort-value]')];
  form.addEventListener('input', () => {
    results.hidden = true;
    error.hidden = true;
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    try {
      const methods = ['A', 'B'].map(key => compareMethod(...['probability', 'setup', 'success', 'failure']
        .map(field => readInput(form.elements.namedItem(`${field}-${key}`)))));
      methods.map(display).forEach((column, index) => {
        column.forEach((value, row) => { outputs[2 * row + index].textContent = value; });
      });
      results.hidden = false;
      summary.textContent = summarize(...methods);
      error.hidden = true;
    } catch (problem) {
      if (!(problem instanceof RangeError)) throw problem;
      results.hidden = true;
      error.textContent = problem.message;
      error.hidden = false;
    }
  });
  app.querySelector('[data-effort-static]').hidden = true;
  form.hidden = false;
}
