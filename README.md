# Craftlyn Studio — E-Commerce Web Store

A full-stack custom patches & keychains web store for **Craftlyn Studio**, built with Next.js, Prisma, and SQLite.

## Features

### Customer Storefront
- Landing page with hero, stats, product categories, gallery, and quote form
- Product catalog with category filtering
- Product detail pages with image gallery, variations, quantity selector
- Shopping cart and checkout flow
- Order confirmation
- Customer reviews (moderated before display)
- Free quote request form

### Admin Panel (`/admin`)
- **Dashboard** — revenue, order stats, recent orders
- **Products** — add/edit/delete products with images, variations, and pricing
- **Orders** — view orders, update status (Pending → Shipped → Delivered)
- **Reviews** — approve/unapprove/delete customer reviews
- **Quote Requests** — manage incoming quote inquiries

## Getting Started

### Prerequisites
- Node.js 18+
- npm

### Setup

```bash
npm install
npm run db:setup
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the store.

### Admin Login

- URL: [http://localhost:3000/admin](http://localhost:3000/admin)
- Email: `admin@craftlynstudio.com`
- Password: `admin123`

Change credentials in `.env` before deploying to production.

## Environment Variables

```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="your-secret-key"
ADMIN_EMAIL="admin@craftlynstudio.com"
ADMIN_PASSWORD="admin123"
ADMIN_NAME="Craftlyn Admin"
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run db:migrate` | Run database migrations |
| `npm run db:seed` | Seed admin, categories, and import Etsy products |
| `npm run import:etsy` | Re-sync products from CraftlynStudio Etsy shop |
| `npm run db:setup` | Migrate + seed |

## Tech Stack

- **Next.js 16** (App Router)
- **Prisma 6** + SQLite
- **Tailwind CSS 4**
- **JWT** session auth for admin

## Production Notes

- Switch `DATABASE_URL` to PostgreSQL for production
- Set a strong `JWT_SECRET`
- Change default admin password
- Add payment integration (Stripe) as needed
- Replace seed product images with real Etsy/Craftlyn photos via admin panel

Products are automatically imported from the [CraftlynStudio Etsy shop RSS feed](https://www.etsy.com/shop/CraftlynStudio/rss). Use **Admin → Products → Sync from Etsy** to refresh listings and images.

## Contact

Craftlyn Studio — craftlynstudio@gmail.com | +1 469 754 1570
