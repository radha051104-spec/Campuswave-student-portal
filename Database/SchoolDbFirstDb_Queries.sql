-- =====================================================================
-- App 3 (EF Core Database First): verification and practice queries
-- Run after the application has been used (register users, add courses).
-- =====================================================================
USE SchoolDbFirstDb;
GO

-- 1. Tables in the database (the source of truth for Database First)
SELECT TABLE_SCHEMA, TABLE_NAME FROM INFORMATION_SCHEMA.TABLES ORDER BY TABLE_NAME;

-- 2. Seed data
SELECT * FROM dbo.Courses;

-- 3. Passwords are stored as BCrypt hashes (they start with $2)
SELECT UserId, Email, Designation, LEFT(PasswordHash, 10) AS HashStart FROM dbo.Users;

-- 4. INNER JOIN: each course with its creator
SELECT c.CourseId, c.Title, c.Credits, u.Name AS Teacher
FROM dbo.Courses c
INNER JOIN dbo.Users u ON u.UserId = c.CreatedBy;

-- 5. LEFT JOIN: all courses, including seeded ones without a creator
SELECT c.Title, ISNULL(u.Name, '(none)') AS Teacher
FROM dbo.Courses c
LEFT JOIN dbo.Users u ON u.UserId = c.CreatedBy;

-- 6. GROUP BY: courses and credits created per teacher
SELECT u.Name, COUNT(c.CourseId) AS CourseCount, ISNULL(SUM(c.Credits), 0) AS TotalCredits
FROM dbo.Users u
LEFT JOIN dbo.Courses c ON c.CreatedBy = u.UserId
WHERE u.Designation = 'Teacher'
GROUP BY u.Name;

-- 7. Subquery: courses with more credits than the average
SELECT Title, Credits
FROM dbo.Courses
WHERE Credits > (SELECT AVG(CAST(Credits AS FLOAT)) FROM dbo.Courses);

-- 8. Subquery with IN: users who created at least one course
SELECT Name, Email
FROM dbo.Users
WHERE UserId IN (SELECT DISTINCT CreatedBy FROM dbo.Courses WHERE CreatedBy IS NOT NULL);
GO
