namespace Migration_Relationship_Exercise.Models
{
    public class Product 
    {
        public int ProductId { get; set; }
        public string Name { get; set; }
        public string Category { get; set; }
        public decimal Price { get; set; }

        public ICollection<Order>? Orders { get; set; }

    }
}
