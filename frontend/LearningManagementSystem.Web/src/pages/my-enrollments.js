import { getStudentEnrollments } from "../api/api.js";
import { createEnrollmentCard } from "../components/enrollment-card.js";

export async function renderMyEnrollments(container, studentId) {
    container.innerHTML = `
        <section class="page-section">
            <div class="section-heading">
                <div>
                    <p class="eyebrow">STUDENT AREA</p>

                    <h1>My Enrollments</h1>

                    <p>
                        View your enrolled courses and manage them.
                    </p>
                </div>
            </div>

            <div id="enrollments-status" class="status-area">
                Loading enrollments...
            </div>

            <div id="enrollments-grid" class="enrollment-grid"></div>
        </section>
    `;

    const status = container.querySelector("#enrollments-status");
    const grid = container.querySelector("#enrollments-grid");

    try {
        const enrollments = await getStudentEnrollments(studentId);

        status.remove();

        const approvedEnrollments =
            (enrollments ?? []).filter(
                enrollment => enrollment.status === 1
            );

        if (approvedEnrollments.length === 0) {
            grid.innerHTML = `
                <div class="empty-state">
                    <h3>No enrolled courses</h3>

                    <p>
                        You do not have any approved enrollments yet.
                    </p>
                </div>
            `;

            return;
        }

        approvedEnrollments.forEach(enrollment => {
            const card = createEnrollmentCard(
                enrollment,
                async (selectedEnrollment, selectedCard) => {
                    showNotification(
                        "Withdrawal will be available soon.",
                        "error"
                    );
                }
            );

            grid.appendChild(card);
        });
    }
    catch (error) {
        status.innerHTML = `
            <div class="error-state">
                <h3>Unable to load enrollments</h3>

                <p>
                    ${error.message}
                </p>

                <button
                    id="retry-enrollments"
                    class="secondary-button"
                >
                    Try Again
                </button>
            </div>
        `;

        container
            .querySelector("#retry-enrollments")
            .addEventListener("click", () => {
                renderMyEnrollments(container, studentId);
            });
    }
}