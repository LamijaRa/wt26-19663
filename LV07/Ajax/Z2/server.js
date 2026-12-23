/*
 * LV7 (AJAX) – ZADATAK 2: Dva nezavisna resursa (dvije sale)
 *
 * ŠTA JE TRAŽENO (redom):
 *  1. Dvije zasebne GET rute (/sala-a, /sala-b) -> JSON: naziv + broj slobodnih mjesta.
 *  2. HTML: dva odvojena prostora + jedno dugme "Osvježi".
 *  3. Klik -> dva NEZAVISNA XMLHttpRequest zahtjeva (svaki svoj objekat).
 *  4. Svaki odgovor ažurira SAMO svoj dio stranice, bez reloada.
 *  5. Po resursu: "Učitavanje...", podaci ili greška.
 *  6. Odgovori mogu stići bilo kojim redoslijedom (zato slučajno kašnjenje na serveru).
 *  7. Dugme onemogućeno dok traju zahtjevi; omogućiti tek kad su OBA gotova
 *     (brojač zavrseno == 2), i kod uspjeha i kod greške.
 *
 * DATOTEKE: server.js, public/index.html (AJAX)
 * POKRETANJE (iz foldera LV07/Ajax):
 *  node Z2/server.js  ->  http://localhost:8080/index.html
 */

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
