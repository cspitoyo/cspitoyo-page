const fs = require('fs');
const path = require('path');

exports.handler = async () => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Content-Type': 'application/json'
  };

  try {
    const nowPath = path.join(__dirname, '../../content/now.yml');
    const aboutPath = path.join(__dirname, '../../content/about.yml');

    // Default content
    let now = {
      updated: 'April 2025',
      items: [
        { label: 'Work', text: 'Delivering Brighton & Hove\'s food waste collection rollout — one of the largest operational sustainability projects in the city\'s history.' },
        { label: 'Learning', text: 'Exploring carbon accounting and LCA frameworks — building the credential that bridges operational work to sustainability consulting.' },
        { label: 'Building', text: 'Bite-size sustainability data stories — food waste, carbon footprints of meals, circular economy comparisons.' },
        { label: 'Reading', text: 'Sustainability transitions literature and whatever explains why people actually change behaviour.' },
        { label: 'Running', text: 'Training consistently around Brighton — thinking about air quality, green space, and what the city feels like at 6am.' }
      ]
    };

    let about = {
      p1: 'I\'m a Project Manager at Brighton & Hove City Council, currently delivering a citywide food waste collection service under the UK\'s Simpler Recycling programme. Before that, I studied <strong>Sustainable Development at the University of Sussex</strong> (Distinction), and Industrial Engineering at ITB in Indonesia.',
      p2: 'My work sits at the intersection of <strong>sustainability systems, operational delivery, and digital tools</strong>. I\'m drawn to the gap between policy and practice — how systems change actually happens, and what role people, tools, and behaviour play in it.',
      p3: 'Working in sustainability made me more aware — of what I consume, what I buy, what I waste. I try to carry that awareness into everyday life too. Not performatively, just honestly. This site documents both sides.',
      p4: 'Outside work: I run, I cook, I take coffee too seriously, and I\'m slowly building things with data that I find interesting.'
    };

    // Load from CMS files if they exist
    if (fs.existsSync(nowPath)) {
      const raw = fs.readFileSync(nowPath, 'utf8');
      // Simple YAML parser for this structure
      try {
        const lines = raw.split('\n');
        const parsed = { items: [] };
        let currentItem = null;
        lines.forEach(line => {
          if (line.startsWith('updated:')) parsed.updated = line.replace('updated:', '').trim().replace(/^["']|["']$/g, '');
          if (line.match(/^\s*- label:/)) { currentItem = { label: line.replace(/.*label:/, '').trim().replace(/^["']|["']$/g, '') }; }
          if (line.match(/^\s*text:/) && currentItem) {
            currentItem.text = line.replace(/.*text:/, '').trim().replace(/^["']|["']$/g, '');
            parsed.items.push(currentItem);
            currentItem = null;
          }
        });
        if (parsed.updated) now.updated = parsed.updated;
        if (parsed.items.length) now.items = parsed.items;
      } catch(e) {}
    }

    if (fs.existsSync(aboutPath)) {
      const raw = fs.readFileSync(aboutPath, 'utf8');
      try {
        ['p1','p2','p3','p4'].forEach(key => {
          const match = raw.match(new RegExp(`${key}:\\s*['"](.*?)['"]`,'s'));
          if (match) about[key] = match[1];
        });
      } catch(e) {}
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ now, about })
    };
  } catch (err) {
    return { statusCode: 500, headers, body: JSON.stringify({ error: err.message }) };
  }
};
