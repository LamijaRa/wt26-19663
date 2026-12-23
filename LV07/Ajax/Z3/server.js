/*
 * LV7 (AJAX) – ZADATAK 3: Pretraga i filtriranje kataloga
 *
 * ŠTA JE TRAŽENO (redom):
 *  1. Katalog sa najmanje 8 zapisa (naziv, kategorija), lokalno u kodu.
 *  2. HTML: polje za dio naziva, padajuća lista kategorija, dugme Traži, prostor za rezultate.
 *  3. GET ruta (/pretraga) prima kriterije kroz QUERY parametre (?naziv=...&kategorija=...).
 *  4. Vraća JSON listu zapisa koji zadovoljavaju OBA kriterija istovremeno (&&).
 *  5. Pretraga po nazivu ne razlikuje velika i mala slova (toLowerCase).
 *  6. Prazan naziv ne ograničava rezultate; "Sve" = sve kategorije.
 *  7. Klik na Traži -> XMLHttpRequest, bez reloada.
 *  8. Prikazati: "Učitavanje...", rezultate, "Nema pronađenih rezultata" ili grešku.
 *
 * DATOTEKE: server.js, public/index.html (AJAX)
 * POKRETANJE (iz foldera LV07/Ajax):
 *  node Z3/server.js  ->  http://localhost:8080/index.html
 *  JSON direktno: http://localhost:8080/pretraga?naziv=jab&kategorija=sve
 */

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
