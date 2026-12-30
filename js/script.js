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

const kompanije = [
     {naziv: "Alpha Tech", grad: "Sarajevo", opis: "Izrada softvera."},
    {naziv: "Beta Gradnje", grad: "Mostar", opis: "Građevinski radovi."},
    {naziv: "Gama Market", grad: "Tuzla", opis: "Trgovina na malo."},

]
   

const lista = document.getElementById("lista");

kompanije.forEach(function (kompanija) {
    const kolona = document.createElement("div");
    kolona.className = "col-md-4";
    kolona.innerHTML = `
    <div class="card h-100"><div class="card-body">
    <h5>${kompanija.naziv}</h5>
    <p>${kompanija.grad}</p>
    <button class="btn btn-primary btn-sm">Detalji</button>
    </div></div>`;

    kolona.querySelector("button").addEventListener("click", function() {
        document.getElementById("naziv").textContent = kompanija.naziv;
        document.getElementById("opis").textContent = kompanija.grad + ": " + kompanija.opis;
        new bootstrap.Modal(document.getElementById("detalji")).show();
    });

    lista.appendChild(kolona);
});