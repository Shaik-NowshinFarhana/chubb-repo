
namespace Migration_Relationship_Exercise.Models
{
    public class Order 
    {
       public int OrderId { get; set; }
        public DateTime OrderDate { get; set; } = DateTime.UtcNow;
        public int Quantity { get; set; }

        public int ProductId { get; set; } // 1. Foreign Key column in database

        public Product? Product { get; set; } // 2. Navigation property linking to Product

    }
}
