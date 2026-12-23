/*
 * LV7 (Express) – ZADATAK 1: Imenik (forma + HTML tabela)
 *
 * ŠTA JE TRAŽENO (redom):
 *  1. GET /unos -> prikazati formu sa poljima: ime, prezime, adresa, broj_telefona.
 *  2. Forma se šalje (submit) kao POST zahtjev na localhost:8080 (ruta /).
 *  3. POST / -> novi red dodati u imenik.txt (CSV: ime,prezime,adresa,telefon).
 *  4. Odgovor na POST je HTML tabela sa SVIM zapisima iz imenika.
 *  5. Formu vratiti sa res.sendFile (forma.html).
 *
 * TOK:
 *  GET  /unos -> sendFile(forma.html)
 *  POST /     -> req.body -> appendFile -> (tek onda) readFile -> HTML tabela -> res.send
 *
 * POKRETANJE (iz foldera LV07, prvi put npm install):
 *  node Z1/script.js  ->  http://localhost:8080/unos   (na "/" piše "Cannot GET /", to je normalno)
 */

const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();

const IMENIK = path.join(__dirname, 'imenik.txt');

app.use(express.urlencoded({ extended: true }));

app.get('/unos', function (req, res) {
    res.sendFile(path.join(__dirname, 'forma.html'));
});

app.post('/', function (req, res) {
    let tijelo = req.body;
    let novaLinija = tijelo.ime + ',' +
        tijelo.prezime + ',' +
        tijelo.adresa + ',' +
        tijelo.broj_telefona;

    fs.appendFile(IMENIK, novaLinija + '\r\n', function (err) {
        if (err) {
            res.status(500).send('Upis nije uspio.');
            return;
        }

        fs.readFile(IMENIK, 'utf-8', function (err, data) {
            if (err) {
                res.status(500).send('Citanje imenika nije uspjelo.');
                return;
            }

            const redovi = data.split(/\r?\n/).filter(r => r.trim() !== '');
            let html = '<!DOCTYPE html><html lang="bs"><head><meta charset="UTF-8">' +
                '<title>Imenik</title></head><body>' +
                '<h1>Imenik</h1>' +
                '<table border="1">' +
                '<tr><th>Ime</th><th>Prezime</th><th>Adresa</th><th>Broj telefona</th></tr>';

            for (const red of redovi) {
                const d = red.split(',');
                html += '<tr>' +
                    '<td>' + escapeHtml(d[0]) + '</td>' +
                    '<td>' + escapeHtml(d[1]) + '</td>' +
                    '<td>' + escapeHtml(d[2]) + '</td>' +
                    '<td>' + escapeHtml(d[3]) + '</td>' +
                    '</tr>';
            }

            html += '</table><p><a href="/unos">Novi unos</a></p></body></html>';
            res.send(html);
        });
    });
});

function escapeHtml(tekst) {
    return String(tekst ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

app.listen(8080);
console.log('Server radi na http://localhost:8080 (forma: /unos)');
