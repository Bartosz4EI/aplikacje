
const nazwiskoNajemcy = prompt("Podaj nazwisko najemcy:", "Kowalski");

function generujDaneUmowy(nazwisko) {
  const data = new Date();
  let rok = data.getFullYear();
  let miesiac = data.getMonth()+1;
  let dzien = data.getDate();
  return `=== UMOWA WYPOŻYCZENIA POJAZDU - AUTO-DRIVE ===
  Data sporządzenia dokumentu: ${rok}-${miesiac}-${dzien}
  Najemca pojazdu: Pan/Pani ${nazwiskoNajemcy}
  Status weryfikacji: Zgłoszenie przyjęte do realizacji`;
}

const wynikUmowy = generujDaneUmowy(nazwiskoNajemcy);
document.getElementById("wynik").textContent = wynikUmowy;
