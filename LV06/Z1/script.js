const http = require('http');
const fs = require('fs');

http.createServer(function (req, res) {
    // Dozvoljavamo samo GET
    if (req.method !== 'GET') {
        res.writeHead(405, { 'Allow': 'GET', 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Dozvoljena je samo GET metoda.');
        return;
    }

    fs.readFile('imenik.txt', function (err, data) {
        if (err) {
            res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
            res.end(JSON.stringify({ greska: 'Datoteku imenik.txt nije moguće pročitati.' }));
            return;
        }

        const redovi = data.toString('utf-8').split(/\r?\n/);
        const rezultat = [];

        for (const red of redovi) {
            if (red.trim() === '') continue;         
            const dijelovi = red.split(',');
            rezultat.push({
                ime: dijelovi[0].trim(),
                prezime: dijelovi[1].trim(),
                adresa: dijelovi[2].trim(),
                broj_telefona: dijelovi[3].trim()
            });
        }

        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify(rezultat));
    });
}).listen(8080);

console.log('Server radi na http://localhost:8080');
