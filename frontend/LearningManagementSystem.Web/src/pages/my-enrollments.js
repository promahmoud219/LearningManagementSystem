import {
    getStudentEnrollments,
    withdrawEnrollment
} from "../api/api.js";

import {
    createEnrollmentCard
} from "../components/enrollment-card.js";

export async function renderMyEnrollments(
    container,
    studentId
) {

    container.innerHTML = `
        <section class="page-section">

            <div class="section-heading">
                <div>
                    <p class="eyebrow">STUDENT AREA</p>

                    <h1>My Enrollments</h1>

                    <p>
                        View your enrollments and manage them.
                    </p>
                </div>
            </div>

            <div
                id="enrollments-status"
                class="status-area"
            >
                Loading enrollments...
            </div>

            <div
                id="enrollments-grid"
                class="enrollment-grid"
            ></div>

        </section>
    `;

    const status =
        container.querySelector("#enrollments-status");

    const grid =
        container.querySelector("#enrollments-grid");

    try {

        const enrollments =
            await getStudentEnrollments(studentId);

        status.remove();

        if (
            !enrollments ||
            enrollments.length === 0
        ) {

            grid.innerHTML = `
                <div class="empty-state">

                    <h3>No enrollments yet</h3>

                    <p>
                        You have not enrolled in any courses.
                    </p>

                </div>
            `;

            return;
        }

        enrollments.forEach(enrollment => {

            const card = createEnrollmentCard(
                enrollment,

                async (selectedEnrollment, card) => {

                    const confirmed = confirm(
                        "Are you sure you want to withdraw from this enrollment?"
                    );

                    if (!confirmed) {
                        return;
                    }

                    const button =
                        card.querySelector(".withdraw-button");

                    button.disabled = true;
                    button.textContent = "Withdrawing...";

                    try {

                        await withdrawEnrollment(
                            selectedEnrollment.enrollmentId
                        );

                        showNotification(
                            "Enrollment withdrawn successfully.",
                            "success"
                        );

                        await renderMyEnrollments(
                            container,
                            studentId
                        );

                    }
                    catch (error) {

                        button.disabled = false;
                        button.textContent = "Withdraw";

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
            .addEventListener(
                "click",
                () => {
                    renderMyEnrollments(
                        container,
                        studentId
                    );
                }
            );
    }
}