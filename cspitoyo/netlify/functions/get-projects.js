const fs = require('fs');
const path = require('path');

function parseFrontmatter(text) {
  const match = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) return { data: {}, content: text };
  const data = {};
  match[1].split('\n').forEach(line => {
    const [key, ...rest] = line.split(':');
    if (key && rest.length) {
      data[key.trim()] = rest.join(':').trim().replace(/^["']|["']$/g, '');
    }
  });
  return { data, content: match[2].trim() };
}

exports.handler = async () => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Content-Type': 'application/json'
  };

  try {
    const dir = path.join(__dirname, '../../content/projects');

    if (!fs.existsSync(dir)) {
      return { statusCode: 200, headers, body: JSON.stringify([]) };
    }

    const files = fs.readdirSync(dir).filter(f => f.endsWith('.md'));

    const projects = files.map(file => {
      const raw = fs.readFileSync(path.join(dir, file), 'utf8');
      const { data } = parseFrontmatter(raw);
      return {
        title: data.title || 'Untitled',
        type: data.type || '',
        description: data.description || '',
        link: data.link || '#',
        tags: data.tags ? data.tags.split(',').map(t => t.trim()) : [],
        order: parseInt(data.order) || 99
      };
    }).sort((a, b) => a.order - b.order);

    return { statusCode: 200, headers, body: JSON.stringify(projects) };
  } catch (err) {
    return { statusCode: 500, headers, body: JSON.stringify({ error: err.message }) };
  }
};
