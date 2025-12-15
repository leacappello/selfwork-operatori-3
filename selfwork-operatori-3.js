// Chiediamo all'utente di inserire due numeri
let numero1 = Number(prompt('Inserisci il primo numero'));
let numero2 = Number(prompt('Inserisci il secondo numero'));

// Calcoli
let somma = numero1 + numero2;
let sottrazione = numero1 - numero2;
let moltiplicazione = numero1 * numero2;
let divisione = numero1 / numero2;
let potenza = numero1 ** numero2;

// Stampa dei risultati in console
console.log(
  'Con i numeri da te scelti, i risultati delle varie operazioni sono: ' +
  'somma (' + somma + '), ' +
  'sottrazione (' + sottrazione + '), ' +
  'moltiplicazione (' + moltiplicazione + '), ' +
  'divisione (' + divisione + '), ' +
  'potenza (' + potenza + ')'
);
