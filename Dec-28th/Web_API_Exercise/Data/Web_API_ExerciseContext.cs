using Microsoft.EntityFrameworkCore;

public class Web_API_ExerciseContext(DbContextOptions<Web_API_ExerciseContext> options) : DbContext(options)
{
    public DbSet<Web_API_Exercise.Models.Employee> Employee { get; set; } = default!;
}
