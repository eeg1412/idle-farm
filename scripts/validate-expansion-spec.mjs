// Verify the current expansion inputs and generated catalogue without rewriting either.
// Every economic value is recomputed independently with BigInt integers and exact fractions.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';

const root = new URL('../', import.meta.url);
const idPattern = /^(C|L|F|M|IL|IF|IM|I|PL|PF|PD|PT|PM|P)(\d{2,3})$/;
const sectorByKind = { C: '农业', I: '农业', L: '畜牧', IL: '畜牧', F: '水产', IF: '水产', M: '矿业', IM: '矿业' };

// Read UTF-8 text with any BOM removed and line endings normalised to \n.
function readText(path) {
  return readFileSync(new URL(path, root), 'utf8').replace(/^﻿/, '').replace(/\r\n?/g, '\n');
}

const readJson = (path) => JSON.parse(readText(path));
const parseId = (key) => idPattern.exec(key);
const kindOf = (key) => parseId(key)[1];

function sameSet(left, right) {
  const a = new Set(left);
  const b = new Set(right);
  return a.size === b.size && [...a].every((value) => b.has(value));
}

// Exact rational arithmetic on BigInt numerators and positive denominators.
const abs = (value) => value < 0n ? -value : value;

function gcd(a, b) {
  a = abs(a);
  b = abs(b);
  while (b) [a, b] = [b, a % b];
  return a;
}

function frac(numerator, denominator = 1n) {
  assert.ok(denominator !== 0n, '分母为零');
  if (denominator < 0n) [numerator, denominator] = [-numerator, -denominator];
  const divisor = gcd(numerator, denominator);
  return { n: numerator / divisor, d: denominator / divisor };
}

const toFrac = (value) => typeof value === 'bigint' ? frac(value) : value;
const add = (a, b) => (a = toFrac(a), b = toFrac(b), frac(a.n * b.d + b.n * a.d, a.d * b.d));
const sub = (a, b) => (a = toFrac(a), b = toFrac(b), frac(a.n * b.d - b.n * a.d, a.d * b.d));
const mul = (a, b) => (a = toFrac(a), b = toFrac(b), frac(a.n * b.n, a.d * b.d));
const div = (a, b) => (a = toFrac(a), b = toFrac(b), frac(a.n * b.d, a.d * b.n));
const sumFrac = (values) => values.reduce((total, value) => add(total, value), frac(0n));
const fracKey = ({ n, d }) => `${n}/${d}`;

function compare(a, b) {
  a = toFrac(a);
  b = toFrac(b);
  const left = a.n * b.d;
  const right = b.n * a.d;
  return left === right ? 0 : left < right ? -1 : 1;
}

// Python floor/ceil semantics: round toward negative / positive infinity.
function floor(value) {
  const { n, d } = toFrac(value);
  const quotient = n / d;
  return n % d !== 0n && n < 0n ? quotient - 1n : quotient;
}

const ceil = (value) => -floor(mul(value, -1n));
const maxBig = (...values) => values.reduce((a, b) => a > b ? a : b);
const minBig = (...values) => values.reduce((a, b) => a < b ? a : b);
const sumBig = (values) => values.reduce((a, b) => a + b, 0n);

// Integer square root, equivalent to Python math.isqrt for non-negative values.
function isqrt(number) {
  assert.ok(number >= 0n, 'isqrt 参数为负');
  if (number < 2n) return number;
  let estimate = number;
  let next = (estimate + 1n) / 2n;
  while (next < estimate) {
    estimate = next;
    next = (estimate + number / estimate) / 2n;
  }
  return estimate;
}

function tableRows(filename, header, select = () => true) {
  const lines = readText(`docs/expansion/${filename}`).split('\n');
  assert.ok(lines.includes(header), `${filename} 缺少表头：${header}`);
  const size = header.split('|').length - 2;
  const rows = [];
  for (const line of lines) {
    if (!line.startsWith('| ')) continue;
    const fields = line.slice(1, -1).split('|').map((value) => value.trim());
    const [key] = fields;
    if (/^[A-Z]+\d/.test(key) && select(key)) {
      assert.ok(line.endsWith('|') && fields.length === size && idPattern.test(key), `${filename} 中的行无效：${line}`);
      rows.push(fields);
    }
  }
  return rows;
}

