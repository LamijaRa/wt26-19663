const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'public')));

const katalog = [
    { naziv: 'Jabuka', kategorija: 'voce' },
    { naziv: 'Kruška', kategorija: 'voce' },
    { naziv: 'Banana', kategorija: 'voce' },
    { naziv: 'Mrkva', kategorija: 'povrce' },
    { naziv: 'Paprika', kategorija: 'povrce' },
    { naziv: 'Krompir', kategorija: 'povrce' },
    { naziv: 'Sok od jabuke', kategorija: 'pice' },
    { naziv: 'Mineralna voda', kategorija: 'pice' }
];

app.get('/pretraga', function (req, res) {
    const naziv = String(req.query.naziv || '').trim().toLowerCase();
    const kategorija = req.query.kategorija || 'sve';

    const rezultat = katalog.filter(function (zapis) {
        const odgovaraNaziv = zapis.naziv.toLowerCase().includes(naziv);
        const odgovaraKategorija = kategorija === 'sve' || zapis.kategorija === kategorija;
        return odgovaraNaziv && odgovaraKategorija;   
    });

    res.json(rezultat);
});

app.listen(8080);
console.log('Server radi na http://localhost:8080/index.html');
