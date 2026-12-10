
const dniTygodnia = [
  "Niedziela",
  "Poniedziałek",
  "Wtorek",
  "Środa",
  "Czwartek",
  "Piątek",
  "Sobota"
];

function generujKarteMeldunkowa(nazwiskoGoscia, numerPokoju) {
  const data = new Date();
  let rok = data.getFullYear();
  let miesiac = String(data.getMonth()+1).padStart(2,"0");
  let dzien = String(data.getDate()).padStart(2,"0");
  let dzien_t_n = data.getDay();
  let dzien_t = dniTygodnia[dzien_t_n];
  let godzina = data.getHours();
  let minuta = data.getMinutes();
  return `=== HOTEL REZYDENCJA PARKOWA - KARTA REJESTRACYJNA GOŚCIA ===
  Gość: ${nazwiskoGoscia} | Pokój nr: ${numerPokoju}
  Data i godzina zameldowania: ${rok}-${miesiac}-${dzien} ${godzina}:${minuta}
  Dzień zameldowania: ${dzien_t}
  Status rezerwacji: Potwierdzona w systemie centralnym`;
}

const kartaGoscia = generujKarteMeldunkowa("Nowak", 104);
document.getElementById("wynik").textContent = kartaGoscia;
