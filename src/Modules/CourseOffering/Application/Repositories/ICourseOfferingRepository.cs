using LearningManagementSystem.Modules.CourseOffering.Application.Queries.GetAllCourseOfferings;
using LearningManagementSystem.Modules.CourseOffering.Domain.Aggregates;
using LearningManagementSystem.SharedKernel.ValueObjects;

using CourseOfferingAggregate = LearningManagementSystem.Modules.CourseOffering.Domain.Aggregates.CourseOffering;

namespace LearningManagementSystem.Modules.CourseOffering.Application.Repositories;

public interface ICourseOfferingRepository
{
    Task<IReadOnlyList<CourseOfferingListItem>> GetAllAsync(CancellationToken cancellationToken);
    
}
