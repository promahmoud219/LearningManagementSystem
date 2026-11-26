import "./src/styles/main.scss";

const openSidebarBtn = document.getElementById("open-sidebar-btn");
const closeSidebarBtn = document.getElementById("close-sidebar-btn");

const sidebar = document.querySelector(".sidebar");
const appHeader = document.querySelector(".app-header");

closeSidebarBtn.addEventListener("click", () => {
    sidebar.style.left = "-320px";
    appHeader.style.opacity = "1";
})

openSidebarBtn.addEventListener("click", () => {
    sidebar.style.left = "0px";
    appHeader.style.opacity = ".1";
})
