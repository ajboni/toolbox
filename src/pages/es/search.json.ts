import type { APIRoute } from 'astro';
import { buildSearchIndex } from '../../data/searchIndex';

export const prerender = true;

export const GET: APIRoute = () =>
  new Response(JSON.stringify(buildSearchIndex('es')), {
    headers: {
      'content-type': 'application/json; charset=utf-8',
    },
  });
