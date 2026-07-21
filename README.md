# Mini ERP + CRM Operations Portal

## Overview

This project is a Full Stack Mini ERP + CRM Operations Portal developed using React, Node.js, Express, TypeScript and PostgreSQL.

It includes authentication, customer management, product management, inventory management and sales challan generation.

---

# Tech Stack

## Frontend

- React
- TypeScript
- Vite
- Axios

## Backend

- Node.js
- Express.js
- TypeScript
- Prisma ORM
- PostgreSQL (Neon)

---

# Features

## Authentication

- JWT Login
- Role Based Access
- Admin
- Sales
- Warehouse
- Accounts

## Customer Module

- Add Customer
- Update Customer
- Delete Customer
- Search Customer

## Product Module

- Add Product
- Update Product
- Delete Product

## Inventory Module

- Stock IN
- Stock OUT
- Stock Movement Log

## Sales Challan

- Auto Challan Number
- Draft & Confirmed Status
- Stock Validation
- Prevent Negative Stock

---

# Backend API

POST /auth/login

GET /customers

POST /customers

GET /products

POST /products

POST /stock

POST /challans

GET /challans

---

# Local Setup

## Backend

```bash
cd backend
npm install
npm run dev
```

## Frontend

```bash
cd frontend
npm install
npm run dev
```

---

# Test Login Credentials

## Admin

Email

admin@erp.com

Password

admin123

## Sales

sales@erp.com

Password

admin123

## Warehouse

warehouse@erp.com

Password

admin123

## Accounts

accounts@erp.com

Password

admin123

---

# Database

Neon PostgreSQL

Prisma ORM

---

# Live Backend

https://mini-erp-crm.onrender.com

---

# GitHub Repository

https://github.com/rishikathakre06/mini-erp-crm