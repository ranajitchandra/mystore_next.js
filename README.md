# MyStore

[Live Demo](https://mystore-tau-ashy.vercel.app)

A modern **Next.js 15** simple e-commerce platform with MongoDB, NextAuth.js authentication, Cloudinary image uploads, TailwindCSS styling, and SweetAlert2 alerts. Users can browse products, view details, and authenticated users can add new products.

---

## Features

### Public
- Landing Page with:
  - Navbar
  - Hero section
  - Product Highlights
  - Footer
- Product List Page (`/products`)
- Product Details Page (`/products/[id]`)

### Authentication
- Registration (`/register`) and Login (`/login`) using NextAuth.js credentials
- Protected pages for logged-in users only (`/dashboard/add-product`)
- SweetAlert2 for alerts and confirmations

### Product Management
- Add products with image upload (Cloudinary)
- Product data stored in **MongoDB**

### UI & Styling
- TailwindCSS v4 for responsive design
- Lucide-react icons
- SweetAlert2 for user-friendly alerts

---

## Tech Stack

- Next.js 15 (App Router)
- React 19
- MongoDB (Atlas)
- NextAuth.js
- Cloudinary
- TailwindCSS
- Lucide-react
- SweetAlert2

---

## ENV

- MONGODB_URI=your-mongodb-connection-string
- NEXTAUTH_URL=http://localhost:3000
- NEXTAUTH_SECRET=your-nextauth-secret
- CLOUDINARY_CLOUD_NAME=your-cloud-name
- CLOUDINARY_API_KEY=your-cloudinary-api-key
- CLOUDINARY_API_SECRET=your-cloudinary-api-secret


