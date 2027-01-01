import "./src/styles/main.scss"

import initializeSidebar from "./src/components/layouts/sidebar";
import createCourseOfferingsPage from "./src/pages/course-offerings-page";

initializeSidebar();

const mainContent = document.querySelector(".main-content");
const courseOfferingsPage = await createCourseOfferingsPage();
mainContent.append(courseOfferingsPage);