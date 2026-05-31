const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.static('public', {
  maxAge: '1y',
  etag: true,
  lastModified: true
}));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`News Portal running at http://localhost:${PORT}`);
  console.log('Navigate to http://localhost:3000/articles to view the application');
});
