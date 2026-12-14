using TohfaApi.Models;

namespace TohfaApi.Data;

public static class Seed
{
    public static void Run(AppDb db)
    {
        var demoUsers = db.Users
            .Where(u => u.Email == "admin@demo.com" || u.Email == "customer@demo.com")
            .ToList();

        if (demoUsers.Count > 0)
        {
            var demoIds = demoUsers.Select(u => u.Id).ToHashSet();
            foreach (var order in db.Orders.Where(o => o.UserId.HasValue && demoIds.Contains(o.UserId.Value)))
                order.UserId = null;

            db.Users.RemoveRange(demoUsers);
            db.SaveChanges();
        }

        if (db.Products.Any()) return;

        db.Products.AddRange(
            new Product { Name = "Blue Snack Bouquet – Best Wishes", Category = "Snack Bouquets", Price = 4000, Cost = 1800, Img = "a",
                Description = "A showpiece bouquet with 15–16 snacks and chocolates, blue roses and fairy lights, wrapped in light blue paper with a silver ribbon.",
                IncludesJson = """[["Chips & snacks",["Lay’s Chips – 3 packets","Cheetos Flamin’ Hot – 1 packet","Jiggles Egg Jelly – 1 packet"]],["Chocolates & toffees",["Dairy Milk Chocolate – 2–3 pieces","Butter Scotch Toffee – 4–5 pieces","Kinder Joy – 1 piece","CupKakes – 1 packet"]],["Decoration",["Blue roses – 5–6 flowers","Baby’s breath (small white flowers)","Silver crown – 1","“Best Wishes” card – 1","“For You” heart tag – 1","Light blue wrapping with silver ribbon","Fairy lights"]]]""" },
            new Product { Name = "Cozy Christmas Gift Box", Category = "Gift Hampers", Price = 5500, Cost = 2500, Img = "b",
                Description = "A burgundy hamper filled with winter treats and cozy things, tied with ribbon and a greeting card.",
                IncludesJson = """[["Treats",["Butter shortbread cookies","Chocolate truffles box"]],["Cozy items",["Soft blanket with ribbon","Wool scarf","Cozy socks","Floral ceramic mug","Cedar & vanilla candle","Hand cream"]],["Decoration",["Burgundy gift box","“Merry Christmas” card","Paper shred filling"]]]""" },
            new Product { Name = "Little Prince Baby Bouquet", Category = "Baby Gifts", Price = 4500, Cost = 2000, Img = "c",
                Description = "A welcome-baby bouquet in blue wrapping with baby essentials and a “Welcome To The World Little Prince” banner.",
                IncludesJson = """[["Baby items",["Baby socks and mittens","Knitted cap","Mini teddy bears","Pacifiers","Diapers"]],["Decoration",["Blue wrapping paper","Welcome banner","Butterfly and ribbon decoration"]]]""" },
            new Product { Name = "Rose & Chocolate Wedding Tray", Category = "Wedding Trays", Price = 6500, Cost = 2900, Img = "d",
                Description = "A golden decorated tray of chocolates, topped with fresh red roses and covered with a soft tulle veil.",
                IncludesJson = """[["Chocolates",["Mars bars","Ferrero Rocher"]],["Decoration",["Gold wire tray with handles","Red roses","Baby’s breath","Tulle veil"]]]""" });
        db.SaveChanges();

        // sample orders (last 7 days) so the admin reports are not empty
        var prods = db.Products.OrderBy(p => p.Id).ToList();
        string[] names = { "Ayesha", "Bilal", "Sana", "Hamza", "Fatima", "Usman", "Noor" };
        string[] areas = { "DHA Phase 5", "Gulshan-e-Iqbal", "Clifton Block 4", "PECHS" };
        for (int i = 0; i < 14; i++)
        {
            int ago = 6 - i / 2;
            var o = new Order
            {
                CreatedAt = DateTime.UtcNow.Date.AddDays(-ago).AddHours(10),
                CustomerName = names[i % 7], Phone = $"0300 12345{10 + i}", City = "Karachi", Address = areas[i % 4],
                Status = ago >= 2 ? "Delivered" : (i % 2 == 1 ? "Shipped" : "Pending"),
                UserId = null
            };
            foreach (var (pi, q) in new[] { ((i * 5) % 4, 1 + i % 2), ((i * 7 + 3) % 4, 1) })
            {
                var p = prods[pi];
                o.Lines.Add(new OrderLine { ProductId = p.Id, Quantity = q, UnitPrice = p.Price, UnitCost = p.Cost });
            }
            o.Total = o.Lines.Sum(l => l.UnitPrice * l.Quantity);
            db.Orders.Add(o);
        }
        db.SaveChanges();
    }
}
