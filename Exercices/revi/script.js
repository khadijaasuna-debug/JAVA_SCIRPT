
let vNom = document.getElementById("txtNom"); let vNomErr= document.getElementById("errNom");
let vCin = document.getElementById("txtCin"); let vCinErr= document.getElementById("errCin");
document.getElementById("btnnAjouter").addEventListener("click", ajouter);

function ajouter(){
if(!vNom.value) {
vNomErr.textContent = "Veuillez saisir le nom"; vNomErr.style.color = "red";
vNom.style.border="1px solid red";
vNom.style.background=" #fff2f3";
}

else {
vNom.style.border="1px solid green";
vNomErr.textContent = "✅";
vNom.style.background=" #ecf4e8";
}

const cin = /^[A-Za-z]{2}[0-9]{4}$/;
if(cin.test(!vCin.value)===false){
vCinErr.textContent = "Veuillez saisir CIN"; vCinErr.style.color = "red";
vCin.style.border="1px solid red";
vCin.style.background=" #fff2f3";
}
if(cin.test(vCin.value)===true){
vCin.style.border="1px solid green";
vCin.style.background=" #ecf4e8";
vCinErr.textContent = "✅";
}

if (cin.test(vCin.value)===true && vNom.value){
    console.log("oook")
}
}
