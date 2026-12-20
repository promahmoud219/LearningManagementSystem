
USE [LMS];
GO

SET IDENTITY_INSERT dbo.Course ON;
GO

INSERT INTO dbo.Course (CourseId, CourseName)
VALUES
    (1, N'لغة عربية لباقي الأقسام'),
    (2, N'دراسات لغوية'),
    (3, N'استماع'),
    (4, N'محادثات'),
    (5, N'مقال'),
    (6, N'مطالعات'),
    (7, N'مقال ومطالعات'),
    (8, N'ترجمة من العربية'),
    (9, N'ترجمة إلى العربية'),
    (10, N'نصوص عامة'),
    (11, N'نصوص'),
    (12, N'نصوص (شعر ونثر)'),
    (13, N'نصوص ونقد'),
    (14, N'تاريخ أدب وحضارة'),
    (15, N'تاريخ الأدب الألماني'),
    (16, N'أدب أمريكا اللاتينية'),
    (17, N'قاعة بحث'),
    (18, N'إنجلش كلغة أجنبية ثانية'),
    (19, N'French'),
    (20, N'German'),
    (21, N'Spanish'),
    (22, N'Italian'),
    (23, N'Russian'),
    (24, N'Chinese'),
    (25, N'Japanese'),
    (26, N'Korean'),
    (27, N'Persian'),
    (28, N'Czech'),
    (30, N'استماع ومحادثات');
GO

SET IDENTITY_INSERT dbo.Course OFF;
GO