const magnifierEl = document.querySelector('.magnifier');
const barEl = document.querySelector('.searchbar-container');
const searchInputEl = barEl ? barEl.querySelector('input') : null;
const cartPanelEl = document.getElementById("cart-panel");
const cartToggleEl = document.getElementById("cart-toggle");

function isMobileLayout() {
    return window.matchMedia("(max-width: 640px)").matches;
}

function syncSearchForViewport() {
    if (!barEl) {
        return;
    }

    if (isMobileLayout()) {
        barEl.classList.add("active");
    } else {
        barEl.classList.remove("active");
    }
}

function setCartCollapsed(collapsed) {
    document.body.classList.toggle("cart-collapsed", collapsed);

    if (cartToggleEl) {
        cartToggleEl.innerHTML = collapsed ? "&#10094;" : "&#10095;";
        cartToggleEl.setAttribute("aria-expanded", String(!collapsed));
        cartToggleEl.setAttribute("aria-label", collapsed ? "Show cart panel" : "Hide cart panel");
    }
}

if (magnifierEl && barEl) {
    magnifierEl.addEventListener("click", (event) => {
        event.stopPropagation();

        if (isMobileLayout()) {
            barEl.classList.add("active");
            if (searchInputEl) {
                searchInputEl.focus();
            }
            return;
        }

        const isActive = barEl.classList.contains("active");

        if (!isActive) {
            barEl.classList.add("active");
            if (searchInputEl) {
                searchInputEl.focus();
            }
        } else {
            barEl.classList.remove("active");
        }
    });

    barEl.addEventListener("click", (event) => {
        if (!barEl.classList.contains("active")) {
            barEl.classList.add("active");
            if (searchInputEl) {
                searchInputEl.focus();
            }
        }
        event.stopPropagation();
    });

    document.addEventListener("click", () => {
        if (isMobileLayout()) {
            return;
        }
        barEl.classList.remove("active");
    });

    syncSearchForViewport();
    window.addEventListener("resize", syncSearchForViewport);
}



const menbtn=document.getElementById("men")
const womenbtn= document.getElementById("women")

const menBox=document.getElementById("men-main-box")
const womenBox=document.getElementById("women-main-box")

menbtn.addEventListener("click",()=>{
    menBox.style.display="block";
    womenBox.style.display="none";
})


womenbtn.addEventListener("click",()=>{
    womenBox.style.display="block";
    menBox.style.display="none";
});

/* MEN SHOPPING BOX*/

const firstBoxEl=document.getElementById("first-box");
const secondBoxEl=document.getElementById("second-box");
const thirdBoxEl=document.getElementById("third-box");
const forthBoxEl=document.getElementById("forth-box");

let cart=[];

const shoes=[
    {
        id:"1",
        img:"images/images (11)~2.jpeg",
        header:"Classic Wear",
        comment:"Gentelmans wear",
        price:"GHS 50.00",
        bundle:"1.2GB"

    },
    {
        id:"2",
        img:"images/images (12)~2.jpeg",
        header:"Classic Wear",
        comment:"Brown and classic",
        price:"GHS 40.00",
        bundle:"1.4GB"


    },
    {
        id:"3",
        img:"images/shopping~2.avif",
        header:"Classic Wear",
        comment:"Classic wine",
        price:"GHS 30.00",
        bundle:"1GB"


    },
    {
        id:"4",
        img:"images/images (16)~2.jpeg",
        header:"Classic Wear",
        comment:" Young and smart",
        price:"GHS 60.00",
        bundle:"1.5GB"



    }
    
]

function loadShoes(){
    return (firstBoxEl.innerHTML=shoes.map((x)=>{
        let {id,img,header,comment,price,bundle}=x;
        return`
   <div id=product-id-${id} class="box-1">
       
          <img class="image" src="${img}" alt="">

         <div>
          <h3>
            ${header}
          </h3>
          <p>
            ${comment}
          </p>
          <p class="price">
         Price: ${price}
          </p>
          <p>
         Bundle: ${bundle}
          </p> 
      </div>
      <div class="counter">
          <p onclick="decreament(${id})">
          -
         </p>
         <p id="${id}" class="cart">
         0
         </p>
         <p onclick="increament(${id})">
         +
         </p>
         </div>
      </div>
       
   </div>
        `
}).join(""))

}

