using LearningManagementSystem.Modules.CourseOffering.Application.Queries.GetAllCourseOfferings;
using LearningManagementSystem.Modules.CourseOffering.Application.Repositories;
using LearningManagementSystem.Modules.CourseOffering.Domain.Aggregates;
using LearningManagementSystem.SharedKernel.ValueObjects;
using Microsoft.Data.SqlClient;
using System.Text.Json;
using System.Text.Json.Serialization;

namespace LearningManagementSystem.Modules.CourseOffering.Infrastructure;

internal sealed class SqlCourseOfferingRepository(string connectionString) 
    : ICourseOfferingRepository
{
    public async Task<IReadOnlyList<CourseOfferingListItem>> GetAllAsync(
        CancellationToken cancellationToken)
    {
        const string sql = """
            select 
                CourseOfferingId,
                CourseName,
                ThumbnailUrl,
                Departments,
                AcademicYear,
                Terms,
                StudyYear,
                Price,
                CurrentEnrollmentCount,
                Instructors
            from dbo.vw_CourseOfferingList
            order by CourseOfferingId
            """;

        await using var connection = new SqlConnection(connectionString);
        await connection.OpenAsync(cancellationToken);

        await using var command = new SqlCommand(sql, connection);

        await using var reader = await command.ExecuteReaderAsync(cancellationToken);

        var courseOfferings = new List<CourseOfferingListItem>();

        var courseOfferingIdOrdinal = reader.GetOrdinal("CourseOfferingId");
        var courseNameOrdinal = reader.GetOrdinal("CourseName");
        var thumbnailUrlOrdinal = reader.GetOrdinal("ThumbnailUrl");
        var departmentsOrdinal = reader.GetOrdinal("Departments");
        var academicYearOrdinal = reader.GetOrdinal("AcademicYear");
        var termsOrdinal = reader.GetOrdinal("Terms");
        var studyYearOrdinal = reader.GetOrdinal("StudyYear");
        var priceOrdinal = reader.GetOrdinal("Price");
        var currentEnrollmentCountOrdinal = reader.GetOrdinal("CurrentEnrollmentCount");
        var instructorsOrdinal = reader.GetOrdinal("Instructors");

        while (await reader.ReadAsync(cancellationToken))
        {
            var courseOfferingId = reader.GetInt32(courseOfferingIdOrdinal);
            var courseName = reader.GetString(courseNameOrdinal);

            var thumbnailUrl = 
                reader.IsDBNull(thumbnailUrlOrdinal)
                ? null
                : reader.GetString(thumbnailUrlOrdinal);

            
            var academicYear = reader.GetString(academicYearOrdinal);
            var studyYear = reader.GetInt16(studyYearOrdinal);
            var price = reader.GetDecimal(priceOrdinal);
            var currentEnrollmentCount = reader.GetInt32(currentEnrollmentCountOrdinal);

            string termsValue = reader.GetString(termsOrdinal);

            var terms = termsValue
                .Split(',', StringSplitOptions.TrimEntries | StringSplitOptions.RemoveEmptyEntries)
                .Select(byte.Parse)
                .ToArray();

            var departmentsJson = reader.GetString(departmentsOrdinal);
            var departments = JsonSerializer.Deserialize<List<DepartmentsList>>(departmentsJson) 
                ?? [];

            var instructorsJson = reader.GetString(instructorsOrdinal);
            var instructors = JsonSerializer.Deserialize<List<InstructorsList>>(instructorsJson)
                ?? [];

            courseOfferings.Add(
                new CourseOfferingListItem(
                courseOfferingId,
                courseName,
                thumbnailUrl,
                departments,
                academicYear,
                terms,
                studyYear,
                price,
                currentEnrollmentCount,
                instructors)
            );
        }

        return courseOfferings;

    }
}