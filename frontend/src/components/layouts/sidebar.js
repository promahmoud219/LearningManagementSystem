function initializeSidebar() {

    const openSidebarBtn = document.getElementById("open-sidebar-btn");
    const closeSidebarBtn = document.getElementById("close-sidebar-btn");
    
    const sidebar = document.querySelector(".app-sidebar");

    closeSidebarBtn.addEventListener("click", () => {
        sidebar.classList.remove("is-open");
        openSidebarBtn.setAttribute("aria-expanded", false);
    })
    
    openSidebarBtn.addEventListener("click", () => {
        sidebar.classList.add("is-open");
        openSidebarBtn.setAttribute("aria-expanded", true);
    })
}

export default initializeSidebar;