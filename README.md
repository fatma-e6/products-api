# Products API

## How to Run

1. Clone the repo
2. Run `npm install`
3. Create `.env` file:
```
MONGO_URI=mongodb://localhost:27017/productsDB
PORT=3000
```
4. Run `npm run dev`

---

## My Part: Product Management

I worked on the Product Management feature which includes:
- Categories (add, view, update, delete)
- Products (add, view, update, delete)
- Search products by name
- Filter by price and category
- Stock management
- Pagination

---

## API Endpoints

### Categories
- GET /api/categories - Get all categories
- GET /api/categories/:id - Get one category
- POST /api/categories - Add category
- PUT /api/categories/:id - Update category
- DELETE /api/categories/:id - Delete category

### Products
- GET /api/products - Get all products
- GET /api/products/:id - Get one product
- POST /api/products - Add product
- PUT /api/products/:id - Update product
- PATCH /api/products/:id/stock - Update stock
- DELETE /api/products/:id - Delete product

---

## Technologies Used
- Node.js, Express.js, MongoDB, Mongoose, Multer