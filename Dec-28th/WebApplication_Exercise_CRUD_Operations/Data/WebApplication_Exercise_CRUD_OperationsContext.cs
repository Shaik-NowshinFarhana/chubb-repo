using Microsoft.EntityFrameworkCore;

public class WebApplication_Exercise_CRUD_OperationsContext(DbContextOptions<WebApplication_Exercise_CRUD_OperationsContext> options) : DbContext(options)
{
    public DbSet<WebApplication_Exercise_CRUD_Operations.Models.Student> Student { get; set; } = default!;
}
