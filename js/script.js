const poruka = document.getElementById("poruka");
const dugme = document.getElementById("promijeni");
const tema = document.getElementById("tema");

const stariTekst = poruka.textContent;
const noviTekst = "Pravimo moderne web stranice!";

dugme.addEventListener("click", function () {
    if (poruka.textContent === stariTekst) {
        poruka.textContent = noviTekst;
    } else {
        poruka.textContent = stariTekst;
    }
});

tema.addEventListener("click", function ()  {
    document.body.classList.toggle("tamno");
});