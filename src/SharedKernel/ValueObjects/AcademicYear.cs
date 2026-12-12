namespace LearningManagementSystem.SharedKernel.ValueObjects;
using System;

public sealed record AcademicYear(short Value)
{

	public short StartYear { get; }
	public short EndYear => (short)(StartYear + 1);

    private AcademicYear(short startYear) 
	{
        StartYear = startYear;
    }

    public static AcademicYear Create(short startYear)
    {
        if (startYear < 1900 || startYear > 2100)
        {
            throw new ArgumentOutOfRangeException(
                nameof(startYear),
                "Start year must be between 1900 and 2100.");
        }
        return new AcademicYear(startYear);
    }
     
    public override string ToString() => $"{StartYear}/{EndYear}";
}