loadShoes()




const dresses=[
    {
        id:"5",
        img:"images/images (21)~2.jpeg",
        header:"Drip Mode",
        comment:"Stay sharp",
        price:"GHS 60.00",
        bundle:"1.5GB",
        


    },
    {
        id:"6",
        img:"images/images (25)~2.jpeg",
        header:"Classic touch",
        comment:"Lead the trend",
        price:"GHS 60.00",
        bundle:"1.5GB"

    },
    {
        id:"7",
        img:"images/images (26)~2.jpeg",
        header:"Boss Fit",
        comment:" Wear quality",
        price:"GHS 60.00",
        bundle:"1.5GB",
        width:"200px",
        height:"300px"

    },
    {
        id:"8",
        img:"images/images (28)~2.jpeg",
        header:"Gentel",
        comment:"Look sharp",
        price:"GHS 60.00",
        bundle:"1.5GB"

    },
    
]



function loadDresses(){
    return (secondBoxEl.innerHTML=dresses.map((x)=>{
        let {id,img,header,comment,price,bundle,width,height}=x;
        return`

       <div id=product-id-${id} class="box">
       
       
          <img class="image" src="${img}" alt="">
        

         <div>
          <h3>
            ${header}
          </h3>
          <p>
            ${comment}
          </p>
           <p class="price">
         Price: ${price}
          </p>
          <p>
         Bundle: ${bundle}
          </p>
         </div>
          <div class="counter">
          <p onclick="decreament(${id})">
          -
         </p>
         <p id="${id}" class="cart">
         0
         </p>
         <p onclick="increament(${id})">
         +
         </p>
         </div>
      </div>
   
        `
    }).join(""))

}

loadDresses();




const watches=[
    {
        id:"9",
        img:"images/images (2)~2.jpeg",
        header:"Elite Wrist",
        comment:"Wear sucess",
        price:"GHS 120.00",
        bundle:"1.5GB"


    },
    {
        id:"10",
        img:"images/images (3)~2.jpeg",
        header:"Golden Hour",
        comment:"Read the future",
        price:"GHS 100.00",
        bundle:"1.5GB"


    },
    {
        id:"11",
        img:"images/images (4)~2.jpeg",
        header:"Timeless Class",
        comment:" Feel Luxurious",
        price:"GHS 160.00",
        bundle:"1.5GB"


    },
    {
        id:"12",
        img:"images/images (5)~2.jpeg",
        header:"Royal tick",
        comment:"Stay Ahead",
        price:"GHS 180.00",
        bundle:"1.5GB"


    },
    
]

function loadwathes(){
    return (thirdBoxEl.innerHTML=watches.map((x)=>{
        let {id,img,header,comment,price,bundle}=x;
        return`
   
       <div id=product-id-${id} class="box">
       
          <img class="image" src="${img}" alt="">

         <div>
          <h3>
            ${header}
          </h3>
          <p>
            ${comment}
          </p>
          <p class="price">
         Price: ${price}
          </p>
          <p>
         Bundle: ${bundle}
          </p>

         
         </div>
          <div class="counter">
          <p onclick="decreament(${id})">
          -
         </p>
         <p id="${id}" class="cart">
         0
         </p>
         <p onclick="increament(${id})">
         +
         </p>
         </div>
         

      </div>
   
        `
    }).join(""))

}

loadwathes()



const spectacles=[
    {
        id:"13",
        img:"images/images (17)~2.jpeg",
        header:"Classic Wear",
        comment:" The best",
        price:"GHS 180.00",
        bundle:"1.5GB"

    },
    {
        id:"14",
        img:"images/images (19)~2.jpeg",
        header:"Classic Wear",
        comment:" The best ",
        price:"GHS 180.00",
        bundle:"1.5GB"

    },
    {
        id:"15",
        img:"images/images~2.jpeg",
        header:"Classic Wear",
        comment:" The best",
        price:"GHS 180.00",
        bundle:"1.5GB"

    },
    {
        id:"16",
        img:"images/images (20)~2.jpeg",
        header:"Classic Wear",
        comment:" The best",
        price:"GHS 180.00",
        bundle:"1.5GB"

    },
    
]

