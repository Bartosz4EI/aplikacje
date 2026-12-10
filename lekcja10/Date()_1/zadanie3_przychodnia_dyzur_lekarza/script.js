
const dniTygodnia = [
  "Niedziela",
  "Poniedziałek",
  "Wtorek",
  "Środa",
  "Czwartek",
  "Piątek",
  "Sobota"
];


function sprawdzDyzurPoradni() {
  const data = new Date();
  let dzien = data.getDay();
  let dzien_t = dniTygodnia[dzien];
  if(dzien==0 || dzien==6){
    statu = "Dyżur świąteczno-weekendowy (SOR)";
  } else {
    statu = "Standardowe przyjęcia pacjentów w poradni";
  }
  return `=== CENTRUM MEDYCZNE ZDROWIE - HARMONOGRAM PRZYJĘĆ ===
  Dzień tygodnia: ${dzien_t}
  Tryb pracy gabinetu: ${statu}`;
}

const raportDyzuru = sprawdzDyzurPoradni();
document.getElementById("wynik").textContent = raportDyzuru;
