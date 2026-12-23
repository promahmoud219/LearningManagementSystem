namespace LearningManagementSystem.Modules.CourseOffering.Application.Queries.GetAllCourseOfferings;

public sealed record CourseOfferingListItem(
    int CourseOfferingId,
    string CourseName,
    string? ThumbnailUrl,
    IReadOnlyList<DepartmentsList> Departments,
    string AcademicYear,
    IReadOnlyList<byte> Terms,
    short StudyYear,
    decimal Price, 
    int CurrentEnrollmentCount,
    IReadOnlyList<InstructorsList> Instructors
);

public sealed record InstructorsList(
    int InstructorId,
    string FullName,
    string? ThumbnailUrl
);

public sealed record DepartmentsList
(
    short DepartmentId,
    string Name
);