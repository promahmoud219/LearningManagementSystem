namespace LearningManagementSystem.SharedKernel.ValueObjects;

public readonly record struct TermNumber
{
    public byte Value { get; }

    private TermNumber(byte value)
    {
        Value = value;
    }

    public static TermNumber Create(byte value)
    { 
        if (value != 1 && value != 2)
        {
            throw new ArgumentOutOfRangeException(nameof(value), "Term number must be 1 or 2.");
        }

        return new TermNumber(value);
    }
}

