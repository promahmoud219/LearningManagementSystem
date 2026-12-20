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
    int InstructorId,
    string FullName,
    string? ThumbnailUrl
);

public sealed record DepartmentList
(
    short DepartmentId,
    string Name
);