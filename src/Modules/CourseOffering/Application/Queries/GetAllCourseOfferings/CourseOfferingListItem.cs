namespace LearningManagementSystem.Modules.CourseOffering.Application.Queries.GetAllCourseOfferings;

public sealed record CourseOfferingListItem(
    int CourseOfferingId,
    string CourseName,
    string? ThumbnailUrl,
    IReadOnlyList<DepartmentList> Departments,
    string AcademicYear,
    IReadOnlyList<byte> Terms,
    short StudyYear,
    decimal Price, 
    int CurrentEnrollmentCount,
    IReadOnlyList<InstructorListItem> Instructors
);

public sealed record InstructorListItem(
    string Name,
    string? ThumbnailUrl
);

public sealed record DepartmentList
(
    short DepartmentId,
    string DepartmentName
);