using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Mvc;

namespace StudentPortalDF.Api.Models;

// Scaffolded classes are overwritten on every Scaffold-DbContext run, so extra Data Annotations
// live in a separate partial class + metadata class, which re-scaffolding never touches.
[ModelMetadataType(typeof(CourseMetadata))]
public partial class Course
{
}

public class CourseMetadata
{
    [Required, StringLength(150)]
    public string Title { get; set; } = string.Empty;

    [StringLength(500)]
    public string? Description { get; set; }

    [Range(1, 10)]
    public int Credits { get; set; }
}
