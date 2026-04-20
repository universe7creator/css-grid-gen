module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-License-Key');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const { columns = 3, rows = 2, gap = '20px', template = 'basic' } = req.body;

    // Generate CSS Grid code
    const css = `.grid-container {
  display: grid;
  grid-template-columns: repeat(${columns}, 1fr);
  grid-template-rows: repeat(${rows}, 1fr);
  gap: ${gap};
  width: 100%;
}

.grid-item {
  background: linear-gradient(135deg, #8b5cf6, #3b82f6);
  border-radius: 8px;
  min-height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
}`;

    // Generate HTML
    let htmlItems = '';
    for (let i = 1; i <= columns * rows; i++) {
      htmlItems += `  <div class="grid-item">${i}</div>\n`;
    }

    const html = `<div class="grid-container">\n${htmlItems}</div>`;

    // Template-specific customizations
    const templates = {
      basic: { name: 'Basic Grid', description: 'Simple equal-width grid' },
      sidebar: { name: 'Sidebar Layout', description: 'Content with sidebar' },
      header: { name: 'Header + Content', description: 'Header with content area' },
      masonry: { name: 'Masonry Grid', description: 'Pinterest-style layout' },
      holygrail: { name: 'Holy Grail', description: 'Classic web layout' }
    };

    return res.status(200).json({
      success: true,
      css,
      html,
      config: {
        columns,
        rows,
        gap,
        template,
        templateInfo: templates[template] || templates.basic
      },
      fullPage: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Grid Layout</title>
  <style>${css}</style>
</head>
<body>
${html}
</body>
</html>`
    });
  } catch (error) {
    console.error('[ERROR] Grid generation:', error);
    return res.status(500).json({ error: 'Grid generation failed', details: error.message });
  }
};
