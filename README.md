# Verdant — Everyday Commerce

A responsive React e-commerce storefront inspired by the convenience and breadth of Flipkart, with an original warm-white and dark-green visual identity. Built with React + Vite on the frontend and Express.js on the backend.

## Features
- Responsive desktop, tablet and mobile storefront
- Product discovery, category filters, search and sorting
- Product cards with ratings, discount labels and wishlist
- Interactive shopping bag with quantity controls and subtotal
- Warm ivory surfaces, forest-green accents and editorial product styling
- Express REST API for health, products and order submission
- Vite development proxy connecting the frontend to Express

## Run locally
Requirements: Node.js 18+

```bash
npm install
npm --prefix client install
npm --prefix server install
npm run dev
```

Frontend: http://localhost:5173  
Express API: http://localhost:5000/api/health  
Products API: http://localhost:5000/api/products

## Production build
```bash
npm run build
npm start
```

The checkout is currently a UI demo. Connect a payment provider and persistent database before accepting real orders. Product photography is loaded from Unsplash.
