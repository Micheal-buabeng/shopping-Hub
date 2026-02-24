const titleEl=document.querySelector('.title')

const topic=["MICBREEZE SHOPPING HUB"]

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