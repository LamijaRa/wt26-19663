/*
 * LV8 – ZADATAK 3: Nacrt prijedloga aktivnosti (Pug + sesija + AJAX)
 *
 * ŠTA JE TRAŽENO (redom):
 *  1. Stranica napravljena Pug-om: forma sa naslovom, kratkim opisom i izborom kategorije.
 *  2. Podaci se čuvaju kao NACRT (bez konačne predaje), u sesiji trenutnog korisnika.
 *  3. GET /nacrt -> JSON sa sačuvanim nacrtom iz sesije;
 *     ako ga nema, odgovor koji jasno kaže da nema podataka.
 *  4. Dugme "Sačuvaj" -> AJAX (XMLHttpRequest) POST /nacrt, podaci u JSON formatu.
 *  5. Server provjerava da je kategorija ispravna i čuva nacrt u sesiju.
 *  6. Na stranici poruka o uspjehu ili grešci, bez reloada.
 *  7. Pri ponovnom otvaranju stranice nacrt se automatski dohvati i popuni formu.
 *  8. Posebno dugme za brisanje nacrta: briše SAMO nacrt iz trenutne sesije
 *     (drugi korisnici nisu pogođeni).
 *
 * DATOTEKE: server.js (rute), views/nacrt.pug (forma), public/nacrt.js (AJAX na klijentu)
 * POKRETANJE (iz foldera LV08):  node Z3/server.js  ->  http://localhost:8080
 */

const express = require('express');
const session = require('express-session');
const path = require('path');

const app = express();

app.use(express.json());
app.use(session({
    secret: 'neka tajna sifra',
    resave: true,
    saveUninitialized: true
}));
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

const KATEGORIJE = ['radionica', 'predavanje', 'sport', 'volontiranje'];

app.get('/', function (req, res) {
    res.render('nacrt', { kategorije: KATEGORIJE });
});

app.get('/nacrt', function (req, res) {
    if (!req.session.nacrt) {
        return res.json({ postoji: false, poruka: 'Nema sačuvanog nacrta.' });
    }
    res.json({ postoji: true, nacrt: req.session.nacrt });
});

app.post('/nacrt', function (req, res) {
    const tijelo = req.body || {};
    const naslov = typeof tijelo.naslov === 'string' ? tijelo.naslov.trim() : '';
    const opis = typeof tijelo.opis === 'string' ? tijelo.opis.trim() : '';
    const kategorija = tijelo.kategorija;

    if (!KATEGORIJE.includes(kategorija)) {
        return res.status(400).json({ poruka: 'Neispravna kategorija aktivnosti.' });
    }

    req.session.nacrt = { naslov: naslov, opis: opis, kategorija: kategorija };
    res.json({ poruka: 'Nacrt je uspješno sačuvan.', nacrt: req.session.nacrt });
});

app.delete('/nacrt', function (req, res) {
    delete req.session.nacrt;
    res.json({ poruka: 'Nacrt je obrisan.' });
});

app.listen(8080);
console.log('Zadatak 3 radi na http://localhost:8080');
