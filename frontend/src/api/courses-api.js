const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
export async function getCourses() {
    const response = await fetch(`${API_BASE_URL}/course-offerings`);
    console.log(API_BASE_URL);
    
    if(!response.ok)
        throw new Error(`HTTP Error: ${response.status}`)
 
    const courses = await response.json();
    console.log("Courses:", courses);
    return courses;
}