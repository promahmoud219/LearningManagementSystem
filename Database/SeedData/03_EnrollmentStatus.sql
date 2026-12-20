
USE [LMS];
GO

INSERT INTO dbo.EnrollmentStatus (StatusId, StatusName)
VALUES
    (0, 'Requested'),
    (1, 'Approved'),
    (2, 'Rejected'),
    (3, 'Withdrawn');
GO
