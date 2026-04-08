import { createRequire } from 'node:module';
import { parseDate, getToday, isInCharmRange } from '../utils/date.js';

const require = createRequire(import.meta.url);
const wisdoms = require('../data/folk-wisdom.json');
const charms = require('../data/charms.json');

type Wisdom = { date: string; text: string };
type Charm = {
  startMonth: number;
  startDay: number;
  endMonth: number;
  endDay: number;
  deity: string;
  ornamentName: string;
  description: string;
};
type CharmResult = {
  deity: string;
  ornamentName: string;
  description: string;
  period: string;
};

const wisdomData = wisdoms as Wisdom[];
const charmData = charms as Charm[];

export function getFolkWisdom(dateStr?: string): Wisdom | null {
  const target = dateStr ? parseDate(dateStr) : getToday();
  if (!target) return null;
  const formatted = `${String(target.day).padStart(2, '0')}.${String(target.month).padStart(2, '0')}`;
  return wisdomData.find(w => w.date === formatted) ?? null;
}

export function getCharm(birthdayStr: string): CharmResult | null {
  const parsed = parseDate(birthdayStr);
  if (!parsed) return null;

  for (const charm of charmData) {
    if (isInCharmRange(parsed.month, parsed.day, charm.startMonth, charm.startDay, charm.endMonth, charm.endDay)) {
      return {
        deity: charm.deity,
        ornamentName: charm.ornamentName,
        description: charm.description,
        period: `${String(charm.startDay).padStart(2, '0')}.${String(charm.startMonth).padStart(2, '0')} — ${String(charm.endDay).padStart(2, '0')}.${String(charm.endMonth).padStart(2, '0')}`,
      };
    }
  }

  const first = charmData[0];
  return {
    deity: first.deity,
    ornamentName: first.ornamentName,
    description: first.description,
    period: `${String(first.startDay).padStart(2, '0')}.${String(first.startMonth).padStart(2, '0')} — ${String(first.endDay).padStart(2, '0')}.${String(first.endMonth).padStart(2, '0')}`,
  };
}
