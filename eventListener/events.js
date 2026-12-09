let searches = document.querySelector(".Searches");
let when = document.querySelector(".when");
let where = document.querySelector(".where");
let whereInput = document.querySelectorAll("input");
let guests = document.querySelector(".guests");


searches.addEventListener("mouseout", function() {
    console.log("Mouse out of 'Searches' container");
    when.classList.remove("hovered");
    where.classList.remove("hovered");
    guests.classList.remove("hovered");
});

when.addEventListener("mouseover", function() {
    // console.log("Mouse over 'When' input");
    when.classList.add("hovered");
});
where.addEventListener("mouseover", function() {
    // console.log("Mouse over 'When' input");
    where.classList.add("hovered");
});
guests.addEventListener("mouseover", function() {
    // console.log("Mouse over 'When' input");
    guests.classList.add("hovered");
});



whereInput.forEach((input)=>{
    input.addEventListener("keyup", function() {
        console.log("Input changed:", input.value);       
    });
});


let helpBot = document.querySelector(".helpBot");

// let btn = document.querySelector('.helpBot')
// window.addEventListener('scroll', ()=>{
//     if(window.scrollY > 500){
//         btn.classList.add('show')
//         console.log('dsmkdmks')
//     }
//     else{
//         btn.classList.remove('show')
//     }
// })


window.addEventListener("scroll", function() {
   if(window.scrollY > 100){
        helpBot.classList.add('show');
        searches.classList.add('sticky');
   }else{
    helpBot.classList.remove('show');
    searches.classList.remove('sticky');
   }
});


// where.addEventListener("input", function() {
//     console.log("Where input changed:", where.value);
// });

// guests.addEventListener("input", function() {
//     console.log("Guests input changed:", guests.value);
// });

let loader = document.querySelector('.wheel-container');
 window.addEventListener('load', ()=>{
    setTimeout(()=>{        
        loader.classList.add('hidden');
    }, 2000);
})
