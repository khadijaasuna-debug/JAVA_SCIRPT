let stagaire={
    nom:"khadiia",
    prenom:"masrour",
    age:"18",
    Module:[{
        id:"hhs",
        libelle:"M08",
        C_c1:17,
        C_c2:19,
        C_c3:19,
        Efm:18,
    },]

}


for (i=0;i<=stagaire.Module.length -1;i++){
    stagaire.Module[i].note_module=((stagaire.Module[i].C_c1 + stagaire.Module[i].C_c2  +stagaire.Module[i].C_c3) + stagaire.Module[i].Efm*3)/6
    console.log(" Controle contune N°1 :",stagaire.Module[i].C_c1)
    console.log(" Controle contune N°2 :",stagaire.Module[i].C_c2)
    console.log(" Controle contune N°3 :",stagaire.Module[i].C_c3)
    console.log(" Efm :",stagaire.Module[i].Efm)
    console.log(" Note générale :",stagaire.Module[i].Efm)

}
