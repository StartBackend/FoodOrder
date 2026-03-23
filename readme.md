
## 📁 Project Structure

```
├── routes/
│   ├── userRoute.js
│   ├── foodRoute.js
│   └── cartRoute.js
├── controllers/
│   ├── userController.js
│   ├── foodController.js
│   └── cartController.js
├── middleware/
│   └── authMiddleware.js
└── server.js
```

---

# 📡 API Endpoints

### 🔐 Auth — `/api/user`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/user/register` | ❌ | Register a new user |
| POST | `/api/user/login` | ❌ | Login and receive JWT token |

---

#### `POST /api/user/register`

Register a new user account.

**Request Body**
```json
{
  "name": "Arijit Kar",
  "email": "arijit@example.com",
  "password": "yourpassword"
}
```

**Response**
```json
{
  "success": true,
  "token": "<jwt_token>"
}
```

---

#### `POST /api/user/login`

Login with existing credentials.

**Request Body**
```json
{
  "email": "arijit@example.com",
  "password": "yourpassword"
}
```

**Response**
```json
{
  "success": true,
  "token": "<jwt_token>"
}
```

---


---

#### `POST /api/food/add`

Add a new food item. Accepts `multipart/form-data` (image upload).

**Request** — `Content-Type: multipart/form-data`
```
name        : "Chicken Burger"
description : "Crispy chicken with lettuce"
price       : 149
category    : "Burger"
image       : <file>
```

**Response**
```json
{
  "success": true,
  "message": "Food added successfully"
}
```

---

#### `GET /api/food/list`

Fetch all available food items.

**Response**
```json
{
  "success": true,
  "data": [
    {
      "_id": "item_id",
      "name": "Chicken Burger",
      "description": "Crispy chicken with lettuce",
      "price": 149,
      "category": "Burger",
      "image": "image_url"
    }
  ]
}
```

---

#### `POST /api/food/remove`

Remove a food item by ID.

**Request Body**
```json
{
  "id": "food_item_id"
}
```

**Response**
```json
{
  "success": true,
  "message": "Food removed successfully"
}
```

---

### 🛒 Cart — `/api/cart`

> ⚠️ All cart routes require a valid JWT token in the request header.

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/cart/add` | ✅ | Add item to cart |
| POST | `/api/cart/remove` | ✅ | Remove item from cart |
| POST | `/api/cart/get` | ✅ | Get current user's cart |

