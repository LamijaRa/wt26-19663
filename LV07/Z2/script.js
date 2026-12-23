/*
 * LV7 (Express) – ZADATAK 2: Ponude i redoslijed ruta
 *
 * ŠTA JE TRAŽENO (redom):
 *  1. Najmanje 4 ponude (id, naziv, cijena) u aplikaciji.
 *  2. GET /ponude/:id -> vraća jednu ponudu; ako ne postoji -> 404.
 *  3. GET /ponude/izvjestaj -> ukupan broj ponuda i ukupna vrijednost.
 *  4. Prvo napisati :id rutu PRIJE izvještaja, testirati /ponude/izvjestaj i objasniti
 *     zašto Express "izvjestaj" tumači kao id (prva ruta koja se poklopi pobjeđuje).
 *  5. Ispraviti: redoslijedom ruta (urađeno: izvještaj je iznad :id)
 *     ILI promjenom putanje izvještaja (npr. /izvjestaj/ponude) – drugo samo objasniti.
 *  6. /ponude/:id mora i dalje raditi.
 *
 * POKRETANJE (iz foldera LV07):
 *  node Z2/script.js  ->  http://localhost:8080/ponude/1
 *                         http://localhost:8080/ponude/izvjestaj
 *                         http://localhost:8080/ponude/99   (404)
 */

const express = require('express');
const app = express();

const ponude = [
    { id: 1, naziv: 'Vikend u Mostaru', cijena: 150 },
    { id: 2, naziv: 'Skijanje na Bjelašnici', cijena: 220 },
    { id: 3, naziv: 'Izlet na Vrelo Bosne', cijena: 35 },
    { id: 4, naziv: 'Rafting na Neretvi', cijena: 90 }
];

app.get('/ponude/izvjestaj', function (req, res) {
    const ukupnaVrijednost = ponude.reduce((suma, p) => suma + p.cijena, 0);
    res.json({
        broj_ponuda: ponude.length,
        ukupna_vrijednost: ukupnaVrijednost
    });
});

app.get('/ponude/:id', function (req, res) {
    const id = Number(req.params.id);
    const ponuda = ponude.find(p => p.id === id);

    if (!ponuda) {
        res.status(404).json({ greska: 'Ponuda sa id ' + req.params.id + ' ne postoji.' });
        return;
    }
    res.json(ponuda);
});

app.listen(8080);
console.log('Server radi na http://localhost:8080');
