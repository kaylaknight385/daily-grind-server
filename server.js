const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

//serves all my files in my public folderrr
app.use(express.static('public'))

//get request and response for homepage
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'contact.index'))
})

app.listen(PORT, () => {
    console.log(`Hey sexy, server is running on port 3000. luv u`)
})