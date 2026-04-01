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

exports.handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Content-Type': 'application/json'
  };

  try {
    const postsDir = path.join(__dirname, '../../content/posts');
    
    if (!fs.existsSync(postsDir)) {
      return { statusCode: 200, headers, body: JSON.stringify([]) };
    }

    const files = fs.readdirSync(postsDir).filter(f => f.endsWith('.md'));
    
    const posts = files.map(file => {
      const raw = fs.readFileSync(path.join(postsDir, file), 'utf8');
      const { data, content } = parseFrontmatter(raw);
      return {
        slug: file.replace('.md', ''),
        title: data.title || 'Untitled',
        date: data.date || '',
        category: data.category || '',
        description: data.description || '',
        draft: data.draft === 'true' || data.draft === true,
        body: content
      };
    })
    .filter(p => !p.draft)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

    return { statusCode: 200, headers, body: JSON.stringify(posts) };
  } catch (err) {
    return { statusCode: 500, headers, body: JSON.stringify({ error: err.message }) };
  }
};
