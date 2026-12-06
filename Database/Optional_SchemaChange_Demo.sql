-- =====================================================================
-- OPTIONAL demo of the Database First rule "the database is the source of truth".
-- 1) Run PART A in SSMS.
-- 2) In Visual Studio re-run Scaffold-DbContext with -Force: the Course class gets a new IsActive property.
-- 3) Run PART B to undo the change, then re-run Scaffold-DbContext -Force once more to remove the property again.
-- Do this only if you have time; the application works without it.
-- =====================================================================
USE SchoolDbFirstDb;
GO

-- PART A: change the schema in SQL Server first
ALTER TABLE dbo.Courses ADD IsActive BIT NOT NULL CONSTRAINT DF_Courses_IsActive DEFAULT 1;
GO

-- PART B: undo the change
-- ALTER TABLE dbo.Courses DROP CONSTRAINT DF_Courses_IsActive;
-- ALTER TABLE dbo.Courses DROP COLUMN IsActive;
-- GO
