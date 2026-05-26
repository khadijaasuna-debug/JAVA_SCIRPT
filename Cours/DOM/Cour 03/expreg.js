const article="lorem khadija hduns djsheb sjkdhf khadij nnsjhdbufbiuv khadija nhbchz "
// modifiers +?*
let nameSearch = /khadija?/ig;
let nameS= new RegExp('khadija?');
//search method ===== result == -1 or index
const searchindex = article.search(nameSearch);
//console.log(searchIndes);

//console.log(updatedArticle);

//test method ===== true or false
const tester= nameSearch.test(article);
console.log(tester);

//exec method ==== null or array ))) same as match
const chercher = nameSearch.exec(article);
//console.log("chercher avec exec : ");
//console.log(chercher);

listModules = "POO  HTML-JAVASCRIPT -CSS PHP"

//slipt methos ===== return [] :: \s =space
let cle = /[\s-]/
arrModules = listModules.split(cle);
console.log(arrModules)