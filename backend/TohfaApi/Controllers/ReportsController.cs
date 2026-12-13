using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TohfaApi.Data;

namespace TohfaApi.Controllers;

[ApiController, Route("api/reports"), Authorize(Roles = "Admin")]
public class ReportsController(AppDb db) : ControllerBase
{
    // computed in memory (fine for a small shop; SQLite cannot SUM decimals in SQL)
    [HttpGet("summary")]
    public async Task<IActionResult> Summary()
    {
        var all = await db.Orders.Include(o => o.Lines).ThenInclude(l => l.Product).ToListAsync();
        var today = DateTime.UtcNow.Date;
        var week = all.Where(o => o.CreatedAt.Date >= today.AddDays(-6)).ToList();
        var td = all.Where(o => o.CreatedAt.Date == today).ToList();
        var lines = week.SelectMany(o => o.Lines).ToList();
        var revenue = week.Sum(o => o.Total);
        return Ok(new
        {
            revenue,
            profit = lines.Sum(l => (l.UnitPrice - l.UnitCost) * l.Quantity),
            ordersToday = td.Count,
            customersToday = td.Select(o => o.Phone).Distinct().Count(),
            averageOrder = week.Count == 0 ? 0 : Math.Round(revenue / week.Count),
            pending = all.Count(o => o.Status == "Pending"),
            daily = Enumerable.Range(0, 7).Select(i => today.AddDays(i - 6))
                .Select(d => new { date = d.ToString("yyyy-MM-dd"), revenue = week.Where(o => o.CreatedAt.Date == d).Sum(o => o.Total) }),
            byCategory = lines.GroupBy(l => l.Product!.Category)
                .Select(g => new { category = g.Key, revenue = g.Sum(l => l.UnitPrice * l.Quantity) }),
            topProducts = lines.GroupBy(l => l.Product!.Name)
                .Select(g => new { name = g.Key, sold = g.Sum(l => l.Quantity) }).OrderByDescending(x => x.sold).Take(5)
        });
    }
}
