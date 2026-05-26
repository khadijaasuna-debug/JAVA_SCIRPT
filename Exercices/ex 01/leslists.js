
let stagiaires = [];

document.querySelector("#ajt").addEventListener("click", ajouterstagaire);

document.querySelector("#afch").addEventListener("click", affiche);

document.querySelector("#vide").addEventListener("click", vider);

function ajouterstagaire(e){
    e.preventDefault();

    let nom = document.querySelector("#nom").value;
    let prenom = document.querySelector("#prenom").value;
    let age = document.querySelector("#age").value;

    const list =document.querySelector(".lists");
    const li=document.createElement("li");
    li.innerText= prenom + " " + nom + " " + age;
    list.append(li);
    vider()
}


function vider(){


    document.querySelector("#nom").textContent="  ";
    document.querySelector("#prenom").textContent="  ";
    document.querySelector("#age").textContent="  ";


}

function affhe(e){
    e.preventDefault();
    const li_nom=document.querySelector(".li_nom")
    const li_prenom=document.querySelector(".li_prenom")
    const li_age=document.querySelector(".li_age")

    for (i in stagiaires){
        vnom= stagiaires[i].stagiaire.nom
        vprenom=stagiaires[i].stagiaire.prenom
        vage= stagiaires[i].stagiaire.age
    }
        

    li_nom.textContent= vnom
    li_prenom.textContent=vprenom
    li_age.textContent= vage

    
}


function affiche(e){
    e.preventDefault();
    
}
vider()
/*TOILIND*/