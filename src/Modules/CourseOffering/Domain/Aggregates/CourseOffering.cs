using LearningManagementSystem.SharedKernel.Abstractions;
using LearningManagementSystem.SharedKernel.ValueObjects;

namespace LearningManagementSystem.Modules.CourseOffering.Domain.Aggregates;

public sealed class CourseOffering : AggregateRoot
{
    private readonly HashSet<TermNumber> _termNumbers = [];
    private CourseOffering(
        CourseOfferingId id,
        string? thumbnailUrl,
        CourseId courseId,
        AcademicYear academicYear,
        IReadOnlyCollection<TermNumber> termNumbers,
        short studyYear,
        Department department,
        Money price, 
        short currentEnrollmentCount)
    {

        ArgumentNullException.ThrowIfNull(termNumbers, nameof(termNumbers));

        if(termNumbers.Count == 0)
            throw new ArgumentException("Term numbers cannot be empty.", nameof(termNumbers));

        if (currentEnrollmentCount < 0)
            throw new ArgumentOutOfRangeException(nameof(currentEnrollmentCount));

        Id = id;
        ThumbnailUrl = thumbnailUrl;
        CourseId = courseId;
        AcademicYear = academicYear;
        _termNumbers.UnionWith(termNumbers);
        StudyYear = studyYear;
        Department = department;
        Price = price;
        CurrentEnrollmentCount = currentEnrollmentCount;
    }

    public CourseOfferingId Id { get; private set; }
    public string? ThumbnailUrl { get; private set; }
    public CourseId CourseId { get; private set; }
    public AcademicYear AcademicYear { get; private set; }
    public IReadOnlyCollection<TermNumber> TermNumbers => _termNumbers.ToArray();
    public short StudyYear { get; private set; }
    public Department Department { get; private set; }
    public Money Price { get; private set; }
    public short CurrentEnrollmentCount { get; private set; }

    public static CourseOffering Create(
        CourseOfferingId id,
        string? thumbnailUrl,
        CourseId courseId,
        AcademicYear academicYear,
        IReadOnlyCollection<TermNumber> termNumbers,
        short studyYear,
        Department department,
        Money price 
        )
        => new(id, thumbnailUrl, courseId, academicYear, termNumbers, studyYear, department, price, 0);

    public static CourseOffering Rehydrate(
        CourseOfferingId id,
        string? thumbnailUrl,
        CourseId courseId,
        AcademicYear academicYear,
        IReadOnlyCollection<TermNumber> termNumbers,
        short studyYear,
        Money price,
        Department department,
        short currentEnrollmentCount)
        => new(id, thumbnailUrl, courseId, academicYear, termNumbers, studyYear, department, price,
            currentEnrollmentCount);

    public void IncrementEnrollment()
    {
        CurrentEnrollmentCount++;
    }  
    
}