function loadSpactacles(){
    return (forthBoxEl.innerHTML=spectacles.map((x)=>{
        let {id,img,header,comment,price,bundle}=x;
        return`
   
       <div id=product-id-${id} class="box">
          <img class="image" src="${img}" alt="">

         <div>
          <h3>
            ${header}
          </h3>
          <p>
            ${comment}
          </p>
           <p class="price">
         Price: ${price}
          </p>
          <p>
         Bundle: ${bundle}
          </p>


         </div>
          <div class="counter">
          <p onclick="decreament(${id})">
          -
         </p>
         <p id="${id}" class="cart">
         0
         </p>
         <p onclick="increament(${id})">
         +
         </p>
         </div>

      </div>
   
        `
    }).join(""))

}

loadSpactacles()





/* FEMAIL SHOPPING BOX*/


const femaleShoppingBox1=document.getElementById("womenbox-1")
const femaleShoppingBox2=document.getElementById("womenbox-2")
const femaleShoppingBox3=document.getElementById("womenbox-3")
const femaleShoppingBox4=document.getElementById("womenbox-4")


const womenShoes=[
    {
        id:"17",
        img:"images2/images (38).jpeg",
        header:"classic wear",
        comment:"was made from Germany",
        price:"GHS 180.00",
        bundle:"1.5GB"

        
    },
    {
        id:"18",
        img:"images2/images (35).jpeg",
        header:"classic wear",
        comment:"was made from Germany",
        price:"GHS 180.00",
        bundle:"1.5GB"

        
    },
    {
        id:"19",
        img:"images2/images (28).jpeg",
        header:"classic wear",
        comment:"was made from Germany",
        price:"GHS 180.00",
        bundle:"1.5GB"

        
    },
    {
        id:"20",
        img:"images2/images (53).jpeg",
        header:"classic wear",
        comment:"was made from Germany",
        price:"GHS 180.00",
        bundle:"1.5GB"

        
    },
]



function ladiesShoes(){
    return (femaleShoppingBox1.innerHTML= womenShoes.map((x)=>{
        let{id,img,header,comment,bundle,price}=x;
        return`
    
      <div id=product-id-${id} class="container">
        <img class="image" src="${img}" alt="">
        <div>
          <h3>
            ${header}
          </h3>
          <p>
            ${comment}
          </p>
        </div>
        <p class="price">
         Price: ${price}
          </p>
          <p>
         Bundle: ${bundle}
          </p>
           <div class="counter">
          <p onclick="decreament(${id})" class="minus">
          -
         </p>
         <p id="${id}" class="cart">
         0
         </p>
         <p onclick="increament(${id})">
         +
         </p>
         </div>
      </div>
    
        
        `

    }).join(""))
}
ladiesShoes();

const womenDresses=[
    {
        id:"17",
        img:"images2/images (19).jpeg",
        header:"classic wear",
        comment:"was made from Germany",
        price:"GHS 180.00",
        bundle:"1.5GB"

        
    },
    {
        id:"18",
        img:"images2/images (16).jpeg",
        header:"classic wear",
        comment:"was made from Germany",
        price:"GHS 180.00",
        bundle:"1.5GB"

        
    },
    {
        id:"19",
        img:"images2/images (11).jpeg",
        header:"classic wear",
        comment:"was made from Germany",
        price:"GHS 180.00",
        bundle:"1.5GB"

        
    },
    {
        id:"20",
        img:"images2/images (2).jpeg",
        header:"Classic wear",
        comment:"was made from Germany",
        price:"GHS 180.00",
        bundle:"1.5GB"

        
    },
]



