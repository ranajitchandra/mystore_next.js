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


## Setup & Installation

1. **Clone the repository**
```bash
git clone https://github.com/ranajitchandra/mystore_next.js
cd nextapp

npm install

## SETUP ENV

- MONGODB_URI=your-mongodb-connection-string
- NEXTAUTH_URL=http://localhost:3000
- NEXTAUTH_SECRET=your-nextauth-secret
- CLOUDINARY_CLOUD_NAME=your-cloud-name
- CLOUDINARY_API_KEY=your-cloudinary-api-key
- CLOUDINARY_API_SECRET=your-cloudinary-api-secret

npm run dev


## Routes Summary
- Route	Access	Description

/	Public	Landing page with hero, highlights, and Navbar
/products	Public	Product listing page
/products/[id]	Public	Product details page
/register	Public	User registration
/login	Public	User login
/dashboard/add-product	Protected	Add new product (requires login)
/dashboard/...	Protected/Admin	Dashboard pages for admin/tutor (if implemented)


