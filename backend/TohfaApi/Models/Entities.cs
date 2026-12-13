namespace TohfaApi.Models;

public class User
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string Email { get; set; } = "";
    public string PasswordHash { get; set; } = "";
    public string Role { get; set; } = "Customer";   // "Admin" or "Customer"
}

public class Product
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string Category { get; set; } = "";
    public decimal Price { get; set; }      // selling price
    public decimal Cost { get; set; }       // cost price (only admins see it)
    public string Img { get; set; } = "";   // image key used by the frontend
    public string Description { get; set; } = "";
    public string IncludesJson { get; set; } = "[]";  // [["Section",["item","item"]],...]
}

public class Order
{
    public int Id { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public int? UserId { get; set; }
    public User? User { get; set; }
    public string CustomerName { get; set; } = "";
    public string Phone { get; set; } = "";
    public string City { get; set; } = "";
    public string Address { get; set; } = "";
    public string Note { get; set; } = "";
    public string Status { get; set; } = "Pending";  // Pending, Shipped, Delivered
    public decimal Total { get; set; }
    public List<OrderLine> Lines { get; set; } = new();
}

public class OrderLine
{
    public int Id { get; set; }
    public int OrderId { get; set; }
    public int ProductId { get; set; }
    public Product? Product { get; set; }
    public int Quantity { get; set; }
    public decimal UnitPrice { get; set; }
    public decimal UnitCost { get; set; }   // saved at order time so profit stays correct
}
