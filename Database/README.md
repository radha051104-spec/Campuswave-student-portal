# Database (EF Core Database First)

Database name: **SchoolDbFirstDb** on `localhost` (SQL Server).

In Database First the database is created **first** (`SchoolDbFirstDb.sql`), then Entity Framework generates the
C# classes from it with `Scaffold-DbContext`. Any later schema change is made in SQL Server first and the classes are
re-scaffolded.

| File | Purpose |
|---|---|
| `SchoolDbFirstDb.sql` | Creates the database, tables, constraints and seed data |
| `SchoolDbFirstDb_Queries.sql` | Verification, join and subquery queries |
| `Optional_SchemaChange_Demo.sql` | Optional demo: change the schema, then re-scaffold |
