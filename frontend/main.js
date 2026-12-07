import "./src/styles/main.scss";

import { getCourses } from "./src/api/courses-api";
import { createCourseOfferingCard } from "./src/components/course-card";


const openSidebarBtn = document.getElementById("open-sidebar-btn");
const closeSidebarBtn = document.getElementById("close-sidebar-btn");

const sidebar = document.querySelector(".app-sidebar");
const appHeader = document.querySelector(".app-header");
const mainContent = document.querySelector(".main-content");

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

const courses = document.querySelector(".courses");
const card = createCourseOfferingCard();
courses.append(card);

