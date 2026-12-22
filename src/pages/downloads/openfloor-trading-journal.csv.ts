import type { APIRoute } from 'astro';
import { site } from '../../config/site';
import { journalCsv } from '../../lib/journal-template';

export const GET: APIRoute = () => new Response(journalCsv(site.name), { headers: { 'Content-Type': 'text/csv; charset=utf-8' } });
