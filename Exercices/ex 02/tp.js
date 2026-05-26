class Achat {
    constructor(code, titre, description, prix, categorie){
        this.code = code;
        this.titre = titre;
        this.description = description;
        this.prix = prix;
        this.categorie = categorie;
    }
}

let listeAchats = [];

document.addEventListener("DOMContentLoaded", chargement);

function chargement(){

    const xhr = new XMLHttpRequest();

    xhr.open("GET","categories.json",true);

    xhr.onreadystatechange = function(){

        if(this.readyState === 4 && this.status === 200){

            let responseData = JSON.parse(this.responseText);
            let categories = responseData.categories;

            let options="";

            for(let cat of categories){
                options += `<option value="${cat}">${cat}</option>`;
            }

            document.querySelector("#categorie").innerHTML += options;
        }
    };

    xhr.send();
}


// Ajouter
function sauvegarder(){

    let achat = new Achat(
        document.querySelector("#code").value,
        document.querySelector("#titre").value,
        document.querySelector("#description").value,
        document.querySelector("#prix").value,
        document.querySelector("#categorie").value
    );

    listeAchats.push(achat);

    afficher();
    vider();
}


// Vider
function vider(){
    document.querySelector("#code").value="";
    document.querySelector("#titre").value="";
    document.querySelector("#description").value="";
    document.querySelector("#prix").value="";
    document.querySelector("#categorie").value="";
}


// Afficher
function afficher(){

    let tbody = document.querySelector("tbody");
    tbody.innerHTML="";

    listeAchats.forEach((a,index)=>{

        tbody.innerHTML += `
        <tr>
            <td>${a.code}</td>
            <td>${a.titre}</td>
            <td>${a.description}</td>
            <td>${a.prix}</td>
            <td>${a.categorie}</td>
            <td>
                <button onclick="supprimer(${index})">Supprimer</button>
            </td>
        </tr>`;
    });
}


// Supprimer
function supprimer(index){
    listeAchats.splice(index,1);
    afficher();
}