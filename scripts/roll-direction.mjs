#!/usr/bin/env node
/**
 * Direction roller for creative-web-craft.
 * Picks N distinct, subject-compatible design directions from references/combo-axes.json
 * so one-line wishes don't collapse onto the same house style.
 *
 * Usage:
 *   node scripts/roll-direction.mjs --subject "独立建筑摄影师作品集" [--count 3] [--seed 42] [--json] [--avoid id1,id2]
 *   node scripts/roll-direction.mjs --subject "..." --tags visual,commerce   # agent-supplied tags override keyword guessing
 *   node scripts/roll-direction.mjs --subject "..." --pin archetype=curated-market,geometry=soft-rounded --light --radius soft
 *   node scripts/roll-direction.mjs --stats | --list-tags
 *
 * Treat output as CANDIDATES: choose the best fit (or mutate one axis), never apply blindly.
 */
import { readFileSync } from 'node:fs';
import { randomInt } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const axes = JSON.parse(readFileSync(join(here, '..', 'references', 'combo-axes.json'), 'utf8'));
const AXIS_KEYS = Object.keys(axes).filter((k) => !k.startsWith('_'));

const argv = process.argv.slice(2);
const flag = (n) => argv.includes(`--${n}`);
const opt = (n, d) => {
  const i = argv.indexOf(`--${n}`);
  return i >= 0 && argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[i + 1] : d;
};

if (flag('help') || flag('h')) {
  console.log('Usage: node scripts/roll-direction.mjs --subject "<one-line wish>" [--count N] [--seed S] [--json] [--avoid id,id] | --stats');
  process.exit(0);
}

if (flag('stats')) {
  let total = 1;
  for (const k of AXIS_KEYS) {
    console.log(`${k.padEnd(10)} ${axes[k].length}`);
    total *= axes[k].length;
  }
  console.log(`\nraw combinations: ${total.toLocaleString('en-US')}`);
  process.exit(0);
}

const TAG_HELP = {
  visual: 'photography, architecture, design studio, art, fashion, portfolios — work is looked at',
  tool: 'developer / AI / audio-video / infra / SaaS tools — work is operated',
  nocturnal: 'screen-lit or night contexts: audio, video, games, cinema, observability (allows dark polarity)',
  editorial: 'writing, publishing, media, essays, newsletters — work is read',
  commerce: 'selling physical/consumer goods, food, craft, brands',
  event: 'festivals, exhibitions, campaigns, launches with a date',
  spatial: '3D / WebGL / immersive / flagship launches (allows dark polarity)',
  play: 'education, kids, community, toys, playful products',
  luxury: 'high-end, jewelry, watches, boutique, private services',
  civic: 'institutions, health, finance, legal, research, museums, nonprofits',
};
if (flag('list-tags')) {
  for (const [k, v] of Object.entries(TAG_HELP)) console.log(`${k.padEnd(10)} ${v}`);
  process.exit(0);
}

const subject = opt('subject', '');
if (!subject) {
  console.error('Error: --subject "<wish>" is required (or use --stats).');
  process.exit(2);
}
const count = Math.max(1, Math.min(8, Number(opt('count', '1')) || 1));
const avoid = new Set(String(opt('avoid', '')).split(',').map((s) => s.trim()).filter(Boolean));
const seedArg = opt('seed', '');
const forceLight = flag('light');
const radiusPref = String(opt('radius', '')).trim().toLowerCase(); // sharp | crisp | soft | pill

