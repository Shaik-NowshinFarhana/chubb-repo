using Microsoft.EntityFrameworkCore;
using WEB_API.Models;

public class WEB_APIContext(DbContextOptions<WEB_APIContext> options) : DbContext(options)
{
    public DbSet<WEB_API.Models.Student> Student { get; set; } = default!;

    public DbSet<Course> Courses { get; set; }
}
