# Restaurant Order Management API

A RESTful API for managing restaurant menus and customer orders built with Node.js, Express, and MongoDB.

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Running the Server](#running-the-server)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [Environment Variables](#environment-variables)

---

## 🎯 Project Overview

This API enables:

- **Restaurant Admins** to manage menu items (CRUD operations)
- **Customers** to place and track orders
- **Kitchen Staff** to update order status and manage order workflow

The API follows REST conventions and uses MongoDB for data persistence.

---

## 🛠 Tech Stack

- **Runtime:** Node.js (v18+)
- **Framework:** Express.js
- **Database:** MongoDB (Atlas)
- **Package Manager:** npm
- **Development:** Nodemon (auto-reload on changes)
- **API Testing:** Postman

---

## 📦 Installation

### Prerequisites

- Node.js v18 or higher
- npm installed
- MongoDB Atlas account (or local MongoDB)

### Steps

1. **Clone the repository**

```bash
git clone <repository-url>
cd Basic-Restaurant-API
```

2. **Install dependencies**

```bash
npm install
```

3. **Create `.env` file** in the project root

```bash
PORT=8000
MONGODB_URL=mongodb+srv://username:password@cluster.mongodb.net/database-name
```

Replace with your actual MongoDB connection string.

4. **Verify the installation**

```bash
npm start
```

You should see:

```
Server is running on port 8000
MongoDB Connected
```

---

## 🚀 Running the Server

### Production Mode

```bash
npm start
```

### Development Mode (with auto-reload)

```bash
npx nodemon server.js
```

The API will be available at `http://localhost:8000`

---

## 📚 API Documentation

### Base URL

```
http://localhost:8000/api
```

---

## 🍽️ Menu Management Endpoints

### 1. Create Menu Item

```
POST /api/menu
```

**Request Body:**

```json
{
  "name": "Jollof Rice",
  "price": 2500,
  "category": "Jollof",
  "ingredients": ["Rice", "Tomato", "Pepper"],
  "available": true
}
```

**Response (201 Created):**

```json
{
  "message": "Menu Item created successfully",
  "data": {
    "_id": "60d5ec49c1234567890abcde",
    "name": "Jollof Rice",
    "price": 2500,
    "category": "Jollof",
    "ingredients": ["Rice", "Tomato", "Pepper"],
    "available": true,
    "createdAt": "2026-05-15T12:00:00Z"
  }
}
```

---

### 2. Get All Menu Items

```
GET /api/menu
```

**Optional Query Parameters:**

- `?available=true` - Get only available items
- `?available=false` - Get only unavailable items

**Example:**

```
GET /api/menu?available=true
```

**Response (200 OK):**

```json
{
  "message": "Menu Items retrieved successfully",
  "count": 2,
  "data": [
    {
      "_id": "60d5ec49c1234567890abcde",
      "name": "Jollof Rice",
      "price": 2500,
      "category": "Jollof",
      "available": true,
      "createdAt": "2026-05-15T12:00:00Z"
    }
  ]
}
```

---

### 3. Get Single Menu Item

```
GET /api/menu/:id
```

**Example:**

```
GET /api/menu/60d5ec49c1234567890abcde
```

**Response (200 OK):**

```json
{
  "message": "Menu item retrieved successfully",
  "data": {
    "_id": "60d5ec49c1234567890abcde",
    "name": "Jollof Rice",
    "price": 2500,
    "category": "Jollof",
    "available": true,
    "createdAt": "2026-05-15T12:00:00Z"
  }
}
```

**Response (404 Not Found):**

```json
{
  "message": "Menu Item not found"
}
```

---

### 4. Update Menu Item

```
PATCH /api/menu/:id
```

**Request Body (all fields optional):**

```json
{
  "name": "Fried Jollof Rice",
  "price": 3000,
  "available": false
}
```

**Response (200 OK):**

```json
{
  "message": "Menu item updated successfully",
  "data": {
    "_id": "60d5ec49c1234567890abcde",
    "name": "Fried Jollof Rice",
    "price": 3000,
    "category": "Jollof",
    "available": false,
    "createdAt": "2026-05-15T12:00:00Z"
  }
}
```

---

### 5. Delete Menu Item

```
DELETE /api/menu/:id
```

**Example:**

```
DELETE /api/menu/60d5ec49c1234567890abcde
```

**Response (200 OK):**

```json
{
  "message": "Menu item deleted successfully",
  "data": {
    "_id": "60d5ec49c1234567890abcde",
    "name": "Jollof Rice",
    "price": 2500,
    "category": "Jollof",
    "available": true,
    "createdAt": "2026-05-15T12:00:00Z"
  }
}
```

---

## 📦 Order Management Endpoints

### 1. Place New Order

```
POST /api/orders
```

**Request Body:**

```json
{
  "customerName": "John Doe",
  "customerPhone": "+2349035095123",
  "items": [
    {
      "menuItemId": "60d5ec49c1234567890abcde",
      "quantity": 2
    }
  ]
}
```

**Response (201 Created):**

```json
{
  "message": "Order placed successfully",
  "data": {
    "_id": "60d5ec49c1234567890abcdf",
    "customerName": "John Doe",
    "customerPhone": "+2349035095123",
    "items": [
      {
        "menuItemId": "60d5ec49c1234567890abcde",
        "name": "Jollof Rice",
        "quantity": 2,
        "price": 2500
      }
    ],
    "totalAmount": 5000,
    "status": "pending",
    "createdAt": "2026-05-15T12:30:00Z",
    "updatedAt": "2026-05-15T12:30:00Z"
  }
}
```

---

### 2. Get All Orders

```
GET /api/orders
```

**Optional Query Parameters:**

- `?status=pending` - Filter by status (pending, preparing, ready, completed, cancelled)
- `?customer=John` - Filter by customer name (case-insensitive partial match)

**Examples:**

```
GET /api/orders?status=pending
GET /api/orders?customer=John
GET /api/orders?status=preparing&customer=Jane
```

**Response (200 OK):**

```json
{
  "message": "Orders retrieved successfully",
  "count": 1,
  "data": [
    {
      "_id": "60d5ec49c1234567890abcdf",
      "customerName": "John Doe",
      "customerPhone": "+2349035095123",
      "items": [...],
      "totalAmount": 5000,
      "status": "pending",
      "createdAt": "2026-05-15T12:30:00Z",
      "updatedAt": "2026-05-15T12:30:00Z"
    }
  ]
}
```

---

### 3. Get Single Order

```
GET /api/orders/:id
```

**Example:**

```
GET /api/orders/60d5ec49c1234567890abcdf
```

**Response (200 OK):**

```json
{
  "message": "Order retrieved successfully",
  "data": {
    "_id": "60d5ec49c1234567890abcdf",
    "customerName": "John Doe",
    "customerPhone": "+2349035095123",
    "items": [...],
    "totalAmount": 5000,
    "status": "pending",
    "createdAt": "2026-05-15T12:30:00Z",
    "updatedAt": "2026-05-15T12:30:00Z"
  }
}
```

---

### 4. Update Order Status

```
PATCH /api/orders/:id/status
```

**Valid Status Values:** `pending`, `preparing`, `ready`, `completed`, `cancelled`

**Request Body:**

```json
{
  "status": "preparing"
}
```

**Response (200 OK):**

```json
{
  "message": "Order status updated successfully",
  "data": {
    "_id": "60d5ec49c1234567890abcdf",
    "customerName": "John Doe",
    "status": "preparing",
    "updatedAt": "2026-05-15T12:45:00Z"
  }
}
```

**Response (400 Bad Request - Invalid Status):**

```json
{
  "message": "Invalid status. Must be one of: pending, preparing, ready, completed, cancelled"
}
```

---

### 5. Cancel Order

```
DELETE /api/orders/:id
```

**Example:**

```
DELETE /api/orders/60d5ec49c1234567890abcdf
```

**Response (200 OK):**

```json
{
  "message": "Order cancelled successfully",
  "data": {
    "_id": "60d5ec49c1234567890abcdf",
    "customerName": "John Doe",
    "status": "cancelled",
    "updatedAt": "2026-05-15T12:50:00Z"
  }
}
```

---

## 📁 Project Structure

```
restaurant-api/
├── models/
│   ├── MenuItem.js          # Menu item schema
│   └── Order.js              # Order schema
├── controllers/
│   ├── menuController.js     # Menu CRUD logic
│   └── orderController.js    # Order logic
├── routes/
│   ├── menuRoutes.js         # Menu endpoints
│   └── orderRoutes.js        # Order endpoints
├── .env                      # Environment variables (not in git)
├── .gitignore               # Git ignore file
├── package.json             # Dependencies
├── README.md                # This file
└── server.js                # Main server file
```

---

## ⚙️ Environment Variables

Create a `.env` file in the project root:

```env
PORT=8000
MONGODB_URL=mongodb+srv://username:password@cluster0.mongodb.net/restaurant-db
```

**Variables:**

- `PORT` - Server port (default: 8000)
- `MONGODB_URL` - MongoDB connection string (required)

---

## ✅ Validation Rules

### Menu Item

| Field         | Rule                                    | Error Message                        |
| ------------- | --------------------------------------- | ------------------------------------ |
| `name`        | Required, min 3 chars                   | "Name must be at least 3 characters" |
| `price`       | Required, > 0                           | "Price must be greater than 0"       |
| `category`    | One of: Soups, Swallow, Jollof, Dessert | "Invalid category"                   |
| `ingredients` | Array of strings                        | -                                    |
| `available`   | Boolean                                 | -                                    |

### Order

| Field           | Rule                  | Error Message                          |
| --------------- | --------------------- | -------------------------------------- |
| `customerName`  | Required, min 2 chars | "Valid customer name required"         |
| `customerPhone` | Required              | -                                      |
| `items`         | Array with ≥ 1 item   | "Order must contain at least one item" |
| `quantity`      | Minimum 1             | "Quantity must be at least 1"          |

---

## 🧪 Testing with Postman

1. Download Postman: https://www.postman.com/downloads/
2. Start your server: `npm start`
3. Create a new request:
   - Method: POST
   - URL: `http://localhost:8000/api/menu`
   - Body (raw JSON):
   ```json
   {
     "name": "Soup",
     "price": 1500,
     "category": "Soups",
     "ingredients": ["Water", "Salt"],
     "available": true
   }
   ```
4. Click **Send** and verify the response

---

## 📝 Validation & Error Handling

All endpoints include:

- ✅ Input validation against schema
- ✅ Proper HTTP status codes (201, 200, 400, 404, 500)
- ✅ Descriptive error messages
- ✅ Try-catch error handling

---

## 🚀 Future Enhancements

- [ ] Authentication & authorization
- [ ] Role-based access control (admin, customer, staff)
- [ ] Order history pagination
- [ ] Image upload for menu items
- [ ] Real-time order notifications
- [ ] Unit and integration tests
- [ ] API rate limiting
- [ ] Order analytics and reports

---

## 📧 Support

For issues or questions, create an issue in the repository.

---

**Happy Coding! 🎉**
