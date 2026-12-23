class Product
{
    public string Name { get; set; }
    public int Price { get; set; }
    public int Quantity { get; set; }
    public int Id { get; set; }

    public Product(int id,string name, int price, int quantity)
    {
        Name = name;
        Price = price;
        Quantity = quantity;
        Id = id;
    }

}