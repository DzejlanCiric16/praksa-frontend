const poruka = document.getElementById("poruka");
const dugme = document.getElementById("promijeni");
const tema = document.getElementById("tema");

dugme.addEventListener("click", function () {
    poruka.textContent = "Pravimo moderne web stranice!";
});

tema.addEventListener("click", function ()  {
    document.body.classList.toggle("tamno");
});