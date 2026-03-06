# Professional MERN E-Commerce (Stripe + Tailwind)

Portfolio-ready full-stack e-commerce project:
- JWT auth + role based admin
- Stripe Checkout session payments (test mode)
- Advanced product system (search/filter/sort/pagination)
- Responsive Tailwind UI + dark mode + toasts + skeleton loading

## Updated Folder Structure

```txt
backend/src/
  config/      controllers/    middleware/   models/
  routes/      seed/           utils/        app.js server.js

frontend/src/
  api/         components/     context/      hooks/
  pages/       routes/         styles/       App.jsx main.jsx
```

## Create These Files

### `backend/.env`
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/mern_ecommerce
JWT_SECRET=replace_with_long_random_secret
CLIENT_URL=http://localhost:5173
STRIPE_SECRET_KEY=your_stripe_secret_key
```

### `frontend/.env`
```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
```

## Install and Run

From project root:

```bash
npm install
npm run install-all
npm run dev
```

Frontend: `http://localhost:5173`  
Backend: `http://localhost:5000`

## Product Seed Script (25 Clothing Products)

Create sample data:

```bash
cd backend
npm run seed:products
```

This inserts 25 realistic products across:
- T-Shirts
- Hoodies
- Pants
- Shirts
- Jackets

Each product contains:
- `name`, `category`, `price`, `discountPrice`
- `images` (3 URLs)
- `description`, `detailedDescription`
- `sizes`, `colors`
- `countInStock`
- `rating`, `numReviews`, `reviews`
- `isBestSeller`, `createdAt`

## Admin Dashboard

Admin dashboard already exists.

Access:
1. Open `/admin/login`
2. Login with an admin account
3. Manage products, orders, users

Create default admin user:

```bash
cd backend
npm run seed:admin
```

Default credentials:
- Email: `admin@example.com`
- Password: `Admin@123`

Make any user admin (MongoDB shell):
```js
db.users.updateOne({ email: "user@email.com" }, { $set: { role: "admin" } })
```

## Order & Payment Status

Order model now supports:
- `paymentStatus`: `Pending | Paid | Failed`
- `orderStatus`: `Processing | Shipped | Delivered`

Displayed in:
- User order history
- Admin orders page (including Stripe payment status)

## Vercel Deployment Ready Notes

- No hardcoded API host in frontend code.
- Frontend uses `VITE_API_BASE_URL`.
- Backend CORS uses `CLIENT_URL`.
- Build command:
  - `npm run build --prefix frontend`

Set environment variables in Vercel dashboard for production.
