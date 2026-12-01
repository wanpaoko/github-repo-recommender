import test from 'node:test';
import assert from 'node:assert/strict';
import { filterRepositories, repositories, sortRepositories } from '../assets/catalog.mjs';

test('catalog includes twenty-two GitHub repository cards with dated star snapshots', () => {
  assert.equal(repositories.length, 22);
  assert.deepEqual(repositories.map((item) => item.id), [
    'moli', 'archify', 'diagram-design', 'chroma', 'craft-anything', 'agency-agents',
    'metagpt', 'agent-desktop', 'openai-cookbook', 'knowledge-work-plugins', 'kiri',
    'browse', 'chartdb', 'dagster', 'humanizer-zh', 'last30days', 'modern-web-guidance',
    'scrapling', 'codegraph', 'elephant-goldfish-model', 'floorplan', 'openspec',
  ]);

  const expected = [
    ['moli', 'lexmount', 'moli', 24_372, '2026-11-24'],
    ['archify', 'tt-a1i', 'archify', 99_217, '2026-11-24'],
    ['diagram-design', 'cathrynlavery', 'diagram-design', 71_173, '2026-11-24'],
    ['chroma', 'chroma-core', 'chroma', 29_808, '2026-11-30'],
    ['craft-anything', 'storytold', 'craft-anything', 45_882, '2026-11-30'],
    ['agency-agents', 'msitarzewski', 'agency-agents', 169_970, '2026-11-24'],
    ['metagpt', 'FoundationAgents', 'MetaGPT', 71_529, '2026-11-30'],
    ['agent-desktop', 'vercel-labs', 'agent-desktop', 27_433, '2026-11-30'],
    ['openai-cookbook', 'openai', 'openai-cookbook', 77_566, '2026-11-30'],
    ['knowledge-work-plugins', 'anthropics', 'knowledge-work-plugins', 37_370, '2026-11-30'],
    ['kiri', 'LeeCheneler', 'kiri', 3, '2026-11-30'],
    ['browse', 'anomalyco', 'browse', 1_200, '2026-11-30'],
    ['chartdb', 'chartdb', 'chartdb', 23_163, '2026-11-24'],
    ['dagster', 'dagster-io', 'dagster', 16_493, '2026-11-30'],
    ['humanizer-zh', 'op7418', 'Humanizer-zh', 23_698, '2026-11-24'],
    ['last30days', 'mvanhorn', 'last30days-skill', 73_896, '2026-11-24'],
    ['modern-web-guidance', 'GoogleChrome', 'modern-web-guidance', 25_773, '2026-11-24'],
    ['scrapling', 'D4Vinci', 'Scrapling', 105_475, '2026-11-24'],
    ['codegraph', 'colbymchenry', 'codegraph', 78_591, '2026-11-24'],
    ['elephant-goldfish-model', 'google', 'elephant-goldfish-model', 22_800, '2026-11-25'],
    ['floorplan', 'haydenschmitty', 'floorplan', 6_808, '2026-11-25'],
    ['openspec', 'Fission-AI', 'OpenSpec', 76_112, '2026-12-01'],
  ];

  for (const [id, owner, repository, stars, starsCheckedAt] of expected) {
    const item = repositories.find((entry) => entry.id === id);
    assert.equal(item.kind, 'repository');
    assert.equal(item.owner, owner);
    assert.equal(item.repository, repository);
    assert.equal(item.stars, stars);
    assert.equal(item.starsCheckedAt, starsCheckedAt);
    assert.equal(item.installCommand, undefined);
    assert.equal(item.repositoryUrl, `https://github.com/${owner}/${repository}`);
    assert.equal(typeof item.pickReason, 'string');
    assert.equal(typeof item.description, 'string');
    assert.ok(item.description.trim(), `${id} needs a non-empty description`);
    assert.ok(item.pickReason.trim(), `${id} needs a non-empty pick reason`);
  }
});

test('star and name sorting cover all twenty-two repository cards', () => {
  const descending = sortRepositories(repositories);
  const ascending = sortRepositories(repositories, 'stars-asc');
  const alphabetical = sortRepositories(repositories, 'name-asc');

  assert.equal(descending.length, 22);
  assert.deepEqual(descending.map((item) => item.id), [
    'agency-agents', 'scrapling', 'archify', 'codegraph', 'openai-cookbook', 'openspec', 'last30days',
    'metagpt', 'diagram-design', 'craft-anything', 'knowledge-work-plugins', 'chroma',
    'agent-desktop', 'modern-web-guidance', 'moli', 'humanizer-zh', 'chartdb',
    'elephant-goldfish-model', 'dagster', 'floorplan', 'browse', 'kiri',
  ]);
  assert.deepEqual(ascending.map((item) => item.id), [
    'kiri', 'browse', 'floorplan', 'dagster', 'elephant-goldfish-model', 'chartdb',
    'humanizer-zh', 'moli', 'modern-web-guidance', 'agent-desktop', 'chroma',
    'knowledge-work-plugins', 'craft-anything', 'diagram-design', 'metagpt', 'last30days',
    'openspec', 'openai-cookbook', 'codegraph', 'archify', 'scrapling', 'agency-agents',
  ]);
  assert.deepEqual(alphabetical.map((item) => item.id), [
    'agency-agents', 'agent-desktop', 'archify', 'browse', 'chartdb', 'chroma', 'codegraph',
    'craft-anything', 'dagster', 'diagram-design', 'elephant-goldfish-model', 'floorplan',
    'humanizer-zh', 'kiri', 'knowledge-work-plugins', 'last30days', 'metagpt',
    'modern-web-guidance', 'moli', 'openai-cookbook', 'openspec', 'scrapling',
  ]);
});

