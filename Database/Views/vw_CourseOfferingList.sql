USE [LMS]
GO

/****** Object:  View [dbo].[vw_CourseOfferingList]    Script Date: 12/20/2026 3:53:05 PM ******/
SET ANSI_NULLS ON
GO

SET QUOTED_IDENTIFIER ON
GO

ALTER   VIEW [dbo].[vw_CourseOfferingList]
AS
SELECT
    co.CourseOfferingId,
    c.CourseName,
    co.ThumbnailUrl,
    departments.JSONDATA as Departments,
    co.AcademicYear,
    terms.Terms,
    co.StudyYear,
    co.Price,
    e.CurrentEnrollmentCount,
    Instructors.JSONDATA as Instructors   
FROM dbo.CourseOffering AS co
inner join Course As c
on c.CourseId = co.CourseId
 
outer apply
(
    select count(*) as CurrentEnrollmentCount
    from Enrollment as e
    where e.CourseOfferingId = co.CourseOfferingId
    and e.StatusId = 1
) as e

outer apply 
(
    select 
        STRING_AGG(
            convert(varchar(2), cot.TermNumber)
            , ','
        ) as Terms
    from CourseOfferingTerm as cot
    where cot.CourseOfferingId = co.CourseOfferingId
) as terms

  
outer apply
(
    select 
    dco.DepartmentId, 
    d.DepartmentName as Name
    from DepartmentCourseOffering as dco
    inner join Department as d
    on d.DepartmentId = dco.DepartmentId
    where co.CourseOfferingId = dco.CourseOfferingId
    for json path
) as departments(JSONDATA)



OUTER APPLY 
(
    SELECT i.InstructorId, 
    (FirstName + ' ' + LastName) as FullName,
    i.ThumbnailUrl
    from Instructor as i 
    inner join CourseOfferingInstructor as ci
    on i.InstructorId = ci.InstructorId
    where ci.CourseOfferingId = co.CourseOfferingId
    for json path
) AS Instructors(JSONDATA)
GO


