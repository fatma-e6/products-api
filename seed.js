const mongoose = require("mongoose");
const Category = require("./models/category");
const Product = require("./models/product");
require("dotenv").config();

const categories = [
  { name: "Electronics", description: "Electronic devices and gadgets" },
  { name: "Clothing", description: "Men and women fashion" },
  { name: "Books", description: "All kinds of books" },
  { name: "Home & Kitchen", description: "Home appliances and kitchen tools" },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");

    // Clear old data
    await Category.deleteMany();
    await Product.deleteMany();
    console.log("Old data cleared");

    // Insert categories
    const insertedCategories = await Category.insertMany(categories);
    console.log("Categories inserted");

    const electronics = insertedCategories[0]._id;
    const clothing = insertedCategories[1]._id;
    const books = insertedCategories[2]._id;
    const homeKitchen = insertedCategories[3]._id;

    const fakeSellerId = new mongoose.Types.ObjectId();

    const products = [
      {
        name: "Laptop Pro",
        description: "High performance laptop for professionals",
        price: 1500,
        category: electronics,
        stock: 20,
        seller: fakeSellerId,
        images: ["https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500"],
      },
      {
        name: "Smartphone X",
        description: "Latest smartphone with amazing camera",
        price: 999,
        category: electronics,
        stock: 50,
        seller: fakeSellerId,
        images: ["https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"],
      },
      {
        name: "Wireless Headphones",
        description: "Noise cancelling wireless headphones",
        price: 250,
        category: electronics,
        stock: 30,
        seller: fakeSellerId,
        images: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"],
      },
      {
        name: "Men's Jacket",
        description: "Stylish winter jacket for men",
        price: 120,
        category: clothing,
        stock: 15,
        seller: fakeSellerId,
        images: ["https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=500"],
      },
      {
        name: "Women's Dress",
        description: "Elegant dress for special occasions",
        price: 85,
        category: clothing,
        stock: 25,
        seller: fakeSellerId,
        images: ["https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500"],
      },
      {
        name: "The Alchemist",
        description: "A famous novel by Paulo Coelho",
        price: 15,
        category: books,
        stock: 100,
        seller: fakeSellerId,
        images: ["https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500"],
      },
      {
        name: "Atomic Habits",
        description: "Build good habits and break bad ones",
        price: 18,
        category: books,
        stock: 80,
        seller: fakeSellerId,
        images: ["https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500"],
      },
      {
        name: "Air Fryer",
        description: "Healthy cooking with less oil",
        price: 200,
        category: homeKitchen,
        stock: 10,
        seller: fakeSellerId,
        images: ["https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500"],
      },
      {
        name: "Coffee Maker",
        description: "Brew perfect coffee every morning",
        price: 150,
        category: homeKitchen,
        stock: 12,
        seller: fakeSellerId,
        images: ["https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500"],
      },
    ];

    await Product.insertMany(products);
    console.log("Products inserted");

    console.log("Seed done successfully!");
    process.exit();
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

seedDB();