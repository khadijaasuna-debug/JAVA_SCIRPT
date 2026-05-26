let etudiant = {
    id:1,
    nom:"Masrour",
    prénom:"khadija",
};
//Modification
etudiant.nom="maroua"
// ajout de nouvelle clé (atribbut) valeur
etudiant.filière ="DD"
//suppression
delete etudiant.prénom
//Affichage
console.log(etudiant)

//les lites
let fruits = ["Orange" , "bananne" , "freze" ];
//modification
fruits[2] =" Appele";
//ajouter un item
fruits.push("kiwi")
console.log(fruits)

//SPREAD OPERATORN- opérateur de ptopgation
let stagairesgrp1=["khadija","Maroua"];
let stagairs =[...stagairesgrp1 , "Wassila" , "Samia"];
console.log(stagairs)

let Salarie = {
    id:1,
    nom:"Masrour",
    prénom:"khadija",
};

let salr={...Salarie , age:18}
let sal=Object.assign( Salarie,{ age:18})
console.log(sal)
console.log(salr)



let stagaires=[
    {nom:"Masrour" , prénom :"Khadija" , age : 18},
    {nom:"Zagu" , prénom :"Maroua" , age : 18},
    {nom:"Rifai" , prénom :"Samia" , age : 18},
    {nom:"Janabi" , prénom :"Wassila" , age : 18}
];

stagaires[1].nom="Zaguy";
console.log(stagaires[1].nom)