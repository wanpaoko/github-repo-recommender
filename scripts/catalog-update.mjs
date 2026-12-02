export const catalogLimit = 100;

export function repositoryKey({ owner, repository }) {
  return `${owner}/${repository}`.toLowerCase();
}

export function selectCandidate(candidates, catalog) {
  const existing = new Set(catalog.map(repositoryKey));
  return [...candidates]
    .sort((a, b) => b.stars - a.stars)
    .find((candidate) => !existing.has(repositoryKey(candidate)));
}

export function createRepositoryId(repository, catalog) {
  const base = repository.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'repo';
  const ids = new Set(catalog.map((entry) => entry.id));
  let id = base;
  for (let suffix = 2; ids.has(id); suffix += 1) id = `${base}-${suffix}`;
  return id;
}

export function addAndTrim(catalog, entry, limit = catalogLimit) {
  const next = [...catalog, entry];
  const removed = [];
  while (next.length > limit) {
    let coldest = -1;
    for (let index = 0; index < next.length; index += 1) {
      if (next[index] === entry) continue;
      if (coldest === -1 || next[index].stars < next[coldest].stars) coldest = index;
    }
    removed.push(...next.splice(coldest, 1));
  }
  return { catalog: next, removed };
}

export function serializeRepositoryData(catalog) {
  return `// 由 scripts/daily-skill.mjs 每日更新；手動編輯時維持相同欄位。\nexport const repositoryData = ${JSON.stringify(catalog, null, 2)};\n`;
}
