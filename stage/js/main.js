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

var fullCN = document.querySelector(".full-screen");

fullCN.onclick = function () {
    this.classList.toggle("play");
    if(this.classList.contains("play")){
        openFullscreen();
        this.classList.remove("fa-maximize")
        this.classList.add("fa-minimize")
    }else {
        closeFullscreen();
        this.classList.remove("fa-minimize")
        this.classList.add("fa-maximize")
    }
}
var elem = document.documentElement;

/* View in fullscreen */
function openFullscreen() {
    if (elem.requestFullscreen) {
        elem.requestFullscreen();
    } else if (elem.webkitRequestFullscreen) { /* Safari */
        elem.webkitRequestFullscreen();
    } else if (elem.msRequestFullscreen) { /* IE11 */
        elem.msRequestFullscreen();
    }
}

/* Close fullscreen */
function closeFullscreen() {
    if (document.exitFullscreen) {
        document.exitFullscreen();
    } else if (document.webkitExitFullscreen) { /* Safari */
        document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) { /* IE11 */
        document.msExitFullscreen();
    }
}

var gearSettBox = document.querySelector(".gear-settingsbox");
var toggleSettBox = document.querySelector(".gear-settingsbox i")
gearSettBox.onclick = () => {
    gearSettBox.parentElement.classList.toggle("show");
    toggleSettBox.classList.toggle("fa-spin")
}

var coloroption = document.querySelectorAll(".color-options ul li");
var themeClasses = [];
coloroption.forEach(el => {
    el.onclick = (e) => {
        
        e.target.classList.add("active")
    }
})