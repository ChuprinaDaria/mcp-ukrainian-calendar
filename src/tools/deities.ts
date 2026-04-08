import { createRequire } from 'node:module';
import { matchesQuery } from '../utils/search.js';

const require = createRequire(import.meta.url);
const deities = require('../data/deities.json');

type Deity = {
  id: string;
  name: string;
  category: string;
  description: string;
  dates: Array<{ day: number; month: number }>;
  group: string;
};

const data = deities as Deity[];

export function getDeity(query: string): Deity | null {
  const bySlug = data.find(d => d.id === query);
  if (bySlug) return bySlug;

  const byName = data.find(d => matchesQuery(d.name, query));
  if (byName) return byName;

  return null;
}

export function searchDeities(query: string, group?: string): Deity[] {
  return data.filter(d => {
    const matchGroup = !group || d.group === group;
    const matchQuery = !query || matchesQuery(d.name, query) || matchesQuery(d.description, query);
    return matchGroup && matchQuery;
  });
}
