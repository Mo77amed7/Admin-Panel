var toggleSidebar = document.querySelector(".toggle-sidebar");
var sideBar = document.querySelector(".sidebar");
var conentArea = document.querySelector(".content-area");

toggleSidebar.onclick = () => {
    sideBar.classList.toggle("no-sidebar");
    conentArea.classList.toggle("no-sidebar");
};
