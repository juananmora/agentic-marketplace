import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const websiteRoot = process.cwd();
const sources = JSON.parse(fs.readFileSync(path.join(websiteRoot, 'data/external-agent-sources.json'), 'utf8'));

async function api(host, endpoint) {
  const response = await fetch(`https://${host}/api/v3/${endpoint}`, {
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${process.env.GH_ENTERPRISE_TOKEN}`,
    },
  });
  if (!response.ok) throw new Error(`External agent lookup failed on ${host}: HTTP ${response.status}`);
  return response.json();
}

async function listAgents(source, directory) {
  const endpoint = `repos/${source.owner}/${source.repository}/contents/${directory.split('/').map(encodeURIComponent).join('/')}?ref=${encodeURIComponent(source.branch)}`;
  const entries = await api(source.host, endpoint);
  if (!Array.isArray(entries)) throw new Error(`Expected a directory at ${source.owner}/${source.repository}/${directory}`);
  const agents = await Promise.all(entries.map(async (entry) => {
    if (entry.type === 'dir') return listAgents(source, entry.path);
    if (entry.type !== 'file' || !entry.name.endsWith('.agent.md')) return [];
    const file = await api(source.host, `repos/${source.owner}/${source.repository}/contents/${entry.path.split('/').map(encodeURIComponent).join('/')}?ref=${encodeURIComponent(source.branch)}`);
    if (file.encoding !== 'base64' || typeof file.content !== 'string') {
      throw new Error(`Cannot read agent description: ${source.repository}/${entry.path}`);
    }
    const description = matter(Buffer.from(file.content, 'base64').toString('utf8')).data.description;
    const summary = typeof description === 'string' && description.trim()
      ? description.replace(/\s+/g, ' ').trim()
      : 'Sin descripción disponible';
    let excerpt = summary.length > 95 ? summary.slice(0, 95).split(' ').slice(0, -1).join(' ') : summary;
    while (excerpt.endsWith('.')) excerpt = excerpt.slice(0, -1);
    return [{
      name: entry.name.slice(0, -'.agent.md'.length),
      description: `${excerpt}...`,
      path: entry.path,
      url: `https://${source.host}/${source.owner}/${source.repository}/blob/${encodeURIComponent(source.branch)}/${entry.path.split('/').map(encodeURIComponent).join('/')}`,
    }];
  }));
  return agents.flat();
}

if (!Array.isArray(sources)) throw new Error('External agent sources must be an array');
if (!process.env.GH_ENTERPRISE_TOKEN) throw new Error('GH_ENTERPRISE_TOKEN is required to discover external agents');
const repositories = await Promise.all(sources.map(async (source) => {
  if (!/^[a-z0-9.-]+$/i.test(source.host)
    || !/^[\w.-]+$/.test(source.owner)
    || !/^[\w.-]+$/.test(source.repository)
    || !/^[\w./-]+$/.test(source.branch)
    || !/^[\w./-]+$/.test(source.directory)
    || source.directory.split('/').includes('..')) {
    throw new Error('Invalid external agent source configuration');
  }
  return {
    id: `${source.host}/${source.owner}/${source.repository}`,
    name: source.repository,
    url: `https://${source.host}/${source.owner}/${source.repository}`,
    branch: source.branch,
    agents: (await listAgents(source, source.directory)).sort((a, b) => a.name.localeCompare(b.name)),
  };
}));

fs.mkdirSync(path.join(websiteRoot, 'public/data'), { recursive: true });
fs.writeFileSync(path.join(websiteRoot, 'public/data/external-agents.json'), JSON.stringify({ repositories }, null, 2) + '\n');
console.log(`Discovered ${repositories.reduce((total, repo) => total + repo.agents.length, 0)} external agents from ${repositories.length} repositories.`);