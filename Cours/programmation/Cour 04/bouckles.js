const fruits=["orange","banane","Apple","kiwi"]
const voitures=["Bmw","audi","merci10","peujou"]
const food=["pizza","berguer","sushi","tacos"]

//les boucles
for (i=0;i<=fruits.length -1;i++){
    console.log(fruits[i])
}

for (item of voitures){
    console.log(item)
}
for (i in food){
    console.log(food[i])
}


let n=0;
while(n<=10){
    n=n+1
    if (n==5){
        continue
    }
    console.log(n)
}


let x=10;
do{
    x=x-1
    console.log("do",x)
}while(x>0)