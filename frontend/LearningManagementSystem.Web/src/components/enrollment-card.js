export function createEnrollmentCard(enrollment, onWithdraw) {
    const card = document.createElement("article");
    card.className = "enrollment-card";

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

                <h3>${enrollment.courseName ?? "Course"}</h3>

                <p class="enrollment-instructor">
                    By Dr. ${enrollment.instructorName ?? ""}
                </p>
            </div>

            <div class="enrollment-menu-wrapper">
                <button
                    class="enrollment-menu-button"
                    type="button"
                    aria-label="Enrollment options"
                >
                    ⋮
                </button>

                <div class="enrollment-menu">
                    <button
                        class="withdraw-menu-button"
                        type="button"
                    >
                        Withdraw
                    </button>
                </div>
            </div>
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
    `;

    const menuButton = card.querySelector(".enrollment-menu-button");
    const menu = card.querySelector(".enrollment-menu");
    const withdrawButton = card.querySelector(".withdraw-menu-button");

    menuButton.addEventListener("click", (event) => {
        event.stopPropagation();

        document
            .querySelectorAll(".enrollment-menu.open")
            .forEach(openMenu => {
                if (openMenu !== menu) {
                    openMenu.classList.remove("open");
                }
            });

        menu.classList.toggle("open");
    });

    withdrawButton.addEventListener("click", (event) => {
        event.stopPropagation();

        menu.classList.remove("open");

        const confirmed = confirm(
            "Are you sure you want to withdraw from this enrollment?"
        );

        if (!confirmed) {
            return;
        }

        onWithdraw(enrollment, card);
    });

    return card;
}