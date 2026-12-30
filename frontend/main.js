import "./src/styles/main.scss";

import initializeSidebar from "./src/components/layouts/sidebar";
import { getCourses } from "./src/api/courses-api";
import { createCourseOfferingCard } from "./src/components/course-offering-card";

initializeSidebar();

const appHeader = document.querySelector(".app-header");
const coursesContainer = document.querySelector(".courses");

const courses = await getCourses();
courses.forEach((c) => {
  coursesContainer.append(createCourseOfferingCard(c));
});
