export function createCourseCard(course, onEnroll) {
    const isFull =
        course.currentEnrollmentCount >= course.capacity;

    const price =
        course.price === 0
            ? "Free"
            : `${course.price.toLocaleString()} EGP`;

    const card = document.createElement("article");

    card.className = "course-card";

    card.innerHTML = `
        <div class="course-card-header">
            <span class="course-department">
                ${course.departmentName}
            </span>

            <span class="course-year">
                Year ${course.studyYear}
            </span>
        </div>

        <h3>${course.courseName}</h3>

        <p class="course-instructor">
            By Dr. ${course.instructorName}
        </p>

        <div class="course-info">
            <div>
                <span class="label">Term</span>
                <span>${course.termId}</span>
            </div>

            <div>
                <span class="label">Price</span>
                <span>${price}</span>
            </div>
        </div>

        <div class="capacity">
            <div class="capacity-header">
                <span>Capacity</span>
                <span>
                    ${course.currentEnrollmentCount}
                    /
                    ${course.capacity}
                </span>
            </div>

            <div class="capacity-bar">
                <div
                    class="capacity-progress"
                    style="width: ${Math.min(
        (course.currentEnrollmentCount /
            course.capacity) * 100,
        100
    )
        }%"
                ></div>
            </div>
        </div>

        <button
            class="enroll-button"
            ${isFull ? "disabled" : ""}
        >
            ${isFull ? "Course Full" : "Enroll"}
        </button>
    `;

    const button = card.querySelector(".enroll-button");

    if (!isFull) {
        button.addEventListener("click", () => {
            onEnroll(course, button);
        });
    }

    return card;
}