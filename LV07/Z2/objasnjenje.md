# Zadatak 2 – objašnjenje

## Problem

U početnoj verziji ruta `GET /ponude/:id` je registrovana **prije** rute `GET /ponude/izvjestaj`:

```js
app.get('/ponude/:id', ...);        // prva
app.get('/ponude/izvjestaj', ...);  // druga
```

Express rute provjerava redom kojim su definisane i izvršava prvu koja odgovara putanji.
`:id` je parametar koji prihvata **bilo koji** segment putanje, pa se zahtjev
`GET /ponude/izvjestaj` poklopi sa `/ponude/:id`, uz `req.params.id = "izvjestaj"`.
Ponuda sa takvim id-em ne postoji, pa server vrati **404**, a ruta za izvještaj se nikad ne izvrši.

## Implementirano rješenje – redoslijed ruta

Ruta `/ponude/izvjestaj` je definisana prije `/ponude/:id`. Specifičnija (fiksna) putanja se
provjerava prva, pa `izvjestaj` više ne završi kao vrijednost parametra, a `/ponude/1`,
`/ponude/2`... i dalje rade kao prije.

## Drugi pristup – promjena putanje

Izvještaj se može premjestiti na putanju koja se ne može poklopiti sa `/ponude/:id`,
npr. `GET /izvjestaj/ponude` ili `GET /ponude-izvjestaj`. Tada redoslijed ruta više nije bitan.
