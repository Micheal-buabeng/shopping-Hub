

const titleEl=document.querySelector('.title')

const topic=["YOU ARE WELCOME <br> TO THE  HOME OF FASHION"]

let titleIndex=0;
let characterIndex=0;
update()
function update(){
titleEl.innerHTML=topic[titleIndex].slice(0,characterIndex);
characterIndex++
setTimeout(()=>{
update()
},100)
}
    var carousel = document.getElementById('carousel');
    var nextBtn  = document.getElementById('nextBtn');
    var prevBtn  = document.getElementById('prevBtn');

    var angle = 0;

    nextBtn.addEventListener('click', function() {
      angle -= 45;
      carousel.style.transform = 'perspective(1000px) rotateY(' + angle + 'deg)';
    });

    prevBtn.addEventListener('click', function() {
      angle += 45;
      carousel.style.transform = 'perspective(1000px) rotateY(' + angle + 'deg)';
    });



    const items=[
        {
            image:"images/images (21)~2.jpeg",
            comment:"Made to make you glow"
        },
        {
             image:"images/images (9)~2.jpeg",
            comment:"Ready for sports and hiking"
        },
         {
             image:"images/images (25)~2.jpeg",
            comment:"A perfect blend for chic <br> and comfort"
        },
         {
             image:"images/images (13)~2.jpeg",
            comment:"Comfort that speaks luxury"
        },
         {
             image:"images/shopping (2)~2.avif",
            comment:"Designed to turn heads"
        },
         {
             image:"images/images (5)~2.jpeg",
            comment:"See the future with confidence"
        },
         {
             image:"images/images (12)~2.jpeg",
            comment:"Every step,pure elegance"
        },

        
    ]


    const imgEl=document.querySelector('.imG')
    const textEL=document.querySelector('.textG')

   

    let i=0;
    
    updateItems()
    

    function updateItems(){
        const{image, comment}=items[i];
        
        imgEl.src=image;
        textEL.innerHTML= comment;
        i++
        if(i=== items.length){
            i=0;

        }

        setTimeout(()=>{
        updateItems()
        },5000)


    }








     const item=[
        {
            images:"images/images (22)~2.jpeg",
            comments:"Ready for the party guy"
        },
        {
             images:"images/images (23)~2.jpeg",
            comments:"Grace in motion"
        },
         {
             images:"images/images (26)~2.jpeg",
            comments:"Simply unforgetable"
        },
         {
             images:"images/images (8)~2.jpeg",
            comments:"Catch the lady offguard"
        },
         {
             images:"images/images (6)~2.jpeg",
            comments:"The future is here"
        },
         {
             images:"images/images (10)~2.jpeg",
            comments:"Jog,Jump,hik-Games time is on"
        },
         {
             images:"images/images (11)~2.jpeg",
            comments:"A perfect blend for chic <br> and comfort"
        },

        
    ]


 const picEl=document.querySelector('.pic')
    const commentEl=document.querySelector('.comment')
    let idx=0;
     ItemUpdate()
    function ItemUpdate(){
        const{images, comments}=item[idx];
        picEl.src=images;
        commentEl.innerHTML=comments;
        idx++


         if(idx=== item.length){
            idx=0;

        }

        setTimeout(()=>{
        ItemUpdate()
        },5000)

        
         

    }



  
