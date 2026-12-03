/**** active link  ****/

let menubutton = document.querySelector(".menubutton");
let navlinks = document.querySelector(".navlinks");

menubutton.addEventListener("click", function () {
    navlinks.classList.toggle("active");
});








/**** ice cream section cards ****/

let icecreams = [
    {
        name: "Banana Bubble",
        description: "Banana icecream with creamy goodness",
        price: 80,
        image: "img/banana.jpg",
        category: "fruity"
    },

    {
        name: "Mango Magic",
        description: "Rich and refreshing mango flavour.",
        price: 50,
        image: "img/mango.jpg",
        category: "fruity"
    },

    {
        name: "Blackcurrent Dream",
        description: " A creamy scoop with Blackcurrent",
        price: 76,
        image: "img/blackcurrent.jpg",
        category: "fruity"
    },

    {
        name: "Raspberry Swirl",
        description: "Delicious raspberry with a fruity twist",
        price: 38,
        image: "img/raspberry.jpg",
        category: "fruity"
    },
   
    {
        name: "Choco Fudge",
        description: "Deep chocolate with rich fudge.",
        price: 20,
        image: "img/fudge.jpg",
        category: "choc"
    },


    {
        name: "Double Trouble",
        description: "Double the chocolate, double the happiness.",
        price: 10,
        image: "img/doublechoc.jpg",
        category: "choc"
    },
    {
        name: "Choco Chip",
        description: "Double the chocolate, double the happiness.",
        price: 88,
        image: "img/chocochip.jpg",
        category: "choc"
    },

    {
        name: "Brownie Blast",
        description: "Banana icecream with creamy goodness",
        price: 61,
        image: "img/brownie.jpg",
        category: "choc"
    },

    {
        name: "Coffee Delight",
        description: "Rich coffee flavour with creamy texture.",
        price: 45,
        image: "img/coffee.jpg",
        category: "classic"
    },

    {
        name: "Salted Caramel",
        description: "Banana icecream with creamy goodness",
        price: 90,
        image: "img/caramel.jpg",
         category: "classic"
    },

    {
        name: "Cookies & Cream",
        description: "Creamy vanilla with crunchy cookie pieces.",
        price: 50,
        image: "img/cookiescream.jpg",
         category: "classic"
    },


    {
        name: "Vanilla Berry",
        description: "Creamy vanilla with berries",
        price: 55,
        image: "img/vanillaberry.jpg",
         category: "classic"
    },
];




let icflavours = document.getElementById("ic-flavours");

for (let i = 0; i < icecreams.length; i++) {

    icflavours.innerHTML += `
        <div class="ic-card" data-category="${icecreams[i].category}">
            <div class="ic-image">
                <img src="${icecreams[i].image}" alt="${icecreams[i].name}">
            </div>

            <div class="ic-info">
                <h3>${icecreams[i].name}</h3>
                <p>${icecreams[i].description}</p>
                <span class="ic-price">$${icecreams[i].price}.00</span>


                <button class="addtocart" onclick="addictocart(${i})">
                    <i class="fa-solid fa-cart-plus"></i>
                </button>
            </div>
        </div>
    `;
}


/*** ice cream flavours button code */

let categorybuttons = document.querySelectorAll(".ic-buttons");
let icecreamcards = document.querySelectorAll(".ic-card");


/* display card based on category */
categorybuttons.forEach(function(button){

   button.addEventListener("click" , function(){
      
          
            let selectbtncategory  = button.dataset.category;

            icecreamcards.forEach(function(card){

                let cardcategory = card.dataset.category;

                if(cardcategory === selectbtncategory){
                    card.style.display = "block"    
                }

                else{
                    card.style.display = "none";
                }

            });


            categorybuttons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

   });

});


/* mouse enter and mouse leave animation */

icecreamcards.forEach(function(card){
    card.addEventListener("mouseenter", function() {
        card.classList.add("neonhighlight");
    });

    card.addEventListener("mouseleave", function() {
        card.classList.remove("neonhighlight");
    });

});













/**** sundaes section cards ****/

