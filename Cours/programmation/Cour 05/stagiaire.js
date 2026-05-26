const stagiaires = [
    {id:1 , nom:"Masrour" , prénom:"Khadija" , age:17 , Note:19 , coefficient:3},
    {id:2 , nom:"Zaguy" , prénom:"Maroua" , age:18 , Note:19 , coefficient:3},
    {id:3 , nom:"Rifai" , prénom:"Samia" , age:19 , Note:19.5 , coefficient:3},
    {id:4 , nom:"Jananbi" , prénom:"Wassila" , age:18 , Note:19.5 , coefficient:3},
]

const nomstagiaires= stagiaires.map(function(item , i , stgs){
    return {nom_complet:item.nom + " " + ita                                                                                                                                                                                                        em.prénom,  age:item.age , note_générle:item.Note*item.coefficient}
})





console.log(nomstagiaires)