test('search and category filters find the twenty-two requested repositories', () => {
  assert.deepEqual(filterRepositories(repositories, { query: 'headless browser' }).map((item) => item.id), ['moli']);
  assert.deepEqual(filterRepositories(repositories, { query: '互動式圖解' }).map((item) => item.id), ['archify']);
  assert.deepEqual(filterRepositories(repositories, { query: '品牌化視覺' }).map((item) => item.id), ['diagram-design']);
  assert.deepEqual(filterRepositories(repositories, { query: '向量資料庫' }).map((item) => item.id), ['chroma']);
  assert.deepEqual(filterRepositories(repositories, { query: '檢視網站' }).map((item) => item.id), ['craft-anything']);
  assert.deepEqual(filterRepositories(repositories, { query: '專家型 AI agent' }).map((item) => item.id), ['agency-agents']);
  assert.deepEqual(filterRepositories(repositories, { query: '多代理協作' }).map((item) => item.id), ['metagpt']);
  assert.deepEqual(filterRepositories(repositories, { query: '桌面自動化' }).map((item) => item.id), ['agent-desktop']);
  assert.deepEqual(filterRepositories(repositories, { query: 'OpenAI API' }).map((item) => item.id), ['openai-cookbook']);
  assert.deepEqual(filterRepositories(repositories, { query: '職能工作流程' }).map((item) => item.id), ['knowledge-work-plugins']);
  assert.deepEqual(filterRepositories(repositories, { query: 'AI 工作空間' }).map((item) => item.id), ['kiri']);
  assert.deepEqual(filterRepositories(repositories, { query: '真實瀏覽器' }).map((item) => item.id), ['browse']);
  assert.deepEqual(filterRepositories(repositories, { query: '資料庫 schema' }).map((item) => item.id), ['chartdb']);
  assert.deepEqual(filterRepositories(repositories, { query: '資料資產' }).map((item) => item.id), ['dagster']);
  assert.deepEqual(filterRepositories(repositories, { query: '去 AI 味' }).map((item) => item.id), ['humanizer-zh']);
  assert.deepEqual(filterRepositories(repositories, { query: '社群研究' }).map((item) => item.id), ['last30days']);
  assert.deepEqual(filterRepositories(repositories, { query: 'Web 標準' }).map((item) => item.id), ['modern-web-guidance']);
  assert.deepEqual(filterRepositories(repositories, { query: '自適應解析、反爬處理' }).map((item) => item.id), ['scrapling']);
  assert.deepEqual(filterRepositories(repositories, { query: '追查主題近期脈絡' }).map((item) => item.id), ['last30days']);
  assert.deepEqual(filterRepositories(repositories, { query: '繪製關聯圖到結構編輯' }).map((item) => item.id), ['chartdb']);
  assert.deepEqual(filterRepositories(repositories, { query: '草擬規格' }).map((item) => item.id), ['elephant-goldfish-model']);
  assert.deepEqual(filterRepositories(repositories, { query: '白話架構地圖' }).map((item) => item.id), ['floorplan']);
  assert.deepEqual(filterRepositories(repositories, { query: '規格驅動開發' }).map((item) => item.id), ['openspec']);
  assert.deepEqual(filterRepositories(repositories, { category: '瀏覽器與網頁' }).map((item) => item.id), ['moli', 'browse', 'modern-web-guidance', 'scrapling']);
  assert.deepEqual(filterRepositories(repositories, { category: '圖表與視覺化' }).map((item) => item.id), ['archify', 'diagram-design', 'floorplan']);
  assert.deepEqual(filterRepositories(repositories, { category: '資料庫與資料設計' }).map((item) => item.id), ['chroma', 'chartdb', 'dagster']);
  assert.deepEqual(filterRepositories(repositories, { category: 'AI 代理、寫作與研究' }).map((item) => item.id), ['craft-anything', 'agency-agents', 'metagpt', 'agent-desktop', 'openai-cookbook', 'knowledge-work-plugins', 'kiri', 'humanizer-zh', 'last30days', 'codegraph', 'elephant-goldfish-model', 'openspec']);
});

test('category filter keeps its selection while the project search text is empty', () => {
  const filtered = filterRepositories(repositories, { category: '資料庫與資料設計' });
  assert.deepEqual(filtered.map((item) => item.id), ['chroma', 'chartdb', 'dagster']);
});

test('star sorting returns a new list with repositories in star order', () => {
  const descending = sortRepositories(repositories, 'stars-desc');
  const ascending = sortRepositories(repositories, 'stars-asc');

  assert.notStrictEqual(descending, repositories);
  assert.deepEqual(descending.map((item) => item.id), [
    'agency-agents', 'scrapling', 'archify', 'codegraph', 'openai-cookbook', 'openspec', 'last30days',
    'metagpt', 'diagram-design', 'craft-anything', 'knowledge-work-plugins', 'chroma',
    'agent-desktop', 'modern-web-guidance', 'moli', 'humanizer-zh', 'chartdb',
    'elephant-goldfish-model', 'dagster', 'floorplan', 'browse', 'kiri',
  ]);
  assert.deepEqual(ascending.map((item) => item.id), [
    'kiri', 'browse', 'floorplan', 'dagster', 'elephant-goldfish-model', 'chartdb',
    'humanizer-zh', 'moli', 'modern-web-guidance', 'agent-desktop', 'chroma',
    'knowledge-work-plugins', 'craft-anything', 'diagram-design', 'metagpt', 'last30days',
    'openspec', 'openai-cookbook', 'codegraph', 'archify', 'scrapling', 'agency-agents',
  ]);
});

