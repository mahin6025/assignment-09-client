# PizzaHub — Pizza Ordering & Delivery Platform

PizzaHub is a complete, role-based pizza ordering and delivery platform. Customers discover local pizza shops, browse menus, and place orders. Vendors (restaurants) publish menu items and manage incoming orders. Admins manage users, review menu items, and monitor platform transactions.

## Live Website

- **Live Site:** https://assignment-09-client-seven.vercel.app

## Repositories

- **Client Repository:** https://github.com/mahin6025/assignment-09-client
- **Server Repository:** https://github.com/mahin6025/assignment-09-server

## Admin Credentials

- **Admin Email:** `admin@pizzahub.com` (replace with your admin email)
- **Admin Password:** `Admin@123` (replace with your admin password)

## Important Features

### Authentication & Authorization

- Better Auth with email/password and Google (GitHub) OAuth
- Role-based access: Customer, Vendor, Admin
- JWT token verification with role-based middleware on the Express backend
- Protected dashboard routes with role verification (frontend + server)
- Admin accounts cannot be created through public registration

### Public Pages

- Home page with banner, featured menu items, pizza categories, "Why Choose PizzaHub?", and additional dynamic sections
- Browse Menu with search, category filter, location filter, and price sorting (low to high / high to low)
- Item Details page (`/menu/[id]`) with multiple details and order form
- Sign In / Sign Up pages

### Customer Features

- Browse, search, and filter approved menu items
- View item details and place orders with delivery date, delivery address, and special instructions
- Customer Dashboard: Overview (total, pending, accepted, rejected orders) and My Orders
- Cancel pending orders

### Vendor Features

- Vendor Dashboard: Overview, My Menu Items, Add Menu Item, Customer Orders, Subscription
- Add menu items with ImgBB image upload (saved as `pending` until admin approval)
- Manage own menu items (view, update, delete, availability)
- Accept or reject customer orders
- Premium subscription via Stripe Checkout
- Free plan: max 3 active items; Premium: unlimited active items

### Admin Features

- Admin Dashboard: Overview with statistics
- Manage Users (view all users, search, filter by role)
- Manage Menu Items (approve / reject / delete submitted items)
- Transactions (view all vendor subscription payments)
- Only approved and active items appear on the public Browse Menu

### Payment System

- Stripe Checkout for vendor Premium subscriptions
- Payment verification with Stripe webhooks
- Transactions saved in the `transactions` collection only after verified payment
- Premium status updated only after verified payment confirmation

### Additional Features

- Toast notifications for success and error (no browser `alert()`)
- Loading states and empty states
- Responsive design for mobile, tablet, and desktop
- Custom 404 page and error handling
- Image upload via ImgBB
- Framer Motion / Motion animations on homepage sections

## Technology Stack (npm packages used)

### Frontend (Client)

- Next.js (App Router, JavaScript/JSX)
- Better Auth (`better-auth`, `@better-auth/mongo-adapter`)
- MongoDB driver (`mongodb`)
- React Hot Toast (`react-hot-toast`)
- Tailwind CSS
- Framer Motion / Motion
- Stripe (`stripe` for checkout session creation)

### Backend (Server)

- Express.js
- MongoDB driver (`mongodb`)
- `dotenv`
- `cors`
- `jose` (JWT verification via JWKS)
- `stripe`

### Database

- MongoDB Atlas

### Third-Party Services

- Better Auth (authentication)
- Stripe Checkout (vendor subscription payments)
- ImgBB (menu item image hosting)
- GitHub OAuth (social login)

## Installation Steps

### 1. Clone the repositories

```bash
git clone https://github.com/mahin6025/assignment-09-client.git
git clone https://github.com/mahin6025/assignment-09-server.git
```
