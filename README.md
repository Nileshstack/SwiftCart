# Campus Delivery System 🚚

A simple on-campus item delivery system built using **Next.js**, **Tailwind CSS**, and **ShadCN UI**.  
This project focuses on logistics flow, delivery partner assignment, and order tracking within a college campus.

## 🚀 Live Website
[Visit the live site](https://swift-cart-ashy.vercel.app/)
---

## ✨ Features

### 📦 Items
- View all available items for delivery
- See item details like category and pickup location
- Select drop location and quantity
- Create a delivery request

### 🚚 Orders & Tracking
- View all delivery requests
- Track pickup and drop locations
- See assigned delivery partner
- Track order status (Requested → Assigned → Picked Up → Delivered)
- Manually advance order status

### 👥 Delivery Partners
- View all delivery partners
- See availability (Available / Busy)
- View currently assigned order (if any)

### 🧭 Navigation
- Easy navigation between Items, Orders, and Partners
- Responsive header and footer layout

---

## 🧠 Delivery Partner Assignment Logic

When a delivery request is created:
- The system automatically assigns an available delivery partner
- Partner selection is based on:
  - Availability
  - Carrying capacity
  - Fragile item handling capability
- Once assigned, the partner becomes unavailable until the order is delivered

---

## 🛠 Tech Stack

- **Framework:** Next.js (App Router)
- **Styling:** Tailwind CSS
- **UI Components:** ShadCN UI
- **State Management:** React Context + custom store
- **Notifications:** Sonner (Toast notifications)
- **Deployment:** Vercel

---

## 📱 Responsive Design

- Mobile-first layout
- Responsive grids for tablets and desktops
- Clean, modern UI with light/dark theme support readiness

---

## 🚀 Getting Started (Local Setup)

```bash
git clone <https://github.com/Nileshstack/SwiftCart.git>
cd SwiftCart
npm install
npm run dev