function ladiesDresses(){
    return (femaleShoppingBox2.innerHTML= womenDresses.map((x)=>{
        let{id,img,header,comment,bundle,price}=x;
        return`
    
      <div id=product-id-${id} class="container">
        <img class="image" src="${img}" alt="">
        <div>
          <h3>
            ${header}
          </h3>
          <p>
            ${comment}
          </p>
        </div>
        <p class="price">
         Price: ${price}
          </p>
          <p>
         Bundle: ${bundle}
          </p>
           <div class="counter">
          <p onclick="decreament(${id})" class="minus">
          -
         </p>
         <p id="${id}" class="cart">
         0
         </p>
         <p onclick="increament(${id})" class="plus">
         +
         </p>
         </div>
      </div>
    
        
        `

    }).join(""))
}
ladiesDresses();


const womenBags=[
    {
        id:"17",
        img:"images2/images (84).jpeg",
        header:"classic wear",
        comment:"was made from Germany",
        price:"GHS 180.00",
        bundle:"1.5GB"
        
    },
    {
        id:"18",
        img:"images2/images (74).jpeg",
        header:"classic wear",
        comment:"was made from Germany",
        price:"GHS 180.00",
        bundle:"1.5GB"
        
    },
    {
        id:"19",
        img:"images2/images (81).jpeg",
        header:"classic wear",
        comment:"was made from Germany",
        price:"GHS 180.00",
        bundle:"1.5GB"
        
    },
    {
        id:"20",
        img:"images2/images (75).jpeg",
        header:"classic wear",
        comment:"was made from Germany",
        price:"GHS 180.00",
        bundle:"1.5GB"
        
    },
]



function ladiesBags(){
    return (femaleShoppingBox3.innerHTML= womenBags.map((x)=>{
        let{id,img,header,comment,bundle,price}=x;
        return`
    
      <div id=product-id-${id} class="container">
        <img class="image" src="${img}" alt="">
        <div>
          <h3>
            ${header}
          </h3>
          <p>
            ${comment}
          </p>
        </div>
        <p class="price">
         Price: ${price}
          </p>
          <p>
         Bundle: ${bundle}
          </p>

           <div class="counter">
          <p onclick="decreament(${id})" class="minus">
          -
         </p>
         <p id="${id}" class="cart">
         0
         </p>
         <p onclick="increament(${id})" class="plus">
         +
         </p>
         </div>
      </div>
    
        
        `

    }).join(""))
}
ladiesBags();


const womensandals=[
    {
        id:"17",
        img:"images2/images (63).jpeg",
        header:"classic wear",
        comment:"was made from Germany",
        price:"GHS 180.00",
        bundle:"1.5GB"
        
    },
    {
        id:"18",
        img:"images2/images (61).jpeg",
        header:"classic wear",
        comment:"was made from Germany",
        price:"GHS 180.00",
        bundle:"1.5GB"
        
    },
    {
        id:"19",
        img:"images2/images (60).jpeg",
        header:"classic wear",
        comment:"was made from Germany",
        price:"GHS 180.00",
        bundle:"1.5GB"
        
    },
    {
        id:"20",
        img:"images2/images (55).jpeg",
        header:"classic wear",
        comment:"was made from Germany",
        price:"GHS 180.00",
        bundle:"1.5GB"
        
    },
]



function ladiesSandals(){
    return (femaleShoppingBox4.innerHTML= womensandals.map((x)=>{
        let{id,img,header,comment,bundle,price}=x;
        return`
    
      <div id=product-id-${id} class="container">
        <img class="image" src="${img}" alt="">
        <div>
          <h3>
            ${header}
          </h3>
          <p>
            ${comment}
          </p>
        </div>
        <p class="price">
         Price: ${price}
          </p>
          <p>
         Bundle: ${bundle}
          </p>
          <div class="counter">
          <p  onclick="decreament(${id})" class="minus">
          -
         </p>
         <p id="${id}"  class="cart">
         0
         </p>
         <p onclick="increament(${id})" class="plus">
         +
         </p>
         </div>
      </div>
      
    
        
        `

    }).join(""))
}
ladiesSandals();



