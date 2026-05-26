let stagiaires = [];

document.querySelector("#ajt").addEventListener("click", ajouterstagaire);
document.querySelector("#afch").addEventListener("click", affiche);
document.querySelector("#vide").addEventListener("click", vider);

function ajouterstagaire(e) {
     e.preventDefault();

    let id = document.querySelector("#id").value;
    let nom = document.querySelector("#nom").value;
    let note = document.querySelector("#note").value;
    let groupe = document.querySelector("#groupe").value;

    let filiere = document.querySelector('input[name="filiere"]:checked');
    filiere = filiere ? filiere.value : "";

    let modules = [];
    document.querySelectorAll('input[type="checkbox"]:checked')
        .forEach(el => modules.push(el.value));

    let stagiaire = {
        id, nom, note, filiere, groupe,
        module: modules.join(", ")
    };

    stagiaires.push(stagiaire);

    ajouterDansListe(stagiaire, stagiaires.length - 1);
    calculMax();
    vider();
}

function ajouterDansListe(s, index) {
    const list = document.querySelector(".lists");

    const li = document.createElement("li");

    function createSpan(text) {
        let span = document.createElement("span");
        span.textContent = text;
        return span;
    }

    li.appendChild(createSpan(s.id));
    li.appendChild(createSpan(s.nom));
    li.appendChild(createSpan(s.note));
    li.appendChild(createSpan(s.filiere));
    li.appendChild(createSpan(s.groupe));
    li.appendChild(createSpan(s.module));

    // bouton delete
    let btn = document.createElement("button");
    btn.textContent = "X";
    btn.addEventListener("click", function () {
        supprimer(index, li);
    });

    li.appendChild(btn);

    list.appendChild(li);
}

function supprimer(index, li) {
    stagiaires.splice(index, 1);
    li.remove();
    calculMax();
}

function calculMax() {
    let max = 0;

    stagiaires.forEach(s => {
        if (parseFloat(s.note) > max) {
            max = s.note;
        }
    });

    document.querySelector("#bestNote").textContent = max;
}

function vider() {
    document.querySelector("#id").value = "";
    document.querySelector("#nom").value = "";
    document.querySelector("#note").value = "";

    document.querySelectorAll('input[type="radio"]').forEach(r => r.checked = false);
    document.querySelectorAll('input[type="checkbox"]').forEach(c => c.checked = false);
}

function affiche(e) {
    e.preventDefault();
}