function listedIds(text) {
  if (text === '—') return [];
  const ids = text.split('、');
  assert.ok(ids.every((key) => idPattern.test(key)) && ids.length === new Set(ids).size, `研发前置无效：${text}`);
  return ids;
}

function inputsFor(text) {
  if (text === '—') return {};
  const inputs = {};
  for (const term of text.split(' + ')) {
    const parts = term.split('×');
    assert.ok(parts.length === 2, `材料无效：${text}`);
    const [amount, key] = parts;
    assert.ok(/^[1-9]\d*$/.test(amount) && idPattern.test(key) && !Object.hasOwn(inputs, key), `材料无效：${text}`);
    inputs[key] = amount;
  }
  return inputs;
}

// Item or subject names from the generated zh-CN locale pack; game-data.json carries neither.
function itemNames(filename = 'items.js') {
  const text = readText(`src/locales/zh-CN/${filename}`);
  const names = new Map();
  for (const [, key, value] of text.matchAll(/^ {2}([A-Z]+\d+): '((?:[^'\\]|\\.)*)',$/gm)) {
    assert.ok(!names.has(key), `名称重复：${key}`);
    names.set(key, value.replace(/\\(.)/g, '$1'));
  }
  return names;
}

function uniqueRows(rows) {
  const result = new Map();
  for (const [key, ...fields] of rows) {
    assert.ok(!result.has(key), `表格 ID 重复：${key}`);
    result.set(key, fields);
  }
  return result;
}

