Product CRUD API

A RESTful API built with Node.js and Express.js that performs CRUD (Create, Read, Update, Delete) operations on products using in-memory storage.

Features

- Create a new product.
- Retrieve all products.
- Retrieve a single product by ID.
- Update an existing product.
- Delete a product.
- Input validation and error handling.
- Unique product IDs using UUID.

Technologies Used

- Node.js
- Express.js
- JavaScript
- Nodemon

Project Structure

product-crud-api/
├── src/
│   ├── controllers/
│   │   └── productController.js
│   ├── routes/
│   │   └── productRoutes.js
│   └── server.js
├── .gitignore
├── package.json
├── package-lock.json
└── README.md

Installation

Clone the repository:


git clone YOUR_REPOSITORY_URL


Navigate into the project directory:


cd product-crud-api


Install dependencies:

npm install


Start the development server:

npm run dev


The server runs at:


http://localhost:3000


API Endpoints

| Method | Endpoint            | Description |
| POST   | `/api/products`     | Create a product |
| GET    | `/api/products`     | Get all products |
| GET    | `/api/products/:id` | Get product by ID |
| PUT    | `/api/products/:id` | Update a product |
| DELETE | `/api/products/:id` | Delete a product |

Example Request

Create a product:

POST `/api/products`

json
{
  "name": "HP Laptop",
  "price": 450000,
  "description": "HP Core i5 laptop with 8GB RAM"
}

Storage

This project uses an in-memory JavaScript array to store products. Data is temporary and resets whenever the server restarts.

Testing

All five CRUD operations were tested using Postman.

 Author

[Emmanuel]

 License

This project is created for educational and assignment purposes.