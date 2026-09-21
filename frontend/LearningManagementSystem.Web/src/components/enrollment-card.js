export function createEnrollmentCard(
    enrollment,
    onWithdraw
) {
    const card = document.createElement("article");

    card.className = "enrollment-card";

    const status = getStatusInfo(enrollment.status);

    const canWithdraw =
        enrollment.status === 0 ||
        enrollment.status === 1;

    const price =
        enrollment.finalAmount === 0
            ? "Free"
            : `${enrollment.finalAmount.toLocaleString()} EGP`;

    card.innerHTML = `
        <div class="enrollment-card-top">

            <div>
                <span class="enrollment-department">
                    ${enrollment.departmentName ?? ""}
                </span>

                <h3>
                    ${enrollment.courseName ?? "Course"}
                </h3>

                <p class="course-instructor">
                    By Dr. ${enrollment.instructorName}
                </p>

            </div>

            <span class="status-badge ${status.className}">
                ${status.text}
            </span>

        </div>

        <div class="enrollment-details">

            <div>
                <span class="label">Enrollment ID</span>
                <span>${enrollment.enrollmentId}</span>
            </div>

            <div>
                <span class="label">Price</span>
                <span>${price}</span>
            </div>

        </div>

        ${canWithdraw
            ? `
                    <button class="withdraw-button">
                        Withdraw
                    </button>
                  `
            : ""
        }
    `;

    if (canWithdraw) {
        card
            .querySelector(".withdraw-button")
            .addEventListener("click", () => {
                onWithdraw(enrollment, card);
            });
    }

    return card;
}

function getStatusInfo(status) {

    switch (status) {

        case 0:
            return {
                text: "Requested",
                className: "status-requested"
            };

        case 1:
            return {
                text: "Approved",
                className: "status-approved"
            };

        case 2:
            return {
                text: "Rejected",
                className: "status-rejected"
            };

        case 3:
            return {
                text: "Withdrawn",
                className: "status-withdrawn"
            };

        default:
            return {
                text: "Unknown",
                className: "status-unknown"
            };
    }
}