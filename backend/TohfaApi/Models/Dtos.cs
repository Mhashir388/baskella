namespace TohfaApi.Models;

public record LoginDto(string Email, string Password);
public record ProductIn(string Name, string Category, decimal Price, decimal Cost, string Img, string Description, string? IncludesJson);
public record LineIn(int ProductId, int Quantity);
public record CreateOrderDto(string CustomerName, string Phone, string City, string Address, string? Note, List<LineIn> Lines);
public record StatusDto(string Status);
public record LineOut(int Id, int Q);
public record OrderOut(int Id, string Date, string? By, string Name, string Phone, string City, string Addr, string Note, List<LineOut> Lines, decimal Total, string St);
