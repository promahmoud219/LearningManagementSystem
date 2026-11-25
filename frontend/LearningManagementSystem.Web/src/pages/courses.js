import { getCourseOfferings, enrollStudent } from "../api/api.js";
import { createCourseCard } from "../components/course-card.js";

export async function renderCourses(container, studentId) {

    container.innerHTML = `
        <section class="page-section">
            <div class="section-heading">
                <div>
                    <p class="eyebrow">COURSE CATALOG</p>
                    <h1>Available Courses</h1>
                    <p>
                        Explore available course offerings and enroll.
                    </p>
                </div>
            </div>

            <div id="courses-status" class="status-area">
                Loading courses...
            </div>

            <div
                id="courses-grid"
                class="course-grid"
            ></div>
        </section>
    `;

    const status = container.querySelector("#courses-status");
    const grid = container.querySelector("#courses-grid");

    try {
        const courses = await getCourseOfferings();

        status.remove();

        if (!courses || courses.length === 0) {
            grid.innerHTML = `
                <div class="empty-state">
                    <h3>No courses available</h3>
                    <p>
                        There are currently no course offerings.
                    </p>
                </div>
            `;

            return;
        }

        courses.forEach(course => {
            const card = createCourseCard(
                course,
                async (selectedCourse, button) => {

                    button.disabled = true;
                    button.textContent = "Enrolling...";

                    try {
                        await enrollStudent(
                            studentId,
                            selectedCourse.courseOfferingId
                        );

                        showNotification(
                            "Enrollment requested successfully.",
                            "success"
                        );

                        button.textContent = "Enrolled";
                    }
                    catch (error) {
                        button.disabled = false;
                        button.textContent = "Enroll";

                        showNotification(
                            error.message,
                            "error"
                        );
                    }
                }
            );

            grid.appendChild(card);
        });

    }
    catch (error) {

        status.innerHTML = `
            <div class="error-state">
                <h3>Unable to load courses</h3>

                <p>${error.message}</p>

                <button
                    id="retry-courses"
                    class="secondary-button"
                >
                    Try Again
                </button>
            </div>
        `;

        container
            .querySelector("#retry-courses")
            .addEventListener("click", () => {
                renderCourses(container, studentId);
            });
    }
}
 