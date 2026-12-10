
const numerLinii = prompt("Podaj numer linii tramwajowej:", "14");


function skasujBilet(linia) {
  const data = new Date();
  let godzina = String(data.getHours()).padStart(2, "0");
  let minuty = String(data.getMinutes()).padStart(2, "0");
  let sekunda = String(data.getSeconds()).padStart(2, "0");

  return `=== ELEKTRONICZNY BILET CZASOWY - METRO-BUS ===
  Linia komunikacyjna nr: ${numerLinii}
  Godzina skasowania biletu: ${godzina}:${minuty}:${sekunda}
  Ważność biletu: 45 minut od momentu skasowania`;
}


const biletTekst = skasujBilet(numerLinii);
document.getElementById("wynik").textContent = biletTekst;
