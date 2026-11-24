import type { APIRoute } from 'astro';
import { CATEGORIES, SITE } from '../data/site';
import { TOOLS, toolPath, toolsInCategory } from '../data/tools';

export const prerender = true;

export const GET: APIRoute = () => {
  const lines = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.description}`,
    '',
    `Site: ${SITE.url}`,
    '',
  ];

  for (const category of CATEGORIES) {
    lines.push(`## ${category.name}`, '');

    for (const tool of toolsInCategory(category.slug)) {
      const url = new URL(tool.path, SITE.url).href;
      lines.push(`- [${tool.title}](${url}): ${tool.description}`);
    }

    lines.push('');
  }

  const translated = TOOLS.filter((tool) => tool.es);

  if (translated.length > 0) {
    lines.push('## Español', '');

    for (const tool of translated) {
      const url = new URL(toolPath(tool, 'es'), SITE.url).href;
      lines.push(`- [${tool.es!.title}](${url}): ${tool.es!.description}`);
    }

    lines.push('');
  }

  return new Response(lines.join('\n'), {
    headers: {
      'content-type': 'text/plain; charset=utf-8',
    },
  });
};
