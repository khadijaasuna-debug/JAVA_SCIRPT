class Personne{
    constructor(ID,NOM,PRENOM){
        this.id=ID;
        this.nom=NOM;
        this.prenom=PRENOM;
    }
    presentez_vous(){
        return  `I am ${this.nom} ${this.prenom}`;
    }
}


class stagiaire extends Personne {
    constructor (ID,NOM,PRENOM,GROUPE){
        super(ID,NOM,PRENOM);
        this.groupe=GROUPE;
    }
    presentez_vous(){
        return `${super().presentez_vous()} +and my groupe : ${this.groupe}`;
    }
}

const obj1 = new Personne(1,"khaldi","Karim");
console.log(obj1);
console.log(obj1.nom);
console.log(obj1.presentez_vous());
const obj2 = new Personne(2,"khldi","Karim");
const obj3 = new stagiaire(3,"khl","rim");
console.log(obj3.presentez_vous());



