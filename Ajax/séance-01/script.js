document.getElementById("btn_load").addEventListener("click",charge);

function charge(){
    let xhr = new XMLHttpRequest();
    xhr.open("GET","books.json",true);
    xhr.onreadystatechange = function(){
        if(this.readyState == 4 && this.status==200){
            let responseData = JSON.parse(this.responseText);
            console.log(responseData);
        }
    }
    xhr.send();
    console.log("ok")
}