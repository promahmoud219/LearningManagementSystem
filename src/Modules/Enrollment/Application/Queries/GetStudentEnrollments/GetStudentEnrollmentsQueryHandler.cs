//using LearningManagementSystem.Modules.Enrollment.Application.Repositories;
//using MediatR;

//namespace LearningManagementSystem.Modules.Enrollment.Application.Queries.GetStudentEnrollments;

//internal sealed class GetStudentEnrollmentsQueryHandler(
//    IEnrollmentRepository repository)
//    : IRequestHandler<
//        GetStudentEnrollmentsQuery,
//        IReadOnlyList<StudentEnrollmentListItem>>
//{
//    public async Task<IReadOnlyList<StudentEnrollmentListItem>> Handle(
//        GetStudentEnrollmentsQuery request,
//        CancellationToken cancellationToken)
//    {
//        return await repository.GetByStudentIdAsync(
//            request.StudentId,
//            cancellationToken);
//    }
//}