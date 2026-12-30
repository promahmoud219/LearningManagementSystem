function initializeSidebar() {

    const openSidebarBtn = document.getElementById("open-sidebar-btn");
    const closeSidebarBtn = document.getElementById("close-sidebar-btn");
    
    const sidebar = document.querySelector(".app-sidebar");


    closeSidebarBtn.addEventListener("click", () => {
        sidebar.style.left = "-390px";
        appHeader.style.opacity = "1";
        mainContent.style.opacity = "1";
        
    })

    openSidebarBtn.addEventListener("click", () => {
        sidebar.style.left = "0px";
        appHeader.style.opacity = ".1";
        mainContent.style.opacity = ".5";
        
    })

}

export default initializeSidebar;