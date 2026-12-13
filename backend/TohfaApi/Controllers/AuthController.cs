using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using TohfaApi.Data;
using TohfaApi.Models;

namespace TohfaApi.Controllers;

public record RegisterDto(string Name, string Email, string Password);

[ApiController, Route("api/auth")]
public class AuthController(AppDb db, IConfiguration cfg) : ControllerBase
{
    // new customer account; the customer is logged in right away
    [HttpPost("register")]
    public async Task<IActionResult> Register(RegisterDto d)
    {
        var email = (d.Email ?? "").Trim().ToLower();
        if (string.IsNullOrWhiteSpace(d.Name) || !email.Contains('@') || (d.Password ?? "").Length < 6)
            return BadRequest(new { message = "Enter your name, a valid email and a password of at least 6 characters." });
        if (await db.Users.AnyAsync(x => x.Email == email))
            return Conflict(new { message = "This email is already registered. Please log in." });

        var u = new User { Name = d.Name.Trim(), Email = email, PasswordHash = BCrypt.Net.BCrypt.HashPassword(d.Password), Role = "Customer" };
        db.Users.Add(u);
        await db.SaveChangesAsync();
        return Ok(MakeToken(u));
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login(LoginDto d)
    {
        var email = (d.Email ?? "").Trim().ToLower();
        var u = await db.Users.FirstOrDefaultAsync(x => x.Email == email);
        if (u == null || !BCrypt.Net.BCrypt.Verify(d.Password ?? "", u.PasswordHash))
            return Unauthorized(new { message = "Invalid email or password." });
        return Ok(MakeToken(u));
    }

    // the session length comes from appsettings.json -> Jwt:ExpiryMinutes (default 30)
    object MakeToken(User u)
    {
        var expires = DateTime.UtcNow.AddMinutes(cfg.GetValue("Jwt:ExpiryMinutes", 30));
        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(cfg["Jwt:Key"]!));
        var token = new JwtSecurityToken(
            issuer: cfg["Jwt:Issuer"], audience: cfg["Jwt:Issuer"],
            claims: new[] {
                new Claim(ClaimTypes.NameIdentifier, u.Id.ToString()),
                new Claim(ClaimTypes.Name, u.Name),
                new Claim(ClaimTypes.Role, u.Role) },
            expires: expires,
            signingCredentials: new SigningCredentials(key, SecurityAlgorithms.HmacSha256));
        return new { token = new JwtSecurityTokenHandler().WriteToken(token), name = u.Name, role = u.Role, expiresAt = expires };
    }
}
