const inc = document.getElementById("inc");
const dec = document.getElementById("dec");
const counter = document.getElementById("count");
const price = document.getElementById("price");
const order = document.getElementById("order");
const userlist = document.getElementById("list");
const input = document.getElementById("promo");
const btn = document.getElementById("btn");



let count = 0 ;

inc.addEventListener("click" , function (e){
    e.preventDefault();
    count++;
    counter.textContent = count;
})
dec.addEventListener("click" , function(e){
    e.preventDefault();
    if(count > 0){
        count--;
    }
    counter.textContent = count;
})

order.addEventListener("click" , function(){
    alert("Buyurtmangizni tez orada yetkazamiz");
})

btn.addEventListener("click" , ()=>{
    const promo = input.value.trim();

    const promokod = "salom30";

    if(promo === promokod){
        alert("Promokodingiz qabul qilindi sizga 30% lik chegirma beriladi");
    }else{
        alert("Promokod xato");
    }
})


