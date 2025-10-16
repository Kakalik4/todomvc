const express = require('express');
const { exec } = require('child_process');
const app = express();
const PORT = 9323;

app.use(express.static('public'));

app.post('/run-test', (req, res) => {
  exec('npx playwright test --headed && npx serve playwright-report -l 9323', (error, stdout, stderr) => {
    if (error) {
      res.send(`Error: ${stderr}`);
    } else {
      res.send(`Success: ${stdout}`);
    }
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});