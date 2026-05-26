// Declarations
let stagiaires = [
    {id:1, nom:"Radi", prenom:"Hamza", 
        age:18, Efm:18},
    {id:2, nom:"Khalidi", prenom:"Khadija", 
        age:18, Efm:18},
    {id:3, nom:"Nouini", prenom:"Yasmine", 
        age:18, Efm:18},
    {id:4, nom:"Majdoul", prenom:"Mohamed", 
        age:18, Efm:18},
]

const oId = document.getElementById("id"); 
const oNom = document.getElementById("nom"); 
const oPrenom = document.getElementById("prenom"); 
const oAge = document.getElementById("age"); 
const oModule = document.getElementById("module"); 
const oCc1 = document.getElementById("cc1"); 
const oCc2 = document.getElementById("cc2"); 
const oCc3 = document.getElementById("cc3");
const oEfm = document.getElementById("efm");



// Events
document.getElementById("btn_ajouter").addEventListener("click", ajouter_stagiaire);




// Functions
function ajouter_stagiaire(e){
    e.preventDefault();
    let nouveau_st = {
        id:oId.value,
        nom:oNom.value,
        prenom:oPrenom.value,
        age:oAge.value,
        Efm:oEfm.value
    }

    stagiaires.push(nouveau_st);

    afficher()
}

function afficher(e){
   e.preventDefault(e) 
   afficher()
}

document.getElementById("aff").addEventListener("click",afficher)

function afficher(){    
    const vtable = document.getElementById("table_stagiaires");
    let tableContent = "";
    for(i = 0; i < stagiaires.length; i++ ){
        tableContent += `<tr>
                            <td>${stagiaires[i].id}</td>
                            <td>${stagiaires[i].nom}</td>
                            <td>${stagiaires[i].prenom}</td>
                            <td>${stagiaires[i].age}</td>
                            <td>${stagiaires[i].Efm}</td>
                            <td>
                                <button class="btn-delete" style="background: #d10303;  border-radius:5px;" onclick="supprimer_stagiaire(event)" id="${stagiaires[i].id}">supprimer</button>
                            </td>
                        </tr>`
    }
    document.getElementById("tdata").innerHTML=tableContent;
    
}

function supprimer_stagiaire(e){
    console.log(e.target.id)
    let vTrouve = -1;
    for(i = 0; i < stagiaires.length ; i++){
        if (stagiaires[i].id == e.target.id ){
            vTrouve = i
        }
    }
    stagiaires.splice(vTrouve,1);
    afficher()
    console.log(stagiaires)
}



function remplirInput(id){
    for (i=0;i<stagiaires.length;i++){
        if(stagiaires[i].id==id){
            oId.value=stagiaires[i].id
            onom.value=stagiaires[i].nom
            oprenom.value=stagiaires[i].prenom
            oagevalue=stagiaires[i].age
            oagevalue=stagiaires[i].oEfm
        }
    }
}





 for(i=0; i < stagiaires.length ;i++){
     let sommeNotes = 0;
     for(j = 0; j < stagiaires[i].modules.length ; j++){
         let vcc1 = stagiaires[i].modules[j].cc1; 
         let vcc2 = stagiaires[i].modules[j].cc2; 
         let vcc3 = stagiaires[i].modules[j].cc3; 
         let vefm = stagiaires[i].modules[j].EFM; 

         stagiaires[i].modules[j].noteModule = (((vcc1 + vcc2 + vcc3)/3) + (vefm * 3))/5;
         sommeNotes += stagiaires[i].modules[j].noteModule;
     }
     stagiaires[i].noteGenerale = sommeNotes / stagiaires[i].modules.length
 }













 