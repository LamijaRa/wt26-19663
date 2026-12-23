/*
 * LV7 (AJAX) – ZADATAK 1: Kartice (tabovi) bez reloada
 *
 * ŠTA JE TRAŽENO (redom):
 *  1. Stranica index.html sa menijem: Stranica 1, Stranica 2, Stranica 3.
 *  2. Klik na link -> AJAX-om (XMLHttpRequest) učitati stranicaX.html
 *     i prikazati je u okviru ispod menija.
 *  3. Klik NE smije izazvati reload (onclick="return ucitaj(...)" + return false).
 *  4. Stranice se otvaraju preko servera, ne dvoklikom (AJAX ne radi preko file://)
 *     -> server samo poslužuje folder public (express.static).
 *
 * DATOTEKE: server.js, public/index.html (AJAX), public/stranica1-3.html, public/style.css
 * POKRETANJE (iz foldera LV07/Ajax, prvi put npm install):
 *  node Z1/server.js  ->  http://localhost:8080/index.html
 */

const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'public')));

app.listen(8080);
console.log('Server radi na http://localhost:8080/index.html');
