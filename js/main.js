const inc = document.getElementById("inc");
const counter = document.getElementById("count");
const dec = document.getElementById("dec");
const inc1 = document.getElementById("inc1");
const dec1 = document.getElementById("dec1");
const counter1 = document.getElementById("count1");
const inc2 = document.getElementById("inc2");
const dec2 = document.getElementById("dec2");
const counter2 = document.getElementById("count2");
const inc3 = document.getElementById("inc3");
const dec3 = document.getElementById("dec3");
const counter3= document.getElementById("count3");


let count = 0;

inc.addEventListener("click" , function (e){
   e.preventDefault();
   count++;
   counter.textContent = count;
});

dec.addEventListener("click", function(e){
     e.preventDefault();
     if (count > 0){
        count--;
     }
     counter.textContent = count;
})

inc1.addEventListener("click" , function (e){
    e.preventDefault();
    count++;
    counter1.textContent = count;
})

dec1.addEventListener("click" , function(e){
    e.preventDefault();
    if(count > 0){
        count--;
    }
    counter1.textContent = count;
})

inc2.addEventListener("click" , function (e){
    e.preventDefault();
    count++;
    counter2.textContent = count;
})

dec2.addEventListener("click" , function(e){
    e.preventDefault();
    if(count > 0){
        count--;
    }
    counter2.textContent = count;
})

inc3.addEventListener("click" , function (e){
    e.preventDefault();
    count++;
    counter3.textContent = count;
})

dec3.addEventListener("click" , function(e){
    e.preventDefault();
    if(count > 0){
        count--;
    }
    counter3.textContent = count;
})
