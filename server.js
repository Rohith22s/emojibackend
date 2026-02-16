const express = require('express');
const app = express();
const path = require('path');
const port = 3000;

// Serve static files from the client directory
app.use(express.static(path.join(__dirname, '../client')));

// Serve index.html on root
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../client', 'index.html'));
});

app.listen(port, () => {
    console.log(`Emoji Battle Arena running at http://localhost:${port}`);
});
