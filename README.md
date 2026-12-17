# Kypson Mini RFQ Desk — MERN Stack

A simple Request for Quotation (RFQ) desk built with MongoDB, Express, React and Node.js.

## Features
- Five seeded packaging products
- Raise an RFQ for a product
- View all RFQs and quote counts
- Submit supplier quotes
- Quotes sorted by unit price (lowest first)
- Cheapest quote marked **Best Price**
- Client- and server-side validation
- MongoDB persistence

## Requirements
- Node.js 18+
- npm
- MongoDB local installation or MongoDB Atlas connection string

## 1. Configure environment
Create `server/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/kypson_intern
CLIENT_URL=http://localhost:5173
```

## 2. Install dependencies
From the project root:

```bash
npm install
npm install --prefix server
npm install --prefix client
```

## 3. Start MongoDB
Start your local MongoDB service, or use a MongoDB Atlas URI in `server/.env`.

## 4. Run the app
From the project root:

```bash
npm run dev
```

Frontend: http://localhost:5173  
Backend API: http://localhost:5000/api

The server automatically seeds the five required products when the products collection is empty.

## 5. Production build
```bash
npm run build
npm start
```

## API endpoints
Base URL: `http://localhost:5000/api`

| Method | Endpoint | Purpose | Request / Notes |
|---|---|---|---|
| `GET` | `/api/health` | Health check | Returns `{ "status": "ok" }` |
| `GET` | `/api/products` | List products | Returns the 5 seeded products sorted by name |
| `GET` | `/api/rfqs` | List RFQs with product and quote count | Sorted newest first |
| `POST` | `/api/rfqs` | Create an RFQ | Body: `{ productId, buyerName, quantity, deliveryCity, notes? }` |
| `GET` | `/api/rfqs/:id` | RFQ details and price-sorted quotes | Quotes sorted by `unitPrice` ascending |
| `POST` | `/api/rfqs/:id/quotes` | Add a supplier quote | Body: `{ supplierName, unitPrice, deliveryDays }` |

## Assignment test flow
1. Open the products page and confirm five products are shown.
2. Raise an RFQ for Corrugated Boxes, quantity 5000, city Pune.
3. Open the created RFQ.
4. Add PackWell — ₹12.50 — 7 days.
5. Add BoxMart — ₹11.20 — 10 days.
6. BoxMart should appear first with the **Best Price** label.
7. Refresh the page; the data remains stored in MongoDB.

## Data model
The app uses three MongoDB collections corresponding to the assignment's products, rfqs and quotes tables. References are stored using MongoDB ObjectIds. No login, payments, orders, uploads or admin panel are included.