function increament(id){
    let selectedItem=id;

    let search =cart.find((x)=>x.id===selectedItem)

    if(search===undefined){
         cart.push(
        {
            id:selectedItem,
            item:1
        }
    )

    }else{
        search.item++
    }
   
update(id)
   
     console.log(cart)
}

function decreament(id){
let selectedItem=id;
let search = cart.find((x)=>x.id===selectedItem)

if(search.item===0) return
    else{
    search.item-=1
}

update(id)
    console.log(cart)
}

function update(id){
    let selectedItem=id;
    let search=cart.find((x)=>x.id=== selectedItem);
    document.getElementById(id).innerHTML=search.item;
    calculation()
    
}


function calculation(){
    let cartNum=document.getElementById("cart-num")

    cartNum.innerHTML=cart.map((x)=>x.item).reduce((x,y)=>x+y,0)
}

function scrollRow(row, direction) {
    const card = row.querySelector(".box, .box-1, .container");
    const cardWidth = card ? card.getBoundingClientRect().width : row.clientWidth * 0.7;
    const gap = 24;

    row.scrollBy({
        left: direction * (cardWidth + gap),
        behavior: "smooth"
    });
}

function updateRowArrowState(row, leftBtn, rightBtn) {
    const maxScroll = row.scrollWidth - row.clientWidth;
    leftBtn.disabled = row.scrollLeft <= 4;
    rightBtn.disabled = row.scrollLeft >= maxScroll - 4;
}

function setupRowScroller(row) {
    if (!row || row.parentElement.classList.contains("row-scroller")) {
        return;
    }

    const wrapper = document.createElement("div");
    wrapper.className = "row-scroller";

    row.parentNode.insertBefore(wrapper, row);
    wrapper.appendChild(row);

    const leftBtn = document.createElement("button");
    leftBtn.className = "row-scroll-btn row-scroll-left";
    leftBtn.type = "button";
    leftBtn.setAttribute("aria-label", "Scroll products left");
    leftBtn.innerHTML = "&#10094;";

    const rightBtn = document.createElement("button");
    rightBtn.className = "row-scroll-btn row-scroll-right";
    rightBtn.type = "button";
    rightBtn.setAttribute("aria-label", "Scroll products right");
    rightBtn.innerHTML = "&#10095;";

    wrapper.appendChild(leftBtn);
    wrapper.appendChild(rightBtn);

    leftBtn.addEventListener("click", () => scrollRow(row, -1));
    rightBtn.addEventListener("click", () => scrollRow(row, 1));

    row.addEventListener("scroll", () => updateRowArrowState(row, leftBtn, rightBtn));
    window.addEventListener("resize", () => updateRowArrowState(row, leftBtn, rightBtn));

    updateRowArrowState(row, leftBtn, rightBtn);
}

function setupAllRowScrollers() {
    const rows = document.querySelectorAll(".main-box, .main-box2, .main-box3, .womenbox, .womenbox2");
    rows.forEach(setupRowScroller);
}

setupAllRowScrollers();

function setupCartGestures() {
    if (!cartPanelEl) {
        return;
    }

    if (cartToggleEl) {
        cartToggleEl.addEventListener("click", () => {
            const isCollapsed = document.body.classList.contains("cart-collapsed");
            setCartCollapsed(!isCollapsed);
        });
    }

    let touchStartX = 0;
    let touchStartY = 0;

    document.addEventListener("touchstart", (event) => {
        const touch = event.changedTouches[0];
        touchStartX = touch.clientX;
        touchStartY = touch.clientY;
    }, { passive: true });

    document.addEventListener("touchend", (event) => {
        const touch = event.changedTouches[0];
        const deltaX = touch.clientX - touchStartX;
        const deltaY = touch.clientY - touchStartY;

        if (Math.abs(deltaY) > 60 || Math.abs(deltaX) < 50) {
            return;
        }

        if (deltaX > 0) {
            setCartCollapsed(true);
        }

        if (deltaX < 0) {
            setCartCollapsed(false);
        }
    }, { passive: true });
}

setupCartGestures();




