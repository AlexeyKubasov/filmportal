const burgerMenu = document.querySelector(".header_burger-menu");
const listMenu = document.querySelector(".header_menu-list");

burgerMenu.addEventListener("click", function(e){
    e.stopPropagation();
    listMenu.classList.toggle("header_burger-menu-active");
    listMenu.classList.toggle("header_menu-list")
})