// ---- subject -> tags ----
const KEYWORDS = {
  visual: /photo|摄影|摄像|architect|建筑|室内|interior|portfolio|作品集|studio|工作室|fashion|时装|服装|gallery|画廊|展厅|art\b|艺术|illustrat|插画|design|设计师|film|影像/i,
  tool: /\bdev|开发|\bapi\b|\bai\b|saas|infra|观测|profil|性能|code|编程|工具|平台|dashboard|控制台|audio|音频|降噪|video|剪辑|cli\b|compiler|数据库|database|plugin|插件|theme|主题|studio|工坊/i,
  nocturnal: /audio|音频|降噪|video|视频|game|游戏|cinema|电影|observab|night|夜|music|音乐|dj\b|演出|直播|stream|darkroom|暗房/i,
  editorial: /blog|博客|essay|随笔|publish|出版|杂志|magazine|写作|文章|news|新闻|media|媒体|journal|期刊|书|podcast|播客|newsletter/i,
  commerce: /shop|store|商城|电商|market|市场|展馆|showcase|food|美食|茶|咖啡|coffee|餐|restaurant|craft|手作|ceramic|陶|瓷|brand|品牌|consumer|candle|香氛|花|bakery|烘焙|jewel|珠宝|furniture|家具/i,
  event: /festival|音乐节|event|活动|展览|exhibition|concert|演唱|campaign|发布会|conference|大会|hackathon|poster|海报/i,
  spatial: /\b3d\b|webgl|launch|旗舰|flagship|immersive|沉浸|space|太空|metaverse|vr\b|ar\b|virtual|spatial|game|游戏/i,
  play: /kids|儿童|education|教育|learn|学习|community|社区|toy|玩具|playful|好玩|course|课程|school|学校/i,
  luxury: /luxury|奢|高端|jewel|珠宝|watch|腕表|perfume|香水|haute|private|私人|boutique|精品/i,
  civic: /government|政府|nonprofit|公益|ngo|health|医|bank|银行|financ|金融|insur|保险|law\b|律师|legal|research|研究|institut|协会|foundation|基金会|museum|博物馆|library|图书馆/i,
};
// Preferred: the calling agent understands the subject semantically and passes --tags.
// Keyword regexes are only a fallback when --tags is absent.
const tagsArg = String(opt('tags', '')).split(',').map((t) => t.trim().toLowerCase()).filter(Boolean);
const unknownTags = tagsArg.filter((t) => !(t in TAG_HELP));
if (unknownTags.length) {
  console.error(`Error: unknown tag(s): ${unknownTags.join(', ')}. Valid: ${Object.keys(TAG_HELP).join(', ')}`);
  process.exit(2);
}
let tagSource = 'agent --tags';
let tags = new Set(tagsArg);
if (!tags.size) {
  tags = new Set(Object.entries(KEYWORDS).filter(([, re]) => re.test(subject)).map(([k]) => k));
  tagSource = 'keyword fallback';
}
if (!tags.size) {
  tagSource = 'none matched (uniform random)';
  console.error('Note: no keyword matched this subject. Re-run with --tags <t1,t2> (see --list-tags) chosen by YOU from the wish\'s meaning; rolling uniformly meanwhile.');
}

// --pin axis=id,axis=id : lock chosen axes and roll the rest around them
const pins = {};
for (const pair of String(opt('pin', '')).split(',').map((x) => x.trim()).filter(Boolean)) {
  const [ax, id] = pair.split('=');
  const found = (axes[ax] || []).find((o) => o.id === id);
  if (!found) {
    console.error(`Error: --pin ${pair} is not a valid axis=id (axes: ${AXIS_KEYS.join(', ')}).`);
    process.exit(2);
  }
  pins[ax] = found;
}

