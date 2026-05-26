document.getElementById("tst").addEventListener("click",load);
document.getElementById("load").addEventListener("click",loadAsync);
document.getElementById("load-fetch").addEventListener("click",loadData);



function load(){
    getStagiaire().then((response)=>{
        let stagiaires = response;
        console.log(stagiaires);
    }).catch(err => console.log(err))
}
function load(){
    getStagiaire().then((response) => {
        let stagiaires = response;
        console.log(stagiaires);
        return getModules()
    }).then((response) => {
        let modules = response
        console.log(modules)
        return getNotes()
    }).then((response) => {
        let notes = response;
        console.log(notes)
    }).catch(err => console.log(err))
}

async function loadAsync() {
    try{
        let stagiaires = await getStagiaire();
        let modules = await getModules();
        let notes = await getNotes();
        console.log(stagiaires)
        console.log(modules)
        console.log(notes)
    } catch(error){
        console.log(error)
    }
}

function loadData(){
    fetch("https://jsonplaceholder.typicode.com/todos/")
    .then(function(response){
        return response.json();
    }).then(function(data){
        console.log(data[0]);Z
    }).catch(err => console.log(err))
}


function getStagiaire(){
    let completed = true;
    return new Promise (function(resolve,reject){
        setTimeout(function(){
            if(completed){
                resolve([
                    {id:1,nom:"ZAGUY"},
                    {id:1,nom:"MASROUR"},
                    {id:1,nom:"JANABI"},
                    {id:1,nom:"RIFAI"},
                ]);
            }else{
                reject("Not found!!!!")
            }
        },500)
    })
}

function getModules(){
    let completed = true;
    return new Promise (function(resolve,reject){
        setTimeout(function(){
            if(completed){
                resolve([
                    {id:1,nom:"poo"},
                    {id:1,nom:"Algo"},
                    {id:1,nom:"JS"},
                    {id:1,nom:"PHP"},
                ]);
            }else{
                reject("Not found!!!!")
            }
        },500)
    })
}


function getNotes(){
    let completed = true;
    return new Promise (function(resolve,reject){
        setTimeout(function(){
            if(completed){
                resolve([
                    {note:17},
                    {note:19},
                    {note:19},
                    {note:18},
                ]);
            }else{
                reject("Not found!!!!")
            }
        },500)
    })
}


