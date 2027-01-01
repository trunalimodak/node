const express = require('express');

const app = express();

const count=1

app.get('/', (req, res) => {
  count = count++;
  console.log("count", count);
    res.send('Hello! Node.js CI/CD deployment successful');
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});