// ---- seeded PRNG ----
function hash32(s) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}
const seed = seedArg ? hash32(`${subject}|${seedArg}`) : randomInt(1, 2 ** 31 - 1);
let state = seed >>> 0;
const rand = () => {
  state = (state + 0x6d2b79f5) >>> 0;
  let t = state;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// ---- candidate filtering & weighting ----
const isDarkSubject = !forceLight && (tags.has('nocturnal') || (tags.has('spatial') && !tags.has('commerce') && !tags.has('tool')));
function candidates(axis, bias = new Set()) {
  return axes[axis]
    .filter((o) => !avoid.has(o.id))
    .filter((o) => !(o.avoid || []).some((t) => tags.has(t)))
    .filter((o) => {
      // light neutral default: dark palettes only for nocturnal/spatial subjects (unless --light)
      if (axis === 'palette' && o.pol === 'dark' && !isDarkSubject) return false;
      if (axis === 'geometry' && radiusPref) {
        if (radiusPref === 'soft' && !['soft-rounded', 'pill-capsule', 'tactile-layered'].includes(o.id)) return false;
        if (radiusPref === 'pill' && !['pill-capsule', 'soft-rounded'].includes(o.id)) return false;
        if (radiusPref === 'sharp' && o.id !== 'sharp-architectural') return false;
        if (radiusPref === 'crisp' && o.id !== 'crisp-subtle') return false;
      }
      return true;
    })
    .map((o) => {
      const fit = o.fit || [];
      const hit = fit.filter((t) => tags.has(t)).length;
      const biasHit = fit.filter((t) => bias.has(t)).length; // coherence with the chosen archetype
      let w = fit.length === 0 ? 1 : hit > 0 ? 2 + hit * 2 + biasHit : biasHit > 0 ? 0.6 + biasHit * 0.5 : 0.08; // off-tag wildcards stay possible but rare
      // Counter automatic warm-cream drift on non-editorial/non-commerce wishes
      if (axis === 'palette' && o.temp === 'warm' && !tags.has('editorial') && !tags.has('commerce')) w *= 0.45;
      return { o, w };
    });
}
function weightedPick(list, usedIds) {
  const pool = list.filter(({ o }) => !usedIds.has(o.id));
  const src = pool.length ? pool : list;
  const total = src.reduce((a, b) => a + b.w, 0);
  let r = rand() * total;
  for (const item of src) {
    r -= item.w;
    if (r <= 0) return item.o;
  }
  return src[src.length - 1].o;
}

// ---- cross-axis rules ----
function violates(pick) {
  // keep atmospheric / webgl stage out of purely editorial-light picks
  if (pick.effect.id === 'webgl-stage' && pick.hero.id === 'statement-wall') return true;
  // dark palette needs a nocturnal/spatial subject (already filtered) — no-op safeguard
  if (pick.palette.pol === 'dark' && !isDarkSubject) return true;
  // stillness-first conflicts with motion-led effects
  if (pick.motion.id === 'stillness-first' && ['poster-masthead-collapse', 'smear-preloader', 'card-deal-scroll', 'warp-zoom', 'fluid-mask-hero'].includes(pick.effect.id)) return true;
  // no whimsical cursor/toy on civic/luxury-only subjects without play tags
  if ((tags.has('civic') || tags.has('luxury')) && !tags.has('play') && ['hold-to-burst', 'inertia-drag-toy'].includes(pick.effect.id)) return true;
  // curated-market / soft-material shouldn't pair with sharp brutalist corners, ruled ledgers, or incongruous paradigms unless pinned
  if (!pins.geometry && ['curated-market', 'soft-material', 'tactile-play'].includes(pick.archetype.id) && pick.geometry?.id === 'sharp-architectural') return true;
  if (!pins.surface && pick.archetype.id === 'curated-market' && ['ruled-ledger', 'drafting-hatch', 'halftone-dots', 'dither-quantize'].includes(pick.surface.id)) return true;
  if (!pins.grid && pick.archetype.id === 'curated-market' && ['baseline-ledger', 'off-grid-collage'].includes(pick.grid.id)) return true;
  if (!pins.paradigm && pick.archetype.id === 'curated-market' && ['east-asian-vertical', 'interactive-book', 'tactile-hardware'].includes(pick.paradigm.id)) return true;
  if (!pins.copy && pick.archetype.id === 'curated-market' && ['deadpan-manifesto', 'label-voice'].includes(pick.copy.id)) return true;
  if (!pins.effect && pick.archetype.id === 'curated-market' && ['scramble-scroll-speed', 'fractured-word', 'torn-sheet-transition', 'dither-ascii-field'].includes(pick.effect.id)) return true;
  return false;
}

const used = Object.fromEntries(AXIS_KEYS.map((k) => [k, new Set()]));
const roll = [];
for (let n = 0; n < count; n++) {
  let pick;
  for (let tries = 0; tries < 40; tries++) {
    pick = {};
    pick.archetype = pins.archetype || weightedPick(candidates('archetype'), used.archetype);
    const bias = new Set(pick.archetype.fit || []);
    for (const k of AXIS_KEYS) if (k !== 'archetype') pick[k] = pins[k] || weightedPick(candidates(k, bias), used[k]);
    if (!violates(pick)) break;
  }
  for (const k of AXIS_KEYS) used[k].add(pick[k].id);
  roll.push(pick);
}

if (flag('json')) {
  console.log(JSON.stringify({ subject, tags: [...tags], tagSource, seed, directions: roll.map((r) => Object.fromEntries(AXIS_KEYS.map((k) => [k, r[k].id]))) }, null, 2));
  process.exit(0);
}

console.log(`Subject: ${subject}`);
console.log(`Tags: ${[...tags].join(', ') || '(none)'} [${tagSource}]   (polarity default: ${isDarkSubject ? 'dark allowed' : 'light neutral — pure/cool/chromatic first'})`);
console.log(`Seed: ${seed}  (re-run with --seed <n> for a reproducible roll; omit for a fresh roll)\n`);
roll.forEach((r, i) => {
  console.log(`## Direction ${String.fromCharCode(65 + i)}`);
  for (const k of AXIS_KEYS) {
    const extra = k === 'palette' && r[k].temp ? ` [${r[k].pol}/${r[k].temp}]` : '';
    console.log(`- ${k}: **${r[k].id}**${extra} — ${r[k].label}`);
  }
  console.log('');
});
console.log('Next: COMMIT to this rolled direction (only re-roll or mutate ONE axis on a genuine tone/polarity clash), derive fresh palette values/fonts/easing yourself, and state the choice in 3–4 plain lines.');
