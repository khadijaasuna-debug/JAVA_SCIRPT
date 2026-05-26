let stagiaires = [];

document.querySelector("#ajt").addEventListener("click", function(e){
    e.preventDefault();

    let nom = document.querySelector("#nom").value;
    let prenom = document.querySelector("#prenom").value;
    let age = document.querySelector("#age").value;

    const stagiaire = {};
    stagiaire.nom = nom;
    stagiaire.prenom = prenom;
    stagiaire.age = age;

    stagiaires.push(stagiaire);
});

document.querySelector("#afch").addEventListener("click", function(e){
    e.preventDefault();
    console.log("Liste des stagiaires :", stagiaires);
});



