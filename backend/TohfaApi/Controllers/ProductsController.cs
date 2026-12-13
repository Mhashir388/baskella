using System.Text.Json;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TohfaApi.Data;
using TohfaApi.Models;

namespace TohfaApi.Controllers;

[ApiController, Route("api/products")]
public class ProductsController(AppDb db) : ControllerBase
{
    // cost price is only included for admins
    static object Out(Product p, bool admin) => new
    {
        p.Id, p.Category, p.Name, p.Price,
        Cost = admin ? p.Cost : (decimal?)null,
        p.Img, p.Description,
        Includes = JsonSerializer.Deserialize<JsonElement>(p.IncludesJson)
    };

    [HttpGet]
    public async Task<IActionResult> List()
    {
        var admin = User.IsInRole("Admin");
        var list = await db.Products.OrderBy(p => p.Id).ToListAsync();
        return Ok(list.Select(p => Out(p, admin)));
    }

    [HttpPost, Authorize(Roles = "Admin")]
    public async Task<IActionResult> Create(ProductIn d)
    {
        var p = new Product(); Apply(p, d);
        db.Products.Add(p); await db.SaveChangesAsync();
        return Ok(Out(p, true));
    }

    [HttpPut("{id}"), Authorize(Roles = "Admin")]
    public async Task<IActionResult> Update(int id, ProductIn d)
    {
        var p = await db.Products.FindAsync(id);
        if (p == null) return NotFound();
        Apply(p, d); await db.SaveChangesAsync();
        return Ok(Out(p, true));
    }

    [HttpDelete("{id}"), Authorize(Roles = "Admin")]
    public async Task<IActionResult> Delete(int id)
    {
        var p = await db.Products.FindAsync(id);
        if (p == null) return NotFound();
        try { db.Products.Remove(p); await db.SaveChangesAsync(); }
        catch (DbUpdateException) { return Conflict(new { message = "This product is used in orders and cannot be deleted." }); }
        return NoContent();
    }

    static void Apply(Product p, ProductIn d)
    {
        p.Name = d.Name; p.Category = d.Category; p.Price = d.Price; p.Cost = d.Cost;
        p.Img = d.Img; p.Description = d.Description; p.IncludesJson = d.IncludesJson ?? "[]";
    }
}
