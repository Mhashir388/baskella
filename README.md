# Tohfa – Gift Packaging Store (React + ASP.NET Core Web API)

```
tohfa-fullstack/
├── README.md
├── .gitignore
├── frontend/                  React 18 + Vite
│   ├── index.html
│   ├── package.json           (three is pinned to 0.128.0 on purpose)
│   ├── vite.config.js
│   ├── .env.example           API address
│   └── src/
│       ├── main.jsx           entry point
│       ├── App.jsx            routing, cart/user/orders state, API wiring
│       ├── api.js             every call to the backend
│       ├── styles.css
│       ├── assets/            product photos + images.js
│       ├── lib/react.js       shortcuts: h (createElement), F (Fragment), hooks
│       ├── data/              constants.js (categories, social links), products.js
│       ├── utils/format.js    rs() price format, day() date helper
│       ├── hooks/useHash.js   page routing from the URL hash
│       ├── effects/ripple.js  button click ripple
│       ├── components/        Header, Footer, Hero3D, ProductCard, Scroll (arrows),
│       │                      Social, Banner, Section, PageInfo, Loader (rider + gift box)
│       └── pages/             Home, Shop, Product, Cart, Checkout, Account, Admin,
│                              About, Faqs, Contact
└── backend/TohfaApi/          ASP.NET Core 8 Web API + EF Core (SQLite) + JWT
    ├── TohfaApi.csproj
    ├── Program.cs             setup: DB, JWT, CORS, Swagger
    ├── appsettings.json       DB connection, JWT key, allowed origins
    ├── Models/                Entities.cs (User, Product, Order, OrderLine), Dtos.cs
    ├── Data/                  AppDb.cs (DbContext), Seed.cs (demo data)
    └── Controllers/           Auth, Products, Orders, Reports
```

## Run it

You need: .NET 8 SDK and Node.js 18+.

1. Backend (terminal 1)
   ```
   cd backend/TohfaApi
   dotnet run
   ```
   API: http://localhost:5080  ·  Swagger (test page): http://localhost:5080/swagger
   The database file `tohfa.db` and demo data are created automatically on first run.

2. Frontend (terminal 2)
   ```
   cd frontend
   cp .env.example .env
   npm install
   npm run dev
   ```
   Open http://localhost:5173

## Demo logins
| Role     | Email              | Password    |
|----------|--------------------|-------------|
| Admin    | admin@demo.com     | admin123    |
| Customer | customer@demo.com  | customer123 |

## API
| Method | Endpoint                    | Who            | What |
|--------|-----------------------------|----------------|------|
| POST   | /api/auth/login             | everyone       | returns JWT token, name, role |
| GET    | /api/products               | everyone       | product list (cost price only for admin) |
| POST/PUT/DELETE | /api/products[/id] | admin          | add, edit, delete product |
| POST   | /api/orders                 | guest/customer | place an order (name, phone, city, address, note, lines) |
| GET    | /api/orders                 | logged in      | admin: all orders, customer: own orders |
| PUT    | /api/orders/{id}/status     | admin          | Pending / Shipped / Delivered |
| GET    | /api/reports/summary        | admin          | revenue, profit, daily sales, category split, best sellers |

## Before going live
- Change `Jwt:Key` in `appsettings.json` to a long random secret (or use `dotnet user-secrets`).
- Add your real site address to `Cors:Origins`; set `VITE_API_URL` to the API address in the frontend `.env`.
- Replace the demo passwords (they are hashed with BCrypt in `Data/Seed.cs`).
- SQL Server instead of SQLite: replace the `Microsoft.EntityFrameworkCore.Sqlite` package with `Microsoft.EntityFrameworkCore.SqlServer`, use `UseSqlServer(...)` in `Program.cs` and change the connection string.
- Change the Instagram/Facebook links (`IG`, `FB`) near the top of `frontend/src/App.jsx`.

## Not done yet
- Admin screens for adding/editing products in the UI (the API endpoints already exist).
- Online payment (JazzCash / Easypaisa / card). Orders are cash on delivery.
- The Admin dashboard still calculates its charts in the browser from `/api/orders`; `/api/reports/summary` is ready if you prefer server-side numbers.
- The components are written with `h(...)` (React.createElement) instead of JSX. They are normal React components; converting them to JSX is optional.