function validate() {
  const snapshot = readJson('src/content/balance-baseline-v114.json');
  const game = readJson('src/content/game-data.json');
  const coinScale = readJson('src/content/economy-scale.json').coinScale;
  assert.ok(typeof coinScale === 'number' && coinScale > 0 && Number.isSafeInteger(coinScale), 'coinScale 必须为正安全整数');
  const scale = BigInt(coinScale);
  assert.ok(game.version === '1.14' && snapshot.version === '1.14');
  assert.equal(game.balanceVersion, 'LT-2026-11-v14');
  assert.ok(isDeepStrictEqual(game.initial, ['C01', 'I01']) && isDeepStrictEqual(snapshot.initial, ['C01', 'I01']));
  const { items, research } = game;
  const itemIds = Object.keys(items);
  const initial = new Set(game.initial);
  const names = itemNames();
  const subjects = itemNames('subjects.js');
  assert.ok(sameSet(names.keys(), itemIds));
  const catalogueRows = uniqueRows(tableRows('05-catalog.md', '| ID | 名称 | 基础周期下界秒 | 每批投入 |'));
  const researchRows = uniqueRows(tableRows('06-research.md', '| ID | 名称 | 前置研发或初始品项 |'));
  const stockRows = uniqueRows(tableRows('02-livestock-fish.md', '| ID | 对象 | 产物 |', (key) => 'LF'.includes(key[0])));
  const processingRows = uniqueRows(tableRows('02-livestock-fish.md', '| ID | 名称 | 输入 |',
    (key) => key.startsWith('IL') || key.startsWith('IF')));
  assert.ok(sameSet(catalogueRows.keys(), itemIds));
  const unlockable = itemIds.filter((key) => !initial.has(key));
  assert.ok(sameSet(researchRows.keys(), Object.keys(research)) && sameSet(Object.keys(research), unlockable));
  assert.equal(new Set(names.values()).size, itemIds.length);
  assert.ok(sameSet(stockRows.keys(), itemIds.filter((key) => ['L', 'F'].includes(items[key].kind))));
  assert.ok(sameSet(processingRows.keys(), itemIds.filter((key) => ['IL', 'IF'].includes(items[key].kind))));

  const uses = new Map();
  const signatures = new Set();
  const minimum = new Map();

  function sourceSectors(key, visiting = new Set()) {
    assert.ok(!visiting.has(key), `生产来源成环：${key}`);
    const kind = kindOf(key);
    const dependencies = Object.keys(inputsFor(catalogueRows.get(key)[2]));
    if (!dependencies.length) {
      assert.ok(Object.hasOwn(sectorByKind, kind), `无材料品项缺少产业：${key}`);
      return new Set([sectorByKind[kind]]);
    }
    const nested = new Set([...visiting, key]);
    return new Set(dependencies.flatMap((dependency) => [...sourceSectors(dependency, nested)]));
  }

  for (const [key, [name, seconds, text]] of catalogueRows) {
    const item = items[key];
    const [, kind, number] = parseId(key);
    const inputs = inputsFor(text);
    assert.ok(names.get(key) === name && isDeepStrictEqual(item.inputs, inputs) && item.kind === kind, key);
    assert.ok(/^[1-9]\d*$/.test(seconds) && BigInt(seconds) >= 1n && BigInt(seconds) <= 43200n, key);
    minimum.set(key, BigInt(seconds));
    if (stockRows.has(key)) assert.ok(isDeepStrictEqual(stockRows.get(key), [subjects.get(key), name]), key);
    if (processingRows.has(key)) assert.ok(isDeepStrictEqual(processingRows.get(key), [name, text]), key);
    const inputIds = Object.keys(inputs);
    if (inputIds.length) {
      const signature = JSON.stringify(Object.entries(inputs).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0));
      assert.ok(!signatures.has(signature), `${key} 的配方重复：${signature}`);
      signatures.add(signature);
    }
    if (['C', 'L', 'F', 'M'].includes(kind)) {
      assert.ok(!inputIds.length && isDeepStrictEqual(item.sources, [sectorByKind[kind]]), key);
    } else if (kind.startsWith('I')) {
      assert.ok(inputIds.length && sameSet(item.sources, sourceSectors(key)), key);
      assert.ok(kind === 'IM' ? item.sources.includes('矿业') : isDeepStrictEqual(item.sources, [sectorByKind[kind]]), key);
      for (const dependency of inputIds) {
        const [, dependencyKind, dependencyNumber] = parseId(dependency);
        if (kind === 'IM') {
          assert.ok(['M', 'I', 'IL', 'IF'].includes(dependencyKind)
            || (dependencyKind === 'IM' && Number(dependencyNumber) < Number(number)), `${key} ← ${dependency}`);
        } else {
          assert.ok(dependencyKind === kind.slice(1) || (kind === 'I' && dependencyKind === 'C')
            || (dependencyKind === kind && Number(dependencyNumber) < Number(number)), `${key} ← ${dependency}`);
        }
      }
    } else {
      assert.ok(inputIds.length && inputIds.every((dependency) => items[dependency].kind.startsWith('I')), key);
      const sectors = sourceSectors(key);
      const expected = { P: ['农业'], PL: ['畜牧'], PF: ['水产'], PT: ['农业', '畜牧', '水产'] };
      assert.ok(sameSet(sectors, item.sources), key);
      if (kind === 'PM') {
        assert.ok(sectors.has('矿业'), key);
        const offset = item.level - sectors.size;
        assert.ok(offset >= 0 && offset <= 27 && offset % 3 === 0, key);
      } else {
        assert.ok(!sectors.has('矿业'), key);
        if (kind === 'PD') assert.equal(sectors.size, 2, key);
        else assert.ok(Object.hasOwn(expected, kind) && sameSet(sectors, expected[kind]), key);
      }
    }
    for (const [dependency, amount] of Object.entries(inputs)) {
      uses.set(dependency, (uses.get(dependency) ?? 0n) + BigInt(amount));
    }
  }

  // Frozen 525-ID exemption: only pairs of original items may share nearby durations.
  const originalMax = { C: 68, L: 10, F: 10, I: 127, IL: 10, IF: 10, P: 180, PL: 20, PF: 20, PD: 20, PT: 50 };
  const originalIds = new Set(Object.entries(originalMax).flatMap(([kind, count]) =>
    Array.from({ length: count }, (_, index) => `${kind}${String(index + 1).padStart(2, '0')}`)));
  const byDuration = [...itemIds].sort((a, b) => items[a].durationMs - items[b].durationMs);
  for (let index = 1; index < byDuration.length; index += 1) {
    const first = byDuration[index - 1];
    const second = byDuration[index];
    if (originalIds.has(first) && originalIds.has(second)) continue;
    assert.ok(items[second].durationMs - items[first].durationMs > 10000, `新增品项周期冲突：${first}、${second}`);
  }
  for (const [key, original] of Object.entries(snapshot.items)) {
    const item = items[key];
    assert.ok(['inputs', 'kind', 'sources', 'level'].every((field) =>
      isDeepStrictEqual(item?.[field] ?? null, original[field] ?? null)), key);
  }

  const weightedSeconds = new Map();
  const targets = new Map();
  const rates = new Map();
  const quantities = new Map();
  const cycles = new Map();
  const prices = new Map();
  let pending = new Set(itemIds);
  while (pending.size) {
    const ready = itemIds.filter((key) => pending.has(key)
      && Object.keys(items[key].inputs).every((dependency) => weightedSeconds.has(dependency)));
    assert.ok(ready.length, `生产依赖有环或未知 ID：${[...pending].join('、')}`);
    for (const key of ready) {
      const item = items[key];
      const inputs = Object.entries(item.inputs).map(([dependency, amount]) => [dependency, BigInt(amount)]);
      const q = 1n + isqrt((uses.get(key) ?? 0n) / 2n);
      assert.ok(Number.isInteger(item.durationMs) && item.durationMs % 1000 === 0 && item.output === q.toString(), key);
      const t = BigInt(item.durationMs) / 1000n;
      assert.ok(minimum.get(key) <= t && t <= 43200n, key);
      const a = sumFrac(inputs.map(([dependency, amount]) =>
        mul(frac(amount, quantities.get(dependency)), weightedSeconds.get(dependency))));
      if (inputs.length) {
        const lower = maxBig(minimum.get(key), ...inputs.map(([dependency, amount]) => maxBig(
          ceil(frac(11n * cycles.get(dependency), 10n)),
          ceil(frac(11n * amount * cycles.get(dependency), 10n * quantities.get(dependency))),
        )));
        const threshold = mul(frac(11n, 10n), sumFrac(inputs.map(([dependency]) => targets.get(dependency))));
        const reach = (cycle) => sub(add(1n, div(add(cycle, a), 3n)), frac(q, cycle));
        assert.ok(t >= lower && compare(reach(t), threshold) >= 0, key);
        assert.ok(t === lower || compare(reach(t - 1n), threshold) < 0, key);
      } else {
        assert.equal(t, minimum.get(key), key);
      }
      const h = add(t, a);
      const target = add(1n, div(h, 3n));
      const p = floor(div(mul(scale * t, target), q));
      assert.ok(p >= 10n && item.price === p.toString(), key);
      const rate = frac(p * q, t);
      if (inputs.length) {
        assert.ok(5n * p * q >= 6n * sumBig(inputs.map(([dependency, amount]) => prices.get(dependency) * amount)), key);
        assert.ok(compare(rate, mul(frac(11n, 10n), sumFrac(inputs.map(([dependency]) => rates.get(dependency))))) > 0, key);
      }
      weightedSeconds.set(key, h);
      targets.set(key, target);
      rates.set(key, rate);
      quantities.set(key, q);
      cycles.set(key, t);
      prices.set(key, p);
    }
    pending = new Set([...pending].filter((key) => !ready.includes(key)));
  }

  const groups = new Map();
  for (const [key, hours] of weightedSeconds) {
    const groupKey = fracKey(hours);
    if (!groups.has(groupKey)) groups.set(groupKey, { hours, rates: [] });
    groups.get(groupKey).rates.push(rates.get(key));
  }
  const orderedGroups = [...groups.values()].sort((a, b) => compare(a.hours, b.hours)).map(({ rates: list }) => list);
  const maxFrac = (list) => list.reduce((a, b) => compare(a, b) >= 0 ? a : b);
  const minFrac = (list) => list.reduce((a, b) => compare(a, b) <= 0 ? a : b);
  for (let index = 1; index < orderedGroups.length; index += 1) {
    assert.ok(compare(maxFrac(orderedGroups[index - 1]), minFrac(orderedGroups[index])) < 0, '同窗产出率未随加权工时递增');
  }

  const totals = new Map(game.initial.map((key) => [key, 0n]));
  const researchIds = Object.keys(research);
  pending = new Set(researchIds);
  while (pending.size) {
    const ready = researchIds.filter((key) => pending.has(key)
      && research[key].requires.every((dependency) => totals.has(dependency)));
    assert.ok(ready.length, `研发依赖有环或未知 ID：${[...pending].join('、')}`);
    for (const key of ready) {
      const [name, prerequisites] = researchRows.get(key);
      const node = research[key];
      const requires = listedIds(prerequisites);
      assert.ok(name === names.get(key) && isDeepStrictEqual(requires, node.requires), key);
      assert.ok(sameSet(Object.keys(node), ['coins', 'requires']), key);
      const kind = kindOf(key);
      if (['C', 'L', 'F', 'M'].includes(kind)) {
        assert.ok(requires.length === 1 && ['C', 'L', 'F', 'M'].includes(kindOf(requires[0])), key);
      } else {
        assert.ok(isDeepStrictEqual(requires, Object.keys(items[key].inputs)), key);
      }
      // The prerequisites act as nominal materials: they price the quote and are then deducted.
      const h = weightedSeconds.get(key);
      const m0 = sumBig(requires.map((dependency) => prices.get(dependency)));
      const total = maxBig(
        ceil(mul(mul(scale, add(30n, div(h, 2n))), targets.get(key))),
        ceil(frac(5n * m0, 2n)),
        m0 + 10n * scale,
        ...requires.filter((dependency) => Object.keys(items[dependency].inputs).length).map((dependency) => totals.get(dependency)),
      );
      const seconds = maxBig(300n, minBig(3600n, ceil(h)));
      const extra = requires.length ? frac(maxBig(0n, total / 3n - m0), BigInt(requires.length)) : frac(0n);
      const value = sumBig(requires.map((dependency) => {
        const price = prices.get(dependency);
        return price * minBig(1n + floor(div(extra, price)),
          maxBig(1n, seconds * quantities.get(dependency) / cycles.get(dependency)));
      }));
      assert.ok(5n * value <= 2n * total && total > value, key);
      assert.equal(node.coins, (total - value).toString(), key);
      totals.set(key, total);
    }
    pending = new Set([...pending].filter((key) => !ready.includes(key)));
  }

  const compareBig = (a, b) => a < b ? -1 : a > b ? 1 : 0;
  const coins = new Map(researchIds.map((key) => [key, BigInt(research[key].coins)]));
  const unlockQuotes = [...coins.values()].sort(compareBig);
  const recipeQuotes = researchIds.filter((key) => items[key].kind.startsWith('P')).map((key) => coins.get(key)).sort(compareBig);
  const half = (sorted, count) => sumBig(sorted.slice(0, count)) / 2n;
  const expectedCaps = {
    recipeTrio: half(recipeQuotes, 3),
    recipeCollection: half(recipeQuotes, 25),
  };
  // Collection tiers 100–400 pay coins; tiers from 500 up pay none and get no cap.
  for (const [task, threshold] of [['codex20', 20], ...[100, 200, 300, 400].map((n) => [`collection${n}`, n])]) {
    expectedCaps[task] = half(unlockQuotes, threshold - game.initial.length);
  }
  const topTasks = [['milleCrepe', 'P150'], ['threeSectorGift', 'PT50'], ['livestockTop', 'L10'],
    ['fishTop', 'F10'], ['miningTop', 'M10'], ['miningProduct', 'PM14']];
  for (const [task, key] of topTasks) expectedCaps[task] = coins.get(key) / 2n;
  const qualityTargets = [['qualityCollection', 6n], ['quality25', 30n], ['quality50', 120n],
    ['qualityMaster', 360n], ['quality200', 1080n], ['quality400', 3240n]];
  for (const [task, target] of qualityTargets) expectedCaps[task] = 100n * scale * target;
  const caps = readJson('src/content/task-coin-caps.json');
  assert.deepEqual(caps, Object.fromEntries(Object.entries(expectedCaps).map(([key, value]) => [key, value.toString()])));
  assert.ok(Object.values(expectedCaps).every((value) => value >= 1n));

  const recipes = Object.values(items).filter((item) => Object.keys(item.inputs).length).length;
  console.log(`${itemIds.length} 个品项、${recipes} 条配方、${researchIds.length} 个研发节点、`
    + `${Object.keys(caps).length} 项任务金币上限独立复算通过。`);
}

validate();
