/*
 * LV7 (Express) – ZADATAK 3: Procjena aktivnosti (JSON i forma)
 *
 * ŠTA JE TRAŽENO (redom):
 *  1. POST /procjena prima naziv aktivnosti i trajanje.
 *  2. Podaci mogu stići kao JSON ili application/x-www-form-urlencoded (HTML forma)
 *     -> podržati oba formata (express.json + express.urlencoded).
 *  3. Trajanje pretvoriti u broj i provjeriti: pozitivan i konačan broj.
 *  4. Neispravni podaci -> HTTP 400 + poruka greške.
 *  5. Prag (60 min): >= prag -> "duga", inače "kratka".
 *  6. Vratiti JSON: naziv + oznaka.
 *  7. Isti podaci -> ista procjena, bez obzira na format.
 *
 * POKRETANJE (iz foldera LV07):
 *  node Z3/script.js  ->  http://localhost:8080/   (forma)
 *  JSON test u Postmanu: POST http://localhost:8080/procjena
 *    Body -> raw -> JSON: { "naziv": "Trčanje", "trajanje": 45 }
 */

const express = require('express');
const path = require('path');
const app = express();

const PRAG_MINUTA = 60;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', function (req, res) {
    res.sendFile(path.join(__dirname, 'forma.html'));
});

app.post('/procjena', function (req, res) {
    const tijelo = req.body || {};
    const naziv = typeof tijelo.naziv === 'string' ? tijelo.naziv.trim() : '';

    if (naziv === '') {
        res.status(400).json({ greska: 'Naziv aktivnosti je obavezan.' });
        return;
    }

    const sirovoTrajanje = tijelo.trajanje;
    const trajanje = (sirovoTrajanje === undefined || sirovoTrajanje === null ||
        String(sirovoTrajanje).trim() === '') ? NaN : Number(sirovoTrajanje);

    if (!Number.isFinite(trajanje) || trajanje <= 0) {
        res.status(400).json({ greska: 'Trajanje mora biti pozitivan konačan broj.' });
        return;
    }

    const oznaka = trajanje >= PRAG_MINUTA ? 'duga' : 'kratka';

    res.json({
        naziv: naziv,
        oznaka: oznaka
    });
});

app.listen(8080);
console.log('Server radi na http://localhost:8080 (prag: ' + PRAG_MINUTA + ' min)');
