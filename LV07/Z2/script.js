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
