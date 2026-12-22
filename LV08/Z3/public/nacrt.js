/*
 * Klijentski dio Zadatka 3.
 *  - Pri učitavanju: GET /nacrt -> ako postoji nacrt, popuni formu (zahtjev 7).
 *  - "Sačuvaj": POST /nacrt sa JSON podacima -> poruka uspjeha/greške (zahtjev 4 i 6).
 *  - "Obriši nacrt": DELETE /nacrt -> isprazni formu (zahtjev 8).
 *  - Sve preko XMLHttpRequest, bez reloada.
 */

const naslov = document.getElementById('naslov');
const opis = document.getElementById('opis');
const kategorija = document.getElementById('kategorija');
const poruka = document.getElementById('poruka');

function ucitajNacrt() {
    let ajax = new XMLHttpRequest();
    ajax.onreadystatechange = function () {
        if (ajax.readyState == 4 && ajax.status == 200) {
            let odgovor = JSON.parse(ajax.responseText);
            if (odgovor.postoji) {
                naslov.value = odgovor.nacrt.naslov;
                opis.value = odgovor.nacrt.opis;
                kategorija.value = odgovor.nacrt.kategorija;
                poruka.textContent = 'Učitan je prethodno sačuvan nacrt.';
            } else {
                poruka.textContent = odgovor.poruka;
            }
        }
    };
    ajax.open('GET', '/nacrt', true);
    ajax.send();
}

function sacuvajNacrt() {
    let ajax = new XMLHttpRequest();
    ajax.onreadystatechange = function () {
        if (ajax.readyState == 4) {
            if (ajax.status == 200 || ajax.status == 400) {
                poruka.textContent = JSON.parse(ajax.responseText).poruka;
                poruka.className = ajax.status == 200 ? 'uspjeh' : 'greska';
            } else {
                poruka.textContent = 'Greška pri čuvanju nacrta.';
                poruka.className = 'greska';
            }
        }
    };
    ajax.open('POST', '/nacrt', true);
    ajax.setRequestHeader('Content-Type', 'application/json');
    ajax.send(JSON.stringify({
        naslov: naslov.value,
        opis: opis.value,
        kategorija: kategorija.value
    }));
}

function obrisiNacrt() {
    let ajax = new XMLHttpRequest();
    ajax.onreadystatechange = function () {
        if (ajax.readyState == 4 && ajax.status == 200) {
            naslov.value = '';
            opis.value = '';
            kategorija.value = '';
            poruka.textContent = JSON.parse(ajax.responseText).poruka;
            poruka.className = 'uspjeh';
        }
    };
    ajax.open('DELETE', '/nacrt', true);
    ajax.send();
}

ucitajNacrt();
document.getElementById('sacuvaj').onclick = sacuvajNacrt;
document.getElementById('obrisi').onclick = obrisiNacrt;
