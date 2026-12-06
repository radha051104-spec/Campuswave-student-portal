# CampusWave: Windows Web App, Entity Framework Database First (App 3 of 3)

ASP.NET Core 9 Web API + EF Core **Database First** + SQL Server + React (Vite) with an ocean theme.

| Folder | Content |
|---|---|
| `Database` | SQL scripts: create `SchoolDbFirstDb` first, verification / join / subquery queries, optional schema-change demo |
| `Backend/StudentPortalDF` | Solution: `StudentPortalDF.Api` (Web API) and `StudentPortalDF.Tests` (xUnit + Moq) |
| `Frontend` | React app, Jest + React Testing Library tests |

Roles: **Teacher** = full CRUD on courses. **Student** = read only. JWT authentication, BCrypt password hashes.
Extra features (client side): bookmarks (saved shelf), calendar (day strip + agenda), credit tracker (progress ring), profile, show/hide password, forgot password.

Design: centered wave login, top tab navigation, banner with live stats, colour-coded course rows, cover-style profile.
