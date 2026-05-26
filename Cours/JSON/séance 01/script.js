try{
    // code 
    let  a=-7;
    let  b=-10;

    if (a<0||b<0){
        throw new  Error("les deux nombres dovient etre positives");
    }
    let s=a+b ;
    console.log(s);
    console.log("test1");

}catch(err){
    //error
    console.log("test2");
    console.log(err)

    
} finally{
    console.log("test2");
}


//code after ty-catch
console.log("code");
console.log("code");
console.log("code");
console.log("code");
console.log("code");

const stagiaires=[
    {id:1,prenom:"Khadija",nom:"Masrour",cc1:17,cc2:19,cc3:19,EFM:18},
    {id:2,prenom:"Najat",nom:"sabiri",cc1:17,cc2:17,cc3:16,EFM:19},
    {id:3,prenom:"Adam",nom:"sabir",cc1:18,cc2:17,cc3:15,EFM:15},
    {id:4,prenom:"Amina",nom:"Rafiq",cc1:18,cc2:17,cc3:19,EFM:18}

]

//map

const notes_stagiaires = stagiaires.map(function(item, index){ 
    let note_module = (((item.cc1 + item.cc2)/2) + item.EFM*2) / 3 
    return {nom_st: item. nom, note_module: note_module}
})
console.log(stagiaires) 
console.log(notes_stagiaires)


let stagiaire_admis = stagiaires.filter(function(item){
    return item.EFM >= 12
})

console.log(stagiaire_admis)





let chercher_st = stagiaires.find(function(item){
    return item.nom =="Rafiq"
})

console.log(chercher_st)