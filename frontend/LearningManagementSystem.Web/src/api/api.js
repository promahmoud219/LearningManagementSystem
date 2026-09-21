// this function from the last msg
// export async function getCourseOfferings() {
//     const response = await fetch(
//         `${API_BASE_URL}/api/course-offerings`
//     );

//     if (!response.ok) {
//         throw new Error("Failed to load course offerings.");
//     }

//     return response.json();
// }
const API_BASE_URL = "http://localhost:5031";

async function request(url, options = {}) {
    const response = await fetch(`${API_BASE_URL}${url}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
            ...(options.headers || {})
        }
    });

    let data = null;

    const contentType = response.headers.get("content-type");

    if (contentType?.includes("application/json")) {
        data = await response.json();
    }

    if (!response.ok) {
        const message =
            data?.message ||
            data?.error ||
            data?.title ||
            "Something went wrong.";

        throw new Error(message);
    }

    return data;
}

export async function getCourseOfferings() {
    return request("/api/course-offerings");
}

export async function enrollStudent(studentId, courseOfferingId) {
    return request("/api/enrollments", {
        method: "POST",
        body: JSON.stringify({
            studentId,
            courseOfferingId
        })
    });
}

export async function getStudentEnrollments(studentId) {
    return request(`/api/enrollments/student/${studentId}`);
}

export async function withdrawEnrollment(enrollmentId) {
    return request(`/api/enrollments/${enrollmentId}/withdraw`, {
        method: "POST"
    });
}