using LearningManagementSystem.Modules.CourseOffering.Application.Queries.GetAllCourseOfferings;
using LearningManagementSystem.Modules.CourseOffering.Application.Repositories;
using Microsoft.Data.SqlClient;
using System.Data;

namespace LearningManagementSystem.Modules.CourseOffering.Infrastructure;

internal sealed class SqlCourseOfferingRepository(string connectionString) : ICourseOfferingRepository
{
    

    public async Task<IReadOnlyList<CourseOfferingListItem>> GetAllAsync(
    CancellationToken cancellationToken)
    {
        const string sql = """
        SELECT *
        FROM dbo.vw_CourseOfferingDetails
        ORDER BY CourseOfferingId;
        """;

        var courseOfferings = new List<CourseOfferingListItem>();

        await using var connection = new SqlConnection(connectionString);
        await connection.OpenAsync(cancellationToken);

        await using var command = new SqlCommand(sql, connection);

        await using var reader =
            await command.ExecuteReaderAsync(cancellationToken);

        while (await reader.ReadAsync(cancellationToken))
        {
            courseOfferings.Add(
                new CourseOfferingListItem(
                    reader.GetInt32(0),
                    reader.GetInt16(1),
                    reader.GetString(2),
                    reader.GetByte(3),
                    reader.GetString(4),
                    reader.GetByte(5),
                    reader.GetInt16(6),
                    reader.GetDecimal(7),
                    reader.GetInt16(8),
                    reader.GetInt32(9),
                    reader.GetString(10))
            );
        }
        return courseOfferings;
    }
}