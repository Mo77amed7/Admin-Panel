var toggleSidebar = document.querySelector(".toggle-sidebar");
var sideBar = document.querySelector(".sidebar");
var conentArea = document.querySelector(".content-area");

toggleSidebar.onclick = () => {
    sideBar.classList.toggle("no-sidebar");
    conentArea.classList.toggle("no-sidebar");
};


var toggleIcons = document.querySelectorAll(".fa-angle-right")

toggleIcons.forEach(el => {
    el.parentElement.onclick = () => {
        el.parentElement.nextElementSibling.classList.toggle("show")
        el.classList.toggle("rotate")
    }
})