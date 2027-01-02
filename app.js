const express = require('express');

const app = express();

let count = 1;

app.get('/', (req, res) => {
    count++;
    console.log("visit count", count);

    res.send(`Hello! Node.js CI/CD deployment successful.\nvisitor count:${count}`);
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});
