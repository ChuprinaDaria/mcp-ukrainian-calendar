#!/usr/bin/env node

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import { getTodayHoliday, getUpcomingHolidays, getHolidayDetails, searchHolidays, getSeasonHolidays } from './tools/holidays.js';
import { getDeity, searchDeities } from './tools/deities.js';
import { getFolkWisdom, getCharm } from './tools/folklore.js';

const server = new McpServer({
  name: 'mcp-ukrainian-calendar',
  version: '1.0.0',
});

// --- Holiday tools ---

server.tool(
  'get_today_holiday',
  'Get Ukrainian pagan holidays for today or a specific date. Returns holiday name, description, traditions, and preparation rituals.',
  { date: z.string().regex(/^\d{1,2}\.\d{1,2}$/).optional().describe('Date in DD.MM format (defaults to today)') },
  async ({ date }) => {
    const holidays = getTodayHoliday(date);
    if (holidays.length === 0) {
      return { content: [{ type: 'text' as const, text: date ? `Немає свят на ${date}` : 'Сьогодні немає язичницьких свят' }] };
    }
    const text = holidays.map(h =>
      `${h.name}\n${h.dates.map(d => d.date_string).join(', ')}\n\n${h.description}${h.traditions ? `\n\nТрадиції: ${h.traditions}` : ''}${h.preparation ? `\n\nПідготовка: ${h.preparation}` : ''}`
    ).join('\n\n---\n\n');
    return { content: [{ type: 'text' as const, text }] };
  }
);

server.tool(
  'get_upcoming_holidays',
  'Get upcoming Ukrainian pagan holidays within the next N days.',
  { days: z.number().min(1).max(365).optional().default(7).describe('Number of days to look ahead (default 7, max 365)') },
  async ({ days }) => {
    const holidays = getUpcomingHolidays(days);
    if (holidays.length === 0) {
      return { content: [{ type: 'text' as const, text: `Немає свят у найближчі ${days} днів` }] };
    }
    const text = holidays.map(h =>
      `• ${h.name} — ${h.dates.map(d => d.date_string).join(', ')}`
    ).join('\n');
    return { content: [{ type: 'text' as const, text: `Свята у найближчі ${days} днів:\n\n${text}` }] };
  }
);

server.tool(
  'get_holiday_details',
  'Get detailed information about a specific Ukrainian pagan holiday by name or slug.',
  { query: z.string().describe('Holiday name or slug (e.g. "Купало", "купало_день")') },
  async ({ query }) => {
    const holiday = getHolidayDetails(query);
    if (!holiday) {
      return { content: [{ type: 'text' as const, text: `Свято "${query}" не знайдено` }] };
    }
    const text = [
      holiday.name,
      `Дати: ${holiday.dates.map(d => `${d.date_string} (${d.month_name})`).join(', ')}`,
      `Категорія: ${holiday.category}`,
      holiday.ornament_type ? `Тип орнаменту: ${holiday.ornament_type}` : '',
      '',
      holiday.description,
      holiday.traditions ? `\nТрадиції:\n${holiday.traditions}` : '',
      holiday.preparation ? `\nПідготовка:\n${holiday.preparation}` : '',
      holiday.date_note ? `\nПримітка: ${holiday.date_note}` : '',
    ].filter(Boolean).join('\n');
    return { content: [{ type: 'text' as const, text }] };
  }
);

server.tool(
  'search_holidays',
  'Search Ukrainian pagan holidays by keyword in name, description, or traditions.',
  { query: z.string().describe('Search keyword (Ukrainian text)') },
  async ({ query }) => {
    const holidays = searchHolidays(query);
    if (holidays.length === 0) {
      return { content: [{ type: 'text' as const, text: `Нічого не знайдено за запитом "${query}"` }] };
    }
    const text = holidays.map(h =>
      `• ${h.name} — ${h.dates.map(d => d.date_string).join(', ')}`
    ).join('\n');
    return { content: [{ type: 'text' as const, text: `Знайдено ${holidays.length} свят:\n\n${text}` }] };
  }
);

