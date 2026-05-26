const parent = document.querySelector(".section-1")

/*  */
document.querySelector(".crée-titre").addEventListener("click", ()=>{
    const titre = document.createElement("h1");
    titre.innerText="DD102 -js";
    titre.style.color="lightblue"
    titre.style.fontstyle="italic"
    titre.style.textAlign="center"
    parent.append(titre)
});

document.querySelector(".btn-supprimer").addEventListener("click",function(){
    const parent = document.querySelector('.section-1');
    const enfant = document.querySelector('.paragraphe-1');
    parent.removeChild(enfant);
})


document.querySelector(".btn-remplacer").addEventListener("click", function(){
    const parent = document.querySelector(".section-1");
    const anc = document.querySelector(".paragraphe-1");
    const vtitre = document.createElement("h1");
    vtitre.innerText="This is an example";
    parent.replaceChild(vtitre , anc)
})


document.querySelector(".btn-crée-contenu").addEventListener("click", ()=>{
    const vcontainner = document.createElement("div");
    vcontainner.classList.add(".container");
    document.body.append(vcontainner)
    .vcontainner.style.width="400px"
    .vcontainner.style.hieght="400px"
    
    
})