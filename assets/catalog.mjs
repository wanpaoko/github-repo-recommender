import { repositoryData } from './repository-data.mjs';

export const categories = ['瀏覽器與網頁', '圖表與視覺化', 'AI 代理、寫作與研究', '資料庫與資料設計', '裝置與系統工具'];

export const repositories = repositoryData.map((repository) => {
  const repositoryUrl = `https://github.com/${repository.owner}/${repository.repository}`;
  return { ...repository, repositoryUrl, detailUrl: repositoryUrl };
});

export function filterRepositories(catalog, { query = '', category = 'all' } = {}) {
  const normalizedQuery = query.trim().toLocaleLowerCase();

  return catalog.filter((repository) => {
    const matchesCategory = category === 'all' || repository.category === category;
    const searchableText = [repository.name, repository.id, repository.owner, repository.description, repository.pickReason, ...repository.tags]
      .join(' ')
      .toLocaleLowerCase();

    return matchesCategory && (!normalizedQuery || searchableText.includes(normalizedQuery));
  });
}

export function sortRepositories(catalog, order = 'stars-desc') {
  const comparison = {
    'stars-desc': (a, b) => b.stars - a.stars,
    'stars-asc': (a, b) => a.stars - b.stars,
    'name-asc': (a, b) => a.name.localeCompare(b.name),
  }[order] ?? ((a, b) => b.stars - a.stars);

  return [...catalog].sort(comparison);
}
