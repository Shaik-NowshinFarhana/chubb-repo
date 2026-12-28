using Microsoft.EntityFrameworkCore;
using Migration_Relationship_Exercise.Models;

public class Migration_Relationship_ExerciseContext(DbContextOptions<Migration_Relationship_ExerciseContext> options) : DbContext(options)
{

    public DbSet<Product> Products { get; set; }
    public DbSet<Order> Orders { get; set; }

}
