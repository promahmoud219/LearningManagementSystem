//using LearningManagementSystem.Modules.Enrollment.Application.Commands.RequestEnrollment;
//using LearningManagementSystem.Modules.Enrollment.Application.Queries.GetStudentEnrollments;
//using MediatR;
//using Microsoft.AspNetCore.Mvc;

//[ApiController]
//[Route("api/enrollments")]
//public sealed class EnrollmentController(ISender sender) : ControllerBase
//{
//    private readonly ISender _sender = sender;

//    [HttpPost]
//    public async Task<IActionResult> RequestEnrollment(
//        RequestEnrollmentCommand command,
//        CancellationToken cancellationToken)
//    {
//        var result = await _sender.Send(command, cancellationToken);

//        return Ok(result);
//    }

//    [HttpGet("student/{studentId:int}")]
//    public async Task<IActionResult> GetStudentEnrollments(
//        int studentId,
//        CancellationToken cancellationToken)
//    {
//        var result = await _sender.Send(
//            new GetStudentEnrollmentsQuery(studentId),
//            cancellationToken);

//        return Ok(result);
//    }
//}