let note = 18;
let mention ;
if (note>=10 && note < 12){
    mention="passable"
}
else if (note>=12 && note < 14){
    mention="Assez-bien"
}
else if (note>=14 && note < 16){
    mention="bien"
}
else if (note>=16 && note < 20){
    mention="très-bien"
}
else{
    console.log("Tu doit vérifier la note donnée ")
}
console.log("la note : " , note , "de mention : " , mention)