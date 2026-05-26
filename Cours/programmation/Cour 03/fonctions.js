

emp=[
    {nom:"khadija",age:28,},
    {nom:"khada",age:19,},
    {nom:"ija",age:20,},
    {nom:"khad",age:17,}
]

let ew =emp.map(function(item){
    let status;
    if (item.age<21){
        status="jeune";
    }
    else{
        status="adulte";
    }
    return item.nom +status
})
console.log(ew)