let sundaes = [
    {
        name: "Oreo Cookie Sundae",
        description: "Vanilla ice cream with crunchy Oreo cookies.",
        price: 120,
        image: "img/oreo-sd.jpg",
        category: "cookie"
    },

    {
        name: "Cookie Dough Sundae",
        description: "Creamy ice cream with chunks of cookie dough.",
        price: 135,
        image: "img/cookie-sd.jpg",
        category: "cookie"
    },

    {
        name: "Chocolate Chip Cookie Sundae",
        description: "A sweet sundae topped with chocolate chip cookies.",
        price: 125,
        image: "img/chocchip-sd.jpg",
        category: "cookie"
    },

    {
        name: "Double Cookie Sundae",
        description: "Two kinds of cookies with creamy ice cream.",
        price: 140,
        image: "img/dc-sd.jpg",
        category: "cookie"
    },

    {
        name: "Brownie Blast Sundae",
        description: "Chocolate ice cream with rich brownie pieces.",
        price: 150,
        image: "img/brownie-sd.jpg",
        category: "brownie"
    },

    {
        name: "Fudge Brownie Sundae",
        description: "Warm brownie with chocolate fudge and ice cream.",
        price: 160,
        image: "img/fudge-sd.jpg",
        category: "brownie"
    },

    {
        name: "Caramel Brownie Sundae",
        description: "Brownie pieces drizzled with sweet caramel sauce.",
        price: 155,
        image: "img/saltedcaramel-sd.jpg",
        category: "brownie"
    },

    {
        name: "Triple Brownie Sundae",
        description: "A chocolate lover's treat with extra brownie pieces.",
        price: 175,
        image: "img/triple-sd.jpg",
        category: "brownie"
    },

    {
        name: "Candy Crunch Sundae",
        description: "Creamy scoops topped with colourful crunchy candy.",
        price: 130,
        image: "img/candy-sd.jpg",
        category: "candycrunch"
    },

    {
        name: "Chocolate Candy Sundae",
        description: "Chocolate sauce with candy pieces and ice cream.",
        price: 145,
        image: "img/choc-sd.jpg",
        category: "candycrunch"
    },

    {
        name: "Caramel Crunch Sundae",
        description: "Caramel sauce with a delicious crunchy topping.",
        price: 140,
        image: "img/caramel-sd.jpg",
        category: "candycrunch"
    },

    {
        name: "Rainbow Crunch Sundae",
        description: "A fun sundae topped with colourful candy crunch.",
        price: 135,
        image: "img/rainbow-sd.jpg",
        category: "candycrunch"
    }
];



/**** display sundae cards ****/

let sdsundaes = document.getElementById("sd-flavours");

for (let i = 0; i < sundaes.length; i++) {

    sdsundaes.innerHTML += `
        <div class="sd-card" data-category="${sundaes[i].category}">
            <div class="sd-image">
                <img src="${sundaes[i].image}" alt="${sundaes[i].name}">
            </div>

            <div class="sd-info">
                <h3>${sundaes[i].name}</h3>
                <p>${sundaes[i].description}</p>
                <span class="sd-price">$${sundaes[i].price}.00</span>

                <button class="addtocart" onclick="addsdtocart(${i})">
                    <i class="fa-solid fa-cart-plus"></i>
                </button>
            </div>
        </div>
    `;
}



/** sundae category buttons **/

let sdcategorybuttons = 
document.querySelectorAll(".sd-buttons");
let sundaecards = document.querySelectorAll(".sd-card");


/* display cards based on category */

