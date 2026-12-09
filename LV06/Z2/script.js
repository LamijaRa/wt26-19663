const http = require('http');
const fs = require('fs');
const url = require('url');

const PODRAZUMIJEVANI_FORMAT = 'json';

function napraviSazetak(tekst) {
    const redovi = tekst.split(/\r?\n/).filter(r => r.trim() !== '');
    redovi.shift(); 

    let ukupnoSati = 0;
    let ukupnoJedinica = 0;
    for (const red of redovi) {
        const dijelovi = red.split(',');
        ukupnoSati += Number(dijelovi[1]);
        ukupnoJedinica += Number(dijelovi[2]);
    }

    return {
        broj_zapisa: redovi.length,
        ukupno_sati: ukupnoSati,
        ukupno_zavrsenih_jedinica: ukupnoJedinica,
        prosjek_sati: redovi.length ? Number((ukupnoSati / redovi.length).toFixed(2)) : 0
    };
}

function uXml(sazetak) {
    let xml = '<?xml version="1.0" encoding="UTF-8"?>\n<sazetak>\n';
    for (const kljuc in sazetak) {
        xml += `  <${kljuc}>${sazetak[kljuc]}</${kljuc}>\n`;
    }
    xml += '</sazetak>';
    return xml;
}

http.createServer(function (req, res) {
    const parsiranUrl = new url.URL(req.url, 'http://localhost:8080');

    if (parsiranUrl.pathname !== '/sazetak') {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Ruta ne postoji. Koristite GET /sazetak');
        return;
    }

    if (req.method !== 'GET') {
        res.writeHead(405, { 'Allow': 'GET', 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Dozvoljena je samo GET metoda.');
        return;
    }

    const format = (parsiranUrl.searchParams.get('format') || PODRAZUMIJEVANI_FORMAT).toLowerCase();

    if (format !== 'json' && format !== 'xml') {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({
            greska: `Format "${format}" nije podržan. Dozvoljeni formati su json i xml.`
        }));
        return;
    }

    fs.readFile('podaci.csv', function (err, data) {
        if (err) {
            res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('Greška pri čitanju datoteke podaci.csv.');
            return;
        }

        const sazetak = napraviSazetak(data.toString('utf-8'));

        if (format === 'xml') {
            res.writeHead(200, { 'Content-Type': 'application/xml; charset=utf-8' });
            res.end(uXml(sazetak));
        } else {
            res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
            res.end(JSON.stringify(sazetak));
        }
    });
}).listen(8080);

console.log('Server radi na http://localhost:8080/sazetak');
