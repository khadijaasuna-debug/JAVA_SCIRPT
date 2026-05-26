titre=document.getElementById("titre")
img=document.getElementById("image")
paraghgraphe=document.getElementsByClassName("titr")
title=document.getElementsByTagName("p")

let articles=document.querySelector(".art")

/* 
    parent --> children :
        firstchild 
        firstelementchild
        lastelementchlid
    children --> parent :
        parentNode
        parentelement
*/

console.log(titre.textContent)
console.log()
console.log(paraghgraphe)
console.log(title)
console.log(articles.textContent)




let parent = document.getElementById("parent");
for (let i=0; i <parent.children.length; i++){
    console.log(parent.children[i].nodeName + " - " + parent.children[i] .textContent);
}


let s1= document.querySelector(".container")
let s2= document.querySelectorAll(".container")

let titreElem;
titreElem=document.getElementById("titre");
titreElem.innerText="DD102"

titreElem.style.color = "lightblue"