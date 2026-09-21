import "./style.css";

import { renderCourses } from "./pages/courses.js";
import { renderMyEnrollments } from "./pages/my-enrollments.js";

const CURRENT_STUDENT_ID = 10013;

const app = document.querySelector("#app");

app.innerHTML = `
    <header class="navbar">

        <div class="navbar-inner">

            <a
                href="#courses"
                class="brand"
                id="brand-link"
            >
                <span class="brand-icon">🎓</span>

                <span>
                    Learning Management System
                </span>
            </a>

            <nav class="navigation">

                <a
                    href="#courses"
                    class="nav-link active"
                    data-page="courses"
                >
                    Courses
                </a>

                <a
                    href="#enrollments"
                    class="nav-link"
                    data-page="enrollments"
                >
                    My Enrollments
                </a>

            </nav>

        </div>

    </header>

    <main id="page-content"></main>

    <div
        id="notification-container"
        class="notification-container"
    ></div>

    <footer class="footer">

        <p>
            Learning Management System
        </p>

    </footer>
`;

const pageContent =
    document.querySelector("#page-content");

const navLinks =
    document.querySelectorAll(".nav-link");

function updateNavigation(page) {

    navLinks.forEach(link => {

        link.classList.toggle(
            "active",
            link.dataset.page === page
        );

    });
}

async function navigate() {

    const hash =
        window.location.hash || "#courses";

    if (hash === "#enrollments") {

        updateNavigation("enrollments");

        await renderMyEnrollments(
            pageContent,
            CURRENT_STUDENT_ID
        );

        return;
    }

    updateNavigation("courses");

    await renderCourses(
        pageContent,
        CURRENT_STUDENT_ID
    );
}

window.addEventListener(
    "hashchange",
    navigate
);


window.showNotification =
    function showNotification(
        message,
        type = "success"
    ) {

        const container =
            document.querySelector(
                "#notification-container"
            );

        const notification =
            document.createElement("div");

        notification.className =
            `notification ${type}`;

        notification.textContent =
            message;

        container.appendChild(notification);

        setTimeout(() => {

            notification.remove();

        }, 4000);
    };
navigate();