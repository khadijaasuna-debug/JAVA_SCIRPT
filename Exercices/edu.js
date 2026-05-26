let Notes=[17,18,19];
let sum=0;
for (i=0;i<Notes.length;i++){
    console.log(Notes[i])
}

for (i=0;i<Notes.length;i++){
    sum+=Notes[i];
    moy=sum/Notes.length;
}
console.log(moy)

function validation(){
    if (moy>=10){
        console.log("Admit")
    }
    else if (moy>=8 && moy<=10){
        console.log("Rattrapage")
    }

    else {
        console.log("Échec")
    }
}

function mention(){

    if (moy>=10 && moy<=12){
        console.log("Passable")
    }
    else if ( moy<=14){
        console.log("Assez-Bien")
    }

    else if ( moy<=16){
        console.log("Bien")
    }

    else if ( moy<=20){
        console.log("Excellent")
    }
}

validation()
mention()