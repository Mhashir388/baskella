using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TohfaApi.Data;
using TohfaApi.Models;

namespace TohfaApi.Controllers;

[ApiController, Route("api/orders")]
public class OrdersController(AppDb db) : ControllerBase
{
    static readonly string[] Statuses = { "Pending", "Shipped", "Delivered" };

    int? CurrentUserId() => int.TryParse(User.FindFirstValue(ClaimTypes.NameIdentifier), out var i) ? i : null;

    static OrderOut Map(Order o) => new(o.Id, o.CreatedAt.ToString("yyyy-MM-dd"), o.User?.Name, o.CustomerName, o.Phone,
        o.City, o.Address, o.Note, o.Lines.Select(l => new LineOut(l.ProductId, l.Quantity)).ToList(), o.Total, o.Status);

    // only logged-in users can place an order (register or log in first)
    [HttpPost, Authorize]
    public async Task<IActionResult> Create(CreateOrderDto d)
    {
        if (d.Lines.Count == 0) return BadRequest(new { message = "The cart is empty." });
        if (string.IsNullOrWhiteSpace(d.CustomerName) || string.IsNullOrWhiteSpace(d.Address) || d.Phone.Count(char.IsDigit) < 10)
            return BadRequest(new { message = "Name, a valid phone number and an address are required." });

        var ids = d.Lines.Select(l => l.ProductId).Distinct().ToList();
        var prods = await db.Products.Where(p => ids.Contains(p.Id)).ToDictionaryAsync(p => p.Id);
        var o = new Order
        {
            UserId = CurrentUserId(),
            CustomerName = d.CustomerName.Trim(),
            Phone = d.Phone.Trim(),
            City = d.City,
            Address = d.Address.Trim(),
            Note = d.Note?.Trim() ?? ""
        };
        foreach (var l in d.Lines)
        {
            if (l.Quantity < 1 || !prods.TryGetValue(l.ProductId, out var p)) return BadRequest(new { message = "Invalid product or quantity." });
            o.Lines.Add(new OrderLine { ProductId = p.Id, Quantity = l.Quantity, UnitPrice = p.Price, UnitCost = p.Cost });
        }
        o.Total = o.Lines.Sum(l => l.UnitPrice * l.Quantity);
        db.Orders.Add(o);
        await db.SaveChangesAsync();
        return Ok(new { o.Id });
    }

    // admin: all orders. customer: only their own orders.
    [HttpGet, Authorize]
    public async Task<IActionResult> List()
    {
        var q = db.Orders.Include(o => o.Lines).Include(o => o.User).AsQueryable();
        if (!User.IsInRole("Admin")) { var uid = CurrentUserId(); q = q.Where(o => o.UserId == uid); }
        var list = await q.OrderBy(o => o.Id).ToListAsync();
        return Ok(list.Select(Map));
    }

    [HttpPut("{id}/status"), Authorize(Roles = "Admin")]
    public async Task<IActionResult> SetStatus(int id, StatusDto d)
    {
        if (!Statuses.Contains(d.Status)) return BadRequest(new { message = "Status must be Pending, Shipped or Delivered." });
        var o = await db.Orders.FindAsync(id);
        if (o == null) return NotFound();
        o.Status = d.Status; await db.SaveChangesAsync();
        return NoContent();
    }
}
