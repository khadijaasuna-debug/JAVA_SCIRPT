let Daate= new Date();
let jour = " ";
switch(Daate.getDay()){
    case 0: 
    {
        jour = "Dimanche";
        break;
    }
    case 1: 
    {
        jour = "lundi";
        break;
    }
    case 2: 
    {
        jour = "Mardi";
        break;
    }
    case 3: 
    {
        jour = "Mercredi";
        break;
    }
    case 4: 
    {
        jour = "Jeudi";
        break;
    }
    case 5: 
    {
        jour = "Vendredi";
        break;
    }
    case 6: 
    {
        jour = "Samedi";
        break;
    }
    default: 
    {
        console.log("Not a correcte day")
    }
}

console.log(jour)