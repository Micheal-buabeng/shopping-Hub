const magnifierEl = document.querySelector('.magnifier');
const barEl = document.querySelector('.searchbar-container')

magnifierEl.addEventListener("click", (event) => {
    barEl.classList.toggle("active")
})