sdcategorybuttons.forEach(function(button) {

    button.addEventListener("click", function() {

    let selectedcategory = button.dataset.category;

        sundaecards.forEach(function(card) {

            let cardcategory = card.dataset.category;

            if (selectedcategory === "allsundaes" || 
                cardcategory === selectedcategory) {
             card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });


        sdcategorybuttons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

    });

});


/**** mouse enter and mouse leave animation ****/

sundaecards.forEach(function(card) {

    card.addEventListener("mouseenter", function() {
        card.classList.add("neonhighlight");
    });

    card.addEventListener("mouseleave", function() {
        card.classList.remove("neonhighlight");
    });

});


















/**** featured flavour cards ****/

let flavours = [
    {
        name: "Strawberry Bliss",
        price: 50,
        image: "img/strawberry.jpg",
        color: "#F8D1D1"
    },
    {
        name: "Chocolate Heaven",
        price: 40,
        image: "img/chocolate.jpg",
        color: "#E8D2BE"
    },
    {
        name: "Pistachio Dream",
        price: 70,
        image: "img/pistachio.jpg",
        color: "#DDE8C8"
    },
    {
        name: "Vanilla Cloud",
        price: 30,
        image: "img/vanilla.jpg",
        color: "#F8E8B9"
    }
];

let flavourcontainer = document.getElementById("flavourcontainer");

for (let i = 0; i < flavours.length; i++) {
    flavourcontainer.innerHTML += `
        <div class="flavourcard" style="background-color: ${flavours[i].color};">
            <div class="flavourimage">
                <img src="${flavours[i].image}" alt="${flavours[i].name}">
            </div>

            <div class="flavourdetails">
                <h3>${flavours[i].name}</h3>
                <p>$. ${flavours[i].price}</p>

                <button onclick="addtocart(${i})">
                    <i class="fa-solid fa-cart-plus"></i>
                </button>
            </div>
        </div>
    `;
}






/**** cart ****/

let yourcart = [];

let cart = document.getElementById("cart");
let cartsidebar = document.getElementById("cartsidebar");
let cartcontainer = document.getElementById("cartcontainer");
let closecart = document.getElementById("closecart");
let navicon = document.getElementById("navicon");
let cartcount = document.getElementById("cartcount");



/** add to cart **/
function addictocart(index){

    yourcart.push({
        ...icecreams[index],
        quantity: 1
    });
    
   showcart();


}

function addsdtocart(index){

    yourcart.push({
        ...sundaes[index],
        quantity: 1
    });
    
   showcart();


}


function addtocart(index){

    yourcart.push({
        ...flavours[index],
        quantity: 1
    });
    
   showcart();


}


/** display products **/

function showcart(){

    cartcontainer.innerHTML = "";

    let i = 0;

    for(let product of yourcart){

        cartcontainer.innerHTML += 
        
        `
         <div class="cartitem">

                <div class="cartimage">
                    <img src = " ${product.image}">
                </div>

                <div class="cartdetails">

                   <div class="nameprice">
                        <h3> ${product.name} </h3>
                        <p>$ ${product.price}.00</p>   
                    </div> 

                    <div class="cartquantity">
                        <button onclick="decrease (${i})"> - </button>
                        <span> ${product.quantity} </span>
                        <button  onclick="increase (${i})"> + </button>

                        <button class="deleteitem" onclick="deleteitem(${i})">
                        <i class="fa-solid fa-trash"></i>
                        </button>
                    </div>

                </div>
              
            </div>

    </div>
        
        `;

    i++

    }

   updateCartCount(); 
   totalamount();
}  


/** increase quantity **/

function increase(index){
    yourcart[index].quantity += 1;
    showcart();
}


/** decrease quantity */

function decrease(index){

    yourcart[index].quantity -= 1;
    showcart();
}


/** delete item */

/** delete item **/

function deleteitem(index) {
    yourcart.splice(index, 1);
    showcart();
}


/** calculate total **/

function totalamount (){
    let total = 0;

    for(let product of yourcart){
           total += product.price * product.quantity;
    }

    document.getElementById("carttotal").innerText = "$" + total.toFixed(2);
    
}



/** open cart icon  **/
navicon.onclick = function () {
cartsidebar.classList.add("active");
cart.classList.add("active"); }

/** closecart button code **/
closecart.onclick = function () {
    cartsidebar.classList.remove("active");
    cart.classList.remove("active");
};





/** cart count */
function updateCartCount() {

    let count = 0;

    for (let product of yourcart) {
        count += product.quantity;
    }

    cartcount.textContent = count;
}




/*** img box modsl ** */

let icmodal = document.getElementById("icmodal");
let theimgdisplay = document.getElementById("theimgdisplay");
let icclosebtn = document.getElementById("icclosebtn");

icecreamcards.forEach(function(card){
  card.addEventListener("dblclick" , function(){
            let cardimage  = card.querySelector("img");

            theimgdisplay.src = cardimage.src;
            icmodal.style.display = "flex";
            });
});


icclosebtn.addEventListener("click" ,function() {
    icmodal.style.display = "none";
});







/*** WHY CHOOSE US CARDS ANIMATION */

const whycards = document.querySelectorAll(".whycard");

whycards.forEach(function(card){

    card.addEventListener("mousedown", function(){
        card.style.transform = "scale(0.7)";
    });

    card.addEventListener("mouseup", function(){
        card.style.transform = "scale(1)";
    });

    card.addEventListener("mousemove" , function(event){
        card.style.transform = "rotate(-5deg)";
    });

    card.addEventListener("mouseover", function() {
        card.style.borderColor = "var(--red)";
        card.style.boxShadow = "0 12px 30px #c00202";
        card.style.cursor = "pointer";
    });

     card.addEventListener("mouseout", function(){
        card.style.transform = "scale(1)";
        card.style.borderColor = "var(--red)";
        card.style.boxShadow = "0 12px 20px #ffb7b7";
    });


});



/**** form code *** */

let form = document.querySelector("form");
let email = document.getElementById("email");
let phone = document.getElementById("phone");
let guests = document.getElementById("guests");

/* error messages */
let emailerror  = document.getElementById("emailerror");
let phoneerror  = document.getElementById("phoneerror");
let guesterror  = document.getElementById("guesterror");

/* form submit */

form.addEventListener("submit", function(event) {

    

      let phonenumber = phone.value;
      let i = 0;
      
      do{
           
            if(isNaN(phonenumber[i])){
                phoneerror.innerHTML = "Enter numbers only";
                event.preventDefault();
                break;
            }
            i++
        }
          
        while (i < phonenumber.length);
        if(phonenumber.length != 11){
            phoneerror.innerHTML = " Enter 11 digit phone number";
            event.preventDefault();
        }
        else if(i == phonenumber.length){
            phoneerror.innerHTML = "";
        }


});










/**** testimonial slider ** */

let testimonials = [

 {
        image: "img/testimg1.jpg",
        title: "A Little Scoop of Happiness!",
        review: `  The ice cream is so creamy and delicious!
Mango Magic is my absolute favourite. Every visit is a wonderful experience.`,
        name: "Susan"
    },

    {
        image: "img/testimg2.jpg",
        title: "My New Favourite Place!",
        review: "   I absolutely love the flavours here! The ice cream is fresh, delicious, and the perfect treat for every day.   ",
        name: "Emma"
    },

    {
        image: "img/testimg3.jpg",
        title: "Simply Delicious!",
        review: "Amazing flavours and wonderful service! The sundaes are my favourite. I always enjoy visiting SCOOPE.",
        name: "Olivia"
    }
];



let testimage = document.querySelector(".testimage img");
let testtitle = document.querySelector(".testcontent h2");
let testtext = document.querySelector(".testcontent p");
let testmsg = document.querySelector(".testinfo p");
let  testname = document.querySelector(".testinfo h3");

let prevbtn = document.querySelector("#prevbtn");
let nextbtn = document.querySelector("#nextbtn");


let testindex = 0;

function displaytestimonials(){

   let testreviews = testimonials[testindex];
   let cleanreview = testreviews.review.trim();
   let upper = testreviews.name.toUpperCase();
   
   
   testimage.src = testreviews.image;
   testtitle.textContent = testreviews.title;
   testtext.textContent = testreviews.review;
   testname.textContent = upper;
  


   if(cleanreview.includes("Mango")){
    testmsg.textContent = "This customer loves our Mango Ice cream";
   }
   else{
    testmsg.textContent = "";
   }
   
    
   let updatereview = cleanreview.replace("delicious" , "amazing");
   console.log(updatereview);


}

/** slider button */

nextbtn.addEventListener("click" , function(){

    testindex++;

    if(testindex >= testimonials.length){
        testindex = 0;
    }

    displaytestimonials();

});


prevbtn.addEventListener("click" , function(){

    testindex--;

    if(testindex < 0 ){
        testindex = testimonials.length -1;
    }

    displaytestimonials();

});

displaytestimonials();