server.tool(
  'get_season_holidays',
  'Get all Ukrainian pagan holidays for a specific season.',
  { season: z.enum(['winter', 'spring', 'summer', 'autumn']).describe('Season: winter, spring, summer, or autumn') },
  async ({ season }) => {
    const holidays = getSeasonHolidays(season);
    const seasonNames = { winter: 'Зима', spring: 'Весна', summer: 'Літо', autumn: 'Осінь' };
    const text = holidays.map(h =>
      `• ${h.name} — ${h.dates.map(d => d.date_string).join(', ')}`
    ).join('\n');
    return { content: [{ type: 'text' as const, text: `${seasonNames[season]} (${holidays.length} свят):\n\n${text}` }] };
  }
);

// --- Deity tools ---

server.tool(
  'get_deity',
  'Get information about a Ukrainian/Slavic deity or mythological figure from the Voytovych encyclopedia.',
  { query: z.string().describe('Deity name or slug (e.g. "Перун", "мокоша")') },
  async ({ query }) => {
    const deity = getDeity(query);
    if (!deity) {
      return { content: [{ type: 'text' as const, text: `Божество "${query}" не знайдено` }] };
    }
    const text = [
      deity.name,
      `Група: ${deity.group}`,
      deity.dates.length > 0 ? `Дати: ${deity.dates.map(d => `${d.day}.${d.month}`).join(', ')}` : '',
      '',
      deity.description,
    ].filter(Boolean).join('\n');
    return { content: [{ type: 'text' as const, text }] };
  }
);

server.tool(
  'search_deities',
  'Search Ukrainian/Slavic deities by name or filter by group (supreme, warrior, fertility, underworld, nature, household).',
  {
    query: z.string().optional().default('').describe('Search keyword (deity name or description)'),
    group: z.enum(['supreme', 'warrior', 'fertility', 'underworld', 'nature', 'household']).optional().describe('Filter by deity group'),
  },
  async ({ query, group }) => {
    const deities = searchDeities(query, group);
    if (deities.length === 0) {
      return { content: [{ type: 'text' as const, text: 'Нічого не знайдено' }] };
    }
    const text = deities.map(d =>
      `• ${d.name} (${d.group})`
    ).join('\n');
    return { content: [{ type: 'text' as const, text: `Знайдено ${deities.length} божеств:\n\n${text}` }] };
  }
);

// --- Folklore tools ---

server.tool(
  'get_folk_wisdom',
  'Get Ukrainian folk wisdom (weather proverb or agricultural saying) for today or a specific date.',
  { date: z.string().regex(/^\d{1,2}\.\d{1,2}$/).optional().describe('Date in DD.MM format (defaults to today)') },
  async ({ date }) => {
    const wisdom = getFolkWisdom(date);
    if (!wisdom) {
      return { content: [{ type: 'text' as const, text: date ? `Немає мудрості на ${date}` : 'Немає мудрості на сьогодні' }] };
    }
    return { content: [{ type: 'text' as const, text: `${wisdom.date}\n\n${wisdom.text}` }] };
  }
);

server.tool(
  'get_charm',
  'Get a personal birth charm based on birthday — returns patron deity, ornament name, and protection description from Ukrainian pagan tradition.',
  { birthday: z.string().regex(/^\d{1,2}\.\d{1,2}$/).describe('Birthday in DD.MM format') },
  async ({ birthday }) => {
    const charm = getCharm(birthday);
    if (!charm) {
      return { content: [{ type: 'text' as const, text: `Невірний формат дати: ${birthday}` }] };
    }
    const text = [
      'Твій оберіг',
      `Покровитель: ${charm.deity}`,
      `Орнамент: ${charm.ornamentName}`,
      `Період: ${charm.period}`,
      '',
      charm.description,
    ].join('\n');
    return { content: [{ type: 'text' as const, text }] };
  }
);

// --- Start server ---

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch(console.error);
