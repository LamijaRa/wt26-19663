const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'public')));

function saKasnjenjem(res, podaci) {
    const ms = 300 + Math.floor(Math.random() * 1200);
    setTimeout(function () {
        res.json(podaci);
    }, ms);
}

app.get('/sala-a', function (req, res) {
    saKasnjenjem(res, { naziv: 'Sala A', slobodnaMjesta: Math.floor(Math.random() * 30) });
});

app.get('/sala-b', function (req, res) {
    saKasnjenjem(res, { naziv: 'Sala B', slobodnaMjesta: Math.floor(Math.random() * 30) });
});

app.listen(8080);
console.log('Server radi na http://localhost:8080/index.html');
